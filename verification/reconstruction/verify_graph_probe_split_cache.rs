//! Compare shared, split and best-prefix caches with a vector-prefix oracle.
//! rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_split_cache.rs -o verify

#[path = "../../research/reconstruction/graphes/probe.rs"]
#[allow(dead_code)]
mod probe;
#[cfg(stride_backoff)]
#[path = "../../research/reconstruction/graphes/stride_oracle.rs"]
mod stride_oracle;

use probe::*;
const POLICIES: [ResetPolicy; 3] = [
    ResetPolicy::EveryPass,
    ResetPolicy::WhenNeeded,
    ResetPolicy::ByClass,
];
const MARKS: [MarkPolicy; 2] = [MarkPolicy::HighBit, MarkPolicy::ShorterTerminal];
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
    slots: [Option<Route>; 2],
    discovery: u64,
    adaptive: bool,
    expiry: bool,
    routed: u64,
    deadline: u64,
    last_use: u64,
    releases: u64,
    admissions: u64,
    guard: bool,
    skip: usize,
    #[cfg(stride_backoff)]
    schedule: stride_oracle::Schedule,
    skips: u64,
    retries: u64,
    retry: bool,
    best: bool,
    extra_checks: u64,
    wins: u64,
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
            slots: [None, None],
            discovery: u64::MAX,
            adaptive: false,
            expiry: false,
            routed: 0,
            deadline: 0,
            last_use: 0,
            releases: 0,
            admissions: 0,
            guard: false,
            skip: 0,
            #[cfg(stride_backoff)]
            schedule: Default::default(),
            skips: 0,
            retries: 0,
            retry: false,
            best: false,
            extra_checks: 0,
            wins: 0,
            capture,
            calls: vec![],
            writes_by_vertex: vec![0; graph.sources.len()],
            faults,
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
            Operation::Reset => {
                self.stats.resets += 1;
                #[cfg(stride_backoff)]
                {
                    self.schedule = Default::default();
                }
                if self.adaptive && self.stats.resets == 2 {
                    self.adaptive = self.slots[1].is_some() && self.deadline > self.routed + 32;
                    if self.adaptive {
                        self.deadline = self.routed + 16 * (self.deadline - self.routed);
                    }
                }
            }
            Operation::Read => self.stats.reads += 1,
            Operation::Write => self.stats.writes += 1,
        }
        if let Some(route) = route {
            let prefix = |prev: &Option<Route>| {
                prev.as_ref()
                    .filter(|x| x.root == route.root)
                    .map_or(0, |x| {
                        x.ports
                            .iter()
                            .zip(&route.ports)
                            .take_while(|(a, b)| a == b)
                            .count()
                    })
            };
            let mut slot =
                usize::from(self.stats.calls > self.discovery && operation == Operation::Write);
            let mut common = prefix(&self.slots[slot]);
            let d = route.ports.len();
            self.routed += 1;
            #[cfg(stride_backoff)]
            self.schedule.begin(
                self.last.as_ref().map_or(0, |p| p.ports.len()),
                d,
                operation == Operation::Write && self.adaptive && self.stats.resets > 1,
            );
            let mut used = false;
            if self.guard && d >= 4 && common < 4.max(d - 3) {
                if self.skip > 0 {
                    self.skip -= 1;
                    self.skips += 1;
                } else if self.slots[1].is_some() {
                    #[cfg(stride_backoff)]
                    let due = self.schedule.due(route, self.slots[1].as_ref());
                    #[cfg(not(stride_backoff))]
                    let due = true;
                    if due {
                        self.extra_checks += 1;
                        let level = 4.max(d - 3);
                        let matched = prefix(&self.slots[1]);
                        if matched >= level {
                            common = if self.adaptive { matched } else { level };
                            used = true;
                            self.slots.swap(0, 1);
                            self.wins += 1;
                            self.retries += u64::from(self.retry);
                            #[cfg(stride_backoff)]
                            {
                                self.schedule = Default::default();
                            }
                            self.retry = false;
                        } else {
                            self.skip = if self.adaptive && self.stats.resets > 1 {
                                0
                            } else {
                                6
                            };
                            #[cfg(stride_backoff)]
                            self.schedule.missed();
                            self.retry = true;
                        }
                    }
                }
                if common == 0
                    && (!self.expiry
                        || (self.last.as_ref().is_some_and(|r| r.ports.len() >= 4)
                            && (self.slots[1].is_some() || self.routed > self.deadline)))
                {
                    if self.expiry && self.slots[1].is_none() {
                        self.deadline = self.routed
                            + if !self.adaptive && self.stats.resets > 1 {
                                2048
                            } else {
                                32
                            };
                        self.last_use = self.routed;
                        self.admissions += 1;
                    }
                    self.slots.swap(0, 1);
                }
            }
            if self.expiry && self.slots[1].is_some() {
                if used {
                    self.last_use = self.routed;
                    self.deadline = if self.adaptive {
                        (self.deadline + 4.max(d - 3) as u64).clamp(
                            self.routed + 32,
                            self.routed + if self.stats.resets > 1 { 4096 } else { 256 },
                        )
                    } else {
                        self.routed + if self.stats.resets > 1 { 2048 } else { 32 }
                    };
                } else if self.routed == self.deadline
                    || (self.adaptive && self.stats.resets < 2 && self.routed - self.last_use >= 32)
                {
                    self.slots[1] = None;
                    self.skip = 0;
                    #[cfg(stride_backoff)]
                    {
                        self.schedule = Default::default();
                    }
                    self.releases += 1;
                    self.deadline = self.routed + 32;
                }
            }
            if self.best && self.stats.calls <= self.discovery {
                // Vector oracle: slot zero is always the previous command.
                assert_eq!(self.slots[0], self.last);
                let other = prefix(&self.slots[1]);
                let previous = common;
                common = previous.max(other);
                self.extra_checks +=
                    (route.ports.len() - common) as u64 + u64::from(other > previous);
                self.wins += u64::from(other > previous);
                if common == 0 || other > previous {
                    self.slots.swap(0, 1);
                }
                slot = 0;
                assert!(common >= previous);
            }
            self.preparation.unchanged_routes += u64::from(self.last.as_ref() == Some(route));
            let depth = route.ports.len();
            self.stats.route_steps += depth as u64;
            self.stats.max_route_len = self.stats.max_route_len.max(depth);
            self.preparation.rebuilt_ports += (depth - common) as u64;
            self.preparation.reused_ports += common as u64;
            self.preparation.max_cached_nodes = self.preparation.max_cached_nodes.max(depth + 1);
            self.last = Some(route.clone());
            self.slots[slot] = self.last.clone();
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
        // Decoding starts with a reset whenever any ambiguity remains.
        if self.best && self.stats.calls == self.discovery {
            self.slots[1] = None;
        }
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

// One initial reset, one read per root/edge, one write and one absent
// port per reachable vertex. Count on the input, without controller data.
fn discovery(g: &Graph) -> u64 {
    let mut todo = g.roots.clone();
    let mut seen = vec![false; g.sources.len()];
    let mut count = 1 + g.roots.len();
    while let Some(i) = todo.pop() {
        if !seen[i] {
            seen[i] = true;
            count += 2 + g.sources[i].len();
            todo.extend(&g.sources[i]);
        }
    }
    count as u64
}
fn pair(
    g: &Graph,
    r: ResetPolicy,
    m: MarkPolicy,
    l: Limits,
    f: Faults,
    capture: bool,
) -> [u64; 22] {
    let mut a = Lab::new(g, capture, f);
    let mut b = Lab::new(g, capture, f);
    b.discovery = discovery(g);
    let x = reconstruct_with_policies(g.roots.len(), &mut a, l, r, m);
    let mut c = Lab::new(g, capture, f);
    c.best = true;
    let mut hybrid = Lab::new(g, capture, f);
    hybrid.best = true;
    hybrid.discovery = b.discovery;
    let mut guard = Lab::new(g, capture, f);
    guard.guard = true;
    let mut exp = Lab::new(g, capture, f);
    exp.expiry = true;
    exp.guard = true;
    let mut adapt = Lab::new(g, capture, f);
    adapt.adaptive = true;
    adapt.expiry = true;
    adapt.guard = true;
    let mut counts = [0; 22];
    for (policy, b, index) in [
        (CachePolicy::SplitDecoding, &mut b, 1),
        (CachePolicy::BestPrefix, &mut c, 2),
        (CachePolicy::BestThenSplit, &mut hybrid, 5),
        (CachePolicy::Guarded, &mut guard, 7),
        (CachePolicy::Expiring, &mut exp, 12),
        (CachePolicy::AdaptiveLease, &mut adapt, 17),
    ] {
        let y = reconstruct_with_cache(g.roots.len(), b, l, r, m, policy);
        assert_eq!(a.calls, b.calls);
        assert_eq!(a.marks, b.marks);
        assert_eq!(a.writes_by_vertex, b.writes_by_vertex);
        let (stats, u, v) = match (&x, y) {
            (Ok(x), Ok(y)) => {
                assert!(
                    f.call.is_none()
                        && f.phase.is_none()
                        && l.max_calls == u64::MAX
                        && l.max_route_steps == u64::MAX
                );
                assert_eq!(x.graph, y.graph);
                assert_eq!(x.stats, y.stats);
                assert_eq!(x.witnesses.len(), y.witnesses.len());
                for i in 0..x.witnesses.len() {
                    assert_eq!(x.witnesses.route(i), y.witnesses.route(i));
                }
                (x.stats, x.preparation, y.preparation)
            }
            (Err(x), Err(y)) => {
                assert!(
                    f.call.is_some()
                        || f.phase.is_some()
                        || l.max_calls != u64::MAX
                        || l.max_route_steps != u64::MAX
                );
                assert_eq!(x.kind, y.kind);
                assert_eq!(x.stats, y.stats);
                (x.stats, x.preparation, y.preparation)
            }
            _ => panic!("outcomes differ"),
        };
        assert_observed(stats, u, &a);
        assert_observed(stats, v, b);
        assert_eq!(u.unchanged_routes, v.unchanged_routes);
        counts[0] = u.rebuilt_ports;
        counts[index] = v.rebuilt_ports;
    }
    assert!(counts[2] <= counts[0]);
    counts[3] = c.extra_checks;
    counts[4] = c.wins;
    assert!(counts[5] <= counts[1]);
    counts[6] = hybrid.extra_checks;
    assert!(counts[7] <= counts[0]);
    assert!(counts[12] <= counts[0]);
    assert!(counts[17] <= counts[0]);
    counts[18..].copy_from_slice(&[
        adapt.extra_checks,
        adapt.wins,
        adapt.admissions,
        adapt.releases,
    ]);
    counts[13..17].copy_from_slice(&[exp.extra_checks, exp.wins, exp.admissions, exp.releases]);
    counts[8..12].copy_from_slice(&[guard.extra_checks, guard.wins, guard.skips, guard.retries]);
    counts
}
#[derive(Default)]
struct Totals {
    cases: u64,
    rows: [[u64; 4]; 6],
    best: [[u64; 6]; 6],
    hybrid: [[u64; 4]; 6],
    guarded: [[u64; 6]; 6],
    expiry: [[u64; 5]; 6],
    adaptive: [[u64; 5]; 6],
}
impl Totals {
    fn check(&mut self, g: &Graph) {
        self.cases += 1;
        for (i, r) in POLICIES.into_iter().enumerate() {
            for (j, m) in MARKS.into_iter().enumerate() {
                let [u, v, w, checks, wins, h, hchecks, z, q, hits, skips, retries, e, eq, eh, ad, rel, ar, aq, ah, aa, ae] =
                    pair(
                        g,
                        r,
                        m,
                        Limits::UNBOUNDED,
                        Faults::default(),
                        g.sources.len() < 4096,
                    );
                for (a, b) in self.adaptive[2 * i + j]
                    .iter_mut()
                    .zip([ar, aq, ah, aa, ae])
                {
                    *a += b;
                }
                for (a, b) in self.expiry[2 * i + j].iter_mut().zip([e, eq, eh, ad, rel]) {
                    *a += b;
                }
                for (a, b) in self.guarded[2 * i + j].iter_mut().zip([
                    z,
                    u64::from(z < u),
                    q,
                    hits,
                    skips,
                    retries,
                ]) {
                    *a += b;
                }
                for (a, b) in self.hybrid[2 * i + j].iter_mut().zip([
                    h,
                    u64::from(h < v),
                    u64::from(h > u),
                    hchecks,
                ]) {
                    *a += b;
                }
                for (a, b) in self.best[2 * i + j].iter_mut().zip([
                    w,
                    u64::from(w < u),
                    u64::from(w < v),
                    u64::from(w > v),
                    checks,
                    wins,
                ]) {
                    *a += b;
                }
                let row = &mut self.rows[2 * i + j];
                for (a, b) in row
                    .iter_mut()
                    .zip([u, v, u64::from(v < u), u64::from(v > u)])
                {
                    *a += b;
                }
            }
        }
    }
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
    totals.check(&equal_depths);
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
        totals.check(&chain(n, (0..n).collect()));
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

    totals.check(&chain(deep_n, vec![]));
    totals.check(&chain(deep_n, vec![0]));
    let before = totals.rows;
    let before_best = totals.best;
    let before_hybrid = totals.hybrid;
    totals.check(&chain(deep_n, (0..deep_n).collect()));
    let best_fanout: [u64; 6] = std::array::from_fn(|i| totals.best[i][0] - before_best[i][0]);
    let hybrid_fanout: [u64; 6] =
        std::array::from_fn(|i| totals.hybrid[i][0] - before_hybrid[i][0]);
    let mut deep = [[0u64; 2]; 6];
    for i in 0..6 {
        for j in 0..2 {
            deep[i][j] = totals.rows[i][j] - before[i][j];
        }
    }
    assert_eq!(
        (targeted_cases, family_cases, random_cases, totals.cases),
        (9, 460, 160, 197362)
    );
    let mut interrupted = 0;
    for g in [&shared, &all_targets, &multi_root] {
        for r in POLICIES {
            for m in MARKS {
                let mut lab = Lab::new(g, true, Faults::default());
                reconstruct_with_policies(g.roots.len(), &mut lab, Limits::UNBOUNDED, r, m)
                    .unwrap();
                let mut steps = 0;
                for (k, c) in lab.calls.iter().enumerate() {
                    let k = k as u64;
                    pair(
                        g,
                        r,
                        m,
                        Limits {
                            max_calls: k,
                            ..Limits::UNBOUNDED
                        },
                        Faults::default(),
                        true,
                    );
                    pair(
                        g,
                        r,
                        m,
                        Limits::UNBOUNDED,
                        Faults {
                            call: Some(k + 1),
                            phase: None,
                        },
                        true,
                    );
                    interrupted += 2;
                    if let Some(route) = &c.route {
                        steps += route.ports.len() as u64;
                        if !route.ports.is_empty() {
                            pair(
                                g,
                                r,
                                m,
                                Limits {
                                    max_route_steps: steps - 1,
                                    ..Limits::UNBOUNDED
                                },
                                Faults::default(),
                                true,
                            );
                            interrupted += 1;
                        }
                    }
                }
                for read in 1..=lab.stats.reads {
                    pair(
                        g,
                        r,
                        m,
                        Limits::UNBOUNDED,
                        Faults {
                            phase: Some((read, 2)),
                            call: None,
                        },
                        true,
                    );
                    interrupted += 1;
                }
            }
        }
    }
    for row in totals.guarded {
        assert!(row[4] > 0 && row[5] > 0);
    }
    println!(
        r#"{{"status":"PASS_EXACT","cases":{},"interrupted":{},"rows":{:?},"fanout":{:?},"best":{:?},"best_fanout":{:?},"hybrid":{:?},"hybrid_fanout":{:?},"guarded":{:?},"expiry":{:?},"adaptive":{:?}}}"#,
        totals.cases,
        interrupted,
        totals.rows,
        deep,
        totals.best,
        best_fanout,
        totals.hybrid,
        hybrid_fanout,
        totals.guarded,
        totals.expiry,
        totals.adaptive
    );
}
