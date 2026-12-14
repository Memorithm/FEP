//! Independent graph, candidate-set, budget and transport checks for probe.rs.
//! rustc --edition=2021 -O verification/reconstruction/verify_graph_probe_bounded.rs -o verify

#[path = "bounded/adversary.rs"]
mod adversary;
#[path = "../../research/reconstruction/graphes/probe.rs"]
// This historical certificate deliberately exercises only EveryPass.
#[allow(dead_code)]
mod probe;

use probe::{
    reconstruct_bounded, ErrorKind, Graph, Limit, Limits, Operation, Reconstruction, Route, Stage,
    Stats, TryProbe,
};
use std::collections::BTreeSet;

#[derive(Clone, Copy)]
struct Repeat {
    target: usize,
    choices: usize,
    depth: usize,
}

// This oracle sees the hidden graph. The reconstruction controller never does.
// The old IDs and shortest-path depths follow a direct breadth-first traversal.
struct Oracle {
    graph: Graph,
    old_ids: Vec<usize>,
    depths: Vec<usize>,
    repeats: Vec<Repeat>,
    discovery: Stats,
}

impl Oracle {
    fn new(input: &Graph) -> Self {
        let mut ids = vec![None; input.sources.len()];
        let mut old_ids = vec![];
        let mut depths = vec![];
        let mut repeats = vec![];
        let mut discovery = Stats {
            resets: 1,
            calls: 1,
            ..Stats::default()
        };
        let mut see = |old: usize, depth: usize| {
            discovery.reads += 1;
            discovery.calls += 1;
            discovery.route_steps += depth as u64;
            discovery.max_route_len = discovery.max_route_len.max(depth);
            if let Some(target) = ids[old] {
                repeats.push(Repeat {
                    target,
                    choices: old_ids.len(),
                    depth,
                });
                target
            } else {
                let new_id = old_ids.len();
                ids[old] = Some(new_id);
                old_ids.push(old);
                depths.push(depth);
                discovery.writes += 1;
                discovery.calls += 1;
                discovery.route_steps += depth as u64;
                new_id
            }
        };
        let roots: Vec<_> = input.roots.iter().map(|&v| see(v, 0)).collect();
        // Release the closure's borrows before the growing queue is traversed.
        drop(see);
        let mut sources = vec![];
        while sources.len() < old_ids.len() {
            let current = sources.len();
            let depth = depths[current] + 1;
            let mut row = vec![];
            for &old in &input.sources[old_ids[current]] {
                discovery.reads += 1;
                discovery.calls += 1;
                discovery.route_steps += depth as u64;
                discovery.max_route_len = discovery.max_route_len.max(depth);
                let target = if let Some(target) = ids[old] {
                    repeats.push(Repeat {
                        target,
                        choices: old_ids.len(),
                        depth,
                    });
                    target
                } else {
                    let new_id = old_ids.len();
                    ids[old] = Some(new_id);
                    old_ids.push(old);
                    depths.push(depth);
                    discovery.writes += 1;
                    discovery.calls += 1;
                    discovery.route_steps += depth as u64;
                    new_id
                };
                row.push(target);
            }
            // Every contiguous row has exactly one observed absent port.
            discovery.reads += 1;
            discovery.calls += 1;
            discovery.route_steps += depth as u64;
            discovery.max_route_len = discovery.max_route_len.max(depth);
            sources.push(row);
        }
        discovery.representative_routes = old_ids.len();
        discovery.pending_routes = repeats.len();
        Self {
            graph: Graph { roots, sources },
            old_ids,
            depths,
            repeats,
            discovery,
        }
    }

    // Enumerate candidate sets explicitly, rather than copying the controller's
    // congruence and cutoff calculations. This is intentionally a small oracle.
    fn active_costs(&self) -> Stats {
        let mut stats = self.discovery;
        let mut candidates: Vec<Vec<usize>> = self
            .repeats
            .iter()
            .map(|r| (0..r.choices).collect())
            .collect();
        for bit in 0..usize::BITS {
            if candidates.iter().all(|c| c.len() == 1) {
                break;
            }
            let marked: BTreeSet<_> = candidates
                .iter()
                .filter(|c| c.len() > 1)
                .flatten()
                .copied()
                .filter(|i| (i >> bit) & 1 == 1)
                .collect();
            stats.resets += 1;
            stats.calls += 1;
            for &i in &marked {
                stats.writes += 1;
                stats.calls += 1;
                stats.route_steps += self.depths[i] as u64;
            }
            for (r, c) in self.repeats.iter().zip(&mut candidates) {
                if c.len() == 1 {
                    continue;
                }
                stats.reads += 1;
                stats.calls += 1;
                stats.route_steps += r.depth as u64;
                let answer = marked.contains(&r.target);
                c.retain(|v| marked.contains(v) == answer);
                assert!(c.contains(&r.target));
            }
        }
        for (r, c) in self.repeats.iter().zip(candidates) {
            assert_eq!(c, vec![r.target]);
        }
        stats
    }

    fn baseline_costs(&self) -> (u64, u64, u64) {
        let mut reads = self.discovery.reads;
        for r in &self.repeats {
            let radius = r.target.max(r.choices - 1 - r.target);
            reads += (usize::BITS - radius.leading_zeros()) as u64;
        }
        let k = self.repeats.iter().map(|r| r.choices).max().unwrap_or(0);
        let writes = self.old_ids.len() as u64 + (0..k).map(|i| i.count_ones() as u64).sum::<u64>();
        let resets = 1 + (usize::BITS - k.saturating_sub(1).leading_zeros()) as u64;
        (reads, writes, resets)
    }
}

struct Lab<'a> {
    input: &'a Graph,
    marks: Vec<bool>,
    trace: Stats,
    fail_call: Option<u64>,
    phase_fault: Option<(u64, u8)>,
}

impl<'a> Lab<'a> {
    fn new(input: &'a Graph) -> Self {
        Self {
            input,
            marks: vec![false; input.sources.len()],
            trace: Stats::default(),
            fail_call: None,
            phase_fault: None,
        }
    }

    fn endpoint(&self, route: &Route) -> Option<usize> {
        let mut vertex = *self.input.roots.get(route.root)?;
        for &port in &route.ports {
            vertex = *self.input.sources[vertex].get(port)?;
        }
        Some(vertex)
    }

    fn record(&mut self, operation: Operation, depth: usize) -> Result<(), &'static str> {
        self.trace.calls += 1;
        self.trace.route_steps += depth as u64;
        self.trace.max_route_len = self.trace.max_route_len.max(depth);
        match operation {
            Operation::Reset => self.trace.resets += 1,
            Operation::Read => self.trace.reads += 1,
            Operation::Write => self.trace.writes += 1,
        }
        if self.fail_call == Some(self.trace.calls) {
            Err("injected transport failure")
        } else {
            Ok(())
        }
    }
}

impl TryProbe for Lab<'_> {
    type Error = &'static str;

    fn reset(&mut self) -> Result<(), Self::Error> {
        self.record(Operation::Reset, 0)?;
        self.marks.fill(false);
        Ok(())
    }

    fn write(&mut self, route: &Route) -> Result<(), Self::Error> {
        self.record(Operation::Write, route.ports.len())?;
        let endpoint = self
            .endpoint(route)
            .expect("controller wrote to an absent route");
        self.marks[endpoint] = true;
        Ok(())
    }

    fn read(&mut self, route: &Route) -> Result<u8, Self::Error> {
        self.record(Operation::Read, route.ports.len())?;
        if let Some((at_read, phase)) = self.phase_fault {
            if self.trace.reads == at_read {
                return Ok(phase);
            }
        }
        Ok(match self.endpoint(route) {
            None => 0,
            Some(v) if self.marks[v] => 3,
            Some(_) => 1,
        })
    }
}

fn assert_trace(stats: Stats, trace: Stats) {
    assert_eq!(stats.reads, trace.reads);
    assert_eq!(stats.writes, trace.writes);
    assert_eq!(stats.resets, trace.resets);
    assert_eq!(stats.calls, trace.calls);
    assert_eq!(stats.route_steps, trace.route_steps);
    assert_eq!(stats.max_route_len, trace.max_route_len);
    assert_eq!(stats.calls, stats.reads + stats.writes + stats.resets);
}

#[derive(Default)]
struct Totals {
    cases: u64,
    full: u64,
    vertices: u64,
    edges: u64,
    reads: u64,
    writes: u64,
    resets: u64,
    route_steps: u64,
    baseline_reads: u64,
    baseline_writes: u64,
    baseline_resets: u64,
    explicit_candidate_cases: u64,
    strict_write_savings: u64,
    strict_reset_savings: u64,
    digest: u32,
}

impl Totals {
    fn feed(&mut self, value: usize) {
        self.digest = (self.digest ^ value as u32).wrapping_mul(16_777_619);
    }

    fn check(&mut self, input: &Graph) -> Reconstruction {
        let oracle = Oracle::new(input);
        let mut lab = Lab::new(input);
        let result = reconstruct_bounded(input.roots.len(), &mut lab, Limits::UNBOUNDED).unwrap();
        assert_eq!(result.graph, oracle.graph);
        assert_trace(result.stats, lab.trace);
        assert_eq!(result.witnesses.len(), oracle.old_ids.len());
        assert_eq!(result.witnesses.is_empty(), oracle.old_ids.is_empty());
        assert!(result.witnesses.route(result.witnesses.len()).is_none());
        let mut seen = BTreeSet::new();
        for (i, &old_id) in oracle.old_ids.iter().enumerate() {
            let witness = result.witnesses.route(i).unwrap();
            assert_eq!(lab.endpoint(&witness), Some(old_id));
            assert_eq!(witness.ports.len(), oracle.depths[i]);
            assert!(seen.insert(old_id));
        }
        let n = result.graph.sources.len();
        let m: usize = result.graph.sources.iter().map(Vec::len).sum();
        assert_eq!(result.stats.representative_routes, n);
        assert_eq!(result.stats.pending_routes, input.roots.len() + m - n);
        if n <= 65 {
            assert_eq!(result.stats, oracle.active_costs());
            self.explicit_candidate_cases += 1;
        }
        let (old_reads, old_writes, old_resets) = oracle.baseline_costs();
        assert_eq!(result.stats.reads, old_reads);
        assert!(result.stats.writes <= old_writes);
        assert!(result.stats.resets <= old_resets);
        self.cases += 1;
        self.full += u64::from(n == input.sources.len());
        self.vertices += n as u64;
        self.edges += m as u64;
        self.reads += result.stats.reads;
        self.writes += result.stats.writes;
        self.resets += result.stats.resets;
        self.route_steps += result.stats.route_steps;
        self.baseline_reads += old_reads;
        self.baseline_writes += old_writes;
        self.baseline_resets += old_resets;
        self.strict_write_savings += u64::from(result.stats.writes < old_writes);
        self.strict_reset_savings += u64::from(result.stats.resets < old_resets);
        self.feed(n);
        self.feed(result.graph.roots.len());
        for &root in &result.graph.roots {
            self.feed(root);
        }
        for row in &result.graph.sources {
            self.feed(row.len());
            for &target in row {
                self.feed(target);
            }
        }
        result
    }
}

fn exact_and_short_limits(input: &Graph) -> u64 {
    let oracle = Oracle::new(input);
    let mut lab = Lab::new(input);
    let result = reconstruct_bounded(input.roots.len(), &mut lab, Limits::UNBOUNDED).unwrap();
    let edges: usize = result.graph.sources.iter().map(Vec::len).sum();
    let limits = Limits {
        max_roots: input.roots.len(),
        max_vertices: result.graph.sources.len(),
        max_edges: edges,
        max_route_len: result.stats.max_route_len,
        max_calls: result.stats.calls,
        max_route_steps: result.stats.route_steps,
    };
    let mut exact_lab = Lab::new(input);
    let exact = reconstruct_bounded(input.roots.len(), &mut exact_lab, limits).unwrap();
    assert_eq!(exact.graph, oracle.graph);
    assert_eq!(exact.stats, result.stats);
    assert_trace(exact.stats, exact_lab.trace);
    let mut cases = 1;
    for (limit, amount) in [
        (Limit::Roots, limits.max_roots as u64),
        (Limit::Vertices, limits.max_vertices as u64),
        (Limit::Edges, limits.max_edges as u64),
        (Limit::RouteLength, limits.max_route_len as u64),
        (Limit::Calls, limits.max_calls),
        (Limit::RouteSteps, limits.max_route_steps),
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
        let mut short_lab = Lab::new(input);
        let failure = reconstruct_bounded(input.roots.len(), &mut short_lab, short).unwrap_err();
        assert_eq!(failure.kind, ErrorKind::LimitExceeded(limit));
        assert_trace(failure.stats, short_lab.trace);
        assert!(failure.stats.calls <= short.max_calls);
        assert!(failure.stats.route_steps <= short.max_route_steps);
        assert!(failure.stats.max_route_len <= short.max_route_len);
        assert!(failure.stats.representative_routes <= short.max_vertices);
        cases += 1;
    }
    cases
}

fn faults() -> u64 {
    let leaf = Graph {
        roots: vec![0],
        sources: vec![vec![]],
    };
    let mut cases = 0;
    for (call, operation) in [
        (1, Operation::Reset),
        (2, Operation::Read),
        (3, Operation::Write),
    ] {
        let mut lab = Lab::new(&leaf);
        lab.fail_call = Some(call);
        let failure = reconstruct_bounded(1, &mut lab, Limits::UNBOUNDED).unwrap_err();
        assert_eq!(
            failure.kind,
            ErrorKind::Probe {
                operation,
                source: "injected transport failure",
            }
        );
        assert_eq!(failure.stats.calls, call);
        assert_trace(failure.stats, lab.trace);
        cases += 1;
    }
    for phase in [2, 3, 4, 255] {
        let mut lab = Lab::new(&leaf);
        lab.phase_fault = Some((1, phase));
        let failure = reconstruct_bounded(1, &mut lab, Limits::UNBOUNDED).unwrap_err();
        assert_eq!(
            failure.kind,
            ErrorKind::UnexpectedPhase {
                stage: Stage::Discovery,
                phase,
            }
        );
        assert_trace(failure.stats, lab.trace);
        cases += 1;
    }
    let aliases = Graph {
        roots: vec![0, 1, 1],
        sources: vec![vec![], vec![]],
    };
    let first_decode_read = Oracle::new(&aliases).discovery.reads + 1;
    for phase in [0, 2, 4, 255] {
        let mut lab = Lab::new(&aliases);
        lab.phase_fault = Some((first_decode_read, phase));
        let failure =
            reconstruct_bounded(aliases.roots.len(), &mut lab, Limits::UNBOUNDED).unwrap_err();
        assert_eq!(
            failure.kind,
            ErrorKind::UnexpectedPhase {
                stage: Stage::Decoding,
                phase,
            }
        );
        assert_trace(failure.stats, lab.trace);
        cases += 1;
    }
    let mut lab = Lab::new(&leaf);
    let failure = reconstruct_bounded(2, &mut lab, Limits::UNBOUNDED).unwrap_err();
    assert_eq!(failure.kind, ErrorKind::MissingRoot(1));
    assert_trace(failure.stats, lab.trace);
    cases += 1;

    // Transport failures in every later position must stop at that exact call.
    // This includes discovery, absent-port checks, and decoding of a cycle.
    let cycle = Graph {
        roots: vec![0, 1, 0],
        sources: vec![vec![1, 0], vec![0]],
    };
    let mut baseline = Lab::new(&cycle);
    let completed =
        reconstruct_bounded(cycle.roots.len(), &mut baseline, Limits::UNBOUNDED).unwrap();
    for call in 1..=completed.stats.calls {
        let mut lab = Lab::new(&cycle);
        lab.fail_call = Some(call);
        let failure =
            reconstruct_bounded(cycle.roots.len(), &mut lab, Limits::UNBOUNDED).unwrap_err();
        assert!(matches!(failure.kind, ErrorKind::Probe { .. }));
        assert_eq!(failure.stats.calls, call);
        assert_trace(failure.stats, lab.trace);
        cases += 1;
    }
    cases
}

// Malformed peers that never return an absent port must still terminate when
// bounded. Their responses are deliberately outside the finite-graph contract.
struct Endless {
    reads: u64,
    fresh: bool,
}

impl TryProbe for Endless {
    type Error = &'static str;
    fn reset(&mut self) -> Result<(), Self::Error> {
        Ok(())
    }
    fn write(&mut self, _: &Route) -> Result<(), Self::Error> {
        Ok(())
    }
    fn read(&mut self, _: &Route) -> Result<u8, Self::Error> {
        self.reads += 1;
        Ok(if self.fresh || self.reads == 1 { 1 } else { 3 })
    }
}

fn endless_limits() -> u64 {
    let mut fresh = Endless {
        reads: 0,
        fresh: true,
    };
    let failure = reconstruct_bounded(
        1,
        &mut fresh,
        Limits {
            max_vertices: 7,
            ..Limits::UNBOUNDED
        },
    )
    .unwrap_err();
    assert_eq!(failure.kind, ErrorKind::LimitExceeded(Limit::Vertices));
    assert_eq!(fresh.reads, 8);
    assert_eq!(failure.stats.representative_routes, 7);
    assert_eq!(failure.stats.writes, 7);
    assert_eq!(failure.stats.calls, 16);
    let mut repeated = Endless {
        reads: 0,
        fresh: false,
    };
    let failure = reconstruct_bounded(
        1,
        &mut repeated,
        Limits {
            max_edges: 5,
            ..Limits::UNBOUNDED
        },
    )
    .unwrap_err();
    assert_eq!(failure.kind, ErrorKind::LimitExceeded(Limit::Edges));
    assert_eq!(repeated.reads, 7);
    assert_eq!(failure.stats.pending_routes, 5);
    assert_eq!(failure.stats.calls, 9);
    2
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
    let early = Graph {
        roots: vec![0, 1, 2, 1],
        sources: vec![vec![]; 3],
    };
    let result = totals.check(&early);
    assert_eq!(
        (result.stats.reads, result.stats.writes, result.stats.resets),
        (8, 4, 2)
    );
    // Every possible repeated target, including incomplete binary intervals.
    for n in [
        1usize, 2, 3, 4, 5, 7, 8, 9, 15, 16, 17, 31, 32, 33, 63, 64, 65,
    ] {
        for target in 0..n {
            let mut roots: Vec<_> = (0..n).collect();
            roots.push(target);
            let result = totals.check(&Graph {
                roots,
                sources: vec![vec![]; n],
            });
            if n.is_power_of_two() {
                assert_eq!(result.stats.writes, (2 * n - 1) as u64);
            }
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
    let deep_n = 4_096;
    let deep = Graph {
        roots: vec![0],
        sources: (0..deep_n).map(|i| vec![(i + 1) % deep_n]).collect(),
    };
    let deep_result = totals.check(&deep);
    assert_eq!(deep_result.stats.representative_routes, deep_n);
    assert_eq!(deep_result.stats.pending_routes, 1);
    assert_eq!(deep_result.stats.max_route_len, deep_n);
    assert_eq!(deep_result.stats.writes, (2 * deep_n - 1) as u64);
    assert_eq!(deep_result.stats.reads, (2 * deep_n + 1 + 12) as u64);
    assert_eq!(deep_result.stats.resets, 13);
    let leaf = Graph {
        roots: vec![0],
        sources: vec![vec![]],
    };
    let limits = [&empty, &leaf, &early, &shared]
        .iter()
        .map(|input| exact_and_short_limits(input))
        .sum::<u64>()
        + endless_limits();
    let faults = faults();
    let (adversarial_cases, adversarial_accepted) = adversary::run();
    println!(
        concat!(
            "{{\"status\":\"PASS_EXACT\",\"exhaustive\":{},\"cases\":{},\"full\":{},",
            "\"vertices\":{},\"edges\":{},\"reads\":{},\"writes\":{},\"resets\":{},",
            "\"route_steps\":{},\"baseline_reads\":{},\"baseline_writes\":{},",
            "\"baseline_resets\":{},\"explicit_candidate_cases\":{},",
            "\"strict_write_savings\":{},\"strict_reset_savings\":{},",
            "\"limit_checks\":{},\"fault_checks\":{},\"deep_vertices\":{},",
            "\"deep_reads\":{},\"deep_writes\":{},\"deep_resets\":{},",
            "\"adversarial_cases\":{},\"adversarial_accepted\":{},\"digest\":{}}}"
        ),
        exhaustive,
        totals.cases,
        totals.full,
        totals.vertices,
        totals.edges,
        totals.reads,
        totals.writes,
        totals.resets,
        totals.route_steps,
        totals.baseline_reads,
        totals.baseline_writes,
        totals.baseline_resets,
        totals.explicit_candidate_cases,
        totals.strict_write_savings,
        totals.strict_reset_savings,
        limits,
        faults,
        deep_n,
        deep_result.stats.reads,
        deep_result.stats.writes,
        deep_result.stats.resets,
        adversarial_cases,
        adversarial_accepted,
        totals.digest,
    );
}
