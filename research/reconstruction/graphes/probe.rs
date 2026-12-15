//! Bounded active reconstruction under the static, contiguous-port probe model.
//!
//! The transport exposes only reset, mark and non-destructive phase reads.
//! A zero response certifies an absent route; transport failures are separate.
//! Representative paths form a discovery tree. At most two command paths
//! are cached, including while resolving shared vertices and cycles.

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Route {
    pub root: usize,
    pub ports: Vec<usize>,
}

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Graph {
    pub roots: Vec<usize>,
    pub sources: Vec<Vec<usize>>,
}

/// Implementations must finish each call and faithfully implement the model.
/// In particular, a timeout is an error, not a certified missing port (phase 0).
pub trait TryProbe {
    type Error;
    fn reset(&mut self) -> Result<(), Self::Error>;
    fn write(&mut self, route: &Route) -> Result<(), Self::Error>;
    fn read(&mut self, route: &Route) -> Result<u8, Self::Error>;
}

/// How decoding is scheduled and marks are cleared. For a fixed [`MarkPolicy`],
/// all policies use the same multiset of non-reset commands on a faithful probe.
/// [`Self::ByClass`] changes their order; the other two policies preserve the
/// original order.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ResetPolicy {
    /// Reset before every nonempty decoding pass (the original certificate).
    EveryPass,
    /// Keep marks when every still-ambiguous candidate set is unmarked.
    WhenNeeded,
    /// Exhaust unmarked, disjoint candidate classes before clearing marks.
    ByClass,
}

/// Which half of a candidate class is marked. All existing entry points retain
/// [`Self::HighBit`]; use [`reconstruct_with_policies`] to opt into shorter final
/// writes without changing the reset policy or adding a transport primitive.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum MarkPolicy {
    /// Mark candidates whose next binary bit is one (the original certificate).
    HighBit,
    /// For an entire class with exactly two candidates, mark the low candidate
    /// if its representative route is strictly shorter, then invert the read.
    /// Ties and nonterminal classes keep the original mask.
    ShorterTerminal,
}

/// Local route preparation. Neither choice changes transport commands.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum CachePolicy {
    /// Keep the last read or write, as in the original API.
    Shared,
    /// During decoding retain distinct read and write paths. Discovery uses
    /// one shared path, which becomes the initial read path.
    SplitDecoding,
    /// Reuse the longer prefix of two routes throughout reconstruction.
    /// Positive ties update the latest route. Zero ties preserve it.
    BestPrefix,
    /// BestPrefix in discovery, then SplitDecoding with an empty write
    /// path. Never rebuilds more ports than SplitDecoding.
    BestThenSplit,
    /// Suppress shallow secondary lookups, bound each search to one
    /// lookup and skip six eligible misses after an unsuccessful search.
    Guarded,
    /// Guarded with deep-only admission and a phase-dependent idle limit.
    /// Wait 32 routed commands after eviction before re-admission.
    Expiring,
    /// Start with 32 commands. Secondary hits extend retention in
    /// proportion to the reused prefix, with phase-specific caps.
    /// Discovery expires after 32 consecutive routed commands without a hit.
    /// Without surplus credit at decoding, use Expiring for the rest of the run.
    /// Extend a confirmed secondary match by up to three ports. During
    /// adaptive decoding a miss does not start a new six-request pause.
    /// After adaptive eviction, pre-size newly admitted buffers geometrically.
    AdaptiveLease,
}

/// Inclusive limits. Route steps count port traversals requested in read/write
/// commands, not transport time or the cost of a global reset.
#[derive(Clone, Copy, Debug)]
pub struct Limits {
    pub max_roots: usize,
    pub max_vertices: usize,
    pub max_edges: usize,
    pub max_route_len: usize,
    pub max_calls: u64,
    pub max_route_steps: u64,
}

impl Limits {
    /// For finite laboratory oracles only. Live callers should supply bounds.
    pub const UNBOUNDED: Self = Self {
        max_roots: usize::MAX,
        max_vertices: usize::MAX,
        max_edges: usize::MAX,
        max_route_len: usize::MAX,
        max_calls: u64::MAX,
        max_route_steps: u64::MAX,
    };
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Limit {
    Roots,
    Vertices,
    Edges,
    RouteLength,
    Calls,
    RouteSteps,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Operation {
    Reset,
    Write,
    Read,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Stage {
    Discovery,
    Decoding,
}

#[derive(Clone, Debug, PartialEq, Eq)]
pub enum ErrorKind<E> {
    LimitExceeded(Limit),
    Probe { operation: Operation, source: E },
    MissingRoot(usize),
    UnexpectedPhase { stage: Stage, phase: u8 },
    InvalidCode { code: usize, choices: usize },
    CounterOverflow,
}

/// Attempted calls, including a transport call that returns an error. Rejected
/// commands consume no budget. Description counts exclude the scratch route.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct Stats {
    pub reads: u64,
    pub writes: u64,
    pub resets: u64,
    pub calls: u64,
    pub route_steps: u64,
    pub max_route_len: usize,
    pub pending_routes: usize,
    pub representative_routes: usize,
}

/// Controller-side path preparation for attempted read/write commands. These
/// counts do not measure transport work or elapsed time. Each requested port
/// is either rebuilt or reused, so their sum equals [`Stats::route_steps`].
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct PreparationStats {
    pub rebuilt_ports: u64,
    pub reused_ports: u64,
    /// Complete route equal to the preceding read/write route; resets ignored.
    pub unchanged_routes: u64,
    /// Largest cached path, including its root. Zero before any routed command.
    pub max_cached_nodes: usize,
    // Optional bench counters, absent in ordinary builds.
    #[cfg(lookup_audit)]
    pub(crate) lookup: [u64; 5],
    #[cfg(all(shallow_cache, lookup_audit))]
    pub(crate) shallow: [u64; 2],
    // Short, divergent, resumed miss, resumed hit, direct-window lookup.
    #[cfg(all(lookup_audit, stride_backoff))]
    pub(crate) pauses: [u64; 5],
}

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Failure<E> {
    pub kind: ErrorKind<E>,
    pub stats: Stats,
    pub preparation: PreparationStats,
}

// A child points to an earlier representative, not to an unknown graph ID.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Access {
    Root(usize),
    Child { parent: usize, port: usize },
}

#[cfg(any(
    all(root_filter, branch_filter),
    all(root_filter, third_filter),
    all(branch_filter, third_filter)
))]
compile_error!("choose only one secondary prefix filter");

#[cfg(any(root_filter, branch_filter, third_filter))]
const ANCHOR_DEPTH: usize = if cfg!(third_filter) {
    3
} else if cfg!(branch_filter) {
    1
} else {
    0
};

#[cfg(not(any(root_filter, branch_filter, third_filter)))]
#[derive(Clone, Debug)]
struct Representative {
    access: Access,
    depth: usize,
}

#[cfg(not(any(root_filter, branch_filter, third_filter)))]
impl Representative {
    fn new(_: &Witnesses, access: Access, depth: usize) -> Self {
        Self { access, depth }
    }
    fn access(&self) -> Access {
        self.access
    }
}

#[cfg(any(root_filter, branch_filter, third_filter))]
#[derive(Clone, Debug)]
struct Representative {
    // Depth zero identifies roots, so no enum tag is needed here.
    depth: usize,
    // Root number at depth zero. For positive depths inherit either
    // the root number or the canonical index at ANCHOR_DEPTH.
    anchor: usize,
    parent: usize,
    port: usize,
}

#[cfg(any(root_filter, branch_filter, third_filter))]
impl Representative {
    fn new(paths: &Witnesses, access: Access, depth: usize) -> Self {
        match access {
            Access::Root(root) => Self {
                anchor: root,
                depth,
                parent: 0,
                port: 0,
            },
            Access::Child { parent, port } => Self {
                anchor: if depth == ANCHOR_DEPTH {
                    paths.len()
                } else {
                    paths.entries[parent].anchor
                },
                depth,
                parent,
                port,
            },
        }
    }

    fn access(&self) -> Access {
        if self.depth == 0 {
            Access::Root(self.anchor)
        } else {
            Access::Child {
                parent: self.parent,
                port: self.port,
            }
        }
    }
}

/// Compact discovery paths, in the same canonical order as the graph vertices.
/// Materializing one witness costs O(depth); no vector of all paths is stored.
#[derive(Clone, Debug, Default)]
pub struct Witnesses {
    entries: Vec<Representative>,
}

impl Witnesses {
    pub fn len(&self) -> usize {
        self.entries.len()
    }

    pub fn is_empty(&self) -> bool {
        self.entries.is_empty()
    }

    pub fn route(&self, vertex: usize) -> Option<Route> {
        let access = self.entries.get(vertex)?.access();
        let mut route = Route {
            root: 0,
            ports: vec![],
        };
        self.materialize(access, &mut route);
        Some(route)
    }

    fn depth(&self, access: Access) -> Option<usize> {
        match access {
            Access::Root(_) => Some(0),
            Access::Child { parent, .. } => self.entries[parent].depth.checked_add(1),
        }
    }

    fn materialize(&self, mut access: Access, route: &mut Route) {
        route.ports.clear();
        loop {
            match access {
                Access::Root(root) => {
                    route.root = root;
                    route.ports.reverse();
                    return;
                }
                Access::Child { parent, port } => {
                    route.ports.push(port);
                    access = self.entries[parent].access();
                }
            }
        }
    }
}

#[derive(Clone, Debug)]
pub struct Reconstruction {
    pub graph: Graph,
    pub witnesses: Witnesses,
    pub stats: Stats,
    pub preparation: PreparationStats,
}

#[derive(Clone, Copy)]
enum Link {
    Fresh(usize),
    Pending(usize),
}

struct Repeat {
    access: Access,
    choices: usize,
    code: usize,
    // Meaningful only while this route is unresolved: all of its remaining
    // candidates have the mark observed at the preceding decoding read.
    marked: bool,
}

// Every member has the same low-bit prefix and is still ambiguous at `step`.
// Distinct frontier classes have incompatible prefixes, hence disjoint sets
// of possible representatives even when their individual choice counts differ.
struct Class {
    code: usize,
    step: usize,
    routes: Vec<usize>,
}

// Every active route in this class has candidates code and code + step. If
// these are its union's only candidates, either response resolves every route:
// the inverted marks cannot survive into an active child of this class.
fn shorter_terminal(paths: &Witnesses, code: usize, step: usize, cutoff: usize) -> bool {
    let Some(high) = code.checked_add(step) else {
        return false;
    };
    high < cutoff && cutoff - high <= step && paths.entries[code].depth < paths.entries[high].depth
}

// A compact key stores the root at depth zero and the parent elsewhere.
// The route already owns the matching port. Both vectors move together.
#[derive(Clone, Copy, PartialEq, Eq)]
struct CacheKey(usize);

impl CacheKey {
    fn encode(access: Access) -> Self {
        match access {
            Access::Root(root) => Self(root),
            Access::Child { parent, .. } => Self(parent),
        }
    }

    fn matches(keys: &[Self], route: &Route, depth: usize, access: Access) -> bool {
        match access {
            Access::Root(root) => depth == 0 && keys.first() == Some(&Self(root)),
            Access::Child { parent, port } => {
                depth > 0
                    && keys.get(depth) == Some(&Self(parent))
                    && route.ports.get(depth - 1) == Some(&port)
            }
        }
    }
}

#[cfg(all(direct_window, not(stride_backoff)))]
compile_error!("direct_window requires stride_backoff");

// Experimental pacing only for adaptive decoding writes. The first
// miss is retried immediately. A changing stride cancels the pause.
#[cfg(stride_backoff)]
#[derive(Default)]
struct WriteRun {
    stride: usize,
    penalty: u8,
    #[cfg(direct_window)]
    direct: u8,
    left: u8,
}

#[cfg(stride_backoff)]
impl WriteRun {
    fn begin(&mut self, stride: usize) {
        if self.stride != stride {
            *self = Self {
                stride,
                ..Self::default()
            };
        }
    }

    fn defer(&mut self) -> bool {
        if self.left == 0 {
            return false;
        }
        self.left -= 1;
        true
    }

    #[cfg(direct_window)]
    fn window_miss(&mut self, inconclusive: bool) {
        // A speculative prefix check followed by a full miss paid twice.
        // Leave the next eight eligible misses out of the training sample.
        if inconclusive {
            self.left = 0;
            self.penalty = 0;
            self.direct = 8;
            return;
        }
        if self.direct > 0 {
            self.direct -= 1;
            return;
        }
        self.miss();
    }

    fn miss(&mut self) {
        if self.stride != 0 {
            self.penalty = (self.penalty * 2).clamp(1, 16);
            self.left = if self.penalty == 1 { 0 } else { self.penalty };
        }
    }
}

#[cfg(all(shallow_run, not(shallow_cache)))]
compile_error!("shallow_run requires shallow_cache");

struct Controller<'a, P: TryProbe> {
    #[cfg(shallow_run)]
    short_run: u8,
    probe: &'a mut P,
    limits: Limits,
    stats: Stats,
    preparation: PreparationStats,
    cache_policy: CachePolicy,
    lifetime: u16,
    idle: u8,
    presize_on_admission: bool,
    cooldown: u8,
    #[cfg(stride_backoff)]
    run: WriteRun,
    write_active: bool,
    spare: Option<(Route, Vec<CacheKey>)>,
    scratch: Route,
    // Structural access at every depth, including Root at depth zero. The
    // cache describes requested paths even when their last port was absent.
    cached: Vec<CacheKey>,
    // Reverse-order suffix, reused between commands instead of reallocating.
    suffix: Vec<Access>,
}

impl<P: TryProbe> Controller<'_, P> {
    fn charge(&mut self, operation: Operation, depth: usize) -> Result<(), ErrorKind<P::Error>> {
        if depth > self.limits.max_route_len {
            return Err(ErrorKind::LimitExceeded(Limit::RouteLength));
        }
        let steps = u64::try_from(depth).map_err(|_| ErrorKind::CounterOverflow)?;
        let calls = self
            .stats
            .calls
            .checked_add(1)
            .ok_or(ErrorKind::CounterOverflow)?;
        let route_steps = self
            .stats
            .route_steps
            .checked_add(steps)
            .ok_or(ErrorKind::CounterOverflow)?;
        if calls > self.limits.max_calls {
            return Err(ErrorKind::LimitExceeded(Limit::Calls));
        }
        if route_steps > self.limits.max_route_steps {
            return Err(ErrorKind::LimitExceeded(Limit::RouteSteps));
        }
        // Each individual count is bounded by the checked total number of calls.
        match operation {
            Operation::Read => self.stats.reads += 1,
            Operation::Write => self.stats.writes += 1,
            Operation::Reset => self.stats.resets += 1,
        }
        self.stats.calls = calls;
        self.stats.route_steps = route_steps;
        self.stats.max_route_len = self.stats.max_route_len.max(depth);
        Ok(())
    }

    fn reset(&mut self) -> Result<(), ErrorKind<P::Error>> {
        self.charge(Operation::Reset, 0)?;
        #[cfg(shallow_run)]
        {
            self.short_run = 0;
        }
        #[cfg(stride_backoff)]
        {
            self.run = WriteRun::default();
        }
        // A stale discovery path must not earn a long decoding lease.
        if self.stats.resets == 2 && self.cache_policy == CachePolicy::AdaptiveLease {
            if self.spare.is_some() && self.lifetime > 32 {
                self.lifetime *= 16;
            } else {
                self.cache_policy = CachePolicy::Expiring;
            }
        }

        self.probe.reset().map_err(|source| ErrorKind::Probe {
            operation: Operation::Reset,
            source,
        })
    }

    fn prepare(
        &mut self,
        paths: &Witnesses,
        access: Access,
        operation: Operation,
    ) -> Result<(), ErrorKind<P::Error>> {
        let depth = paths.depth(access).ok_or(ErrorKind::CounterOverflow)?;
        self.charge(operation, depth)?;
        #[cfg(stride_backoff)]
        if self.cache_policy == CachePolicy::AdaptiveLease && self.stats.resets > 1 {
            self.run.begin(if operation == Operation::Write {
                depth.saturating_sub(self.scratch.ports.len())
            } else {
                0
            });
        }
        // Observe adjacency before selecting the cache. A rejected operation
        // cannot switch slots. Resets never enter this function.
        let unchanged = self.scratch.ports.len() == depth
            && CacheKey::matches(&self.cached, &self.scratch, depth, access);
        if self.cache_policy == CachePolicy::SplitDecoding {
            if let Some((route, nodes)) = &mut self.spare {
                let writing = operation == Operation::Write;
                if writing != self.write_active {
                    std::mem::swap(route, &mut self.scratch);
                    std::mem::swap(nodes, &mut self.cached);
                    self.write_active = writing;
                }
            }
        }
        self.preparation.unchanged_routes += u64::from(unchanged);
        // No checkpoint below depth four. With neither a spare nor a
        // readmission delay, there is no lease to advance. Only overwrite
        // existing slots so the ordinary growth policy stays in charge.
        #[cfg(shallow_run)]
        let short = {
            // Eight accepted short commands, counting this one. Changes
            // between one and two ports do not break a shallow sequence.
            self.short_run = if (1..=2).contains(&depth) {
                (self.short_run + 1).min(8)
            } else {
                0
            };
            self.short_run == 8
        };
        #[cfg(all(shallow_cache, not(shallow_run)))]
        let short = depth == 1 || depth == 2;
        #[cfg(shallow_cache)]
        if short
            && self.scratch.ports.len() == depth
            && self.spare.is_none()
            && self.lifetime == 0
            && matches!(
                self.cache_policy,
                CachePolicy::AdaptiveLease | CachePolicy::Expiring
            )
            && self.suffix.capacity() > depth
        {
            let Access::Child { parent, port } = access else {
                unreachable!("positive depth");
            };
            #[cfg(lookup_audit)]
            {
                self.preparation.shallow[depth - 1] += 1;
            }
            let mut rebuilt = usize::from(!unchanged);
            if self.cached[depth] != CacheKey(parent) {
                let root = if depth == 2 {
                    let Access::Child {
                        parent: root,
                        port: first,
                    } = paths.entries[parent].access()
                    else {
                        unreachable!("positive parent depth");
                    };
                    self.cached[1] = CacheKey(root);
                    self.scratch.ports[0] = first;
                    root
                } else {
                    parent
                };
                let Access::Root(number) = paths.entries[root].access() else {
                    unreachable!("root depth");
                };
                self.cached[0] = CacheKey(number);
                self.scratch.root = number;
                self.cached[depth] = CacheKey(parent);
                rebuilt = depth;
            }
            self.scratch.ports[depth - 1] = port;
            self.preparation.rebuilt_ports += rebuilt as u64;
            self.preparation.reused_ports += (depth - rebuilt) as u64;
            return Ok(());
        }
        self.materialize_cached(paths, access, depth);
        Ok(())
    }

    fn materialize_cached(&mut self, paths: &Witnesses, mut access: Access, depth: usize) {
        // An Access uniquely identifies its structural path: representative
        // paths are distinct, and a Child includes both its parent and port.
        // Matching it at the same depth therefore matches the entire prefix.
        self.suffix.clear();
        // A single checkpoint. Zero disables it for shallow requests.
        let adaptive = self.cache_policy == CachePolicy::AdaptiveLease;
        let expires = adaptive || self.cache_policy == CachePolicy::Expiring;
        let mut hit = false;
        let checkpoint = if (self.cache_policy == CachePolicy::Guarded || expires) && depth >= 4 {
            (depth - 3).max(4)
        } else {
            0
        };
        let mut cursor_depth = depth;
        let common = loop {
            // Both slots participate in a single ascent. At depth zero
            // neither can save a port, so replace the older route and
            // materialize the requested root even if it matches.
            if matches!(
                self.cache_policy,
                CachePolicy::BestPrefix | CachePolicy::BestThenSplit
            ) {
                if cursor_depth > 0
                    && CacheKey::matches(&self.cached, &self.scratch, cursor_depth, access)
                {
                    break Some(cursor_depth);
                }
                let (route, nodes) = self.spare.as_mut().expect("two prefix slots");
                if cursor_depth == 0 || CacheKey::matches(nodes, route, cursor_depth, access) {
                    std::mem::swap(route, &mut self.scratch);
                    std::mem::swap(nodes, &mut self.cached);
                    if cursor_depth == 0 {
                        self.suffix.push(access);
                        break None;
                    }
                    break Some(cursor_depth);
                }
            } else if CacheKey::matches(&self.cached, &self.scratch, cursor_depth, access) {
                break Some(cursor_depth);
            }
            if checkpoint != 0 && cursor_depth == checkpoint {
                if self.cooldown > 0 {
                    self.cooldown -= 1;
                } else if let Some((route, nodes)) = &mut self.spare {
                    #[cfg(stride_backoff)]
                    let paused = self.run.defer();
                    #[cfg(not(stride_backoff))]
                    let paused = false;
                    // During a pause require proof that a hit is impossible.
                    // A checkpoint is at least four ports deep. Even for a
                    // missing terminal port, its parent is a representative.
                    #[cfg(any(root_filter, branch_filter, third_filter, stride_backoff))]
                    let reject = if paused
                        || (expires && cfg!(any(root_filter, branch_filter, third_filter)))
                    {
                        if route.ports.len() < checkpoint {
                            Some(0)
                        } else {
                            let Access::Child { parent, .. } = access else {
                                unreachable!("positive checkpoint");
                            };
                            #[cfg(any(root_filter, branch_filter, third_filter))]
                            let (expected, stored) = {
                                let stored = if ANCHOR_DEPTH == 0 {
                                    route.root
                                } else {
                                    nodes[ANCHOR_DEPTH + 1].0
                                };
                                (paths.entries[parent].anchor, stored)
                            };
                            // At k >= 4 the parent is itself a child. Its parent
                            // identifies the prefix at k-2, as does slot k-1
                            // of the spare. Equality still requires a full probe.
                            #[cfg(not(any(root_filter, branch_filter, third_filter)))]
                            let (expected, stored) = {
                                let Access::Child {
                                    parent: grandparent,
                                    ..
                                } = paths.entries[parent].access()
                                else {
                                    unreachable!("checkpoint parent has positive depth");
                                };
                                (grandparent, nodes[checkpoint - 1].0)
                            };
                            (expected != stored).then_some(1)
                        }
                    } else {
                        None
                    };
                    #[cfg(not(any(root_filter, branch_filter, third_filter, stride_backoff)))]
                    let reject: Option<usize> = None;
                    #[cfg(all(lookup_audit, direct_window, stride_backoff))]
                    if self.run.direct > 0 {
                        self.preparation.pauses[4] += 1;
                    }
                    if paused && reject.is_some() {
                        #[cfg(all(lookup_audit, stride_backoff))]
                        {
                            self.preparation.pauses[reject.unwrap()] += 1;
                        }
                        #[cfg(lookup_audit)]
                        assert!(!CacheKey::matches(nodes, route, cursor_depth, access));
                    } else {
                        #[cfg(all(stride_backoff, not(direct_window)))]
                        if paused {
                            self.run = WriteRun::default();
                        }
                        #[cfg(lookup_audit)]
                        {
                            self.preparation.lookup[reject.unwrap_or(2)] += 1;
                        }
                        if reject.is_none() && CacheKey::matches(nodes, route, cursor_depth, access)
                        {
                            #[cfg(lookup_audit)]
                            {
                                self.preparation.lookup[3] += 1;
                            }
                            #[cfg(all(lookup_audit, stride_backoff))]
                            if paused {
                                self.preparation.pauses[3] += 1;
                            }
                            hit = true;
                            std::mem::swap(route, &mut self.scratch);
                            std::mem::swap(nodes, &mut self.cached);
                            // Extend only a confirmed hit. At most three suffix
                            // entries remain, nearest ancestor last. Credit still
                            // depends on the checkpoint, not the longer match.
                            if adaptive {
                                while let Some(&next) = self.suffix.last() {
                                    #[cfg(lookup_audit)]
                                    {
                                        self.preparation.lookup[4] += 1;
                                    }
                                    if !CacheKey::matches(
                                        &self.cached,
                                        &self.scratch,
                                        cursor_depth + 1,
                                        next,
                                    ) {
                                        break;
                                    }
                                    self.suffix.pop();
                                    cursor_depth += 1;
                                }
                            }
                            break Some(cursor_depth);
                        }
                        #[cfg(all(lookup_audit, stride_backoff))]
                        if paused {
                            self.preparation.pauses[2] += 1;
                        }
                        #[cfg(all(stride_backoff, direct_window))]
                        self.run.window_miss(paused);
                        #[cfg(all(stride_backoff, not(direct_window)))]
                        self.run.miss();
                        self.cooldown = if adaptive && self.stats.resets > 1 {
                            0
                        } else {
                            6
                        };
                    }
                }
            }
            self.suffix.push(access);
            match access {
                Access::Root(_) => break None,
                Access::Child { parent, .. } => {
                    access = paths.entries[parent].access();
                    cursor_depth = paths.entries[parent].depth;
                }
            }
        };
        let reused = common.unwrap_or(0);
        // No common port: seed the spare without copying the old path.
        // Force root installation even if the primary root matched.
        let mut seed = checkpoint != 0 && reused == 0;
        if expires {
            // With a spare, lifetime counts remaining idle requests.
            // Without one, it counts requests barred from reallocation.
            seed &= self.cached.len() > 4;
            // Decoding may alternate long runs of writes and reads.
            let lease = if adaptive {
                32
            } else if self.stats.resets > 1 {
                2048
            } else {
                32
            };
            if hit {
                #[cfg(stride_backoff)]
                {
                    self.run = WriteRun::default();
                }
                self.idle = 0;
                self.lifetime = if adaptive {
                    let credit = checkpoint.min(4096) as u16;
                    let cap = if self.stats.resets > 1 { 4096 } else { 256 };
                    self.lifetime
                        .saturating_sub(1)
                        .saturating_add(credit)
                        .clamp(32, cap)
                } else {
                    lease
                };
            } else if self.spare.is_some() {
                self.lifetime -= 1;
                if adaptive && self.stats.resets < 2 {
                    self.idle += 1;
                }
                if self.lifetime == 0 || self.idle == 32 {
                    #[cfg(stride_backoff)]
                    {
                        self.run = WriteRun::default();
                    }
                    self.idle = 0;
                    self.spare = None;
                    self.presize_on_admission |= adaptive;
                    self.cooldown = 0;
                    self.lifetime = 32;
                    seed = false;
                }
            } else if self.lifetime > 0 {
                self.lifetime -= 1;
                seed = false;
            } else if seed {
                self.lifetime = lease;
            }
        }
        let common = if seed {
            // After an adaptive eviction, avoid growing both empty vectors
            // by successive pushes on readmission. The full suffix already
            // exists, so depth + 1 fits. Keep geometric slack for later steps.
            let presize = self.presize_on_admission;
            let (route, nodes) = self.spare.get_or_insert_with(|| {
                (
                    Route {
                        root: 0,
                        ports: Vec::with_capacity(if presize {
                            depth.next_power_of_two()
                        } else {
                            0
                        }),
                    },
                    Vec::with_capacity(if presize {
                        (depth + 1).next_power_of_two()
                    } else {
                        0
                    }),
                )
            });
            std::mem::swap(route, &mut self.scratch);
            std::mem::swap(nodes, &mut self.cached);
            if common.is_some() {
                self.suffix.push(access);
            }
            None
        } else {
            common
        };
        if let Some(prefix) = common {
            // The matching cached entry exists, so prefix + 1 cannot overflow.
            self.cached.truncate(prefix + 1);
            self.scratch.ports.truncate(prefix);
        } else {
            self.cached.clear();
            self.scratch.ports.clear();
        }
        for &node in self.suffix.iter().rev() {
            match node {
                Access::Root(root) => self.scratch.root = root,
                Access::Child { port, .. } => self.scratch.ports.push(port),
            }
            self.cached.push(CacheKey::encode(node));
        }
        // charge() has already accepted the complete depth and call. These
        // nonnegative partitions are bounded by the checked route_steps total;
        // unchanged_routes is bounded by the checked total number of calls.
        self.preparation.rebuilt_ports += (depth - reused) as u64;
        self.preparation.reused_ports += reused as u64;
        self.preparation.max_cached_nodes =
            self.preparation.max_cached_nodes.max(self.cached.len());
    }

    fn write(&mut self, paths: &Witnesses, access: Access) -> Result<(), ErrorKind<P::Error>> {
        self.prepare(paths, access, Operation::Write)?;
        self.probe
            .write(&self.scratch)
            .map_err(|source| ErrorKind::Probe {
                operation: Operation::Write,
                source,
            })
    }

    fn read(&mut self, paths: &Witnesses, access: Access) -> Result<u8, ErrorKind<P::Error>> {
        self.prepare(paths, access, Operation::Read)?;
        self.probe
            .read(&self.scratch)
            .map_err(|source| ErrorKind::Probe {
                operation: Operation::Read,
                source,
            })
    }

    fn discover(
        &mut self,
        paths: &mut Witnesses,
        pending: &mut Vec<Repeat>,
        access: Access,
        edges: &mut usize,
    ) -> Result<Option<Link>, ErrorKind<P::Error>> {
        let phase = self.read(paths, access)?;
        match phase {
            0 => return Ok(None),
            1 => (),
            3 if !paths.is_empty() => (),
            _ => {
                return Err(ErrorKind::UnexpectedPhase {
                    stage: Stage::Discovery,
                    phase,
                })
            }
        }
        // Test the edge bound after the read: at the exact limit, a missing-port
        // sentinel must still be allowed. No further mark is sent on overflow.
        if matches!(access, Access::Child { .. }) {
            if *edges >= self.limits.max_edges {
                return Err(ErrorKind::LimitExceeded(Limit::Edges));
            }
            *edges = edges.checked_add(1).ok_or(ErrorKind::CounterOverflow)?;
        }
        if phase == 1 {
            if paths.len() >= self.limits.max_vertices {
                return Err(ErrorKind::LimitExceeded(Limit::Vertices));
            }
            let depth = paths.depth(access).ok_or(ErrorKind::CounterOverflow)?;
            self.write(paths, access)?;
            let vertex = paths.len();
            paths
                .entries
                .push(Representative::new(paths, access, depth));
            self.stats.representative_routes = paths.len();
            Ok(Some(Link::Fresh(vertex)))
        } else {
            let index = pending.len();
            pending.push(Repeat {
                access,
                choices: paths.len(),
                code: 0,
                marked: true,
            });
            self.stats.pending_routes = pending.len();
            Ok(Some(Link::Pending(index)))
        }
    }

    fn reconstruct(
        &mut self,
        root_count: usize,
        reset_policy: ResetPolicy,
        mark_policy: MarkPolicy,
    ) -> Result<(Graph, Witnesses), ErrorKind<P::Error>> {
        if root_count > self.limits.max_roots {
            return Err(ErrorKind::LimitExceeded(Limit::Roots));
        }
        let mut paths = Witnesses::default();
        let mut pending = vec![];
        let mut roots = vec![];
        let mut rows = vec![];
        let mut edges = 0;
        self.reset()?;
        for root in 0..root_count {
            let link = self
                .discover(&mut paths, &mut pending, Access::Root(root), &mut edges)?
                .ok_or(ErrorKind::MissingRoot(root))?;
            roots.push(link);
        }
        while rows.len() < paths.len() {
            let mut row = vec![];
            loop {
                let access = Access::Child {
                    parent: rows.len(),
                    port: row.len(),
                };
                match self.discover(&mut paths, &mut pending, access, &mut edges)? {
                    Some(link) => row.push(link),
                    None => break,
                }
            }
            rows.push(row);
        }

        if self.cache_policy == CachePolicy::BestThenSplit {
            // The active route equals the shared discovery tail. Retain the
            // allocation, but no prefix, for the first decoding write.
            let (route, nodes) = self.spare.as_mut().expect("two prefix slots");
            route.ports.clear();
            nodes.clear();
            self.cache_policy = CachePolicy::SplitDecoding;
        } else if self.cache_policy == CachePolicy::SplitDecoding {
            self.spare = Some((
                Route {
                    root: 0,
                    ports: vec![],
                },
                vec![],
            ));
        }
        if reset_policy == ResetPolicy::ByClass {
            self.decode_classes(&paths, &mut pending, mark_policy)?;
        } else {
            self.decode_passes(&paths, &mut pending, reset_policy, mark_policy)?;
        }
        let resolve = |link| match link {
            Link::Fresh(index) => index,
            Link::Pending(index) => pending[index].code,
        };
        Ok((
            Graph {
                roots: roots.into_iter().map(resolve).collect(),
                sources: rows
                    .into_iter()
                    .map(|row| row.into_iter().map(resolve).collect())
                    .collect(),
            },
            paths,
        ))
    }

    fn decode_passes(
        &mut self,
        paths: &Witnesses,
        pending: &mut [Repeat],
        reset_policy: ResetPolicy,
        mark_policy: MarkPolicy,
    ) -> Result<(), ErrorKind<P::Error>> {
        // At bit j the candidates for a repeated route are c modulo 2^j in
        // [0, choices). Only mark vertices still possible for an active route.
        // This leaves every decoded binary bit unchanged and can omit entire
        // passes; terminal inversion may complement the measured phase.
        let mut thresholds: Vec<usize> = vec![];
        let mut inverted: Vec<bool> = vec![];
        for bit in 0..usize::BITS {
            let step = 1usize << bit;
            thresholds.clear();
            let mut last_choice = 0;
            let mut reset_required = reset_policy == ResetPolicy::EveryPass;
            for repeat in pending.iter() {
                if repeat.code >= repeat.choices {
                    return Err(ErrorKind::InvalidCode {
                        code: repeat.code,
                        choices: repeat.choices,
                    });
                }
                if step < repeat.choices - repeat.code {
                    reset_required |= repeat.marked;
                    if thresholds.len() <= repeat.code {
                        thresholds.resize(repeat.code + 1, 0);
                    }
                    thresholds[repeat.code] = thresholds[repeat.code].max(repeat.choices);
                    last_choice = last_choice.max(repeat.choices);
                }
            }
            if last_choice == 0 {
                break;
            }
            // Each active candidate set is monochromatic. If all are already
            // unmarked, retained marks lie outside their union and cannot affect
            // this pass. Resolved routes never become active again, so their
            // possibly stale `marked` flags must not trigger a reset.
            if reset_required {
                self.reset()?;
            }
            // Decide once per class. An inverted class contributes exactly one
            // write to this pass; replace it in place to preserve call order.
            inverted.clear();
            if mark_policy == MarkPolicy::ShorterTerminal {
                inverted.extend(
                    thresholds
                        .iter()
                        .enumerate()
                        .map(|(code, &cutoff)| shorter_terminal(paths, code, step, cutoff)),
                );
            }
            for (index, representative) in paths.entries.iter().take(last_choice).enumerate() {
                let code = index & (step - 1);
                let cutoff = thresholds.get(code).copied().unwrap_or(0);
                if index & step != 0 && index < cutoff {
                    let access = if inverted.get(code).copied().unwrap_or(false) {
                        paths.entries[code].access()
                    } else {
                        representative.access()
                    };
                    self.write(paths, access)?;
                }
            }
            for repeat in pending.iter_mut() {
                if step >= repeat.choices - repeat.code {
                    continue;
                }
                match self.read(paths, repeat.access)? {
                    phase @ (1 | 3) => {
                        let invert = inverted.get(repeat.code).copied().unwrap_or(false);
                        // This flag describes the actual phase, not the decoded
                        // bit. Inverted routes resolve now and cannot request a
                        // later reset through their retained mark.
                        repeat.marked = phase == 3;
                        if repeat.marked ^ invert {
                            repeat.code = repeat
                                .code
                                .checked_add(step)
                                .ok_or(ErrorKind::CounterOverflow)?;
                        }
                    }
                    phase => {
                        return Err(ErrorKind::UnexpectedPhase {
                            stage: Stage::Decoding,
                            phase,
                        })
                    }
                }
                if repeat.code >= repeat.choices {
                    return Err(ErrorKind::InvalidCode {
                        code: repeat.code,
                        choices: repeat.choices,
                    });
                }
            }
        }
        Ok(())
    }

    fn decode_classes(
        &mut self,
        paths: &Witnesses,
        pending: &mut [Repeat],
        mark_policy: MarkPolicy,
    ) -> Result<(), ErrorKind<P::Error>> {
        let routes: Vec<_> = pending
            .iter()
            .enumerate()
            .filter_map(|(index, repeat)| (repeat.choices > 1).then_some(index))
            .collect();
        if routes.is_empty() {
            return Ok(());
        }
        let mut ready: Vec<Class> = vec![];
        // Discovery left all representatives marked. The first reset therefore
        // obeys exactly the same rule as the subsequent frontier resets.
        let mut marked = vec![Class {
            code: 0,
            step: 1,
            routes,
        }];
        loop {
            if ready.is_empty() {
                if marked.is_empty() {
                    return Ok(());
                }
                self.reset()?;
                std::mem::swap(&mut ready, &mut marked);
            }
            let class = ready.pop().expect("a nonempty frontier was selected");
            let cutoff = class
                .routes
                .iter()
                .map(|&index| pending[index].choices)
                .max()
                .expect("only nonempty classes enter the frontier");
            let one_code = class
                .code
                .checked_add(class.step)
                .ok_or(ErrorKind::CounterOverflow)?;
            let inverted = mark_policy == MarkPolicy::ShorterTerminal
                && shorter_terminal(paths, class.code, class.step, cutoff);
            if inverted {
                self.write(paths, paths.entries[class.code].access())?;
            } else {
                let mut vertex = one_code;
                // Enumerate this class's targeted mask directly. Other frontier
                // classes are disjoint, so their marks cannot affect these reads.
                while vertex < cutoff {
                    self.write(paths, paths.entries[vertex].access())?;
                    let Some(next) = vertex
                        .checked_add(class.step)
                        .and_then(|next| next.checked_add(class.step))
                    else {
                        break;
                    };
                    vertex = next;
                }
            }
            let next_step = class.step.checked_mul(2);
            let mut zero = vec![];
            let mut one = vec![];
            for index in class.routes {
                let repeat = &mut pending[index];
                match self.read(paths, repeat.access)? {
                    phase @ (1 | 3) => {
                        repeat.marked = phase == 3;
                        if repeat.marked ^ inverted {
                            repeat.code = repeat
                                .code
                                .checked_add(class.step)
                                .ok_or(ErrorKind::CounterOverflow)?;
                        }
                    }
                    phase => {
                        return Err(ErrorKind::UnexpectedPhase {
                            stage: Stage::Decoding,
                            phase,
                        })
                    }
                }
                if repeat.code >= repeat.choices {
                    return Err(ErrorKind::InvalidCode {
                        code: repeat.code,
                        choices: repeat.choices,
                    });
                }
                if next_step.is_some_and(|step| step < repeat.choices - repeat.code) {
                    if repeat.marked {
                        one.push(index);
                    } else {
                        zero.push(index);
                    }
                }
            }
            if let Some(step) = next_step {
                if !one.is_empty() {
                    marked.push(Class {
                        code: one_code,
                        step,
                        routes: one,
                    });
                }
                if !zero.is_empty() {
                    ready.push(Class {
                        code: class.code,
                        step,
                        routes: zero,
                    });
                }
            }
        }
    }
}

/// Reconstruct the reachable graph, preserving roots, port order and sharing.
/// Uses [`ResetPolicy::EveryPass`] to preserve the original command certificate.
/// On failure, return the attempted-command counters and no partial graph.
/// The probe's marks are not reset on return; cleanup is the caller's policy.
pub fn reconstruct_bounded<P: TryProbe>(
    root_count: usize,
    probe: &mut P,
    limits: Limits,
) -> Result<Reconstruction, Failure<P::Error>> {
    reconstruct_with_reset_policy(root_count, probe, limits, ResetPolicy::EveryPass)
}

/// Reconstruct with a choice of reset policy, using the same inclusive budgets.
/// [`ResetPolicy::WhenNeeded`] preserves the masks, reads and writes while
/// omitting resets that cannot change any still-ambiguous candidate's response.
/// [`ResetPolicy::ByClass`] further reduces resets by allowing disjoint candidate
/// classes to advance independently. It preserves non-reset command counts but
/// changes their order, including the prefix reached on a budget or probe error.
/// This relies on the faithful, persistent-mark transport contract of [`TryProbe`].
/// No policy resets marks on return or provides a partial graph on error.
/// Uses [`MarkPolicy::HighBit`] to preserve the existing command certificates.
pub fn reconstruct_with_reset_policy<P: TryProbe>(
    root_count: usize,
    probe: &mut P,
    limits: Limits,
    reset_policy: ResetPolicy,
) -> Result<Reconstruction, Failure<P::Error>> {
    reconstruct_with_policies(root_count, probe, limits, reset_policy, MarkPolicy::HighBit)
}

/// Reconstruct with independent reset scheduling and marking policies.
/// On a faithful probe, [`MarkPolicy::ShorterTerminal`] replaces only final
/// two-candidate writes by strictly shorter representative routes. For a fixed
/// reset policy, successful unbounded runs keep the same reads, writes, resets
/// and call order, with no increase in requested route steps. The changed
/// routes can allow execution to continue farther under a route-step budget.
/// The same inclusive limits, transport errors and no-cleanup rule apply.
pub fn reconstruct_with_policies<P: TryProbe>(
    root_count: usize,
    probe: &mut P,
    limits: Limits,
    reset_policy: ResetPolicy,
    mark_policy: MarkPolicy,
) -> Result<Reconstruction, Failure<P::Error>> {
    reconstruct_with_cache(
        root_count,
        probe,
        limits,
        reset_policy,
        mark_policy,
        CachePolicy::Shared,
    )
}

/// Select the local cache independently from marking and reset policies.
/// Split decoding may rebuild more or fewer ports. It retains at most two
/// paths of at most max_route_len ports each and one shared reverse suffix.
/// BestPrefix also uses two paths with a shared suffix. It rebuilds at most
/// as many ports as Shared on each command, at the cost of checking a second
/// slot when the latest path misses at positive depth.
/// unchanged_routes still measures consecutive requests across both slots.
/// max_cached_nodes is the largest single path including its root.
pub fn reconstruct_with_cache<P: TryProbe>(
    root_count: usize,
    probe: &mut P,
    limits: Limits,
    reset_policy: ResetPolicy,
    mark_policy: MarkPolicy,
    cache_policy: CachePolicy,
) -> Result<Reconstruction, Failure<P::Error>> {
    let mut controller = Controller {
        cache_policy,
        lifetime: 0,
        idle: 0,
        presize_on_admission: false,
        cooldown: 0,
        #[cfg(stride_backoff)]
        run: WriteRun::default(),
        #[cfg(shallow_run)]
        short_run: 0,
        write_active: false,
        spare: matches!(
            cache_policy,
            CachePolicy::BestPrefix | CachePolicy::BestThenSplit
        )
        .then(|| {
            (
                Route {
                    root: 0,
                    ports: vec![],
                },
                vec![],
            )
        }),
        probe,
        limits,
        stats: Stats::default(),
        preparation: PreparationStats::default(),
        scratch: Route {
            root: 0,
            ports: vec![],
        },
        cached: vec![],
        suffix: vec![],
    };
    match controller.reconstruct(root_count, reset_policy, mark_policy) {
        Ok((graph, witnesses)) => Ok(Reconstruction {
            graph,
            witnesses,
            stats: controller.stats,
            preparation: controller.preparation,
        }),
        Err(kind) => Err(Failure {
            kind,
            stats: controller.stats,
            preparation: controller.preparation,
        }),
    }
}

#[cfg(all(test, stride_backoff, direct_window))]
#[path = "stride_oracle.rs"]
mod test_oracle;

#[cfg(test)]
mod guarded_tests {
    use super::*;
    struct Idle;
    impl TryProbe for Idle {
        type Error = ();
        fn reset(&mut self) -> Result<(), ()> {
            Ok(())
        }
        fn read(&mut self, _: &Route) -> Result<u8, ()> {
            unreachable!()
        }
        fn write(&mut self, _: &Route) -> Result<(), ()> {
            unreachable!()
        }
    }

    #[test]
    fn miss_pauses_six_eligible_requests_then_hits_again() {
        let paths = fixture();
        let mut idle = Idle;
        let mut c = controller(&mut idle, CachePolicy::Guarded);
        let at = |root: usize, depth: usize| paths.entries[root * 8 + depth].access();
        for root in [0, 1, 2] {
            c.prepare(&paths, at(root, 3), Operation::Read).unwrap();
            assert!(c.spare.is_none());
        }
        c.prepare(&paths, at(2, 7), Operation::Read).unwrap();
        c.prepare(&paths, at(0, 7), Operation::Read).unwrap();
        c.prepare(&paths, at(1, 7), Operation::Read).unwrap();
        assert_eq!(c.cooldown, 6);
        c.reset().unwrap();
        c.prepare(&paths, at(1, 7), Operation::Read).unwrap();
        c.prepare(&paths, at(1, 3), Operation::Read).unwrap();
        c.limits.max_route_len = 6;
        assert_eq!(
            c.prepare(&paths, at(0, 7), Operation::Read),
            Err(ErrorKind::LimitExceeded(Limit::RouteLength))
        );
        assert_eq!(c.cooldown, 6);
        c.limits = Limits::UNBOUNDED;
        for (i, root) in [0, 1, 0, 1, 0, 1].into_iter().enumerate() {
            let before = c.preparation.rebuilt_ports;
            c.prepare(&paths, at(root, 7), Operation::Read).unwrap();
            assert_eq!(c.preparation.rebuilt_ports - before, 7);
            assert_eq!(c.cooldown as usize, 5 - i);
        }
        let before = c.preparation.rebuilt_ports;
        c.prepare(&paths, at(0, 7), Operation::Read).unwrap();
        assert_eq!(c.preparation.rebuilt_ports - before, 3);
        assert_eq!(
            c.scratch,
            Route {
                root: 0,
                ports: vec![0; 7]
            }
        );
    }
    #[cfg(all(shallow_cache, lookup_audit))]
    #[test]
    fn shallow_overwrites_match_generic_routes_and_keys() {
        let mut paths = fixture();
        // Another child of root zero with a distinct first port.
        paths.entries.push(Representative::new(
            &paths,
            Access::Child { parent: 0, port: 7 },
            1,
        ));
        for policy in [CachePolicy::AdaptiveLease, CachePolicy::Expiring] {
            for parents in [&[0, 8, 16][..], &[1, 9, 17, 24][..]] {
                let accesses: Vec<_> = parents
                    .iter()
                    .flat_map(|&parent| {
                        [0, 1, 7, usize::MAX].map(|port| Access::Child { parent, port })
                    })
                    .collect();
                for &a in &accesses {
                    for &b in &accesses {
                        let (mut idle, mut baseline) = (Idle, Idle);
                        let mut fast = controller(&mut idle, policy);
                        let mut slow = controller(&mut baseline, CachePolicy::Shared);
                        #[cfg(shallow_run)]
                        {
                            fast.short_run = 7;
                        }
                        for (op, access) in [
                            (Operation::Read, a),
                            (Operation::Write, b),
                            (Operation::Read, b),
                            (Operation::Read, a),
                        ] {
                            fast.prepare(&paths, access, op).unwrap();
                            slow.prepare(&paths, access, op).unwrap();
                            assert_eq!(fast.stats, slow.stats);
                            assert_eq!(fast.scratch, slow.scratch);
                            assert!(fast.cached == slow.cached);
                            let mut observed = fast.preparation;
                            observed.shallow = [0; 2];
                            assert_eq!(observed, slow.preparation);
                        }
                        assert_eq!(fast.preparation.shallow.iter().sum::<u64>(), 3);
                    }
                }
            }
        }
    }

    #[cfg(all(shallow_cache, lookup_audit))]
    #[test]
    fn shallow_requests_preserve_lease_and_rejection_semantics() {
        let paths = fixture();
        let mut idle = Idle;
        let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
        let a = paths.entries[2].access();
        c.prepare(&paths, a, Operation::Read).unwrap();
        c.spare = Some((c.scratch.clone(), c.cached.clone()));
        c.lifetime = 1;
        c.prepare(&paths, a, Operation::Read).unwrap();
        assert!(c.spare.is_none());
        assert_eq!(c.lifetime, 32);
        for remaining in (0..32).rev() {
            c.prepare(&paths, a, Operation::Write).unwrap();
            assert_eq!(c.lifetime, remaining);
        }
        assert_eq!(c.preparation.shallow, [0, 0]);
        c.limits.max_route_len = 1;
        let before = (c.stats, c.preparation, c.scratch.clone());
        assert!(c
            .prepare(&paths, paths.entries[10].access(), Operation::Read)
            .is_err());
        assert_eq!((c.stats, c.preparation, c.scratch.clone()), before);
        c.limits = Limits::UNBOUNDED;
        c.prepare(&paths, a, Operation::Read).unwrap();
        assert_eq!(c.preparation.shallow, [0, 1]);
    }

    #[cfg(all(shallow_run, lookup_audit))]
    #[test]
    fn short_runs_are_broken_only_by_accepted_boundaries() {
        let paths = fixture();
        let mut idle = Idle;
        let mut c = controller(&mut idle, CachePolicy::Expiring);
        let at = |i: usize| paths.entries[i].access();
        for boundary in [0, 3, 7] {
            for i in [1, 2, 1, 2, 1, 2, 2] {
                c.prepare(&paths, at(i), Operation::Read).unwrap();
            }
            assert_eq!(c.short_run, 7);
            let before = c.preparation.shallow;
            c.limits.max_route_len = 2;
            assert!(c.prepare(&paths, at(7), Operation::Write).is_err());
            c.limits = Limits::UNBOUNDED;
            c.limits.max_calls = c.stats.calls;
            assert!(c.reset().is_err());
            c.limits = Limits::UNBOUNDED;
            assert_eq!(c.short_run, 7);
            c.prepare(&paths, at(2), Operation::Write).unwrap();
            assert_eq!(c.preparation.shallow, [before[0], before[1] + 1]);
            for _ in 0..300 {
                c.prepare(&paths, at(2), Operation::Read).unwrap();
            }
            assert_eq!(c.short_run, 8);
            c.prepare(&paths, at(boundary), Operation::Write).unwrap();
            assert_eq!(c.short_run, 0);
        }
        c.prepare(&paths, at(2), Operation::Read).unwrap();
        c.reset().unwrap();
        assert_eq!(c.short_run, 0);
    }

    fn fixture() -> Witnesses {
        let mut paths = Witnesses::default();
        for root in 0..3 {
            for depth in 0..=7 {
                let access = if depth == 0 {
                    Access::Root(root)
                } else {
                    Access::Child {
                        parent: paths.len() - 1,
                        port: root,
                    }
                };
                paths
                    .entries
                    .push(Representative::new(&paths, access, depth));
            }
        }
        paths
    }
    fn controller(idle: &mut Idle, cache_policy: CachePolicy) -> Controller<'_, Idle> {
        Controller {
            probe: idle,
            limits: Limits::UNBOUNDED,
            stats: Stats::default(),
            preparation: PreparationStats::default(),
            cache_policy,
            lifetime: 0,
            idle: 0,
            presize_on_admission: false,
            cooldown: 0,
            #[cfg(stride_backoff)]
            run: WriteRun::default(),
            #[cfg(shallow_run)]
            short_run: 0,
            write_active: false,
            spare: None,
            scratch: Route {
                root: 0,
                ports: vec![],
            },
            cached: vec![],
            suffix: vec![],
        }
    }

    #[cfg(all(stride_backoff, direct_window))]
    #[test]
    fn direct_window_matches_absolute_schedule() {
        // Exhaust all mixtures of provable and ambiguous misses up to
        // the first possible retry after a failed prediction at step 3.
        let spare = Route {
            root: 0,
            ports: vec![0; 80],
        };
        let routes: Vec<_> = (1..=14)
            .map(|i| {
                let mut ports = vec![0; 3 + 5 * i];
                ports[5 * i - 1] = 2;
                Route { root: 0, ports }
            })
            .collect();
        for mask in 0u16..(1 << 14) {
            let mut run = WriteRun::default();
            let mut oracle = test_oracle::Schedule::default();
            for (i, near) in routes.iter().enumerate() {
                let far = mask & (1 << i) != 0;
                let mut route = near.clone();
                route.root = usize::from(far);
                run.begin(5);
                oracle.begin(3 + 5 * i, route.ports.len(), true);
                let paused = run.defer();
                let lookup = !(paused && far);
                assert_eq!(
                    lookup,
                    oracle.due(&route, Some(&spare)),
                    "mask={mask}, i={i}"
                );
                if lookup {
                    run.window_miss(paused);
                    oracle.missed();
                }
            }
        }
        let mut run = WriteRun::default();
        run.begin(5);
        run.window_miss(true);
        run.begin(6);
        assert_eq!(run.direct, 0);
    }

    #[cfg(stride_backoff)]
    #[test]
    fn ambiguous_prefixes_trigger_direct_probes_then_retrain() {
        // Spare = 80 zeros. Each near miss branches exactly at k, so
        // neither the previous request nor the spare matches there.
        let mut paths = Witnesses::default();
        for depth in 0..=80 {
            let access = if depth == 0 {
                Access::Root(0)
            } else {
                Access::Child {
                    parent: depth - 1,
                    port: 0,
                }
            };
            paths
                .entries
                .push(Representative::new(&paths, access, depth));
        }
        let mut idle = Idle;
        let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
        c.reset().unwrap();
        let mut other = 0;
        for depth in 0..=4 {
            let access = if depth == 0 {
                Access::Root(1)
            } else {
                Access::Child {
                    parent: other,
                    port: 1,
                }
            };
            other = paths.len();
            paths
                .entries
                .push(Representative::new(&paths, access, depth));
        }
        for index in [80, other, 80, other] {
            c.prepare(&paths, paths.entries[index].access(), Operation::Read)
                .unwrap();
        }
        c.reset().unwrap();
        // A shallow read changes the primary root without reseeding the spare.
        c.prepare(&paths, paths.entries[3].access(), Operation::Read)
            .unwrap();
        let mut attempts = vec![];
        for i in 1..=14 {
            let d = 3 + 5 * i;
            let mut parent = d - 4;
            for depth in d - 3..=d {
                let access = Access::Child { parent, port: 2 };
                parent = paths.len();
                paths
                    .entries
                    .push(Representative::new(&paths, access, depth));
            }
            if c.run.left > 0 {
                attempts.push(i);
            }
            c.prepare(&paths, paths.entries[parent].access(), Operation::Write)
                .unwrap();
            assert_eq!(c.scratch, paths.route(parent).unwrap());
            #[cfg(direct_window)]
            if (3..=11).contains(&i) {
                assert_eq!(c.run.direct as usize, 11 - i);
                assert_eq!(c.run.left, 0);
            }
        }
        #[cfg(direct_window)]
        {
            assert_eq!(attempts, [3, 14]);
            assert_eq!(c.run.direct, 8);
        }
        #[cfg(not(direct_window))]
        assert_eq!(attempts, [3, 6, 9, 12]);
        let before = c.preparation.rebuilt_ports;
        c.prepare(&paths, paths.entries[78].access(), Operation::Write)
            .unwrap();
        assert_eq!(c.preparation.rebuilt_ports, before);
        #[cfg(direct_window)]
        assert_eq!(c.run.direct, 0);
        assert_eq!(c.scratch, paths.route(78).unwrap());
        #[cfg(all(lookup_audit, direct_window))]
        assert_eq!(c.preparation.pauses, [0, 0, 2, 0, 9]);
        #[cfg(all(lookup_audit, not(direct_window)))]
        assert_eq!(c.preparation.pauses, [0, 0, 4, 1, 0]);
    }

    #[cfg(stride_backoff)]
    #[test]
    fn bounded_pauses_and_stride_changes() {
        let mut run = WriteRun::default();
        run.begin(4);
        for pause in [0, 2, 4, 8, 16, 16] {
            run.miss();
            for _ in 0..pause {
                run.begin(4);
                assert!(run.defer());
            }
            assert!(!run.defer());
        }
        run.miss();
        run.begin(5);
        assert!(!run.defer());
        assert_eq!(run.penalty, 0);
        run.miss();
        run.miss();
        run.begin(0);
        assert!(!run.defer());
    }

    #[cfg(stride_backoff)]
    #[test]
    fn same_stride_root_switch_resumes_on_both_read_and_write() {
        let mut paths = Witnesses::default();
        for root in 0..2 {
            for depth in 0..=20 {
                let access = if depth == 0 {
                    Access::Root(root)
                } else {
                    Access::Child {
                        parent: paths.len() - 1,
                        port: root,
                    }
                };
                paths
                    .entries
                    .push(Representative::new(&paths, access, depth));
            }
        }
        let at = |r: usize, d: usize| paths.entries[21 * r + d].access();
        for op in [Operation::Read, Operation::Write] {
            let mut idle = Idle;
            let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
            c.reset().unwrap();
            for (r, d) in [(0, 20), (1, 4), (0, 20), (1, 4)] {
                c.prepare(&paths, at(r, d), Operation::Read).unwrap();
            }
            c.reset().unwrap();
            for d in [8, 12] {
                c.prepare(&paths, at(1, d), Operation::Write).unwrap();
            }
            assert_eq!(c.run.left, 2);
            c.limits.max_route_len = 12;
            assert!(c.prepare(&paths, at(0, 16), Operation::Read).is_err());
            assert_eq!(c.run.left, 2);
            c.limits = Limits::UNBOUNDED;
            let before = c.preparation.rebuilt_ports;
            c.prepare(&paths, at(0, 16), op).unwrap();
            #[cfg(lookup_audit)]
            assert_eq!(
                c.preparation.pauses,
                [0, 0, 0, u64::from(op == Operation::Write), 0]
            );
            assert_eq!(c.scratch.root, 0);
            assert_eq!(c.scratch.ports, vec![0; 16]);
            assert_eq!(c.preparation.rebuilt_ports, before);
            assert_eq!(c.run.left, 0);
            c.reset().unwrap();
            assert_eq!(c.run.left, 0);
        }
    }

    #[cfg(stride_backoff)]
    #[test]
    fn paused_writes_preserve_every_prefix_at_the_checkpoint_boundary() {
        // A fixed stride of four forces two misses before the paused write.
        for start in 4..=8 {
            let end = start + 12;
            let checkpoint = end - 3;
            // On root 0 vary both the spare length and the first differing port.
            for shared in 0..=end {
                let mut paths = Witnesses::default();
                for root in 0..2 {
                    for depth in 0..=20 {
                        let access = if depth == 0 {
                            Access::Root(root)
                        } else {
                            Access::Child {
                                parent: paths.len() - 1,
                                port: root,
                            }
                        };
                        paths
                            .entries
                            .push(Representative::new(&paths, access, depth));
                    }
                }
                let mut target = shared;
                for depth in shared + 1..=end {
                    let access = Access::Child {
                        parent: target,
                        port: 2,
                    };
                    target = paths.len();
                    paths
                        .entries
                        .push(Representative::new(&paths, access, depth));
                }
                for len in 4..=20 {
                    let mut idle = Idle;
                    let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
                    c.reset().unwrap();
                    for index in [len, 21 + start, len, 21 + start] {
                        c.prepare(&paths, paths.entries[index].access(), Operation::Read)
                            .unwrap();
                    }
                    c.reset().unwrap();
                    for index in [21 + start + 4, 21 + start + 8] {
                        c.prepare(&paths, paths.entries[index].access(), Operation::Write)
                            .unwrap();
                    }
                    assert_eq!(c.run.left, 2);
                    let before = c.preparation.rebuilt_ports;
                    c.prepare(&paths, paths.entries[target].access(), Operation::Write)
                        .unwrap();
                    let matched = shared.min(len);
                    let reused = if matched >= checkpoint { matched } else { 0 };
                    assert_eq!(c.preparation.rebuilt_ports - before, (end - reused) as u64);
                    assert_eq!(c.scratch, paths.route(target).unwrap());
                    #[cfg(any(root_filter, branch_filter, third_filter))]
                    let width = ANCHOR_DEPTH;
                    #[cfg(not(any(root_filter, branch_filter, third_filter)))]
                    let width = checkpoint - 2;
                    assert_eq!(c.run.left, u8::from(len < checkpoint || shared < width));
                }
            }
        }
    }

    #[test]
    fn release_retry_and_renewal_boundaries() {
        let paths = fixture();
        let mut idle = Idle;
        let mut c = controller(&mut idle, CachePolicy::Expiring);
        let at = |root: usize, depth: usize| paths.entries[root * 8 + depth].access();
        c.reset().unwrap();
        c.prepare(&paths, at(0, 3), Operation::Read).unwrap();
        c.prepare(&paths, at(1, 7), Operation::Write).unwrap();
        assert!(c.spare.is_none());
        c.prepare(&paths, at(0, 7), Operation::Read).unwrap();
        assert_eq!(c.lifetime, 32);
        for _ in 0..31 {
            c.prepare(&paths, at(0, 7), Operation::Write).unwrap();
        }
        assert_eq!(c.lifetime, 1);
        assert!(c.spare.as_ref().unwrap().1.capacity() >= 8);
        c.reset().unwrap();
        c.limits.max_route_len = 6;
        assert!(c.prepare(&paths, at(0, 7), Operation::Read).is_err());
        assert_eq!(c.lifetime, 1);
        c.limits = Limits::UNBOUNDED;
        c.prepare(&paths, at(0, 7), Operation::Read).unwrap();
        assert!(c.spare.is_none());
        for i in 0..32 {
            c.prepare(&paths, at(1 - i % 2, 7), Operation::Read)
                .unwrap();
            assert!(c.spare.is_none());
        }
        c.prepare(&paths, at(1, 7), Operation::Read).unwrap();
        assert_eq!(c.lifetime, 2048);
        for _ in 0..2047 {
            c.prepare(&paths, at(1, 7), Operation::Read).unwrap();
        }
        assert_eq!(c.lifetime, 1);
        let before = c.preparation.rebuilt_ports;
        c.prepare(&paths, at(0, 7), Operation::Read).unwrap();
        assert_eq!(c.preparation.rebuilt_ports - before, 3);
        assert_eq!(c.lifetime, 2048);
        for _ in 0..2048 {
            c.prepare(&paths, at(0, 7), Operation::Read).unwrap();
        }
        assert!(c.spare.is_none());
    }

    #[test]
    fn compact_keys_distinguish_root_parent_and_sibling_ports() {
        let route = Route {
            root: 3,
            ports: vec![5],
        };
        let keys = [CacheKey(3), CacheKey(3)];
        let child = |parent, port| Access::Child { parent, port };
        assert!(CacheKey::matches(&keys, &route, 0, Access::Root(3)));
        assert!(!CacheKey::matches(&keys, &route, 1, Access::Root(3)));
        assert!(!CacheKey::matches(&keys, &route, 0, child(3, 5)));
        assert!(CacheKey::matches(&keys, &route, 1, child(3, 5)));
        assert!(!CacheKey::matches(&keys, &route, 1, child(3, 6)));
        assert!(!CacheKey::matches(&keys, &route, 1, child(4, 5)));
        assert!(!CacheKey::matches(&keys, &route, 2, child(3, 5)));
    }

    #[test]
    fn idle_limit_precedes_credit_and_allows_last_chance_hit() {
        let paths = fixture();
        let at = |root: usize| paths.entries[root * 8 + 7].access();
        for rescue in [false, true] {
            let mut idle = Idle;
            let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
            c.reset().unwrap();
            for i in 0..82 {
                c.prepare(&paths, at(i % 2), Operation::Read).unwrap();
            }
            for _ in 0..31 {
                c.prepare(&paths, at(1), Operation::Read).unwrap();
            }
            assert_eq!(c.idle, 31);
            assert!(c.lifetime > 32);
            c.limits.max_route_len = 6;
            assert!(c.prepare(&paths, at(1), Operation::Write).is_err());
            assert_eq!(c.idle, 31);
            c.limits = Limits::UNBOUNDED;
            c.prepare(&paths, at(usize::from(!rescue)), Operation::Write)
                .unwrap();
            assert_eq!(c.idle, 0);
            assert_eq!(c.spare.is_some(), rescue);
            c.reset().unwrap();
            assert_eq!(c.cache_policy == CachePolicy::AdaptiveLease, rescue);
            if !rescue {
                for _ in 0..32 {
                    c.prepare(&paths, at(1), Operation::Read).unwrap();
                }
                c.prepare(&paths, at(0), Operation::Read).unwrap();
                assert_eq!(c.lifetime, 2048);
            }
        }
    }

    #[cfg(lookup_audit)]
    #[test]
    fn reject_impossible_matches_without_changing_the_miss_penalty() {
        let mut paths = fixture();
        let last = Access::Child {
            parent: 23,
            port: 2,
        };
        paths.entries.push(Representative::new(&paths, last, 8));
        for depth in [4, 7] {
            let mut idle = Idle;
            let mut c = controller(&mut idle, CachePolicy::Expiring);
            c.reset().unwrap();
            for index in [depth, 15, 24] {
                c.prepare(&paths, paths.entries[index].access(), Operation::Read)
                    .unwrap();
            }
            assert_eq!(c.cooldown, 6);
            let expected = if !cfg!(any(root_filter, branch_filter, third_filter)) {
                [0, 0, 1, 0, 0]
            } else if depth == 4 {
                [1, 0, 0, 0, 0]
            } else {
                [0, 1, 0, 0, 0]
            };
            assert_eq!(c.preparation.lookup, expected);
        }
    }

    #[test]
    fn extend_only_the_matching_suffix_without_extra_credit() {
        let paths = fixture();
        let at = |root: usize, depth: usize| paths.entries[root * 8 + depth].access();
        for stored in 4..=7 {
            let mut idle = Idle;
            let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
            c.reset().unwrap();
            c.prepare(&paths, at(0, stored), Operation::Read).unwrap();
            c.prepare(&paths, at(1, 7), Operation::Write).unwrap();
            let before = c.preparation.rebuilt_ports;
            c.prepare(&paths, at(0, 7), Operation::Read).unwrap();
            assert_eq!(c.preparation.rebuilt_ports - before, (7 - stored) as u64);
            assert_eq!(c.lifetime, 35);
            assert_eq!(c.scratch.ports, vec![0; 7]);
            assert_eq!(c.cached.len(), 8);
        }
    }

    #[test]
    fn divergence_stops_extension_and_decoding_can_retry_immediately() {
        let paths = fixture();
        let at = |root: usize| paths.entries[root * 8 + 7].access();
        let mut idle = Idle;
        let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
        c.reset().unwrap();
        for root in [0, 1, 0] {
            c.prepare(&paths, at(root), Operation::Read).unwrap();
        }
        c.reset().unwrap();
        c.prepare(&paths, at(2), Operation::Read).unwrap();
        assert_eq!(c.cooldown, 0);
        let before = c.preparation.rebuilt_ports;
        c.prepare(
            &paths,
            Access::Child { parent: 6, port: 9 },
            Operation::Read,
        )
        .unwrap();
        assert_eq!(c.preparation.rebuilt_ports - before, 1);
        assert_eq!(c.scratch.ports, vec![0, 0, 0, 0, 0, 0, 9]);
    }

    #[test]
    fn only_earned_time_crosses_the_phase_boundary() {
        let paths = fixture();
        let mut idle = Idle;
        for hits in [0, 1, 80] {
            let mut c = controller(&mut idle, CachePolicy::AdaptiveLease);
            c.reset().unwrap();
            let at = |root: usize| paths.entries[root * 8 + 7].access();
            for i in 0..hits + 2 {
                c.prepare(&paths, at(i % 2), Operation::Read).unwrap();
            }
            // Each hit reuses four ports after one unit of ageing.
            let expected = (32 + 3 * hits).min(256) as u16;
            assert_eq!(c.lifetime, expected);
            c.reset().unwrap();
            let extended = if hits == 0 { 32 } else { expected * 16 };
            assert_eq!(c.lifetime, extended);
            c.reset().unwrap();
            assert_eq!(c.lifetime, extended);
            for _ in 0..extended {
                c.prepare(&paths, at((hits + 1) % 2), Operation::Read)
                    .unwrap();
            }
            assert!(c.spare.is_none());
        }
    }
}
