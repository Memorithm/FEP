//! Single-threaded Linux x86_64 benchmark. See CACHE_BENCH.md.
#[allow(dead_code)]
mod probe;
#[cfg(all(stride_backoff, heap, guarded))]
mod stride_oracle;
use probe::*;
use std::hint::black_box;

#[cfg(not(all(
    target_os = "linux",
    target_arch = "x86_64",
    target_pointer_width = "64"
)))]
compile_error!("clock ABI tested on Linux x86_64 only");

#[cfg(heap)]
mod heap {
    use std::alloc::{GlobalAlloc, Layout, System};
    use std::sync::atomic::{AtomicUsize, Ordering::Relaxed};
    static LIVE: AtomicUsize = AtomicUsize::new(0);
    static PEAK: AtomicUsize = AtomicUsize::new(0);
    static ALLOCS: AtomicUsize = AtomicUsize::new(0);
    static REALLOCS: AtomicUsize = AtomicUsize::new(0);
    static BYTES: AtomicUsize = AtomicUsize::new(0);
    struct Meter;
    #[global_allocator]
    static METER: Meter = Meter;
    fn add(n: usize) {
        BYTES.fetch_add(n, Relaxed);
        let live = LIVE.fetch_add(n, Relaxed) + n;
        PEAK.fetch_max(live, Relaxed);
    }
    // SAFETY: all pointers, sizes and layouts are delegated unchanged to System.
    // Counters neither allocate nor inspect memory owned by the caller.
    unsafe impl GlobalAlloc for Meter {
        unsafe fn alloc(&self, l: Layout) -> *mut u8 {
            let p = unsafe { System.alloc(l) };
            if !p.is_null() {
                ALLOCS.fetch_add(1, Relaxed);
                add(l.size());
            }
            p
        }
        unsafe fn dealloc(&self, p: *mut u8, l: Layout) {
            LIVE.fetch_sub(l.size(), Relaxed);
            unsafe { System.dealloc(p, l) }
        }
        unsafe fn realloc(&self, p: *mut u8, l: Layout, n: usize) -> *mut u8 {
            let q = unsafe { System.realloc(p, l, n) };
            if !q.is_null() {
                REALLOCS.fetch_add(1, Relaxed);
                LIVE.fetch_sub(l.size(), Relaxed);
                add(n);
            }
            q
        }
    }
    pub fn begin() -> usize {
        let l = LIVE.load(Relaxed);
        PEAK.store(l, Relaxed);
        for x in [&ALLOCS, &REALLOCS, &BYTES] {
            x.store(0, Relaxed);
        }
        l
    }
    pub fn end(l: usize) -> [usize; 4] {
        assert_eq!(l, LIVE.load(Relaxed));
        [
            ALLOCS.load(Relaxed),
            REALLOCS.load(Relaxed),
            BYTES.load(Relaxed),
            PEAK.load(Relaxed) - l,
        ]
    }
}
#[cfg(not(heap))]
fn cpu() -> u64 {
    unsafe extern "C" {
        fn clock_gettime(id: i32, ts: *mut [i64; 2]) -> i32;
    }
    let mut t = [0; 2];
    // SAFETY: Linux LP64 timespec consists of two consecutive signed longs.
    assert_eq!(unsafe { clock_gettime(3, &mut t) }, 0);
    t[0] as u64 * 1_000_000_000 + t[1] as u64
}
#[derive(Debug, PartialEq)]
enum Event {
    Reset,
    Write(Route),
    Read(Route, u8),
}
struct Walk<'a, const LOG: bool> {
    graph: &'a Graph,
    marks: Vec<bool>,
    trace: Vec<Event>,
}
impl<'a, const LOG: bool> Walk<'a, LOG> {
    fn new(graph: &'a Graph) -> Self {
        Self {
            graph,
            marks: vec![false; graph.sources.len()],
            trace: vec![],
        }
    }
    fn target(&self, r: &Route) -> Option<usize> {
        let mut i = self.graph.roots[r.root];
        for &p in &r.ports {
            i = *self.graph.sources[i].get(p)?;
        }
        Some(i)
    }
}
impl<const LOG: bool> TryProbe for Walk<'_, LOG> {
    type Error = ();
    fn reset(&mut self) -> Result<(), ()> {
        if LOG {
            self.trace.push(Event::Reset);
        }
        self.marks.fill(false);
        Ok(())
    }
    fn write(&mut self, r: &Route) -> Result<(), ()> {
        let i = self.target(r).unwrap();
        assert!(!self.marks[i]);
        self.marks[i] = true;
        if LOG {
            self.trace.push(Event::Write(r.clone()));
        }
        Ok(())
    }
    fn read(&mut self, r: &Route) -> Result<u8, ()> {
        let v = self
            .target(r)
            .map_or(0, |i| if self.marks[i] { 3 } else { 1 });
        if LOG {
            self.trace.push(Event::Read(r.clone(), v));
        }
        Ok(v)
    }
}
struct Replay<'a> {
    phases: &'a [u8],
    pos: usize,
}
impl TryProbe for Replay<'_> {
    type Error = ();
    fn reset(&mut self) -> Result<(), ()> {
        Ok(())
    }
    fn write(&mut self, r: &Route) -> Result<(), ()> {
        black_box(r);
        Ok(())
    }
    fn read(&mut self, r: &Route) -> Result<u8, ()> {
        black_box(r);
        let v = self.phases[self.pos];
        self.pos += 1;
        Ok(v)
    }
}
#[cfg(all(expiry, not(guarded)))]
compile_error!("use --cfg guarded with --cfg expiry");
#[cfg(all(adaptive, not(expiry)))]
compile_error!("use --cfg expiry with --cfg adaptive");
const MODES: [CachePolicy; 4] = [
    CachePolicy::Shared,
    #[cfg(not(expiry))]
    CachePolicy::SplitDecoding,
    #[cfg(expiry)]
    CachePolicy::Expiring,
    #[cfg(not(adaptive))]
    CachePolicy::BestPrefix,
    #[cfg(adaptive)]
    CachePolicy::AdaptiveLease,
    #[cfg(not(guarded))]
    CachePolicy::BestThenSplit,
    #[cfg(guarded)]
    CachePolicy::Guarded,
];
fn run<P: TryProbe<Error = ()>>(p: &mut P, n: usize, c: CachePolicy) -> Reconstruction {
    reconstruct_with_cache(
        n,
        p,
        Limits::UNBOUNDED,
        ResetPolicy::ByClass,
        MarkPolicy::ShorterTerminal,
        c,
    )
    .unwrap()
}
fn validate(g: &Graph) -> (Vec<u8>, [PreparationStats; 4], Stats) {
    let mut base = Walk::<true>::new(g);
    let x = run(&mut base, g.roots.len(), MODES[0]);
    let phases: Vec<_> = base
        .trace
        .iter()
        .filter_map(|e| {
            if let Event::Read(_, v) = e {
                Some(*v)
            } else {
                None
            }
        })
        .collect();
    let preps = MODES.map(|c| {
        let mut w = Walk::<true>::new(g);
        let y = run(&mut w, g.roots.len(), c);
        assert!(w.trace == base.trace && w.marks == base.marks);
        assert_eq!(x.graph, y.graph);
        assert_eq!(x.stats, y.stats);
        let z = run(
            &mut Replay {
                phases: &phases,
                pos: 0,
            },
            g.roots.len(),
            c,
        );
        assert_eq!(z.graph, x.graph);
        assert_eq!(z.stats, x.stats);
        assert_eq!(z.preparation, y.preparation);
        y.preparation
    });
    (phases, preps, x.stats)
}
#[cfg(all(heap, guarded))]
#[derive(Default)]
struct GuardOracle<'a> {
    last: Option<&'a Route>,
    spare: Option<Option<&'a Route>>,
    expire: bool,
    adaptive: bool,
    tick: usize,
    until: usize,
    stale: usize,
    skip: usize,
    #[cfg(stride_backoff)]
    schedule: stride_oracle::Schedule,
    rebuilt: usize,
    checks: usize,
    #[cfg(lookup_audit)]
    lookup: [u64; 5],
    #[cfg(all(lookup_audit, stride_backoff))]
    pauses: [u64; 5],
    #[cfg(all(lookup_audit, shallow_cache))]
    shallow: [u64; 2],
    #[cfg(all(lookup_audit, shallow_run))]
    last_boundary: usize,
}
#[cfg(all(heap, guarded))]
impl<'a> GuardOracle<'a> {
    fn observe(&mut self, r: &'a Route, lease: usize, _write: bool) {
        let prefix = |s: Option<&Route>| {
            s.filter(|t| t.root == r.root).map_or(0, |t| {
                t.ports
                    .iter()
                    .zip(&r.ports)
                    .take_while(|(x, y)| x == y)
                    .count()
            })
        };
        let depth = r.ports.len();
        self.tick += 1;
        // Absolute distance from the last break, independent of the
        // controller's saturating streak counter.
        #[cfg(all(lookup_audit, shallow_run))]
        if !(1..=2).contains(&depth) {
            self.last_boundary = self.tick;
        }
        #[cfg(all(lookup_audit, shallow_run))]
        let ready = self.tick - self.last_boundary >= 8;
        #[cfg(all(lookup_audit, shallow_cache, not(shallow_run)))]
        let ready = true;
        #[cfg(all(lookup_audit, shallow_cache))]
        if ready
            && self.expire
            && (1..=2).contains(&depth)
            && self.last.is_some_and(|last| last.ports.len() == depth)
            && self.spare.is_none()
            && self.tick > self.until
        {
            self.shallow[depth - 1] += 1;
        }
        #[cfg(stride_backoff)]
        self.schedule.begin(
            self.last.map_or(0, |p| p.ports.len()),
            depth,
            _write && self.adaptive && lease > 32,
        );
        let mut reuse = prefix(self.last);
        if depth >= 4 && reuse < 4.max(depth - 3) {
            let mut swap = reuse == 0
                && (!self.expire
                    || (self.last.is_some_and(|x| x.ports.len() >= 4)
                        && (self.spare.is_some() || self.tick > self.until)));
            if self.skip > 0 {
                self.skip -= 1;
            } else if let Some(other) = self.spare {
                #[cfg(all(lookup_audit, stride_backoff))]
                let (pending, direct) = self.schedule.audit_state();
                #[cfg(stride_backoff)]
                let due = self.schedule.due(r, other);
                #[cfg(not(stride_backoff))]
                let due = true;
                #[cfg(all(lookup_audit, stride_backoff))]
                {
                    if pending {
                        let k = 4.max(depth - 3);
                        let bucket = if other.unwrap().ports.len() < k {
                            0
                        } else if !due {
                            1
                        } else if prefix(other) < k {
                            2
                        } else {
                            3
                        };
                        self.pauses[bucket] += 1;
                    }
                    self.pauses[4] += u64::from(direct);
                }
                if due {
                    self.checks += 1;
                    let matched = prefix(other);
                    #[cfg(lookup_audit)]
                    {
                        let k = 4.max(depth - 3);
                        let bucket = match other {
                            Some(t)
                                if cfg!(any(root_filter, branch_filter, third_filter))
                                    && self.expire
                                    && t.ports.len() < k =>
                            {
                                0
                            }
                            Some(t) if cfg!(root_filter) && self.expire && t.root != r.root => 1,
                            _ if self.expire && cfg!(branch_filter) && matched < 1 => 1,
                            _ if self.expire && cfg!(third_filter) && matched < 3 => 1,
                            _ => 2,
                        };
                        self.lookup[bucket] += 1;
                        if matched >= k {
                            assert_eq!(bucket, 2);
                            self.lookup[3] += 1;
                            if self.adaptive {
                                self.lookup[4] += (depth - k).min(matched - k + 1) as u64;
                            }
                        }
                    }
                    if matched >= 4.max(depth - 3) {
                        #[cfg(stride_backoff)]
                        {
                            self.schedule = Default::default();
                        }
                        reuse = 4.max(depth - 3);
                        self.stale = self.tick + 32;
                        self.until = if self.adaptive {
                            self.tick
                                + (self.until - self.tick + reuse)
                                    .clamp(32, if lease > 32 { 4096 } else { 256 })
                        } else {
                            self.tick + lease
                        };
                        if self.adaptive {
                            reuse = matched;
                        }
                        swap = true;
                    } else {
                        #[cfg(stride_backoff)]
                        self.schedule.missed();
                        self.skip = if self.adaptive && lease > 32 { 0 } else { 6 };
                    }
                }
            }
            if swap {
                if self.spare.is_none() {
                    self.stale = self.tick + 32;
                    self.until = self.tick + if self.adaptive { 32 } else { lease };
                }
                self.spare = Some(self.last);
            }
        }
        if self.expire
            && self.spare.is_some()
            && (self.tick == self.until
                || (self.adaptive && lease == 32 && self.tick == self.stale))
        {
            #[cfg(stride_backoff)]
            {
                self.schedule = Default::default();
            }
            self.spare = None;
            self.until = self.tick + 32;
            self.skip = 0;
        }
        self.last = Some(r);
        self.rebuilt += depth - reuse;
    }
}
// Logical secondary lookups from the actual command trace. Every vertex
// in these fixtures is reachable. The second reset ends discovery.
#[cfg(heap)]
fn secondary(g: &Graph, preps: &[PreparationStats; 4]) -> [usize; 4] {
    let mut log = Walk::<true>::new(g);
    run(&mut log, g.roots.len(), CachePolicy::Shared);
    let mut slots: [Option<&Route>; 2] = [None, None];
    let mut resets = 0;
    #[cfg(guarded)]
    let mut guard = GuardOracle::default();
    #[cfg(expiry)]
    let mut expiry = GuardOracle {
        expire: true,
        ..Default::default()
    };
    #[cfg(adaptive)]
    let mut adapt = GuardOracle {
        expire: true,
        adaptive: true,
        ..Default::default()
    };
    let mut checks = [0; 4];
    let mut rebuilt = 0;
    for event in &log.trace {
        let r = match event {
            Event::Reset => {
                {
                    resets += 1;
                    #[cfg(all(lookup_audit, shallow_run, expiry))]
                    {
                        expiry.last_boundary = expiry.tick;
                    }
                    #[cfg(all(lookup_audit, shallow_run, adaptive))]
                    {
                        adapt.last_boundary = adapt.tick;
                    }
                    #[cfg(all(stride_backoff, adaptive))]
                    {
                        adapt.schedule = Default::default();
                    }
                    #[cfg(adaptive)]
                    if resets == 2 {
                        adapt.adaptive = adapt.spare.is_some() && adapt.until > adapt.tick + 32;
                        if adapt.adaptive {
                            adapt.until = adapt.tick + 16 * (adapt.until - adapt.tick);
                        }
                    }
                }
                continue;
            }
            Event::Read(r, _) | Event::Write(r) => r,
        };
        let [a, b] = slots.map(|s| {
            s.filter(|t| t.root == r.root).map_or(0, |t| {
                t.ports
                    .iter()
                    .zip(&r.ports)
                    .take_while(|(x, y)| x == y)
                    .count()
            })
        });
        let p = a.max(b);
        let suffix = r.ports.len() - p;
        rebuilt += suffix;
        let q = suffix + usize::from(b > a);
        checks[2] += q;
        #[cfg(guarded)]
        guard.observe(r, 32, false);
        #[cfg(expiry)]
        expiry.observe(r, if resets > 1 { 2048 } else { 32 }, false);
        #[cfg(adaptive)]
        adapt.observe(
            r,
            if resets > 1 { 2048 } else { 32 },
            matches!(event, Event::Write(_)),
        );
        #[cfg(not(guarded))]
        if resets == 1 {
            checks[3] += q;
        }
        if p == 0 || b > a {
            slots.swap(0, 1);
        }
        slots[0] = Some(r);
    }
    #[cfg(guarded)]
    {
        assert_eq!(guard.rebuilt as u64, preps[3].rebuilt_ports);
        #[cfg(lookup_audit)]
        assert_eq!(guard.lookup, preps[3].lookup);
        checks[3] = guard.checks;
    }
    #[cfg(expiry)]
    {
        assert_eq!(expiry.rebuilt as u64, preps[1].rebuilt_ports);
        #[cfg(lookup_audit)]
        assert_eq!(expiry.lookup, preps[1].lookup);
        #[cfg(all(lookup_audit, shallow_cache))]
        assert_eq!(expiry.shallow, preps[1].shallow);
        checks[1] = expiry.checks;
    }
    assert!(resets >= 1);
    #[cfg(not(adaptive))]
    assert_eq!(rebuilt as u64, preps[2].rebuilt_ports);
    #[cfg(adaptive)]
    {
        assert!(rebuilt <= preps[0].rebuilt_ports as usize);
        assert_eq!(adapt.rebuilt as u64, preps[2].rebuilt_ports);
        #[cfg(lookup_audit)]
        assert_eq!(adapt.lookup, preps[2].lookup);
        #[cfg(all(lookup_audit, stride_backoff))]
        assert_eq!(adapt.pauses, preps[2].pauses);
        #[cfg(all(lookup_audit, shallow_cache))]
        assert_eq!(adapt.shallow, preps[2].shallow);
        checks[2] = adapt.checks;
    }
    checks
}
fn bench(name: &str, g: Graph, batch: usize) {
    let (phases, preps, stats) = validate(&g);
    #[cfg(heap)]
    let checks = secondary(&g, &preps);
    let mut w = Walk::<false>::new(&g);
    for live in [false, true] {
        let mode = if live { "walk" } else { "replay" };
        let mut once = |i: usize| {
            let c = black_box(MODES[i]);
            let result = if live {
                run(&mut w, g.roots.len(), c)
            } else {
                let mut p = Replay {
                    phases: &phases,
                    pos: 0,
                };
                let z = run(&mut p, g.roots.len(), c);
                assert_eq!(p.pos, phases.len());
                z
            };
            black_box(result);
        };
        for i in 0..4 {
            once(i);
        }
        #[cfg(heap)]
        {
            let _ = batch;
            for i in 0..4 {
                let l = heap::begin();
                once(i);
                let a = heap::end(l);
                let l = heap::begin();
                once(i);
                assert_eq!(a, heap::end(l));
                print!(
                    "{name},{mode},{:?},{},{},{},{},{},{},{}",
                    MODES[i],
                    stats.route_steps,
                    preps[i].rebuilt_ports,
                    a[0],
                    a[1],
                    a[2],
                    a[3],
                    checks[i]
                );
                #[cfg(lookup_audit)]
                for value in preps[i].lookup {
                    print!(",{value}");
                }
                #[cfg(all(lookup_audit, stride_backoff))]
                for value in preps[i].pauses {
                    print!(",{value}");
                }
                #[cfg(all(shallow_cache, lookup_audit))]
                for value in preps[i].shallow {
                    print!(",{value}");
                }
                println!();
            }
        }
        #[cfg(not(heap))]
        {
            let _ = (preps, stats);
            for round in 0..12 {
                for k in 0..4 {
                    let i = (round + [0, 1, 3, 2][k]) % 4;
                    let n = if live { 1 } else { batch };
                    let start = cpu();
                    for _ in 0..n {
                        once(i);
                    }
                    let elapsed = cpu() - start;
                    println!("{name},{mode},{:?},{round},{n},{elapsed}", MODES[i]);
                }
            }
        }
    }
}
fn main() {
    #[cfg(heap)]
    {
        print!("graph,probe,cache,steps,rebuilt,allocs,reallocs,requested_bytes,peak_live_bytes,secondary_lookups");
        #[cfg(lookup_audit)]
        print!(
            ",short_rejects,{},key_checks,key_hits,extension_checks",
            if cfg!(any(branch_filter, third_filter)) {
                "prefix_rejects"
            } else {
                "root_rejects"
            }
        );
        #[cfg(all(lookup_audit, stride_backoff))]
        print!(",pause_short,pause_divergent,resumed_miss,resumed_hit,window_lookups");
        #[cfg(all(shallow_cache, lookup_audit))]
        print!(",shallow_one,shallow_two");
        println!();
    }
    #[cfg(not(heap))]
    println!("graph,probe,cache,round,batch,thread_cpu_ns");
    #[cfg(adaptive)]
    if let Some(arg) = std::env::args().nth(1) {
        if arg == "--stars" {
            for n in [63, 257, 1009, 2048, 4093] {
                let mut star = vec![vec![0, 1]; n];
                star[0] = (1..n).collect();
                bench(
                    &format!("star{n}"),
                    Graph {
                        roots: vec![0],
                        sources: star,
                    },
                    8,
                );
            }
            return;
        }
        let sample = std::env::args().nth(2).as_deref() == Some("--sample");
        let (lengths, divisors): (&[usize], &[usize]) = match arg.as_str() {
            "--sweep" => (&[31, 63, 127, 255, 383, 641], &[1, 3]),
            "--stride" => (&[37, 83, 123, 241, 349, 517], &[1, 2, 4]),
            "--validation" => (&[32, 65, 96, 129, 256, 384, 513, 768], &[1, 2, 5]),
            "--boundary" => (&[64, 101, 193, 320, 520], &[1, 8, 15, 16, 31, 32]),
            "--returns" => (&[23, 48, 79, 159, 257, 401, 511, 640], &[1, 2, 4]),
            "--fork" => (&[24, 49, 98, 197, 394], &[1, 2, 3]),
            "--stem" => (&[24, 49, 98, 197, 394], &[1, 2, 3]),
            "--deep" => (&[24, 49, 98, 197, 394], &[1, 2, 3]),
            _ => panic!("unknown graph series"),
        };
        for &n in lengths {
            for &divisor in divisors {
                let m = if arg == "--boundary" {
                    n - divisor
                } else {
                    n / divisor
                };
                for loops in [false, true] {
                    if sample && (n != 197 || n != m || !loops) {
                        continue;
                    }
                    let mut rows = vec![vec![]; n + m];
                    for (start, len) in [(0, n), (n, m)] {
                        for i in 1..len {
                            rows[start + i - 1] = vec![start + i];
                        }
                        if loops {
                            rows[start + len - 1] = if arg == "--stride" {
                                vec![n + m - 1, n / 3, n, 0, n + m / 3]
                            } else if arg == "--returns" {
                                vec![n, 0, n / 2, n + m / 2]
                            } else {
                                vec![0, n, n + m - 1]
                            };
                        }
                    }
                    let roots = if matches!(arg.as_str(), "--fork" | "--stem" | "--deep") {
                        rows.push(vec![0, n]);
                        let stem = match arg.as_str() {
                            "--stem" => 2,
                            "--deep" => 3,
                            _ => 0,
                        };
                        for _ in 0..stem {
                            rows.push(vec![rows.len() - 1]);
                        }
                        let mut roots = vec![rows.len() - 1];
                        // With only a common stem, reuse is positive and the
                        // secondary cache is never seeded. Add a disjoint arm.
                        if stem != 0 {
                            roots.push(rows.len());
                            for _ in 1..n {
                                rows.push(vec![rows.len() + 1]);
                            }
                            rows.push(if loops { vec![0, n] } else { vec![] });
                        }
                        roots
                    } else {
                        vec![0, n]
                    };
                    bench(
                        &format!("arms_{n}_{m}_{}", usize::from(loops)),
                        Graph {
                            roots,
                            sources: rows,
                        },
                        8,
                    );
                }
            }
        }
        return;
    }
    let n = 512;
    let mut chain: Vec<Vec<usize>> = (1..n).map(|i| vec![i]).collect();
    chain.push((0..n).collect());
    bench(
        "fanout512",
        Graph {
            roots: vec![0],
            sources: chain,
        },
        8,
    );
    let mut star = vec![vec![0, 1]; 2048];
    star[0] = (1..2048).collect();
    bench(
        "star2048",
        Graph {
            roots: vec![0],
            sources: star,
        },
        8,
    );
    #[cfg(expiry)]
    {
        let mut rows = vec![vec![]; n + 128];
        for i in 1..n {
            rows[i - 1] = vec![i];
        }
        for i in n + 1..n + 128 {
            rows[i - 1] = vec![i];
        }
        bench(
            "unequal512_128",
            Graph {
                roots: vec![0, n],
                sources: rows,
            },
            8,
        );
    }
    let mut arms = vec![vec![]; 2 * n];
    for a in [0, n] {
        for i in 1..n {
            arms[a + i - 1] = vec![a + i];
        }
        arms[a + n - 1] = vec![0, n, 2 * n - 1];
    }
    bench(
        "arms512",
        Graph {
            roots: vec![0, n, 0, n],
            sources: arms,
        },
        8,
    );
}
