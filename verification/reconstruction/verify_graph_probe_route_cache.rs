//! Regression against the frozen uncached controller, with a vector-LCP oracle.
//! rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_route_cache.rs -o verify

#[path = "../../research/reconstruction/graphes/probe.rs"]
#[allow(dead_code)]
mod probe;
#[rustfmt::skip]
#[path = "route_cache/reference.rs"]
#[allow(dead_code)]
mod reference;

use probe::{
    reconstruct_with_reset_policy, ErrorKind, Failure, Graph, Limit, Limits, Operation,
    PreparationStats, Reconstruction, ResetPolicy, Route, Stage, Stats, TryProbe,
};
use std::collections::BTreeSet;

const REFERENCE_COMMIT: &str = "4db83161b6ad833137da3dcf877e6a2cbfc18b91";
const POLICIES: [ResetPolicy; 3] = [
    ResetPolicy::EveryPass,
    ResetPolicy::WhenNeeded,
    ResetPolicy::ByClass,
];

#[derive(Clone, Copy)]
enum Anchor {
    Root(usize),
    Edge(usize, usize),
}

// The BFS uses the hidden graph directly, without marks or decoder state.
// Its path tree permits checking deep witnesses one at a time.
struct Oracle {
    graph: Graph,
    original: Vec<usize>,
    depths: Vec<usize>,
    anchors: Vec<Anchor>,
    discovery_reads: u64,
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
            anchors: vec![],
            discovery_reads: 0,
        };
        let mut ids = vec![None; input.sources.len()];
        for (root, &old) in input.roots.iter().enumerate() {
            let id = oracle.observe(old, Anchor::Root(root), &mut ids);
            oracle.graph.roots.push(id);
        }
        while oracle.graph.sources.len() < oracle.original.len() {
            let parent = oracle.graph.sources.len();
            let mut row = vec![];
            for (port, &old) in input.sources[oracle.original[parent]].iter().enumerate() {
                row.push(oracle.observe(old, Anchor::Edge(parent, port), &mut ids));
            }
            oracle.discovery_reads += 1;
            oracle.graph.sources.push(row);
        }
        oracle
    }

    fn observe(&mut self, old: usize, anchor: Anchor, ids: &mut [Option<usize>]) -> usize {
        self.discovery_reads += 1;
        if let Some(id) = ids[old] {
            id
        } else {
            let id = self.original.len();
            ids[old] = Some(id);
            self.original.push(old);
            self.anchors.push(anchor);
            self.depths.push(match anchor {
                Anchor::Root(_) => 0,
                Anchor::Edge(parent, _) => self.depths[parent] + 1,
            });
            id
        }
    }

    fn route(&self, mut vertex: usize) -> Route {
        let mut ports = vec![];
        loop {
            match self.anchors[vertex] {
                Anchor::Root(root) => {
                    ports.reverse();
                    return Route { root, ports };
                }
                Anchor::Edge(parent, port) => {
                    ports.push(port);
                    vertex = parent;
                }
            }
        }
    }
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
struct Meter {
    rebuilt_ports: u64,
    reused_ports: u64,
    unchanged_routes: u64,
    max_cached_nodes: usize,
}

impl Meter {
    fn actual(value: PreparationStats) -> Self {
        Self {
            rebuilt_ports: value.rebuilt_ports,
            reused_ports: value.reused_ports,
            unchanged_routes: value.unchanged_routes,
            max_cached_nodes: value.max_cached_nodes,
        }
    }

    fn add(&mut self, value: Self) {
        self.rebuilt_ports += value.rebuilt_ports;
        self.reused_ports += value.reused_ports;
        self.unchanged_routes += value.unchanged_routes;
        self.max_cached_nodes = self.max_cached_nodes.max(value.max_cached_nodes);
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
    preparation: Meter,
    // The oracle retains one full vector, never a cache of Access nodes.
    last: Option<Route>,
    reset_since_route: bool,
    cross_reset_reused_ports: u64,
    root_changes: u64,
    shortened_routes: u64,
    divergent_routes: u64,
    capture: bool,
    calls: Vec<Call>,
    faults: Faults,
}

impl<'a> Lab<'a> {
    fn new(graph: &'a Graph, capture: bool, faults: Faults) -> Self {
        Self {
            graph,
            marks: vec![false; graph.sources.len()],
            stats: Stats::default(),
            preparation: Meter::default(),
            last: None,
            reset_since_route: false,
            cross_reset_reused_ports: 0,
            root_changes: 0,
            shortened_routes: 0,
            divergent_routes: 0,
            capture,
            calls: vec![],
            faults,
        }
    }

    fn next_run(&mut self, faults: Faults) {
        // A new controller has a new local cache, while the probe keeps marks.
        let marks = std::mem::take(&mut self.marks);
        *self = Self::new(self.graph, self.capture, faults);
        self.marks = marks;
    }

    fn endpoint(&self, root: usize, ports: &[usize]) -> Option<usize> {
        let mut vertex = *self.graph.roots.get(root)?;
        for &port in ports {
            vertex = *self.graph.sources[vertex].get(port)?;
        }
        Some(vertex)
    }

    fn prepare(&mut self, root: usize, ports: &[usize]) {
        let mut lcp = 0;
        if let Some(previous) = &self.last {
            if previous.root == root {
                lcp = previous
                    .ports
                    .iter()
                    .zip(ports)
                    .take_while(|(a, b)| a == b)
                    .count();
                self.preparation.unchanged_routes += u64::from(previous.ports == ports);
                self.shortened_routes += u64::from(ports.len() < previous.ports.len());
                self.divergent_routes += u64::from(lcp < ports.len().min(previous.ports.len()));
            } else {
                self.root_changes += 1;
            }
        }
        self.preparation.rebuilt_ports += (ports.len() - lcp) as u64;
        self.preparation.reused_ports += lcp as u64;
        self.preparation.max_cached_nodes = self.preparation.max_cached_nodes.max(ports.len() + 1);
        if self.reset_since_route {
            self.cross_reset_reused_ports += lcp as u64;
        }
        self.reset_since_route = false;
        self.last = Some(Route {
            root,
            ports: ports.to_vec(),
        });
    }

    fn attempt(
        &mut self,
        operation: Operation,
        route: Option<(usize, &[usize])>,
    ) -> Result<(), u64> {
        self.stats.calls += 1;
        match operation {
            Operation::Reset => self.stats.resets += 1,
            Operation::Read => self.stats.reads += 1,
            Operation::Write => self.stats.writes += 1,
        }
        if let Some((root, ports)) = route {
            self.stats.route_steps += ports.len() as u64;
            self.stats.max_route_len = self.stats.max_route_len.max(ports.len());
            self.prepare(root, ports);
        } else {
            self.reset_since_route = self.last.is_some();
        }
        if self.capture {
            self.calls.push(Call {
                operation,
                route: route.map(|(root, ports)| Route {
                    root,
                    ports: ports.to_vec(),
                }),
                response: None,
            });
        }
        if self.faults.call == Some(self.stats.calls) {
            Err(self.stats.calls)
        } else {
            Ok(())
        }
    }

    fn reset_common(&mut self) -> Result<(), u64> {
        self.attempt(Operation::Reset, None)?;
        self.marks.fill(false);
        Ok(())
    }

    fn write_common(&mut self, root: usize, ports: &[usize]) -> Result<(), u64> {
        self.attempt(Operation::Write, Some((root, ports)))?;
        let vertex = self
            .endpoint(root, ports)
            .expect("write to an absent route");
        assert!(!self.marks[vertex], "write to an already marked vertex");
        self.marks[vertex] = true;
        Ok(())
    }

    fn read_common(&mut self, root: usize, ports: &[usize]) -> Result<u8, u64> {
        self.attempt(Operation::Read, Some((root, ports)))?;
        let phase = match self.faults.phase {
            Some((read, phase)) if self.stats.reads == read => phase,
            _ => match self.endpoint(root, ports) {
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

impl TryProbe for Lab<'_> {
    type Error = u64;

    fn reset(&mut self) -> Result<(), Self::Error> {
        self.reset_common()
    }

    fn write(&mut self, route: &Route) -> Result<(), Self::Error> {
        self.write_common(route.root, &route.ports)
    }

    fn read(&mut self, route: &Route) -> Result<u8, Self::Error> {
        self.read_common(route.root, &route.ports)
    }
}

impl reference::TryProbe for Lab<'_> {
    type Error = u64;

    fn reset(&mut self) -> Result<(), Self::Error> {
        self.reset_common()
    }

    fn write(&mut self, route: &reference::Route) -> Result<(), Self::Error> {
        self.write_common(route.root, &route.ports)
    }

    fn read(&mut self, route: &reference::Route) -> Result<u8, Self::Error> {
        self.read_common(route.root, &route.ports)
    }
}

fn old_policy(policy: ResetPolicy) -> reference::ResetPolicy {
    match policy {
        ResetPolicy::EveryPass => reference::ResetPolicy::EveryPass,
        ResetPolicy::WhenNeeded => reference::ResetPolicy::WhenNeeded,
        ResetPolicy::ByClass => reference::ResetPolicy::ByClass,
    }
}

fn old_limits(limits: Limits) -> reference::Limits {
    reference::Limits {
        max_roots: limits.max_roots,
        max_vertices: limits.max_vertices,
        max_edges: limits.max_edges,
        max_route_len: limits.max_route_len,
        max_calls: limits.max_calls,
        max_route_steps: limits.max_route_steps,
    }
}

fn current_stats(stats: reference::Stats) -> Stats {
    Stats {
        reads: stats.reads,
        writes: stats.writes,
        resets: stats.resets,
        calls: stats.calls,
        route_steps: stats.route_steps,
        max_route_len: stats.max_route_len,
        pending_routes: stats.pending_routes,
        representative_routes: stats.representative_routes,
    }
}

fn current_error(error: &reference::ErrorKind<u64>) -> ErrorKind<u64> {
    match *error {
        reference::ErrorKind::LimitExceeded(limit) => ErrorKind::LimitExceeded(match limit {
            reference::Limit::Roots => Limit::Roots,
            reference::Limit::Vertices => Limit::Vertices,
            reference::Limit::Edges => Limit::Edges,
            reference::Limit::RouteLength => Limit::RouteLength,
            reference::Limit::Calls => Limit::Calls,
            reference::Limit::RouteSteps => Limit::RouteSteps,
        }),
        reference::ErrorKind::Probe { operation, source } => ErrorKind::Probe {
            operation: match operation {
                reference::Operation::Reset => Operation::Reset,
                reference::Operation::Write => Operation::Write,
                reference::Operation::Read => Operation::Read,
            },
            source,
        },
        reference::ErrorKind::MissingRoot(root) => ErrorKind::MissingRoot(root),
        reference::ErrorKind::UnexpectedPhase { stage, phase } => ErrorKind::UnexpectedPhase {
            stage: match stage {
                reference::Stage::Discovery => Stage::Discovery,
                reference::Stage::Decoding => Stage::Decoding,
            },
            phase,
        },
        reference::ErrorKind::InvalidCode { code, choices } => {
            ErrorKind::InvalidCode { code, choices }
        }
        reference::ErrorKind::CounterOverflow => ErrorKind::CounterOverflow,
    }
}

fn assert_observed(actual: Stats, lab: &Lab<'_>) {
    assert_eq!(actual.reads, lab.stats.reads);
    assert_eq!(actual.writes, lab.stats.writes);
    assert_eq!(actual.resets, lab.stats.resets);
    assert_eq!(actual.calls, lab.stats.calls);
    assert_eq!(actual.route_steps, lab.stats.route_steps);
    assert_eq!(actual.max_route_len, lab.stats.max_route_len);
    assert_eq!(actual.calls, actual.reads + actual.writes + actual.resets);
    assert_eq!(
        lab.preparation.rebuilt_ports + lab.preparation.reused_ports,
        actual.route_steps
    );
    assert_eq!(
        lab.preparation.max_cached_nodes,
        if actual.reads + actual.writes == 0 {
            0
        } else {
            actual.max_route_len + 1
        }
    );
}

fn assert_pair(
    old: &Result<reference::Reconstruction, reference::Failure<u64>>,
    new: &Result<Reconstruction, Failure<u64>>,
    old_lab: &Lab<'_>,
    new_lab: &Lab<'_>,
) {
    let old_stats = match old {
        Ok(value) => value.stats,
        Err(value) => value.stats,
    };
    let (stats, preparation) = match new {
        Ok(value) => (value.stats, value.preparation),
        Err(value) => (value.stats, value.preparation),
    };
    assert_observed(stats, new_lab);
    assert_observed(current_stats(old_stats), old_lab);
    assert_eq!(stats, current_stats(old_stats));
    assert_eq!(Meter::actual(preparation), new_lab.preparation);
    assert_eq!(new_lab.preparation, old_lab.preparation);
    assert_eq!(new_lab.capture, old_lab.capture);
    if new_lab.capture {
        // Full ordered equality, including resets, root numbers, every port,
        // read responses and the final failed attempt. No hash substitutes.
        assert_eq!(new_lab.calls, old_lab.calls);
    } else {
        assert!(new_lab.calls.is_empty() && old_lab.calls.is_empty());
    }
    match (old, new) {
        (Ok(a), Ok(b)) => {
            assert_eq!(a.graph.roots, b.graph.roots);
            assert_eq!(a.graph.sources, b.graph.sources);
            assert_eq!(a.witnesses.len(), b.witnesses.len());
            for vertex in 0..b.witnesses.len() {
                let old_route = a.witnesses.route(vertex).unwrap();
                let new_route = b.witnesses.route(vertex).unwrap();
                assert_eq!(old_route.root, new_route.root);
                assert_eq!(old_route.ports, new_route.ports);
            }
        }
        (Err(a), Err(b)) => assert_eq!(current_error(&a.kind), b.kind),
        _ => panic!("the cached and historical controllers disagree on success"),
    }
}

fn paired(
    input: &Graph,
    root_count: usize,
    limits: Limits,
    policy: ResetPolicy,
    capture: bool,
    faults: Faults,
) -> (Result<Reconstruction, Failure<u64>>, Lab<'_>) {
    let mut old_lab = Lab::new(input, capture, faults);
    let mut new_lab = Lab::new(input, capture, faults);
    let old = reference::reconstruct_with_reset_policy(
        root_count,
        &mut old_lab,
        old_limits(limits),
        old_policy(policy),
    );
    let new = reconstruct_with_reset_policy(root_count, &mut new_lab, limits, policy);
    assert_pair(&old, &new, &old_lab, &new_lab);
    (new, new_lab)
}

#[derive(Default)]
struct PolicyTotals {
    runs: u64,
    exact_trace_runs: u64,
    reads: u64,
    writes: u64,
    resets: u64,
    calls: u64,
    route_steps: u64,
    preparation: Meter,
    cross_reset_reused_ports: u64,
    root_changes: u64,
    shortened_routes: u64,
    divergent_routes: u64,
}

impl PolicyTotals {
    fn add(&mut self, result: &Reconstruction, lab: &Lab<'_>) {
        self.runs += 1;
        self.exact_trace_runs += u64::from(lab.capture);
        self.reads += result.stats.reads;
        self.writes += result.stats.writes;
        self.resets += result.stats.resets;
        self.calls += result.stats.calls;
        self.route_steps += result.stats.route_steps;
        self.preparation.add(lab.preparation);
        self.cross_reset_reused_ports += lab.cross_reset_reused_ports;
        self.root_changes += lab.root_changes;
        self.shortened_routes += lab.shortened_routes;
        self.divergent_routes += lab.divergent_routes;
    }

    fn json(&self) -> String {
        format!(
            concat!(
                "{{\"runs\":{},\"exact_trace_runs\":{},\"reads\":{},\"writes\":{},",
                "\"resets\":{},\"calls\":{},\"route_steps\":{},\"rebuilt_ports\":{},",
                "\"reused_ports\":{},\"unchanged_routes\":{},\"max_cached_nodes\":{},",
                "\"cross_reset_reused_ports\":{},\"root_changes\":{},",
                "\"shortened_routes\":{},\"divergent_routes\":{}}}"
            ),
            self.runs,
            self.exact_trace_runs,
            self.reads,
            self.writes,
            self.resets,
            self.calls,
            self.route_steps,
            self.preparation.rebuilt_ports,
            self.preparation.reused_ports,
            self.preparation.unchanged_routes,
            self.preparation.max_cached_nodes,
            self.cross_reset_reused_ports,
            self.root_changes,
            self.shortened_routes,
            self.divergent_routes
        )
    }
}

#[derive(Default)]
struct Totals {
    cases: u64,
    full: u64,
    vertices: u64,
    edges: u64,
    policies: [PolicyTotals; 3],
    digest: u32,
}

impl Totals {
    fn feed(&mut self, value: u64) {
        for word in [value as u32, (value >> 32) as u32] {
            self.digest = (self.digest ^ word).wrapping_mul(16_777_619);
        }
    }

    fn check(&mut self, input: &Graph) -> [(Stats, Meter); 3] {
        let oracle = Oracle::new(input);
        let capture = oracle.original.len() <= 65;
        let mut outputs = [(Stats::default(), Meter::default()); 3];
        let n = oracle.original.len();
        let edges: usize = oracle.graph.sources.iter().map(Vec::len).sum();
        for (index, policy) in POLICIES.into_iter().enumerate() {
            let (result, lab) = paired(
                input,
                input.roots.len(),
                Limits::UNBOUNDED,
                policy,
                capture,
                Faults::default(),
            );
            let result = result.unwrap();
            assert_eq!(result.graph, oracle.graph);
            assert_eq!(result.witnesses.len(), n);
            assert_eq!(result.witnesses.is_empty(), n == 0);
            assert!(result.witnesses.route(n).is_none());
            for vertex in 0..n {
                let route = result.witnesses.route(vertex).unwrap();
                assert_eq!(route, oracle.route(vertex));
                assert_eq!(route.ports.len(), oracle.depths[vertex]);
                assert_eq!(
                    lab.endpoint(route.root, &route.ports),
                    Some(oracle.original[vertex])
                );
            }
            assert_eq!(result.stats.representative_routes, n);
            assert_eq!(result.stats.pending_routes, input.roots.len() + edges - n);
            self.policies[index].add(&result, &lab);
            outputs[index] = (result.stats, lab.preparation);
            self.feed(result.stats.calls);
            self.feed(result.stats.route_steps);
            self.feed(lab.preparation.rebuilt_ports);
            self.feed(lab.preparation.reused_ports);
            self.feed(lab.preparation.unchanged_routes);
            self.feed(lab.preparation.max_cached_nodes as u64);
        }
        self.cases += 1;
        self.full += u64::from(n == input.sources.len());
        self.vertices += n as u64;
        self.edges += edges as u64;
        self.feed(n as u64);
        self.feed(input.roots.len() as u64);
        for root in oracle.graph.roots {
            self.feed(root as u64);
        }
        for row in oracle.graph.sources {
            self.feed(row.len() as u64);
            for target in row {
                self.feed(target as u64);
            }
        }
        outputs
    }
}

fn baseline(input: &Graph, policy: ResetPolicy) -> (Reconstruction, Lab<'_>) {
    let (result, lab) = paired(
        input,
        input.roots.len(),
        Limits::UNBOUNDED,
        policy,
        true,
        Faults::default(),
    );
    (result.unwrap(), lab)
}

fn budget_checks(input: &Graph, policy: ResetPolicy) -> u64 {
    let (result, baseline) = baseline(input, policy);
    let exact = Limits {
        max_roots: input.roots.len(),
        max_vertices: result.witnesses.len(),
        max_edges: result.graph.sources.iter().map(Vec::len).sum(),
        max_route_len: result.stats.max_route_len,
        max_calls: result.stats.calls,
        max_route_steps: result.stats.route_steps,
    };
    let (bounded, lab) = paired(
        input,
        input.roots.len(),
        exact,
        policy,
        true,
        Faults::default(),
    );
    let bounded = bounded.unwrap();
    assert_eq!(bounded.graph, result.graph);
    assert_eq!(bounded.stats, result.stats);
    assert_eq!(bounded.preparation, result.preparation);
    assert_eq!(lab.calls, baseline.calls);
    let mut count = 1;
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
        let (failed, lab) = paired(
            input,
            input.roots.len(),
            short,
            policy,
            true,
            Faults::default(),
        );
        let failure = failed.unwrap_err();
        assert_eq!(failure.kind, ErrorKind::LimitExceeded(limit));
        assert_eq!(lab.calls, baseline.calls[..lab.calls.len()]);
        assert!(failure.stats.calls <= short.max_calls);
        assert!(failure.stats.route_steps <= short.max_route_steps);
        assert!(failure.stats.max_route_len <= short.max_route_len);
        assert!(failure.stats.representative_routes <= short.max_vertices);
        count += 1;
    }
    count
}

fn prefix_budget_checks(input: &Graph, policy: ResetPolicy) -> u64 {
    let (result, baseline) = baseline(input, policy);
    let mut count = 0;
    for calls in 0..result.stats.calls {
        let (failed, lab) = paired(
            input,
            input.roots.len(),
            Limits {
                max_calls: calls,
                ..Limits::UNBOUNDED
            },
            policy,
            true,
            Faults::default(),
        );
        assert_eq!(
            failed.unwrap_err().kind,
            ErrorKind::LimitExceeded(Limit::Calls)
        );
        assert_eq!(lab.stats.calls, calls);
        assert_eq!(lab.calls, baseline.calls[..calls as usize]);
        count += 1;
    }
    let mut steps = 0;
    let mut cuts = BTreeSet::new();
    for call in &baseline.calls {
        steps += call
            .route
            .as_ref()
            .map_or(0, |route| route.ports.len() as u64);
        if steps > 0 {
            cuts.insert(steps - 1);
        }
    }
    for max_route_steps in cuts {
        let (failed, lab) = paired(
            input,
            input.roots.len(),
            Limits {
                max_route_steps,
                ..Limits::UNBOUNDED
            },
            policy,
            true,
            Faults::default(),
        );
        assert_eq!(
            failed.unwrap_err().kind,
            ErrorKind::LimitExceeded(Limit::RouteSteps)
        );
        assert!(lab.stats.route_steps <= max_route_steps);
        assert_eq!(lab.calls, baseline.calls[..lab.calls.len()]);
        count += 1;
    }
    count
}

fn transport_faults(input: &Graph, policy: ResetPolicy) -> u64 {
    let (result, baseline) = baseline(input, policy);
    for number in 1..=result.stats.calls {
        let (failed, lab) = paired(
            input,
            input.roots.len(),
            Limits::UNBOUNDED,
            policy,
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
                operation: baseline.calls[index].operation,
                source: number,
            }
        );
        assert_eq!(failure.stats.calls, number);
        assert_eq!(lab.calls[..index], baseline.calls[..index]);
        let mut expected = baseline.calls[index].clone();
        expected.response = None;
        assert_eq!(lab.calls[index], expected);
    }
    result.stats.calls
}

fn phase_checks(input: &Graph, policy: ResetPolicy) -> u64 {
    let oracle = Oracle::new(input);
    let (result, _) = baseline(input, policy);
    let mut count = 0;
    for read in 1..=result.stats.reads {
        for phase in [2, 4, 255] {
            let stage = if read <= oracle.discovery_reads {
                Stage::Discovery
            } else {
                Stage::Decoding
            };
            let (failed, lab) = paired(
                input,
                input.roots.len(),
                Limits::UNBOUNDED,
                policy,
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
            count += 1;
        }
    }
    for read in oracle.discovery_reads + 1..=result.stats.reads {
        let (failed, lab) = paired(
            input,
            input.roots.len(),
            Limits::UNBOUNDED,
            policy,
            true,
            Faults {
                phase: Some((read, 0)),
                ..Faults::default()
            },
        );
        assert_eq!(
            failed.unwrap_err().kind,
            ErrorKind::UnexpectedPhase {
                stage: Stage::Decoding,
                phase: 0
            }
        );
        assert_eq!(lab.stats.reads, read);
        count += 1;
    }
    let (failed, _) = paired(
        input,
        input.roots.len(),
        Limits::UNBOUNDED,
        policy,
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
    let (failed, _) = paired(
        input,
        input.roots.len() + 1,
        Limits::UNBOUNDED,
        policy,
        true,
        Faults::default(),
    );
    assert_eq!(
        failed.unwrap_err().kind,
        ErrorKind::MissingRoot(input.roots.len())
    );
    count + 2
}

fn repeat_checks(input: &Graph, policy: ResetPolicy) -> u64 {
    let mut old_lab = Lab::new(input, true, Faults::default());
    let mut new_lab = Lab::new(input, true, Faults::default());
    let mut first: Option<(Stats, PreparationStats, Vec<Call>)> = None;
    for _ in 0..2 {
        old_lab.next_run(Faults::default());
        new_lab.next_run(Faults::default());
        let old = reference::reconstruct_with_reset_policy(
            input.roots.len(),
            &mut old_lab,
            reference::Limits::UNBOUNDED,
            old_policy(policy),
        );
        let new = reconstruct_with_reset_policy(
            input.roots.len(),
            &mut new_lab,
            Limits::UNBOUNDED,
            policy,
        );
        assert_pair(&old, &new, &old_lab, &new_lab);
        let result = new.unwrap();
        if let Some((stats, preparation, calls)) = &first {
            assert_eq!(result.stats, *stats);
            assert_eq!(result.preparation, *preparation);
            assert_eq!(new_lab.calls, *calls);
        } else {
            first = Some((result.stats, result.preparation, new_lab.calls.clone()));
        }
    }
    let (stats, preparation, calls) = first.unwrap();
    let faults = Faults {
        call: Some(stats.calls - 1),
        ..Faults::default()
    };
    old_lab.next_run(faults);
    new_lab.next_run(faults);
    let old = reference::reconstruct_with_reset_policy(
        input.roots.len(),
        &mut old_lab,
        reference::Limits::UNBOUNDED,
        old_policy(policy),
    );
    let new =
        reconstruct_with_reset_policy(input.roots.len(), &mut new_lab, Limits::UNBOUNDED, policy);
    assert!(old.is_err() && new.is_err());
    assert_pair(&old, &new, &old_lab, &new_lab);
    old_lab.next_run(Faults::default());
    new_lab.next_run(Faults::default());
    let old = reference::reconstruct_with_reset_policy(
        input.roots.len(),
        &mut old_lab,
        reference::Limits::UNBOUNDED,
        old_policy(policy),
    );
    let new =
        reconstruct_with_reset_policy(input.roots.len(), &mut new_lab, Limits::UNBOUNDED, policy);
    assert_pair(&old, &new, &old_lab, &new_lab);
    let result = new.unwrap();
    assert_eq!(result.stats, stats);
    assert_eq!(result.preparation, preparation);
    assert_eq!(new_lab.calls, calls);
    2
}

fn leaves(n: usize, roots: Vec<usize>) -> Graph {
    Graph {
        roots,
        sources: vec![vec![]; n],
    }
}

fn chain(n: usize, last: Vec<usize>) -> Graph {
    let mut sources: Vec<_> = (0..n - 1).map(|i| vec![i + 1]).collect();
    sources.push(last);
    Graph {
        roots: vec![0],
        sources,
    }
}

fn star(n: usize) -> Graph {
    let mut sources = vec![vec![]; n];
    sources[0] = (1..n).collect();
    Graph {
        roots: vec![0],
        sources,
    }
}

fn alternating(depth: usize, common: bool) -> Graph {
    let offset = usize::from(common);
    let mut sources = vec![vec![]; offset + 2 * depth];
    for branch in 0..2 {
        for i in 0..depth - 1 {
            sources[offset + branch * depth + i] = vec![offset + branch * depth + i + 1];
        }
        sources[offset + (branch + 1) * depth - 1] = vec![offset + (1 - branch) * depth];
    }
    let roots = if common {
        sources[0] = vec![1, depth + 1];
        vec![0]
    } else {
        // Aliases share endpoints but must keep distinct root-index routes.
        vec![0, depth, 0, depth]
    };
    Graph { roots, sources }
}

fn broom(trunk: usize, fanout: usize) -> Graph {
    let mut sources: Vec<_> = (0..trunk).map(|i| vec![i + 1]).collect();
    sources.push((trunk + 1..=trunk + fanout).collect());
    sources.extend((0..fanout).map(|i| vec![trunk + i % 2]));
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

    let empty = leaves(0, vec![]);
    for (_, meter) in totals.check(&empty) {
        assert_eq!(meter, Meter::default());
    }
    totals.check(&Graph {
        roots: vec![],
        sources: vec![vec![0]],
    });
    let leaf = leaves(1, vec![0]);
    for (_, meter) in totals.check(&leaf) {
        assert_eq!(
            meter,
            Meter {
                rebuilt_ports: 1,
                reused_ports: 0,
                unchanged_routes: 1,
                max_cached_nodes: 2
            }
        );
    }
    let alias = leaves(1, vec![0, 0, 0, 0]);
    for (_, meter) in totals.check(&alias) {
        assert_eq!(meter.unchanged_routes, 1);
        assert_eq!(meter.reused_ports, 0);
    }
    let shared = Graph {
        roots: vec![2, 0, 2],
        sources: vec![vec![2], vec![], vec![2, 1, 1, 0, 1], vec![3]],
    };
    totals.check(&shared);
    let varying = leaves(8, vec![0, 1, 2, 1, 3, 4, 5, 6, 1, 2, 7, 0]);
    totals.check(&varying);
    totals.check(&leaves(7, (0..7).chain([1, 2]).collect()));
    let same_root = alternating(12, true);
    let multi_root = alternating(12, false);
    let shared_prefix = broom(5, 8);
    totals.check(&same_root);
    totals.check(&multi_root);
    totals.check(&shared_prefix);
    let targeted_cases = totals.cases - exhaustive;

    let mut family_cases = 0;
    for n in [2usize, 3, 4, 7, 8, 9, 15, 16, 17, 31, 32, 33, 63, 64, 65] {
        for target in 0..n {
            totals.check(&leaves(n, (0..n).chain([target]).collect()));
            family_cases += 1;
        }
        totals.check(&chain(n, vec![0, n / 2, n - 1]));
        totals.check(&star(n));
        family_cases += 2;
    }
    for depth in [1, 2, 4, 16, 32] {
        totals.check(&alternating(depth, false));
        totals.check(&alternating(depth, true));
        family_cases += 2;
    }
    for (trunk, fanout) in [(1, 2), (3, 4), (7, 8), (31, 32)] {
        totals.check(&broom(trunk, fanout));
        family_cases += 1;
    }

    let deep_n = 4_096usize;
    let pure = totals.check(&chain(deep_n, vec![]));
    let route_steps = (3 * deep_n * deep_n - deep_n) as u64 / 2;
    let rebuilt = (3 * deep_n - 2) as u64;
    for (stats, meter) in pure {
        assert_eq!(stats.route_steps, route_steps);
        assert_eq!(meter.rebuilt_ports, rebuilt);
        assert_eq!(meter.reused_ports, route_steps - rebuilt);
        assert_eq!(meter.unchanged_routes, deep_n as u64);
        assert_eq!(meter.max_cached_nodes, deep_n + 1);
    }
    let deep_zero = totals.check(&chain(deep_n, vec![0]));
    let deep_last = totals.check(&chain(deep_n, vec![deep_n - 1]));
    let deep_shared = totals.check(&chain(deep_n, (0..11).map(|j| 1usize << j).collect()));
    let deep_star = totals.check(&star(deep_n));
    let h = deep_n.ilog2() as u64;
    for (stats, meter) in deep_zero {
        // The cycle adds one discovery read at depth N, writes each non-root
        // representative once in decoding, and reads the return h times.
        assert_eq!(
            stats.route_steps,
            2 * deep_n as u64 * deep_n as u64 + h * deep_n as u64
        );
        assert_eq!(meter.rebuilt_ports, (h + 2) * deep_n as u64);
        assert_eq!(meter, deep_zero[0].1);
        assert_eq!(meter.max_cached_nodes, deep_n + 1);
    }
    assert_eq!(deep_zero[0].0.resets, 13);
    assert_eq!(deep_zero[1].0.resets, 2);
    assert_eq!(deep_last[2].0.resets, 13);
    assert_eq!(deep_shared[2].0.resets, 3);

    let mut budget_count = 0;
    let mut prefix_count = 0;
    let mut transport_count = 0;
    let mut phase_count = 0;
    let mut repeat_count = 0;
    for policy in POLICIES {
        for graph in [
            &empty,
            &leaf,
            &alias,
            &shared,
            &varying,
            &shared_prefix,
            &multi_root,
        ] {
            budget_count += budget_checks(graph, policy);
        }
        prefix_count += prefix_budget_checks(&shared_prefix, policy);
        for graph in [&leaf, &varying, &shared_prefix, &multi_root] {
            transport_count += transport_faults(graph, policy);
        }
        for graph in [&varying, &shared_prefix] {
            phase_count += phase_checks(graph, policy);
        }
        repeat_count += repeat_checks(&shared_prefix, policy);
        repeat_count += repeat_checks(&multi_root, policy);
    }
    for p in &totals.policies {
        assert!(p.cross_reset_reused_ports > 0);
        assert!(p.root_changes > 0);
        assert!(p.shortened_routes > 0);
        assert!(p.divergent_routes > 0);
        assert_eq!(
            p.preparation.rebuilt_ports + p.preparation.reused_ports,
            p.route_steps
        );
    }
    println!(
        concat!(
            "{{\"status\":\"PASS_EXACT\",\"reference_commit\":\"{}\",",
            "\"exhaustive\":{},\"cases\":{},\"policy_runs\":{},\"preparation_runs\":{},\"exact_trace_runs\":{},",
            "\"full\":{},\"vertices\":{},\"edges\":{},\"targeted_cases\":{},\"family_cases\":{},",
            "\"deep_cases\":5,\"deep_vertices\":4096,\"deep_chain_route_steps\":{},",
            "\"deep_chain_rebuilt_ports\":{},\"deep_chain_reused_ports\":{},",
            "\"deep_cycle_route_steps\":{},\"deep_cycle_rebuilt_ports\":{},",
            "\"deep_cycle_reused_ports\":{},\"deep_cycle_max_cached_nodes\":{},",
            "\"deep_shared_by_class_rebuilt_ports\":{},\"deep_shared_by_class_reused_ports\":{},",
            "\"deep_star_rebuilt_ports\":{},\"deep_star_reused_ports\":{},",
            "\"budget_checks\":{},\"prefix_budget_checks\":{},\"transport_fault_checks\":{},",
            "\"phase_checks\":{},\"repeat_checks\":{},",
            "\"every_pass\":{},\"when_needed\":{},\"by_class\":{},\"digest\":{}}}"
        ),
        REFERENCE_COMMIT,
        exhaustive,
        totals.cases,
        3 * totals.cases,
        3 * totals.cases,
        totals.policies.iter().map(|p| p.exact_trace_runs).sum::<u64>(),
        totals.full,
        totals.vertices,
        totals.edges,
        targeted_cases,
        family_cases,
        route_steps,
        rebuilt,
        route_steps - rebuilt,
        deep_zero[0].0.route_steps,
        deep_zero[0].1.rebuilt_ports,
        deep_zero[0].1.reused_ports,
        deep_zero[0].1.max_cached_nodes,
        deep_shared[2].1.rebuilt_ports,
        deep_shared[2].1.reused_ports,
        deep_star[2].1.rebuilt_ports,
        deep_star[2].1.reused_ports,
        budget_count,
        prefix_count,
        transport_count,
        phase_count,
        repeat_count,
        totals.policies[0].json(),
        totals.policies[1].json(),
        totals.policies[2].json(),
        totals.digest
    );
}
