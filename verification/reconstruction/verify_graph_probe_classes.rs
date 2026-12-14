//! Compare class scheduling with the persistent global-bit decoder.
//! rustc --edition=2021 -O -D warnings verification/reconstruction/verify_graph_probe_classes.rs -o verify

#[path = "bounded/adversary.rs"]
#[allow(dead_code)]
mod adversary;
#[path = "../../research/reconstruction/graphes/probe.rs"]
#[allow(dead_code)]
mod probe;

use probe::{
    reconstruct_with_reset_policy, ErrorKind, Graph, Limit, Limits, Operation, Reconstruction,
    ResetPolicy, Route, Stage, Stats, TryProbe,
};
use std::collections::{BTreeMap, BTreeSet};

#[derive(Clone, Copy)]
struct Repeat {
    target: usize,
    choices: usize,
    depth: usize,
}

// Direct BFS is a validation oracle only. The controller cannot access it.
struct Oracle {
    graph: Graph,
    original: Vec<usize>,
    depths: Vec<usize>,
    repeats: Vec<Repeat>,
    discovery: Stats,
}

struct Expected {
    stats: Stats,
    // Number of non-reset commands preceding each reset.
    reset_positions: Vec<u64>,
}

impl Oracle {
    fn new(input: &Graph) -> Self {
        let mut oracle = Self {
            graph: Graph {
                roots: vec![],
                sources: vec![],
            },
            original: vec![],
            depths: vec![],
            repeats: vec![],
            discovery: Stats {
                resets: 1,
                calls: 1,
                ..Stats::default()
            },
        };
        let mut ids = vec![None; input.sources.len()];
        for &root in &input.roots {
            let id = oracle.observe(root, 0, &mut ids);
            oracle.graph.roots.push(id);
        }
        while oracle.graph.sources.len() < oracle.original.len() {
            let current = oracle.graph.sources.len();
            let depth = oracle.depths[current] + 1;
            let mut row = vec![];
            for &old in &input.sources[oracle.original[current]] {
                row.push(oracle.observe(old, depth, &mut ids));
            }
            // Exactly one absent port terminates each contiguous row.
            oracle.discovery.reads += 1;
            oracle.discovery.calls += 1;
            oracle.discovery.route_steps += depth as u64;
            oracle.discovery.max_route_len = oracle.discovery.max_route_len.max(depth);
            oracle.graph.sources.push(row);
        }
        oracle.discovery.representative_routes = oracle.original.len();
        oracle.discovery.pending_routes = oracle.repeats.len();
        oracle
    }

    fn observe(&mut self, old: usize, depth: usize, ids: &mut [Option<usize>]) -> usize {
        self.discovery.reads += 1;
        self.discovery.calls += 1;
        self.discovery.route_steps += depth as u64;
        self.discovery.max_route_len = self.discovery.max_route_len.max(depth);
        if let Some(target) = ids[old] {
            self.repeats.push(Repeat {
                target,
                choices: self.original.len(),
                depth,
            });
            target
        } else {
            let id = self.original.len();
            ids[old] = Some(id);
            self.original.push(old);
            self.depths.push(depth);
            self.discovery.writes += 1;
            self.discovery.calls += 1;
            self.discovery.route_steps += depth as u64;
            id
        }
    }

    // This oracle stores all candidates and the real mark of every vertex.
    // It does not use a per-report last-response flag or the cutoff formula.
    fn explicit(&self, policy: ResetPolicy) -> Expected {
        let mut stats = self.discovery;
        let mut reset_positions = vec![0];
        let mut marks = vec![true; self.original.len()];
        let mut candidates: Vec<Vec<usize>> = self
            .repeats
            .iter()
            .map(|r| (0..r.choices).collect())
            .collect();
        for bit in 0..usize::BITS {
            if candidates.iter().all(|c| c.len() == 1) {
                break;
            }
            for set in candidates.iter().filter(|c| c.len() > 1) {
                assert!(set.iter().all(|&v| marks[v] == marks[set[0]]));
            }
            let any_marked = candidates
                .iter()
                .filter(|c| c.len() > 1)
                .flatten()
                .any(|&v| marks[v]);
            if policy == ResetPolicy::EveryPass || any_marked {
                reset_positions.push(stats.reads + stats.writes);
                stats.resets += 1;
                stats.calls += 1;
                marks.fill(false);
            }
            let writes: BTreeSet<_> = candidates
                .iter()
                .filter(|c| c.len() > 1)
                .flatten()
                .copied()
                .filter(|i| (i >> bit) & 1 == 1)
                .collect();
            for &vertex in &writes {
                assert!(!marks[vertex]);
                marks[vertex] = true;
                stats.writes += 1;
                stats.calls += 1;
                stats.route_steps += self.depths[vertex] as u64;
            }
            for (r, set) in self.repeats.iter().zip(&mut candidates) {
                if set.len() == 1 {
                    continue;
                }
                stats.reads += 1;
                stats.calls += 1;
                stats.route_steps += r.depth as u64;
                let answer = marks[r.target];
                set.retain(|&v| marks[v] == answer);
                assert!(set.contains(&r.target));
            }
        }
        for (r, set) in self.repeats.iter().zip(candidates) {
            assert_eq!(set, vec![r.target]);
        }
        Expected {
            stats,
            reset_positions,
        }
    }

    // Counts derived only from hidden target IDs and discovery-time choices.
    // This formula is also used on deep cases, without materializing candidates.
    fn reset_formula(&self) -> (u64, u64) {
        let lengths: Vec<_> = self
            .repeats
            .iter()
            .map(|r| {
                let radius = r.target.max(r.choices - 1 - r.target);
                usize::BITS - radius.leading_zeros()
            })
            .collect();
        let rounds = lengths.iter().copied().max().unwrap_or(0);
        let mut needed = 1 + u64::from(rounds != 0);
        for bit in 1..rounds {
            if self
                .repeats
                .iter()
                .zip(&lengths)
                .any(|(r, &len)| len > bit && (r.target >> (bit - 1)) & 1 == 1)
            {
                needed += 1;
            }
        }
        let longest_marked_chain = self
            .repeats
            .iter()
            .zip(&lengths)
            .filter(|(_, len)| **len != 0)
            .map(|(r, &len)| (r.target & ((1usize << (len - 1)) - 1)).count_ones())
            .max()
            .unwrap_or(0);
        let classes = if rounds == 0 {
            1
        } else {
            2 + longest_marked_chain as u64
        };
        (needed, classes)
    }
}

#[derive(Clone, Debug, PartialEq, Eq)]
struct Call {
    operation: Operation,
    route: Option<Route>,
    response: Option<u8>,
}

struct Lab<'a> {
    graph: &'a Graph,
    marks: Vec<bool>,
    stats: Stats,
    capture: bool,
    calls: Vec<Call>,
    fail_at: Option<u64>,
    bad_phase: Option<(u64, u8)>,
}

impl<'a> Lab<'a> {
    fn new(graph: &'a Graph, capture: bool) -> Self {
        Self {
            graph,
            marks: vec![false; graph.sources.len()],
            stats: Stats::default(),
            capture,
            calls: vec![],
            fail_at: None,
            bad_phase: None,
        }
    }

    fn endpoint(&self, route: &Route) -> Option<usize> {
        let mut vertex = *self.graph.roots.get(route.root)?;
        for &port in &route.ports {
            vertex = *self.graph.sources[vertex].get(port)?;
        }
        Some(vertex)
    }

    fn attempt(&mut self, operation: Operation, route: Option<&Route>) -> Result<(), u64> {
        self.stats.calls += 1;
        match operation {
            Operation::Reset => self.stats.resets += 1,
            Operation::Read => self.stats.reads += 1,
            Operation::Write => self.stats.writes += 1,
        }
        if let Some(route) = route {
            self.stats.route_steps += route.ports.len() as u64;
            self.stats.max_route_len = self.stats.max_route_len.max(route.ports.len());
        }
        if self.capture {
            self.calls.push(Call {
                operation,
                route: route.cloned(),
                response: None,
            });
        }
        if self.fail_at == Some(self.stats.calls) {
            Err(self.stats.calls)
        } else {
            Ok(())
        }
    }

    fn reset_positions(&self) -> Vec<u64> {
        assert!(self.capture);
        let mut non_reset = 0;
        let mut positions = vec![];
        for call in &self.calls {
            if call.operation == Operation::Reset {
                positions.push(non_reset);
            } else {
                non_reset += 1;
            }
        }
        positions
    }

    fn non_reset_multiset(&self) -> BTreeMap<(u8, usize, &[usize], Option<u8>), u64> {
        assert!(self.capture);
        let mut entries = BTreeMap::new();
        for call in &self.calls {
            let kind = match call.operation {
                Operation::Reset => continue,
                Operation::Write => 1,
                Operation::Read => 2,
            };
            let route = call.route.as_ref().unwrap();
            *entries
                .entry((kind, route.root, route.ports.as_slice(), call.response))
                .or_default() += 1;
        }
        entries
    }
}

impl TryProbe for Lab<'_> {
    type Error = u64;

    fn reset(&mut self) -> Result<(), Self::Error> {
        self.attempt(Operation::Reset, None)?;
        self.marks.fill(false);
        Ok(())
    }

    fn write(&mut self, route: &Route) -> Result<(), Self::Error> {
        self.attempt(Operation::Write, Some(route))?;
        let endpoint = self.endpoint(route).expect("write to an absent route");
        assert!(
            !self.marks[endpoint],
            "write to an already marked candidate"
        );
        self.marks[endpoint] = true;
        Ok(())
    }

    fn read(&mut self, route: &Route) -> Result<u8, Self::Error> {
        self.attempt(Operation::Read, Some(route))?;
        let phase = match self.bad_phase {
            Some((read, value)) if read == self.stats.reads => value,
            _ => match self.endpoint(route) {
                None => 0,
                Some(vertex) if self.marks[vertex] => 3,
                Some(_) => 1,
            },
        };
        if self.capture {
            self.calls.last_mut().unwrap().response = Some(phase);
        }
        Ok(phase)
    }
}

fn assert_observed(actual: Stats, observed: Stats) {
    assert_eq!(actual.reads, observed.reads);
    assert_eq!(actual.writes, observed.writes);
    assert_eq!(actual.resets, observed.resets);
    assert_eq!(actual.calls, observed.calls);
    assert_eq!(actual.route_steps, observed.route_steps);
    assert_eq!(actual.max_route_len, observed.max_route_len);
    assert_eq!(actual.calls, actual.reads + actual.writes + actual.resets);
}

fn same_non_reset_work(before: Stats, after: Stats) {
    assert!(after.resets <= before.resets);
    let mut normalized = before;
    normalized.resets = after.resets;
    normalized.calls = before.calls - before.resets + after.resets;
    assert_eq!(normalized, after);
}

#[derive(Default)]
struct Totals {
    cases: u64,
    full: u64,
    vertices: u64,
    edges: u64,
    reads: u64,
    writes: u64,
    route_steps: u64,
    needed_resets: u64,
    class_resets: u64,
    needed_calls: u64,
    class_calls: u64,
    strict_savings: u64,
    multiset_cases: u64,
    reordered_cases: u64,
    explicit_cases: u64,
    formula_cases: u64,
    digest: u32,
}

impl Totals {
    fn feed(&mut self, value: usize) {
        self.digest = (self.digest ^ value as u32).wrapping_mul(16_777_619);
    }

    fn check(&mut self, input: &Graph) -> (Stats, Stats) {
        let oracle = Oracle::new(input);
        let capture = oracle.original.len() <= 65;
        let mut old_lab = Lab::new(input, capture);
        let mut new_lab = Lab::new(input, capture);
        let old = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut old_lab,
            Limits::UNBOUNDED,
            ResetPolicy::WhenNeeded,
        )
        .unwrap();
        let new = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut new_lab,
            Limits::UNBOUNDED,
            ResetPolicy::ByClass,
        )
        .unwrap();
        assert_eq!(old.graph, oracle.graph);
        assert_eq!(new.graph, oracle.graph);
        assert_observed(old.stats, old_lab.stats);
        assert_observed(new.stats, new_lab.stats);
        same_non_reset_work(old.stats, new.stats);
        assert_eq!(old.witnesses.len(), oracle.original.len());
        assert_eq!(new.witnesses.len(), oracle.original.len());
        assert_eq!(new.witnesses.is_empty(), oracle.original.is_empty());
        assert!(new.witnesses.route(new.witnesses.len()).is_none());
        let mut seen = BTreeSet::new();
        for (id, &original) in oracle.original.iter().enumerate() {
            // No vector of complete routes is retained for a deep graph.
            let old_route = old.witnesses.route(id).unwrap();
            let new_route = new.witnesses.route(id).unwrap();
            assert_eq!(old_route, new_route);
            assert_eq!(new_lab.endpoint(&new_route), Some(original));
            assert_eq!(new_route.ports.len(), oracle.depths[id]);
            assert!(seen.insert(original));
        }
        // Bound the oracle's candidate storage independently of path lengths.
        let candidate_cells: usize = oracle.repeats.iter().map(|r| r.choices).sum();
        if candidate_cells <= 100_000 {
            // The old global-bit oracle never schedules candidate classes.
            let expected = oracle.explicit(ResetPolicy::WhenNeeded);
            assert_eq!(old.stats, expected.stats);
            if capture {
                assert_eq!(old_lab.reset_positions(), expected.reset_positions);
            }
            self.explicit_cases += 1;
        }
        if capture {
            // Exact multiplicities, including read responses; no digest is used
            // to stand in for command equality. Their order may differ.
            assert_eq!(old_lab.non_reset_multiset(), new_lab.non_reset_multiset());
            let same_order = old_lab
                .calls
                .iter()
                .filter(|c| c.operation != Operation::Reset)
                .eq(new_lab
                    .calls
                    .iter()
                    .filter(|c| c.operation != Operation::Reset));
            self.reordered_cases += u64::from(!same_order);
            self.multiset_cases += 1;
        } else {
            assert!(old_lab.calls.is_empty() && new_lab.calls.is_empty());
        }
        let (needed, classes) = oracle.reset_formula();
        assert_eq!((old.stats.resets, new.stats.resets), (needed, classes));
        self.formula_cases += 1;
        let n = new.graph.sources.len();
        let m: usize = new.graph.sources.iter().map(Vec::len).sum();
        assert_eq!(new.stats.representative_routes, n);
        assert_eq!(new.stats.pending_routes, input.roots.len() + m - n);
        self.cases += 1;
        self.full += u64::from(n == input.sources.len());
        self.vertices += n as u64;
        self.edges += m as u64;
        self.reads += new.stats.reads;
        self.writes += new.stats.writes;
        self.route_steps += new.stats.route_steps;
        self.needed_resets += old.stats.resets;
        self.class_resets += new.stats.resets;
        self.needed_calls += old.stats.calls;
        self.class_calls += new.stats.calls;
        self.strict_savings += u64::from(new.stats.resets < old.stats.resets);
        self.feed(n);
        self.feed(new.graph.roots.len());
        for &root in &new.graph.roots {
            self.feed(root);
        }
        for row in &new.graph.sources {
            self.feed(row.len());
            for &target in row {
                self.feed(target);
            }
        }
        (old.stats, new.stats)
    }
}

fn run_classes(input: &Graph, probe: &mut Lab<'_>, limits: Limits) -> Reconstruction {
    reconstruct_with_reset_policy(input.roots.len(), probe, limits, ResetPolicy::ByClass).unwrap()
}

fn budget_checks(input: &Graph) -> u64 {
    let oracle = Oracle::new(input);
    let mut baseline = Lab::new(input, true);
    let result = run_classes(input, &mut baseline, Limits::UNBOUNDED);
    let edges: usize = result.graph.sources.iter().map(Vec::len).sum();
    let exact = Limits {
        max_roots: input.roots.len(),
        max_vertices: result.witnesses.len(),
        max_edges: edges,
        max_route_len: result.stats.max_route_len,
        max_calls: result.stats.calls,
        max_route_steps: result.stats.route_steps,
    };
    let mut lab = Lab::new(input, true);
    let bounded = run_classes(input, &mut lab, exact);
    assert_eq!(bounded.graph, oracle.graph);
    assert_eq!(bounded.stats, result.stats);
    assert_eq!(lab.calls, baseline.calls);
    let mut cases = 1;
    for (limit, amount) in [
        (Limit::Roots, exact.max_roots as u64),
        (Limit::Vertices, exact.max_vertices as u64),
        (Limit::Edges, exact.max_edges as u64),
        (Limit::RouteLength, exact.max_route_len as u64),
        (Limit::Calls, exact.max_calls),
        (Limit::RouteSteps, exact.max_route_steps),
    ] {
        if amount == 0 {
            continue;
        }
        let mut short = Limits::UNBOUNDED;
        match limit {
            Limit::Roots => short.max_roots = amount as usize - 1,
            Limit::Vertices => short.max_vertices = amount as usize - 1,
            Limit::Edges => short.max_edges = amount as usize - 1,
            Limit::RouteLength => short.max_route_len = amount as usize - 1,
            Limit::Calls => short.max_calls = amount - 1,
            Limit::RouteSteps => short.max_route_steps = amount - 1,
        }
        let mut failed = Lab::new(input, true);
        let failure = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut failed,
            short,
            ResetPolicy::ByClass,
        )
        .unwrap_err();
        assert_eq!(failure.kind, ErrorKind::LimitExceeded(limit));
        assert_observed(failure.stats, failed.stats);
        assert_eq!(failed.calls, baseline.calls[..failed.calls.len()]);
        assert!(failure.stats.calls <= short.max_calls);
        assert!(failure.stats.route_steps <= short.max_route_steps);
        assert!(failure.stats.max_route_len <= short.max_route_len);
        assert!(failure.stats.representative_routes <= short.max_vertices);
        cases += 1;
    }
    cases
}

fn transport_faults(input: &Graph) -> u64 {
    let mut baseline = Lab::new(input, true);
    let result = run_classes(input, &mut baseline, Limits::UNBOUNDED);
    for number in 1..=result.stats.calls {
        let mut lab = Lab::new(input, true);
        lab.fail_at = Some(number);
        let failure = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut lab,
            Limits::UNBOUNDED,
            ResetPolicy::ByClass,
        )
        .unwrap_err();
        let index = number as usize - 1;
        assert_eq!(
            failure.kind,
            ErrorKind::Probe {
                operation: baseline.calls[index].operation,
                source: number,
            }
        );
        assert_observed(failure.stats, lab.stats);
        assert_eq!(failure.stats.calls, number);
        assert_eq!(lab.calls[..index], baseline.calls[..index]);
        let mut expected = baseline.calls[index].clone();
        expected.response = None;
        assert_eq!(lab.calls[index], expected);
    }
    result.stats.calls
}

fn bad_responses(input: &Graph) -> u64 {
    let oracle = Oracle::new(input);
    let mut lab = Lab::new(input, true);
    let result = run_classes(input, &mut lab, Limits::UNBOUNDED);
    let mut cases = 0;
    for read in oracle.discovery.reads + 1..=result.stats.reads {
        for phase in [0, 2, 4, 255] {
            let mut faulty = Lab::new(input, true);
            faulty.bad_phase = Some((read, phase));
            let failure = reconstruct_with_reset_policy(
                input.roots.len(),
                &mut faulty,
                Limits::UNBOUNDED,
                ResetPolicy::ByClass,
            )
            .unwrap_err();
            assert_eq!(
                failure.kind,
                ErrorKind::UnexpectedPhase {
                    stage: Stage::Decoding,
                    phase
                }
            );
            assert_observed(failure.stats, faulty.stats);
            assert_eq!(faulty.stats.reads, read);
            cases += 1;
        }
    }
    for phase in [2, 3, 4, 255] {
        let mut faulty = Lab::new(input, true);
        faulty.bad_phase = Some((1, phase));
        let failure = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut faulty,
            Limits::UNBOUNDED,
            ResetPolicy::ByClass,
        )
        .unwrap_err();
        assert_eq!(
            failure.kind,
            ErrorKind::UnexpectedPhase {
                stage: Stage::Discovery,
                phase
            }
        );
        assert_observed(failure.stats, faulty.stats);
        cases += 1;
    }
    let mut missing = Lab::new(input, true);
    let failure = reconstruct_with_reset_policy(
        input.roots.len() + 1,
        &mut missing,
        Limits::UNBOUNDED,
        ResetPolicy::ByClass,
    )
    .unwrap_err();
    assert_eq!(failure.kind, ErrorKind::MissingRoot(input.roots.len()));
    assert_observed(failure.stats, missing.stats);
    cases + 1
}

fn leaves(n: usize, roots: Vec<usize>) -> Graph {
    Graph {
        roots,
        sources: vec![vec![]; n],
    }
}

fn deep_chain(n: usize, target: usize) -> Graph {
    Graph {
        roots: vec![0],
        sources: (0..n)
            .map(|i| vec![if i + 1 < n { i + 1 } else { target }])
            .collect(),
    }
}

// SplitMix64 is only a deterministic fixture generator, not a population model.
fn random_next(state: &mut u64) -> u64 {
    *state = state.wrapping_add(0x9e3779b97f4a7c15);
    let mut value = *state;
    value = (value ^ (value >> 30)).wrapping_mul(0xbf58476d1ce4e5b9);
    value = (value ^ (value >> 27)).wrapping_mul(0x94d049bb133111eb);
    value ^ (value >> 31)
}

fn chain_with_returns(n: usize, targets: Vec<usize>) -> Graph {
    assert!(n > 1 && targets.iter().all(|&target| target < n));
    let mut sources: Vec<_> = (0..n - 1).map(|i| vec![i + 1]).collect();
    sources.push(targets);
    Graph {
        roots: vec![0],
        sources,
    }
}

fn main() {
    let mut totals = Totals::default();
    for n in 1usize..=4 {
        let radix = 1 + n + n * n;
        for mut word in 0..radix.pow(n as u32) {
            let sources = (0..n)
                .map(|_| {
                    let digit = word % radix;
                    word /= radix;
                    if digit == 0 {
                        vec![]
                    } else if digit <= n {
                        vec![digit - 1]
                    } else {
                        let pair = digit - n - 1;
                        vec![pair / n, pair % n]
                    }
                })
                .collect();
            totals.check(&Graph {
                roots: vec![0],
                sources,
            });
        }
    }
    let exhaustive = totals.cases;
    assert_eq!(exhaustive, 196_730);
    let exhaustive_savings = totals.needed_resets - totals.class_resets;
    assert_eq!(exhaustive_savings, 0);

    let empty = Graph {
        roots: vec![],
        sources: vec![],
    };
    totals.check(&empty);
    totals.check(&Graph {
        roots: vec![],
        sources: vec![vec![0]],
    });
    let early = leaves(3, vec![0, 1, 2, 1]);
    totals.check(&early);
    let mut single_target_cases = 0;
    for n in [
        1usize, 2, 3, 4, 5, 7, 8, 9, 15, 16, 17, 31, 32, 33, 63, 64, 65,
    ] {
        for target in 0..n {
            let mut roots: Vec<_> = (0..n).collect();
            roots.push(target);
            let (old, new) = totals.check(&leaves(n, roots));
            assert_eq!(old.resets, new.resets);
            if n.is_power_of_two() {
                let expected = if n == 1 {
                    1
                } else {
                    2 + (target & (n / 2 - 1)).count_ones() as u64
                };
                assert_eq!(new.resets, expected);
                assert_eq!(new.writes, (2 * n - 1) as u64);
            }
            single_target_cases += 1;
        }
    }
    let shared = Graph {
        roots: vec![2, 0, 2],
        sources: vec![vec![2], vec![], vec![2, 1, 1, 0, 1], vec![3]],
    };
    totals.check(&shared);
    for n in [7, 8, 9, 17, 33, 65, 129, 256] {
        totals.check(&Graph {
            roots: vec![0, n / 2, 0],
            sources: (0..n)
                .map(|i| vec![(i + 1) % n, (17 * i + 3) % n])
                .collect(),
        });
    }

    // Different discovery-time choice counts, duplicate roots, and early
    // resolved marked reports must not create spurious queued classes.
    let initially_solved = leaves(4, vec![0, 0, 1, 2, 3, 0]);
    let (a, b) = totals.check(&initially_solved);
    assert_eq!((a.resets, b.resets), (2, 2));
    let resolved_mark = leaves(8, vec![0, 1, 2, 1, 3, 4, 5, 6, 7, 0]);
    let (a, b) = totals.check(&resolved_mark);
    assert_eq!((a.resets, b.resets), (2, 2));
    let mixed = leaves(8, (0..8).chain([3, 0]).collect());
    let (a, b) = totals.check(&mixed);
    assert_eq!((a.resets, b.resets), (4, 4));
    totals.check(&leaves(8, (0..8).chain([0, 3]).collect()));
    let varying = leaves(8, vec![0, 1, 2, 1, 3, 4, 5, 6, 1, 2, 7, 0]);
    let (a, b) = totals.check(&varying);
    assert_eq!((a.resets, b.resets), (4, 3));
    let non_power = leaves(7, (0..7).chain([1, 2]).collect());
    let (a, b) = totals.check(&non_power);
    assert_eq!((a.resets, b.resets), (4, 3));
    // These are the two minimal persistent-mark examples from the prior lot.
    totals.check(&leaves(3, vec![0, 1, 2, 1, 0]));
    totals.check(&leaves(4, vec![0, 1, 2, 3, 1, 0]));

    let mut family_cases = 0;
    let mut family_last = (Stats::default(), Stats::default());
    for h in 2u32..=12 {
        let n = 1usize << h;
        let mut roots: Vec<_> = (0..n).collect();
        roots.extend((0..h - 1).map(|j| 1usize << j));
        family_last = totals.check(&leaves(n, roots));
        assert_eq!(
            (family_last.0.resets, family_last.1.resets),
            (h as u64 + 1, 3)
        );
        family_cases += 1;
    }

    // A separate synthetic subfamily: one deep access path, a few shared returns.
    // The chosen seeds and sizes do not define a real-world graph distribution.
    let mut sparse_cases = 0;
    let mut sparse_strict = 0;
    let mut sparse_needed_resets = 0;
    let mut sparse_class_resets = 0;
    for n in [64usize, 128, 256, 512] {
        for q in [2usize, 4, 8] {
            for seed in 0u64..8 {
                let mut state = 0x4650455f434c4153u64
                    ^ seed
                    ^ (n as u64).rotate_left(17)
                    ^ (q as u64).rotate_left(41);
                let mut targets = vec![];
                while targets.len() < q {
                    let candidate = (random_next(&mut state) % (n - 1) as u64) as usize;
                    if !targets.contains(&candidate) {
                        targets.push(candidate);
                    }
                }
                let lower = n / 2 - 1;
                let union = targets.iter().fold(0usize, |bits, &t| bits | t) & lower;
                let longest = targets
                    .iter()
                    .map(|&t| (t & lower).count_ones())
                    .max()
                    .unwrap();
                let (old, new) = totals.check(&chain_with_returns(n, targets));
                assert_eq!(old.resets, 2 + union.count_ones() as u64);
                assert_eq!(new.resets, 2 + longest as u64);
                sparse_cases += 1;
                sparse_strict += u64::from(new.resets < old.resets);
                sparse_needed_resets += old.resets;
                sparse_class_resets += new.resets;
            }
        }
    }
    assert_eq!(sparse_cases, 96);

    let deep_n = 4_096;
    let (zero_old, zero_new) = totals.check(&deep_chain(deep_n, 0));
    let (last_old, last_new) = totals.check(&deep_chain(deep_n, deep_n - 1));
    assert_eq!((zero_old.resets, zero_new.resets), (2, 2));
    assert_eq!((last_old.resets, last_new.resets), (13, 13));
    for stats in [zero_old, zero_new, last_old, last_new] {
        assert_eq!(stats.reads, 8_205);
        assert_eq!(stats.writes, 8_191);
        assert_eq!(stats.max_route_len, deep_n);
        assert_eq!(stats.representative_routes, deep_n);
        assert_eq!(stats.pending_routes, 1);
    }
    // The one-root counterpart of the leaf family has 4 106 arcs and 11
    // reconvergent routes. No complete command trace is stored for this graph.
    let chain_family = chain_with_returns(deep_n, (0..11).map(|j| 1usize << j).collect());
    let (chain_old, chain_new) = totals.check(&chain_family);
    assert_eq!((chain_old.resets, chain_new.resets), (13, 3));
    assert_eq!((chain_new.reads, chain_new.writes), (8_335, 12_273));
    assert_eq!(chain_new.pending_routes, 11);
    let chain_edges: usize = chain_family.sources.iter().map(Vec::len).sum();
    assert_eq!(chain_edges, 4_106);

    let leaf = leaves(1, vec![0]);
    let limit_checks = [&empty, &leaf, &early, &shared, &varying, &non_power]
        .iter()
        .map(|g| budget_checks(g))
        .sum::<u64>();
    let transport_checks = [&leaf, &varying, &mixed]
        .iter()
        .map(|g| transport_faults(g))
        .sum::<u64>();
    let phase_checks = [&varying, &mixed]
        .iter()
        .map(|g| bad_responses(g))
        .sum::<u64>();

    // A saved reset yields an actually usable tighter call budget.
    let mut class_lab = Lab::new(&varying, true);
    let classes = run_classes(&varying, &mut class_lab, Limits::UNBOUNDED);
    let budget = Limits {
        max_calls: classes.stats.calls,
        ..Limits::UNBOUNDED
    };
    let bounded = run_classes(&varying, &mut Lab::new(&varying, true), budget);
    assert_eq!(classes.graph, bounded.graph);
    let failed = reconstruct_with_reset_policy(
        varying.roots.len(),
        &mut Lab::new(&varying, true),
        budget,
        ResetPolicy::WhenNeeded,
    )
    .unwrap_err();
    assert_eq!(failed.kind, ErrorKind::LimitExceeded(Limit::Calls));
    class_lab.stats = Stats::default();
    class_lab.calls.clear();
    let repeated = run_classes(&varying, &mut class_lab, Limits::UNBOUNDED);
    assert_eq!(repeated.graph, classes.graph);
    assert_eq!(repeated.stats, classes.stats);

    let (adversarial_cases, adversarial_accepted) =
        adversary::run_with_policy(ResetPolicy::ByClass);
    println!(
        concat!(
            "{{\"status\":\"PASS_EXACT\",\"exhaustive\":{},\"exhaustive_reset_savings\":{},",
            "\"cases\":{},\"full\":{},\"vertices\":{},\"edges\":{},",
            "\"reads\":{},\"writes\":{},\"route_steps\":{},",
            "\"when_needed_resets\":{},\"by_class_resets\":{},\"reset_savings\":{},",
            "\"when_needed_calls\":{},\"by_class_calls\":{},\"call_savings\":{},",
            "\"strict_reset_savings\":{},\"multiset_cases\":{},",
            "\"reordered_non_reset_cases\":{},\"explicit_candidate_cases\":{},",
            "\"formula_cases\":{},\"single_target_cases\":{},\"targeted_cases\":8,",
            "\"family_cases\":{},\"family_vertices\":4096,\"family_h\":12,",
            "\"family_when_needed_resets\":{},\"family_by_class_resets\":{},",
            "\"sparse_shared_cases\":{},\"sparse_shared_strict_savings\":{},",
            "\"sparse_shared_when_needed_resets\":{},\"sparse_shared_by_class_resets\":{},",
            "\"deep_vertices\":{},\"deep_zero_when_needed_resets\":{},",
            "\"deep_zero_by_class_resets\":{},\"deep_last_when_needed_resets\":{},",
            "\"deep_last_by_class_resets\":{},\"chain_family_vertices\":{},",
            "\"chain_family_edges\":{},\"chain_family_reads\":{},\"chain_family_writes\":{},",
            "\"chain_family_when_needed_resets\":{},\"chain_family_by_class_resets\":{},",
            "\"limit_checks\":{},\"transport_fault_checks\":{},\"phase_checks\":{},",
            "\"saved_budget_checks\":1,\"repeat_run_checks\":1,",
            "\"adversarial_cases\":{},\"adversarial_accepted\":{},\"digest\":{}}}"
        ),
        exhaustive,
        exhaustive_savings,
        totals.cases,
        totals.full,
        totals.vertices,
        totals.edges,
        totals.reads,
        totals.writes,
        totals.route_steps,
        totals.needed_resets,
        totals.class_resets,
        totals.needed_resets - totals.class_resets,
        totals.needed_calls,
        totals.class_calls,
        totals.needed_calls - totals.class_calls,
        totals.strict_savings,
        totals.multiset_cases,
        totals.reordered_cases,
        totals.explicit_cases,
        totals.formula_cases,
        single_target_cases,
        family_cases,
        family_last.0.resets,
        family_last.1.resets,
        sparse_cases,
        sparse_strict,
        sparse_needed_resets,
        sparse_class_resets,
        deep_n,
        zero_old.resets,
        zero_new.resets,
        last_old.resets,
        last_new.resets,
        deep_n,
        chain_edges,
        chain_new.reads,
        chain_new.writes,
        chain_old.resets,
        chain_new.resets,
        limit_checks,
        transport_checks,
        phase_checks,
        adversarial_cases,
        adversarial_accepted,
        totals.digest
    );
}
