//! Compare reset policies against explicit candidate sets and persistent marks.
//! rustc --edition=2021 -O -D warnings verification/reconstruction/verify_graph_probe_persistent.rs -o verify

#[path = "bounded/adversary.rs"]
#[allow(dead_code)]
mod adversary;
#[path = "../../research/reconstruction/graphes/probe.rs"]
// This historical certificate measures probe commands, not optional preparation telemetry.
#[allow(dead_code)]
mod probe;

use probe::{
    reconstruct_bounded, reconstruct_with_reset_policy, ErrorKind, Graph, Limit, Limits, Operation,
    Reconstruction, ResetPolicy, Route, Stage, Stats, TryProbe,
};
use std::collections::BTreeSet;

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
        let every = 1 + rounds as u64;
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
        (every, needed)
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
    every_resets: u64,
    needed_resets: u64,
    every_calls: u64,
    needed_calls: u64,
    strict_savings: u64,
    trace_cases: u64,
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
            ResetPolicy::EveryPass,
        )
        .unwrap();
        let new = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut new_lab,
            Limits::UNBOUNDED,
            ResetPolicy::WhenNeeded,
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
            // Only these two temporary routes are retained, even for deep graphs.
            let old_route = old.witnesses.route(id).unwrap();
            let new_route = new.witnesses.route(id).unwrap();
            assert_eq!(old_route, new_route);
            assert_eq!(new_lab.endpoint(&new_route), Some(original));
            assert_eq!(new_route.ports.len(), oracle.depths[id]);
            assert!(seen.insert(original));
        }
        if capture {
            let old_expected = oracle.explicit(ResetPolicy::EveryPass);
            let new_expected = oracle.explicit(ResetPolicy::WhenNeeded);
            assert_eq!(old.stats, old_expected.stats);
            assert_eq!(new.stats, new_expected.stats);
            assert_eq!(old_lab.reset_positions(), old_expected.reset_positions);
            assert_eq!(new_lab.reset_positions(), new_expected.reset_positions);
            self.explicit_cases += 1;
            assert!(old_lab
                .calls
                .iter()
                .filter(|c| c.operation != Operation::Reset)
                .eq(new_lab
                    .calls
                    .iter()
                    .filter(|c| c.operation != Operation::Reset)));
            self.trace_cases += 1;
        } else {
            assert!(old_lab.calls.is_empty() && new_lab.calls.is_empty());
        }
        let (every, needed) = oracle.reset_formula();
        assert_eq!((old.stats.resets, new.stats.resets), (every, needed));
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
        self.every_resets += old.stats.resets;
        self.needed_resets += new.stats.resets;
        self.every_calls += old.stats.calls;
        self.needed_calls += new.stats.calls;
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

fn run_needed(input: &Graph, probe: &mut Lab<'_>, limits: Limits) -> Reconstruction {
    reconstruct_with_reset_policy(input.roots.len(), probe, limits, ResetPolicy::WhenNeeded)
        .unwrap()
}

fn budget_checks(input: &Graph) -> u64 {
    let oracle = Oracle::new(input);
    let mut baseline = Lab::new(input, true);
    let result = run_needed(input, &mut baseline, Limits::UNBOUNDED);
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
    let bounded = run_needed(input, &mut lab, exact);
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
            ResetPolicy::WhenNeeded,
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
    let result = run_needed(input, &mut baseline, Limits::UNBOUNDED);
    for number in 1..=result.stats.calls {
        let mut lab = Lab::new(input, true);
        lab.fail_at = Some(number);
        let failure = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut lab,
            Limits::UNBOUNDED,
            ResetPolicy::WhenNeeded,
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
    let result = run_needed(input, &mut lab, Limits::UNBOUNDED);
    let mut cases = 0;
    for read in oracle.discovery.reads + 1..=result.stats.reads {
        for phase in [0, 2, 4, 255] {
            let mut faulty = Lab::new(input, true);
            faulty.bad_phase = Some((read, phase));
            let failure = reconstruct_with_reset_policy(
                input.roots.len(),
                &mut faulty,
                Limits::UNBOUNDED,
                ResetPolicy::WhenNeeded,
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
            ResetPolicy::WhenNeeded,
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
        ResetPolicy::WhenNeeded,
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
            if n.is_power_of_two() {
                let expected = if n == 1 {
                    1
                } else {
                    2 + (target & (n / 2 - 1)).count_ones() as u64
                };
                assert_eq!(new.resets, expected);
                assert_eq!(new.writes, (2 * n - 1) as u64);
                assert_eq!(old.resets, 1 + n.trailing_zeros() as u64);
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

    let initially_solved = leaves(4, vec![0, 0, 1, 2, 3, 0]);
    let (a, b) = totals.check(&initially_solved);
    assert_eq!((a.resets, b.resets), (3, 2));
    let resolved_mark = leaves(8, vec![0, 1, 2, 1, 3, 4, 5, 6, 7, 0]);
    let (a, b) = totals.check(&resolved_mark);
    assert_eq!((a.resets, b.resets), (4, 2));
    // The final answer in a pass is unmarked, but an earlier active report is
    // marked. Looking only at the last answer would incorrectly omit a reset.
    let mixed = leaves(8, (0..8).chain([3, 0]).collect());
    let (a, b) = totals.check(&mixed);
    assert_eq!((a.resets, b.resets), (4, 4));
    let reverse_mixed = leaves(8, (0..8).chain([0, 3]).collect());
    totals.check(&reverse_mixed);

    // The two minimal examples published in PERSISTENT_MARKS.md, section 2.3.
    let (a, b) = totals.check(&leaves(3, vec![0, 1, 2, 1, 0]));
    assert_eq!((a.resets, b.resets), (3, 2));
    let (a, b) = totals.check(&leaves(4, vec![0, 1, 2, 3, 1, 0]));
    assert_eq!((a.resets, b.resets), (3, 3));

    let deep_n = 4_096;
    // Closing to zero gives a full cycle; closing to the last vertex gives a
    // deep path ending in a self-loop. Neither test stores full command paths.
    let (zero_old, zero_new) = totals.check(&deep_chain(deep_n, 0));
    let (last_old, last_new) = totals.check(&deep_chain(deep_n, deep_n - 1));
    assert_eq!((zero_old.resets, zero_new.resets), (13, 2));
    assert_eq!((last_old.resets, last_new.resets), (13, 13));
    for stats in [zero_old, zero_new, last_old, last_new] {
        assert_eq!(stats.reads, 8_205);
        assert_eq!(stats.writes, 8_191);
        assert_eq!(stats.max_route_len, deep_n);
        assert_eq!(stats.representative_routes, deep_n);
        assert_eq!(stats.pending_routes, 1);
    }

    let leaf = leaves(1, vec![0]);
    let limits = [&empty, &leaf, &early, &shared, &resolved_mark, &mixed]
        .iter()
        .map(|g| budget_checks(g))
        .sum::<u64>();
    let transport = [&leaf, &resolved_mark, &mixed]
        .iter()
        .map(|g| transport_faults(g))
        .sum::<u64>();
    let phases = [&resolved_mark, &mixed]
        .iter()
        .map(|g| bad_responses(g))
        .sum::<u64>();

    // The smaller call budget is genuinely usable, not just a reported saving.
    let mut needed_lab = Lab::new(&resolved_mark, true);
    let needed = run_needed(&resolved_mark, &mut needed_lab, Limits::UNBOUNDED);
    let budget = Limits {
        max_calls: needed.stats.calls,
        ..Limits::UNBOUNDED
    };
    let bounded = run_needed(&resolved_mark, &mut Lab::new(&resolved_mark, true), budget);
    assert_eq!(needed.graph, bounded.graph);
    let failed = reconstruct_bounded(
        resolved_mark.roots.len(),
        &mut Lab::new(&resolved_mark, true),
        budget,
    )
    .unwrap_err();
    assert_eq!(failed.kind, ErrorKind::LimitExceeded(Limit::Calls));
    let mut compatible_lab = Lab::new(&resolved_mark, true);
    let compatible = reconstruct_bounded(
        resolved_mark.roots.len(),
        &mut compatible_lab,
        Limits::UNBOUNDED,
    )
    .unwrap();
    assert_eq!(compatible.graph, needed.graph);
    same_non_reset_work(compatible.stats, needed.stats);

    // A second reconstruction must work even when previous marks remain.
    needed_lab.stats = Stats::default();
    needed_lab.calls.clear();
    let repeated = run_needed(&resolved_mark, &mut needed_lab, Limits::UNBOUNDED);
    assert_eq!(repeated.graph, needed.graph);
    assert_eq!(repeated.stats, needed.stats);

    let (adversarial_cases, adversarial_accepted) =
        adversary::run_with_policy(ResetPolicy::WhenNeeded);

    println!(
        concat!(
            "{{\"status\":\"PASS_EXACT\",\"exhaustive\":{},\"cases\":{},\"full\":{},",
            "\"vertices\":{},\"edges\":{},\"reads\":{},\"writes\":{},\"route_steps\":{},",
            "\"every_pass_resets\":{},\"when_needed_resets\":{},",
            "\"every_pass_calls\":{},\"when_needed_calls\":{},\"strict_reset_savings\":{},",
            "\"trace_cases\":{},\"explicit_candidate_cases\":{},\"formula_cases\":{},",
            "\"single_target_cases\":{},\"targeted_cases\":6,\"limit_checks\":{},",
            "\"transport_fault_checks\":{},\"phase_checks\":{},\"saved_budget_checks\":1,",
            "\"repeat_run_checks\":1,\"deep_vertices\":{},",
            "\"deep_zero_reads\":{},\"deep_zero_writes\":{},\"deep_zero_every_resets\":{},",
            "\"deep_zero_needed_resets\":{},\"deep_last_every_resets\":{},",
            "\"deep_last_needed_resets\":{},\"adversarial_cases\":{},",
            "\"adversarial_accepted\":{},\"digest\":{}}}"
        ),
        exhaustive,
        totals.cases,
        totals.full,
        totals.vertices,
        totals.edges,
        totals.reads,
        totals.writes,
        totals.route_steps,
        totals.every_resets,
        totals.needed_resets,
        totals.every_calls,
        totals.needed_calls,
        totals.strict_savings,
        totals.trace_cases,
        totals.explicit_cases,
        totals.formula_cases,
        single_target_cases,
        limits,
        transport,
        phases,
        deep_n,
        zero_new.reads,
        zero_new.writes,
        zero_old.resets,
        zero_new.resets,
        last_old.resets,
        last_new.resets,
        adversarial_cases,
        adversarial_accepted,
        totals.digest
    );
}
