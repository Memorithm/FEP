//! Compare terminal marking with an independent BFS and class-count oracle.
//! rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_terminal_marks.rs -o verify

#[path = "../../research/reconstruction/graphes/probe.rs"]
#[allow(dead_code)]
mod probe;

use probe::{
    reconstruct_bounded, reconstruct_with_policies, reconstruct_with_reset_policy, ErrorKind,
    Failure, Graph, Limit, Limits, MarkPolicy, Operation, PreparationStats, Reconstruction,
    ResetPolicy, Route, Stage, Stats, TryProbe,
};
use std::collections::{BTreeMap, BTreeSet};

const POLICIES: [ResetPolicy; 3] = [
    ResetPolicy::EveryPass,
    ResetPolicy::WhenNeeded,
    ResetPolicy::ByClass,
];
const MARKS: [MarkPolicy; 2] = [MarkPolicy::HighBit, MarkPolicy::ShorterTerminal];
type RouteKey = (usize, Vec<usize>);

#[derive(Clone, Copy)]
enum Anchor {
    Root(usize),
    Edge(usize, usize),
}

#[derive(Clone, Copy)]
struct Repeat {
    target: usize,
    choices: usize,
    anchor: Anchor,
    depth: usize,
}

// The hidden graph supplies the canonical BFS numbering and the discovery-time
// candidate counts. Neither phase marks nor the controller's data are used.
struct Oracle {
    graph: Graph,
    original: Vec<usize>,
    ids: Vec<Option<usize>>,
    depths: Vec<usize>,
    anchors: Vec<Anchor>,
    repeats: Vec<Repeat>,
    discovery: Stats,
}

struct Expected {
    stats: [Stats; 3],
    // Each entry replaces the write to its first ID by a write to its second.
    inversions: BTreeMap<(usize, usize), u64>,
    saved_steps: u64,
    terminal_classes: u64,
    tied_terminal_classes: u64,
    inverted_reads: u64,
    inverted_read_routes: BTreeMap<RouteKey, u64>,
}

impl Oracle {
    fn new(input: &Graph) -> Self {
        let mut oracle = Self {
            graph: Graph {
                roots: vec![],
                sources: vec![],
            },
            original: vec![],
            ids: vec![None; input.sources.len()],
            depths: vec![],
            anchors: vec![],
            repeats: vec![],
            discovery: Stats {
                resets: 1,
                calls: 1,
                ..Stats::default()
            },
        };
        for (root, &old) in input.roots.iter().enumerate() {
            let id = oracle.observe(old, Anchor::Root(root));
            oracle.graph.roots.push(id);
        }
        while oracle.graph.sources.len() < oracle.original.len() {
            let parent = oracle.graph.sources.len();
            let mut row = vec![];
            for (port, &old) in input.sources[oracle.original[parent]].iter().enumerate() {
                row.push(oracle.observe(old, Anchor::Edge(parent, port)));
            }
            // Contiguous ports have exactly one absent sentinel per vertex.
            let depth = oracle.depths[parent] + 1;
            oracle.discovery.reads += 1;
            oracle.discovery.calls += 1;
            oracle.discovery.route_steps += depth as u64;
            oracle.discovery.max_route_len = oracle.discovery.max_route_len.max(depth);
            oracle.graph.sources.push(row);
        }
        oracle.discovery.representative_routes = oracle.original.len();
        oracle.discovery.pending_routes = oracle.repeats.len();
        assert!(oracle.depths.windows(2).all(|d| d[0] <= d[1]));
        oracle
    }

    fn observe(&mut self, old: usize, anchor: Anchor) -> usize {
        let depth = match anchor {
            Anchor::Root(_) => 0,
            Anchor::Edge(parent, _) => self.depths[parent] + 1,
        };
        self.discovery.reads += 1;
        self.discovery.calls += 1;
        self.discovery.route_steps += depth as u64;
        self.discovery.max_route_len = self.discovery.max_route_len.max(depth);
        if let Some(target) = self.ids[old] {
            self.repeats.push(Repeat {
                target,
                choices: self.original.len(),
                anchor,
                depth,
            });
            target
        } else {
            let id = self.original.len();
            self.ids[old] = Some(id);
            self.original.push(old);
            self.depths.push(depth);
            self.anchors.push(anchor);
            self.discovery.writes += 1;
            self.discovery.calls += 1;
            self.discovery.route_steps += depth as u64;
            id
        }
    }

    fn route(&self, mut anchor: Anchor) -> Route {
        let mut ports = vec![];
        loop {
            match anchor {
                Anchor::Root(root) => {
                    ports.reverse();
                    return Route { root, ports };
                }
                Anchor::Edge(parent, port) => {
                    ports.push(port);
                    anchor = self.anchors[parent];
                }
            }
        }
    }

    // The full set of visited classes is derived from the hidden targets.
    // This computation has no ready/marked queues and makes no phase queries.
    fn expected(&self, capture: bool) -> Expected {
        let mut classes: BTreeMap<(usize, usize), usize> = BTreeMap::new();
        let mut stats = self.discovery;
        let mut lengths = vec![];
        for repeat in &self.repeats {
            let radius = repeat.target.max(repeat.choices - 1 - repeat.target);
            let length = usize::BITS - radius.leading_zeros();
            lengths.push(length);
            for bit in 0..length {
                let stride = 1usize << bit;
                let prefix = repeat.target % stride;
                assert!(stride < repeat.choices - prefix);
                classes
                    .entry((stride, prefix))
                    .and_modify(|cutoff| *cutoff = (*cutoff).max(repeat.choices))
                    .or_insert(repeat.choices);
                stats.reads += 1;
                stats.route_steps += repeat.depth as u64;
            }
        }

        let mut inversions = BTreeMap::new();
        let mut saved_steps = 0;
        let mut terminal_classes = 0;
        let mut tied_terminal_classes = 0;
        for (&(stride, prefix), &cutoff) in &classes {
            let candidates = 1 + (cutoff - 1 - prefix) / stride;
            assert!(candidates >= 2);
            // The high-bit mask is the odd-positioned half of this progression.
            for position in (1..candidates).step_by(2) {
                let vertex = prefix + position * stride;
                stats.writes += 1;
                stats.route_steps += self.depths[vertex] as u64;
            }
            if candidates == 2 {
                terminal_classes += 1;
                let upper = prefix + stride;
                assert!(self.depths[prefix] <= self.depths[upper]);
                if self.depths[prefix] == self.depths[upper] {
                    tied_terminal_classes += 1;
                } else {
                    assert!(inversions.insert((upper, prefix), 1).is_none());
                    saved_steps += (self.depths[upper] - self.depths[prefix]) as u64;
                }
            }
        }

        let mut inverted_reads = 0;
        let mut inverted_read_routes = BTreeMap::new();
        for (repeat, &length) in self.repeats.iter().zip(&lengths) {
            for bit in 0..length {
                let stride = 1usize << bit;
                let prefix = repeat.target % stride;
                if inversions.contains_key(&(prefix + stride, prefix)) {
                    inverted_reads += 1;
                    if capture {
                        let route = self.route(repeat.anchor);
                        *inverted_read_routes
                            .entry((route.root, route.ports))
                            .or_default() += 1;
                    }
                }
            }
        }

        let rounds = lengths.iter().copied().max().unwrap_or(0);
        let every = 1 + u64::from(rounds);
        let mut needed = 1 + u64::from(rounds > 0);
        for bit in 1..rounds {
            if self
                .repeats
                .iter()
                .zip(&lengths)
                .any(|(r, &length)| length > bit && (r.target >> (bit - 1)) & 1 == 1)
            {
                needed += 1;
            }
        }
        let class_resets = if rounds == 0 {
            1
        } else {
            let longest = self
                .repeats
                .iter()
                .zip(&lengths)
                .filter(|(_, length)| **length != 0)
                .map(|(r, &length)| (r.target % (1usize << (length - 1))).count_ones())
                .max()
                .unwrap();
            2 + u64::from(longest)
        };
        let stats = [every, needed, class_resets].map(|resets| Stats {
            resets,
            calls: stats.reads + stats.writes + resets,
            ..stats
        });
        Expected {
            stats,
            inversions,
            saved_steps,
            terminal_classes,
            tied_terminal_classes,
            inverted_reads,
            inverted_read_routes,
        }
    }
}

#[derive(Clone, Debug, PartialEq, Eq)]
struct Call {
    operation: Operation,
    route: Option<Route>,
    response: Option<u8>,
}

#[derive(Clone, Copy, Default)]
struct Faults {
    call: Option<u64>,
    phase: Option<(u64, u8)>,
}

struct Lab<'a> {
    graph: &'a Graph,
    marks: Vec<bool>,
    stats: Stats,
    preparation: PreparationStats,
    // Vector LCP is independent of the controller's structural Access cache.
    last: Option<Route>,
    capture: bool,
    calls: Vec<Call>,
    writes_by_vertex: Vec<u64>,
    faults: Faults,
}

impl<'a> Lab<'a> {
    fn new(graph: &'a Graph, capture: bool, faults: Faults) -> Self {
        Self {
            graph,
            marks: vec![false; graph.sources.len()],
            stats: Stats::default(),
            preparation: PreparationStats::default(),
            last: None,
            capture,
            calls: vec![],
            writes_by_vertex: vec![0; graph.sources.len()],
            faults,
        }
    }

    fn next_run(&mut self, faults: Faults) {
        let marks = std::mem::take(&mut self.marks);
        *self = Self::new(self.graph, self.capture, faults);
        self.marks = marks;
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
            let mut common = 0;
            if let Some(previous) = &self.last {
                if previous.root == route.root {
                    common = previous
                        .ports
                        .iter()
                        .zip(&route.ports)
                        .take_while(|(a, b)| a == b)
                        .count();
                    self.preparation.unchanged_routes += u64::from(previous.ports == route.ports);
                }
            }
            let depth = route.ports.len();
            self.stats.route_steps += depth as u64;
            self.stats.max_route_len = self.stats.max_route_len.max(depth);
            self.preparation.rebuilt_ports += (depth - common) as u64;
            self.preparation.reused_ports += common as u64;
            self.preparation.max_cached_nodes = self.preparation.max_cached_nodes.max(depth + 1);
            self.last = Some(route.clone());
        }
        if self.capture {
            self.calls.push(Call {
                operation,
                route: route.cloned(),
                response: None,
            });
        }
        if self.faults.call == Some(self.stats.calls) {
            Err(self.stats.calls)
        } else {
            Ok(())
        }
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
        let vertex = self.endpoint(route).expect("write to an absent route");
        assert!(!self.marks[vertex], "write to an already marked vertex");
        self.marks[vertex] = true;
        self.writes_by_vertex[vertex] += 1;
        Ok(())
    }

    fn read(&mut self, route: &Route) -> Result<u8, Self::Error> {
        self.attempt(Operation::Read, Some(route))?;
        let phase = match self.faults.phase {
            Some((read, phase)) if self.stats.reads == read => phase,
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

fn assert_observed(stats: Stats, preparation: PreparationStats, lab: &Lab<'_>) {
    assert_eq!(stats.reads, lab.stats.reads);
    assert_eq!(stats.writes, lab.stats.writes);
    assert_eq!(stats.resets, lab.stats.resets);
    assert_eq!(stats.calls, lab.stats.calls);
    assert_eq!(stats.route_steps, lab.stats.route_steps);
    assert_eq!(stats.max_route_len, lab.stats.max_route_len);
    assert_eq!(stats.calls, stats.reads + stats.writes + stats.resets);
    assert_eq!(preparation, lab.preparation);
    assert_eq!(
        preparation.rebuilt_ports + preparation.reused_ports,
        stats.route_steps
    );
}

fn run<'a>(
    input: &'a Graph,
    root_count: usize,
    reset: ResetPolicy,
    mark: MarkPolicy,
    limits: Limits,
    capture: bool,
    faults: Faults,
) -> (Result<Reconstruction, Failure<u64>>, Lab<'a>) {
    let mut lab = Lab::new(input, capture, faults);
    let result = reconstruct_with_policies(root_count, &mut lab, limits, reset, mark);
    let (stats, preparation) = match &result {
        Ok(value) => (value.stats, value.preparation),
        Err(value) => (value.stats, value.preparation),
    };
    assert_observed(stats, preparation, &lab);
    (result, lab)
}

fn baseline(input: &Graph, reset: ResetPolicy, mark: MarkPolicy) -> (Reconstruction, Lab<'_>) {
    let (result, lab) = run(
        input,
        input.roots.len(),
        reset,
        mark,
        Limits::UNBOUNDED,
        true,
        Faults::default(),
    );
    (result.unwrap(), lab)
}

fn compare_traces(old: &Lab<'_>, new: &Lab<'_>, oracle: &Oracle, expected: &Expected) {
    assert!(old.capture && new.capture);
    assert_eq!(old.calls.len(), new.calls.len());
    let mut inversions = BTreeMap::new();
    let mut inverted_reads = BTreeMap::new();
    let mut old_steps = 0;
    let mut new_steps = 0;
    for (a, b) in old.calls.iter().zip(&new.calls) {
        assert_eq!(a.operation, b.operation);
        old_steps += a.route.as_ref().map_or(0, |r| r.ports.len());
        new_steps += b.route.as_ref().map_or(0, |r| r.ports.len());
        assert!(new_steps <= old_steps);
        match a.operation {
            Operation::Reset => assert_eq!(a, b),
            Operation::Read => {
                assert_eq!(a.route, b.route);
                if a.response != b.response {
                    assert!(matches!(
                        (a.response, b.response),
                        (Some(1), Some(3)) | (Some(3), Some(1))
                    ));
                    let route = a.route.as_ref().unwrap();
                    *inverted_reads
                        .entry((route.root, route.ports.clone()))
                        .or_default() += 1;
                }
            }
            Operation::Write => {
                assert_eq!(a.response, b.response);
                if a.route != b.route {
                    let before = a.route.as_ref().unwrap();
                    let after = b.route.as_ref().unwrap();
                    assert!(after.ports.len() < before.ports.len());
                    let high = oracle.ids[old.endpoint(before).unwrap()].unwrap();
                    let low = oracle.ids[new.endpoint(after).unwrap()].unwrap();
                    assert_eq!(*before, oracle.route(oracle.anchors[high]));
                    assert_eq!(*after, oracle.route(oracle.anchors[low]));
                    *inversions.entry((high, low)).or_default() += 1;
                }
            }
        }
    }
    assert_eq!(inversions, expected.inversions);
    assert_eq!(inverted_reads, expected.inverted_read_routes);
}

#[derive(Default)]
struct PolicyTotals {
    runs: u64,
    exact_trace_runs: u64,
    reads: u64,
    writes: u64,
    resets: u64,
    calls: u64,
    high_bit_route_steps: u64,
    shorter_route_steps: u64,
    high_bit_rebuilt_ports: u64,
    shorter_rebuilt_ports: u64,
    high_bit_reused_ports: u64,
    shorter_reused_ports: u64,
    preparation_increased_cases: u64,
}

impl PolicyTotals {
    fn add(&mut self, old: &Reconstruction, new: &Reconstruction, capture: bool) {
        self.runs += 1;
        self.exact_trace_runs += u64::from(capture);
        self.reads += new.stats.reads;
        self.writes += new.stats.writes;
        self.resets += new.stats.resets;
        self.calls += new.stats.calls;
        self.high_bit_route_steps += old.stats.route_steps;
        self.shorter_route_steps += new.stats.route_steps;
        self.high_bit_rebuilt_ports += old.preparation.rebuilt_ports;
        self.shorter_rebuilt_ports += new.preparation.rebuilt_ports;
        self.high_bit_reused_ports += old.preparation.reused_ports;
        self.shorter_reused_ports += new.preparation.reused_ports;
        self.preparation_increased_cases +=
            u64::from(new.preparation.rebuilt_ports > old.preparation.rebuilt_ports);
    }

    fn json(&self) -> String {
        format!(
            concat!(
                "{{\"runs\":{},\"exact_trace_runs\":{},\"reads\":{},\"writes\":{},",
                "\"resets\":{},\"calls\":{},\"high_bit_route_steps\":{},",
                "\"shorter_route_steps\":{},\"saved_route_steps\":{},",
                "\"high_bit_rebuilt_ports\":{},\"shorter_rebuilt_ports\":{},",
                "\"high_bit_reused_ports\":{},\"shorter_reused_ports\":{},",
                "\"preparation_increased_cases\":{}}}"
            ),
            self.runs,
            self.exact_trace_runs,
            self.reads,
            self.writes,
            self.resets,
            self.calls,
            self.high_bit_route_steps,
            self.shorter_route_steps,
            self.high_bit_route_steps - self.shorter_route_steps,
            self.high_bit_rebuilt_ports,
            self.shorter_rebuilt_ports,
            self.high_bit_reused_ports,
            self.shorter_reused_ports,
            self.preparation_increased_cases
        )
    }
}

#[derive(Default)]
struct Totals {
    cases: u64,
    full: u64,
    vertices: u64,
    edges: u64,
    terminal_classes: u64,
    tied_terminal_classes: u64,
    inverted_classes: u64,
    inverted_reads: u64,
    saved_route_steps: u64,
    strict_savings_cases: u64,
    policies: [PolicyTotals; 3],
    digest: u32,
}

impl Totals {
    fn feed(&mut self, value: u64) {
        for part in [value as u32, (value >> 32) as u32] {
            self.digest = (self.digest ^ part).wrapping_mul(16_777_619);
        }
    }

    fn check(&mut self, input: &Graph) -> [(Stats, Stats); 3] {
        let oracle = Oracle::new(input);
        let capture = oracle.original.len() <= 65;
        let expected = oracle.expected(capture);
        let n = oracle.original.len() as u64;
        assert!(expected.saved_steps <= n * n / 4);
        let mut outputs = [(Stats::default(), Stats::default()); 3];
        for (index, reset) in POLICIES.into_iter().enumerate() {
            let (old, old_lab) = run(
                input,
                input.roots.len(),
                reset,
                MarkPolicy::HighBit,
                Limits::UNBOUNDED,
                capture,
                Faults::default(),
            );
            let (new, new_lab) = run(
                input,
                input.roots.len(),
                reset,
                MarkPolicy::ShorterTerminal,
                Limits::UNBOUNDED,
                capture,
                Faults::default(),
            );
            let old = old.unwrap();
            let new = new.unwrap();
            assert_eq!(old.graph, oracle.graph);
            assert_eq!(new.graph, oracle.graph);
            assert_eq!(old.stats, expected.stats[index]);
            assert_eq!(
                new.stats,
                Stats {
                    route_steps: expected.stats[index].route_steps - expected.saved_steps,
                    ..expected.stats[index]
                }
            );
            assert_eq!(old.witnesses.len(), oracle.original.len());
            assert_eq!(new.witnesses.len(), oracle.original.len());
            assert_eq!(new.witnesses.is_empty(), oracle.original.is_empty());
            assert!(new.witnesses.route(new.witnesses.len()).is_none());
            for vertex in 0..oracle.original.len() {
                let route = oracle.route(oracle.anchors[vertex]);
                assert_eq!(old.witnesses.route(vertex).unwrap(), route);
                assert_eq!(new.witnesses.route(vertex).unwrap(), route);
                assert_eq!(new_lab.endpoint(&route), Some(oracle.original[vertex]));
            }
            let mut writes = old_lab.writes_by_vertex.clone();
            for (&(high, low), &count) in &expected.inversions {
                writes[oracle.original[high]] -= count;
                writes[oracle.original[low]] += count;
            }
            assert_eq!(new_lab.writes_by_vertex, writes);
            if capture {
                compare_traces(&old_lab, &new_lab, &oracle, &expected);
            } else {
                assert!(old_lab.calls.is_empty() && new_lab.calls.is_empty());
            }
            self.policies[index].add(&old, &new, capture);
            outputs[index] = (old.stats, new.stats);
        }
        self.cases += 1;
        self.full += u64::from(oracle.original.len() == input.sources.len());
        self.vertices += oracle.original.len() as u64;
        self.edges += oracle
            .graph
            .sources
            .iter()
            .map(|r| r.len() as u64)
            .sum::<u64>();
        self.terminal_classes += expected.terminal_classes;
        self.tied_terminal_classes += expected.tied_terminal_classes;
        self.inverted_classes += expected.inversions.values().sum::<u64>();
        self.inverted_reads += expected.inverted_reads;
        self.saved_route_steps += expected.saved_steps;
        self.strict_savings_cases += u64::from(expected.saved_steps > 0);
        self.feed(oracle.original.len() as u64);
        self.feed(oracle.graph.roots.len() as u64);
        for root in &oracle.graph.roots {
            self.feed(*root as u64);
        }
        for row in &oracle.graph.sources {
            self.feed(row.len() as u64);
            for target in row {
                self.feed(*target as u64);
            }
        }
        self.feed(expected.saved_steps);
        outputs
    }
}

fn budget_checks(input: &Graph, reset: ResetPolicy, mark: MarkPolicy) -> u64 {
    let (result, reference) = baseline(input, reset, mark);
    let exact = Limits {
        max_roots: input.roots.len(),
        max_vertices: result.witnesses.len(),
        max_edges: result.graph.sources.iter().map(Vec::len).sum(),
        max_route_len: result.stats.max_route_len,
        max_calls: result.stats.calls,
        max_route_steps: result.stats.route_steps,
    };
    let (bounded, lab) = run(
        input,
        input.roots.len(),
        reset,
        mark,
        exact,
        true,
        Faults::default(),
    );
    let bounded = bounded.unwrap();
    assert_eq!(bounded.graph, result.graph);
    assert_eq!(bounded.stats, result.stats);
    assert_eq!(lab.calls, reference.calls);
    let mut checks = 1;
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
        let (failed, lab) = run(
            input,
            input.roots.len(),
            reset,
            mark,
            short,
            true,
            Faults::default(),
        );
        let failure = failed.unwrap_err();
        assert_eq!(failure.kind, ErrorKind::LimitExceeded(limit));
        assert_eq!(lab.calls, reference.calls[..lab.calls.len()]);
        assert!(failure.stats.calls <= short.max_calls);
        assert!(failure.stats.route_steps <= short.max_route_steps);
        assert!(failure.stats.max_route_len <= short.max_route_len);
        assert!(failure.stats.representative_routes <= short.max_vertices);
        checks += 1;
    }
    checks
}

fn prefix_budget_checks(input: &Graph, reset: ResetPolicy, mark: MarkPolicy) -> u64 {
    let (result, reference) = baseline(input, reset, mark);
    let mut checks = 0;
    for max_calls in 0..result.stats.calls {
        let (failed, lab) = run(
            input,
            input.roots.len(),
            reset,
            mark,
            Limits {
                max_calls,
                ..Limits::UNBOUNDED
            },
            true,
            Faults::default(),
        );
        assert_eq!(
            failed.unwrap_err().kind,
            ErrorKind::LimitExceeded(Limit::Calls)
        );
        assert_eq!(lab.stats.calls, max_calls);
        assert_eq!(lab.calls, reference.calls[..max_calls as usize]);
        checks += 1;
    }
    let mut steps = 0;
    let mut cuts = BTreeSet::new();
    for call in &reference.calls {
        steps += call.route.as_ref().map_or(0, |r| r.ports.len() as u64);
        if steps > 0 {
            cuts.insert(steps - 1);
        }
    }
    for max_route_steps in cuts {
        let (failed, lab) = run(
            input,
            input.roots.len(),
            reset,
            mark,
            Limits {
                max_route_steps,
                ..Limits::UNBOUNDED
            },
            true,
            Faults::default(),
        );
        assert_eq!(
            failed.unwrap_err().kind,
            ErrorKind::LimitExceeded(Limit::RouteSteps)
        );
        assert!(lab.stats.route_steps <= max_route_steps);
        assert_eq!(lab.calls, reference.calls[..lab.calls.len()]);
        let next_depth = reference.calls[lab.calls.len()]
            .route
            .as_ref()
            .unwrap()
            .ports
            .len() as u64;
        assert!(lab.stats.route_steps + next_depth > max_route_steps);
        checks += 1;
    }
    checks
}

fn saved_budget_checks(input: &Graph, reset: ResetPolicy) -> u64 {
    let (new, reference) = baseline(input, reset, MarkPolicy::ShorterTerminal);
    let limits = Limits {
        max_route_steps: new.stats.route_steps,
        ..Limits::UNBOUNDED
    };
    let (bounded, lab) = run(
        input,
        input.roots.len(),
        reset,
        MarkPolicy::ShorterTerminal,
        limits,
        true,
        Faults::default(),
    );
    assert_eq!(bounded.unwrap().graph, new.graph);
    assert_eq!(lab.calls, reference.calls);
    let (old, _) = run(
        input,
        input.roots.len(),
        reset,
        MarkPolicy::HighBit,
        limits,
        true,
        Faults::default(),
    );
    assert_eq!(
        old.unwrap_err().kind,
        ErrorKind::LimitExceeded(Limit::RouteSteps)
    );
    1
}

fn transport_faults(input: &Graph, reset: ResetPolicy, mark: MarkPolicy) -> u64 {
    let (result, reference) = baseline(input, reset, mark);
    for number in 1..=result.stats.calls {
        let (failed, lab) = run(
            input,
            input.roots.len(),
            reset,
            mark,
            Limits::UNBOUNDED,
            true,
            Faults {
                call: Some(number),
                ..Faults::default()
            },
        );
        let index = number as usize - 1;
        let failure = failed.unwrap_err();
        assert_eq!(
            failure.kind,
            ErrorKind::Probe {
                operation: reference.calls[index].operation,
                source: number,
            }
        );
        assert_eq!(failure.stats.calls, number);
        assert_eq!(lab.calls[..index], reference.calls[..index]);
        let mut expected = reference.calls[index].clone();
        expected.response = None;
        assert_eq!(lab.calls[index], expected);
    }
    result.stats.calls
}

fn phase_checks(input: &Graph, reset: ResetPolicy, mark: MarkPolicy) -> u64 {
    let oracle = Oracle::new(input);
    let (result, reference) = baseline(input, reset, mark);
    let mut checks = 0;
    for read in 1..=result.stats.reads {
        let stage = if read <= oracle.discovery.reads {
            Stage::Discovery
        } else {
            Stage::Decoding
        };
        let invalid: &[u8] = if stage == Stage::Decoding {
            &[0, 2, 4, 255]
        } else {
            &[2, 4, 255]
        };
        for &phase in invalid {
            let (failed, lab) = run(
                input,
                input.roots.len(),
                reset,
                mark,
                Limits::UNBOUNDED,
                true,
                Faults {
                    phase: Some((read, phase)),
                    ..Faults::default()
                },
            );
            assert_eq!(
                failed.unwrap_err().kind,
                ErrorKind::UnexpectedPhase { stage, phase }
            );
            assert_eq!(lab.stats.reads, read);
            let last = lab.calls.len() - 1;
            assert_eq!(lab.calls[..last], reference.calls[..last]);
            let mut expected = reference.calls[last].clone();
            expected.response = Some(phase);
            assert_eq!(lab.calls[last], expected);
            checks += 1;
        }
    }
    let (failed, _) = run(
        input,
        input.roots.len(),
        reset,
        mark,
        Limits::UNBOUNDED,
        true,
        Faults {
            phase: Some((1, 3)),
            ..Faults::default()
        },
    );
    assert_eq!(
        failed.unwrap_err().kind,
        ErrorKind::UnexpectedPhase {
            stage: Stage::Discovery,
            phase: 3
        }
    );
    let (failed, _) = run(
        input,
        input.roots.len() + 1,
        reset,
        mark,
        Limits::UNBOUNDED,
        true,
        Faults::default(),
    );
    assert_eq!(
        failed.unwrap_err().kind,
        ErrorKind::MissingRoot(input.roots.len())
    );
    checks + 2
}

fn repeat_checks(input: &Graph, reset: ResetPolicy) -> u64 {
    let (reference, expected) = baseline(input, reset, MarkPolicy::ShorterTerminal);
    let mut lab = Lab::new(input, true, Faults::default());
    for _ in 0..2 {
        lab.next_run(Faults::default());
        let result = reconstruct_with_policies(
            input.roots.len(),
            &mut lab,
            Limits::UNBOUNDED,
            reset,
            MarkPolicy::ShorterTerminal,
        )
        .unwrap();
        assert_observed(result.stats, result.preparation, &lab);
        assert_eq!(result.graph, reference.graph);
        assert_eq!(result.stats, reference.stats);
        assert_eq!(result.preparation, reference.preparation);
        assert_eq!(lab.calls, expected.calls);
    }
    lab.next_run(Faults {
        call: Some(reference.stats.calls - 1),
        ..Faults::default()
    });
    let failed = reconstruct_with_policies(
        input.roots.len(),
        &mut lab,
        Limits::UNBOUNDED,
        reset,
        MarkPolicy::ShorterTerminal,
    )
    .unwrap_err();
    assert_observed(failed.stats, failed.preparation, &lab);
    lab.next_run(Faults::default());
    let recovered = reconstruct_with_policies(
        input.roots.len(),
        &mut lab,
        Limits::UNBOUNDED,
        reset,
        MarkPolicy::ShorterTerminal,
    )
    .unwrap();
    assert_eq!(recovered.graph, reference.graph);
    assert_eq!(recovered.stats, reference.stats);
    assert_eq!(recovered.preparation, reference.preparation);
    assert_eq!(lab.calls, expected.calls);
    3
}

fn legacy_api_checks(input: &Graph) -> u64 {
    for reset in POLICIES {
        let (reference, expected) = baseline(input, reset, MarkPolicy::HighBit);
        let mut lab = Lab::new(input, true, Faults::default());
        let result =
            reconstruct_with_reset_policy(input.roots.len(), &mut lab, Limits::UNBOUNDED, reset)
                .unwrap();
        assert_eq!(result.graph, reference.graph);
        assert_eq!(result.stats, reference.stats);
        assert_eq!(result.preparation, reference.preparation);
        assert_eq!(lab.calls, expected.calls);
    }
    let (reference, expected) = baseline(input, ResetPolicy::EveryPass, MarkPolicy::HighBit);
    let mut lab = Lab::new(input, true, Faults::default());
    let result = reconstruct_bounded(input.roots.len(), &mut lab, Limits::UNBOUNDED).unwrap();
    assert_eq!(result.graph, reference.graph);
    assert_eq!(result.stats, reference.stats);
    assert_eq!(result.preparation, reference.preparation);
    assert_eq!(lab.calls, expected.calls);
    4
}

fn leaves(n: usize, roots: Vec<usize>) -> Graph {
    Graph {
        roots,
        sources: vec![vec![]; n],
    }
}

fn chain(n: usize, last: Vec<usize>) -> Graph {
    assert!(n > 0 && last.iter().all(|&target| target < n));
    let mut sources: Vec<_> = (0..n - 1).map(|i| vec![i + 1]).collect();
    sources.push(last);
    Graph {
        roots: vec![0],
        sources,
    }
}

fn star(n: usize) -> Graph {
    let mut graph = leaves(n, vec![0]);
    graph.sources[0] = (1..n).collect();
    for row in graph.sources.iter_mut().skip(1) {
        *row = vec![0, 1];
    }
    graph
}

fn varying_chain(n: usize) -> Graph {
    let sources = (0..n)
        .map(|i| {
            let next = if i + 1 < n { i + 1 } else { 0 };
            vec![next, i, 0, next]
        })
        .collect();
    Graph {
        roots: vec![0, 0],
        sources,
    }
}

fn alternating(n: usize) -> Graph {
    let mut sources = vec![vec![]; 2 * n];
    for branch in 0..2 {
        for i in 0..n - 1 {
            sources[branch * n + i] = vec![branch * n + i + 1];
        }
        sources[(branch + 1) * n - 1] = vec![0, n, 2 * n - 1];
    }
    Graph {
        roots: vec![0, n, 0, n],
        sources,
    }
}

// SplitMix64 is a reproducible fixture generator, not a population model.
fn random_next(state: &mut u64) -> u64 {
    *state = state.wrapping_add(0x9e3779b97f4a7c15);
    let mut value = *state;
    value = (value ^ (value >> 30)).wrapping_mul(0xbf58476d1ce4e5b9);
    value = (value ^ (value >> 27)).wrapping_mul(0x94d049bb133111eb);
    value ^ (value >> 31)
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

    let empty = leaves(0, vec![]);
    totals.check(&empty);
    totals.check(&Graph {
        roots: vec![],
        sources: vec![vec![0]],
    });
    let leaf = leaves(1, vec![0]);
    totals.check(&leaf);
    let aliases = leaves(1, vec![0, 0, 0, 0]);
    totals.check(&aliases);
    let shared = Graph {
        roots: vec![2, 0, 2],
        sources: vec![vec![2], vec![], vec![2, 1, 1, 0, 1], vec![3]],
    };
    totals.check(&shared);
    let varying = varying_chain(7);
    totals.check(&varying);
    let multi_root = alternating(7);
    totals.check(&multi_root);
    let all_targets = chain(8, (0..8).collect());
    totals.check(&all_targets);
    let equal_depths = leaves(8, (0..8).chain([0, 3, 5, 1]).collect());
    for (old, new) in totals.check(&equal_depths) {
        assert_eq!(old, new);
    }
    let targeted_cases = totals.cases - exhaustive;

    let family_start = totals.cases;
    for n in [2usize, 3, 4, 5, 7, 8, 9, 15, 16, 17, 31, 32, 33, 63, 64, 65] {
        for target in 0..n {
            totals.check(&chain(n, vec![target]));
        }
        totals.check(&chain(n, vec![]));
        totals.check(&star(n));
        totals.check(&varying_chain(n));
        totals.check(&leaves(n, (0..n).chain(0..n).collect()));
        let outputs = totals.check(&chain(n, (0..n).collect()));
        if n.is_power_of_two() {
            let n = n as u64;
            let h = n.ilog2() as u64;
            let before = ((5 * h + 11) * n * n - (h + 3) * n) / 4;
            for (old, new) in outputs {
                assert_eq!(old.route_steps, before);
                assert_eq!(old.route_steps - new.route_steps, n * n / 4);
            }
        }
    }
    for n in [1, 2, 4, 8, 16, 32] {
        totals.check(&alternating(n));
    }
    let family_cases = totals.cases - family_start;

    let random_start = totals.cases;
    let mut seed = 0x54f0_39db_772c_18a9;
    for n in [5, 7, 13, 31, 65] {
        for _ in 0..32 {
            let sources = (0..n)
                .map(|_| {
                    let degree = random_next(&mut seed) as usize % 5;
                    (0..degree)
                        .map(|_| random_next(&mut seed) as usize % n)
                        .collect()
                })
                .collect();
            totals.check(&Graph {
                roots: vec![0, n / 2, 0],
                sources,
            });
        }
    }
    let random_cases = totals.cases - random_start;

    let deep_n = 4_096usize;
    let deep_start = totals.cases;
    let deep_chain = totals.check(&chain(deep_n, vec![]));
    let deep_cycle = totals.check(&chain(deep_n, vec![0]));
    let deep_fanout = totals.check(&chain(deep_n, (0..deep_n).collect()));
    let n = deep_n as u64;
    let h = n.ilog2() as u64;
    for (old, new) in deep_chain {
        assert_eq!(old, new);
        assert_eq!(old.route_steps, n * (3 * n - 1) / 2);
    }
    for (old, new) in deep_cycle {
        assert_eq!(old.route_steps, 2 * n * n + h * n);
        assert_eq!(old.route_steps - new.route_steps, n / 2);
    }
    for (old, new) in deep_fanout {
        assert_eq!(old.route_steps, ((5 * h + 11) * n * n - (h + 3) * n) / 4);
        assert_eq!(old.route_steps - new.route_steps, n * n / 4);
        assert_eq!(old.reads, (h + 3) * n);
        assert_eq!(old.writes, n + h * n / 2);
        assert_eq!(old.resets, h + 1);
        assert_eq!(new.resets, old.resets);
    }
    let deep_cases = totals.cases - deep_start;

    let mut budgets = 0;
    let mut prefixes = 0;
    let mut saved_budgets = 0;
    let mut faults = 0;
    let mut phases = 0;
    let mut repeats = 0;
    for reset in POLICIES {
        for mark in MARKS {
            for graph in [
                &empty,
                &leaf,
                &aliases,
                &shared,
                &varying,
                &multi_root,
                &all_targets,
            ] {
                budgets += budget_checks(graph, reset, mark);
            }
            prefixes += prefix_budget_checks(&all_targets, reset, mark);
            for graph in [&leaf, &varying, &multi_root, &all_targets] {
                faults += transport_faults(graph, reset, mark);
            }
            for graph in [&varying, &all_targets] {
                phases += phase_checks(graph, reset, mark);
            }
        }
        saved_budgets += saved_budget_checks(&all_targets, reset);
        repeats += repeat_checks(&varying, reset);
        repeats += repeat_checks(&multi_root, reset);
    }
    let legacy = legacy_api_checks(&varying) + legacy_api_checks(&all_targets);
    for p in &totals.policies {
        assert_eq!(
            p.high_bit_route_steps - p.shorter_route_steps,
            totals.saved_route_steps
        );
        assert_eq!(
            p.high_bit_rebuilt_ports + p.high_bit_reused_ports,
            p.high_bit_route_steps
        );
        assert_eq!(
            p.shorter_rebuilt_ports + p.shorter_reused_ports,
            p.shorter_route_steps
        );
    }
    assert_eq!(
        totals.inverted_classes + totals.tied_terminal_classes,
        totals.terminal_classes
    );
    assert!(totals.strict_savings_cases > 0 && totals.tied_terminal_classes > 0);
    println!(concat!(
        "{{\"status\":\"PASS_EXACT\",\"exhaustive\":{},\"cases\":{},\"policy_runs\":{},",
        "\"exact_trace_runs\":{},\"full\":{},\"vertices\":{},\"edges\":{},",
        "\"targeted_cases\":{},\"family_cases\":{},\"random_cases\":{},\"deep_cases\":{},",
        "\"terminal_classes\":{},\"tied_terminal_classes\":{},\"inverted_classes\":{},",
        "\"inverted_reads\":{},\"saved_route_steps_per_policy\":{},\"strict_savings_cases\":{},",
        "\"deep_vertices\":{},\"deep_chain_route_steps\":{},\"deep_cycle_high_bit_route_steps\":{},",
        "\"deep_cycle_shorter_route_steps\":{},\"deep_fanout_high_bit_route_steps\":{},",
        "\"deep_fanout_shorter_route_steps\":{},\"deep_fanout_saved_route_steps\":{},",
        "\"deep_fanout_reads\":{},\"deep_fanout_writes\":{},\"deep_fanout_resets\":{},",
        "\"budget_checks\":{},\"prefix_budget_checks\":{},\"saved_budget_checks\":{},",
        "\"transport_fault_checks\":{},\"phase_checks\":{},\"repeat_checks\":{},",
        "\"legacy_api_checks\":{},\"every_pass\":{},\"when_needed\":{},\"by_class\":{},\"digest\":{}}}"
    ),
        exhaustive, totals.cases, 3 * totals.cases,
        totals.policies.iter().map(|p| p.exact_trace_runs).sum::<u64>(),
        totals.full, totals.vertices, totals.edges,
        targeted_cases, family_cases, random_cases, deep_cases,
        totals.terminal_classes, totals.tied_terminal_classes, totals.inverted_classes,
        totals.inverted_reads, totals.saved_route_steps, totals.strict_savings_cases,
        deep_n, deep_chain[0].0.route_steps, deep_cycle[0].0.route_steps,
        deep_cycle[0].1.route_steps, deep_fanout[0].0.route_steps,
        deep_fanout[0].1.route_steps, deep_fanout[0].0.route_steps - deep_fanout[0].1.route_steps,
        deep_fanout[0].0.reads, deep_fanout[0].0.writes, deep_fanout[0].0.resets,
        budgets, prefixes, saved_budgets, faults, phases, repeats, legacy,
        totals.policies[0].json(), totals.policies[1].json(), totals.policies[2].json(), totals.digest
    );
}
