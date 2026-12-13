//! Reconstruction active d'un multigraphe par chemins de ports.
//! rustc --edition=2021 -O verification/reconstruction/verify_graph_probe.rs -o probe
//! Modèle et preuves dans research/reconstruction/graphes/README.md.

#[derive(Clone, Debug)]
pub struct Route {
    pub root: usize,
    pub ports: Vec<usize>,
}

pub trait Probe {
    fn reset(&mut self);
    fn write(&mut self, route: &Route);
    fn read(&mut self, route: &Route) -> u8;
}

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Graph {
    pub roots: Vec<usize>,
    pub sources: Vec<Vec<usize>>,
}

fn width(k: usize) -> usize {
    (usize::BITS - k.leading_zeros()).max(1) as usize
}

// Les codes commencent à 1. Un code nul sur une route valide désigne un nouveau sommet.
fn classify(probe: &mut impl Probe, reps: &mut Vec<Route>, route: Route) -> Option<usize> {
    let mut code = 0;
    for bit in 0..width(reps.len()) {
        probe.reset();
        for (i, rep) in reps.iter().enumerate() {
            if (i + 1) & (1 << bit) != 0 {
                probe.write(rep);
            }
        }
        match probe.read(&route) {
            0 if bit == 0 => return None,
            1 => (),
            3 => code |= 1 << bit,
            _ => panic!("inconsistent response"),
        }
    }
    assert!(code <= reps.len());
    if code == 0 {
        reps.push(route);
        code = reps.len();
    }
    Some(code - 1)
}

// L'algorithme ne reçoit que le nombre de points d'accès et les trois primitives.
pub fn reconstruct(r: usize, probe: &mut impl Probe) -> (Graph, Vec<Route>) {
    let mut reps = vec![];
    let roots = (0..r)
        .map(|root| {
            classify(
                probe,
                &mut reps,
                Route {
                    root,
                    ports: vec![],
                },
            )
            .expect("missing root")
        })
        .collect();
    let mut sources = Vec::new();
    while sources.len() < reps.len() {
        let mut row = vec![];
        loop {
            let mut next = reps[sources.len()].clone();
            next.ports.push(row.len());
            match classify(probe, &mut reps, next) {
                Some(index) => row.push(index),
                None => break,
            }
        }
        sources.push(row);
    }
    (Graph { roots, sources }, reps)
}

// Variante à lecture non destructive. Les indices différés renvoient à une
// liste de chemins à départager ensemble, une fois la découverte terminée.
enum Link {
    Fresh(usize),
    Pending(usize),
}
struct Repeat {
    route: Route,
    choices: usize,
    code: usize,
}
fn discover(
    probe: &mut impl Probe,
    reps: &mut Vec<Route>,
    pending: &mut Vec<Repeat>,
    route: Route,
) -> Option<Link> {
    match probe.read(&route) {
        0 => None,
        1 => {
            probe.write(&route);
            reps.push(route);
            Some(Link::Fresh(reps.len() - 1))
        }
        3 if !reps.is_empty() => {
            pending.push(Repeat {
                route,
                choices: reps.len(),
                code: 0,
            });
            Some(Link::Pending(pending.len() - 1))
        }
        _ => panic!("inconsistent discovery response"),
    }
}
pub fn reconstruct_batched(r: usize, probe: &mut impl Probe) -> Graph {
    probe.reset();
    let mut reps = vec![];
    let mut pending = vec![];
    let mut roots = vec![];
    let mut rows = vec![];
    for root in 0..r {
        let route = Route {
            root,
            ports: vec![],
        };
        roots.push(discover(probe, &mut reps, &mut pending, route).expect("missing root"));
    }
    while rows.len() < reps.len() {
        let mut row = vec![];
        loop {
            let mut next = reps[rows.len()].clone();
            next.ports.push(row.len());
            match discover(probe, &mut reps, &mut pending, next) {
                Some(link) => row.push(link),
                None => break,
            }
        }
        rows.push(row);
    }
    let k = pending.last().map_or(0, |p| p.choices);
    for bit in 0..(usize::BITS - k.saturating_sub(1).leading_zeros()) {
        let step = 1usize << bit;
        probe.reset();
        for (i, p) in reps.iter().take(k).enumerate() {
            if i & step != 0 {
                probe.write(p);
            }
        }
        for p in &mut pending {
            // Après les bits bas, l'alternative la plus proche est code + step.
            if step >= p.choices - p.code {
                continue;
            }
            match probe.read(&p.route) {
                1 => (),
                3 => p.code += step,
                _ => panic!("route changed during decoding"),
            }
        }
    }
    let resolve = |link| match link {
        Link::Fresh(i) => i,
        Link::Pending(j) => pending[j].code,
    };
    Graph {
        roots: roots.into_iter().map(resolve).collect(),
        sources: rows
            .into_iter()
            .map(|row| row.into_iter().map(resolve).collect())
            .collect(),
    }
}

pub trait LocalTest: Probe {
    fn force_and_mark(&mut self, route: &Route, x: bool, y: bool);
}

// Option réservée aux portes à deux entrées isolables en mode test.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum Gate {
    And,
    Or,
    Xor,
}
pub fn identify(probe: &mut impl LocalTest, path: &Route) -> Gate {
    let mut measure = |b| {
        probe.reset();
        probe.force_and_mark(path, true, b);
        probe.read(path)
    };
    match (measure(true), measure(false)) {
        (3, 1) => Gate::And,
        (3, 3) => Gate::Or,
        (1, 3) => Gate::Xor,
        _ => panic!("unexpected local response"),
    }
}

// Simulateur et oracle de validation, séparés de l'algorithme.
fn phase(a: u8, b: u8) -> u8 {
    match (b + 4 - a) % 4 {
        1 => (a + 1) % 4,
        3 => (a + 3) % 4,
        _ => a,
    }
}
struct Lab<'a> {
    graph: &'a Graph,
    state: Vec<u8>,
    reads: u64,
    writes: u64,
    resets: u64,
    misses: u64,
    gate: Gate,
}
impl<'a> Lab<'a> {
    fn new(graph: &'a Graph) -> Self {
        Self {
            graph,
            state: vec![0; graph.sources.len()],
            reads: 0,
            writes: 0,
            resets: 0,
            misses: 0,
            gate: Gate::And,
        }
    }
    fn route(&self, p: &Route) -> Option<usize> {
        let mut v = *self.graph.roots.get(p.root)?;
        for &port in &p.ports {
            v = *self.graph.sources[v].get(port)?;
        }
        Some(v)
    }
}
impl Probe for Lab<'_> {
    fn reset(&mut self) {
        self.resets += 1;
        self.state.fill(0);
    }
    fn write(&mut self, p: &Route) {
        self.writes += 1;
        if let Some(i) = self.route(p) {
            self.state[i] = phase(self.state[i], 3);
        }
    }
    fn read(&mut self, p: &Route) -> u8 {
        self.reads += 1;
        match self.route(p) {
            Some(i) => phase(self.state[i], 1),
            None => {
                self.misses += 1;
                0
            }
        }
    }
}
impl LocalTest for Lab<'_> {
    fn force_and_mark(&mut self, p: &Route, x: bool, y: bool) {
        let i = self.route(p).unwrap();
        assert_eq!(self.graph.sources[i].len(), 2);
        let result = match self.gate {
            Gate::And => x & y,
            Gate::Or => x | y,
            Gate::Xor => x ^ y,
        };
        if result {
            self.write(p);
        }
    }
}

// Bijection construite après la mesure en parcourant les deux graphes en parallèle.
// Une fusion erronée viole forward, une duplication erronée viole inverse.
fn check_isomorphism(original: &Graph, found: &Graph) {
    assert_eq!(original.roots.len(), found.roots.len());
    let mut forward = vec![None; found.sources.len()];
    let mut inverse = vec![None; original.sources.len()];
    let mut stack: Vec<_> = found
        .roots
        .iter()
        .copied()
        .zip(original.roots.iter().copied())
        .collect();
    while let Some((i, j)) = stack.pop() {
        if let Some(previous) = forward[i] {
            assert_eq!(previous, j);
            continue;
        }
        assert!(inverse[j].is_none());
        forward[i] = Some(j);
        inverse[j] = Some(i);
        assert_eq!(found.sources[i].len(), original.sources[j].len());
        stack.extend(
            found.sources[i]
                .iter()
                .copied()
                .zip(original.sources[j].iter().copied()),
        );
    }
    assert!(forward.iter().all(Option::is_some));
}

#[derive(Default)]
struct Totals {
    cases: u64,
    full: u64,
    vertices: u64,
    arcs: u64,
    reads: u64,
    writes: u64,
    batch_writes: u64,
    batch_reads: u64,
    batch_resets: u64,
    gate_checks: u64,
    digest: u32,
}
impl Totals {
    fn feed(&mut self, x: usize) {
        self.digest = (self.digest ^ (x as u32)).wrapping_mul(16_777_619);
    }
    fn run(&mut self, graph: &Graph) -> Graph {
        let mut lab = Lab::new(graph);
        let (found, reps) = reconstruct(graph.roots.len(), &mut lab);
        check_isomorphism(graph, &found);
        let n = found.sources.len();
        let m: usize = found.sources.iter().map(Vec::len).sum();
        assert_eq!(lab.misses, n as u64);
        assert!(lab.reads <= ((m + graph.roots.len()) * width(n) + n) as u64);
        self.cases += 1;
        self.full += u64::from(n == graph.sources.len());
        self.vertices += n as u64;
        self.arcs += m as u64;
        self.reads += lab.reads;
        self.writes += lab.writes;
        assert_eq!(lab.resets, lab.reads);
        let mut alt = Lab::new(graph);
        let batched = reconstruct_batched(graph.roots.len(), &mut alt);
        assert_eq!(batched, found);
        assert_eq!(alt.misses, n as u64);
        self.batch_writes += alt.writes;
        self.batch_reads += alt.reads;
        self.batch_resets += alt.resets;
        self.feed(n);
        self.feed(found.roots.len());
        for &x in &found.roots {
            self.feed(x);
        }
        for (rep, row) in reps.iter().zip(&found.sources) {
            self.feed(row.len());
            for &x in row {
                self.feed(x);
            }
            if row.len() == 2 {
                for op in [Gate::And, Gate::Or, Gate::Xor] {
                    lab.gate = op;
                    assert_eq!(identify(&mut lab, rep), op);
                    self.gate_checks += 1;
                }
            }
        }
        found
    }
}

fn passive(t: &mut Totals) {
    let mut a = Graph {
        roots: vec![7],
        sources: vec![vec![]; 4],
    };
    let mut b = a.clone();
    a.sources
        .extend([vec![0, 2], vec![1, 2], vec![4, 5], vec![3, 6]]);
    b.sources
        .extend([vec![0, 2], vec![3, 4], vec![1, 4], vec![5, 6]]);
    assert_ne!(t.run(&a), t.run(&b));
    for (radix, op) in [
        (2u32, (|x: u8, y: u8| x & y) as fn(u8, u8) -> u8),
        (4, phase),
    ] {
        for word in 0..radix.pow(4) {
            let eval = |g: &Graph| {
                let mut v: Vec<_> = (0..4)
                    .map(|i| ((word / radix.pow(i)) % radix) as u8)
                    .collect();
                for row in &g.sources[4..] {
                    v.push(op(v[row[0]], v[row[1]]));
                }
                v[7]
            };
            assert_eq!(eval(&a), eval(&b));
        }
    }
    // Dans B, les chemins (0,1) et (1,1) visitent la même porte, contrairement à (0,0).
    for (port, want) in [(0, 1), (1, 3)] {
        let mut lab = Lab::new(&b);
        lab.reset();
        lab.write(&Route {
            root: 0,
            ports: vec![0, port],
        });
        assert_eq!(
            lab.read(&Route {
                root: 0,
                ports: vec![1, 1]
            }),
            want
        );
    }
}

// Deux portes distinctes calculent la même chose. Tous les chemins ont
// exactement la même validité dans les deux graphes et tous les sommets sont vus.
fn invisible_sharing(t: &mut Totals) {
    let mut a = Graph {
        roots: vec![7, 8, 9],
        sources: vec![vec![]; 5],
    };
    a.sources
        .extend([vec![0, 1], vec![0, 1], vec![5, 2], vec![5, 3], vec![6, 4]]);
    let mut b = a.clone();
    b.sources[8][0] = 6;
    assert_ne!(t.run(&a), t.run(&b));
    for (g, want) in [(&a, 3), (&b, 1)] {
        let mut lab = Lab::new(g);
        lab.write(&Route {
            root: 0,
            ports: vec![0],
        });
        assert_eq!(
            lab.read(&Route {
                root: 1,
                ports: vec![0]
            }),
            want
        );
    }
}

fn main() {
    let mut totals = Totals::default();
    for n in 1usize..=4 {
        let radix = 1 + n + n * n;
        for mut code in 0..radix.pow(n as u32) {
            let sources = (0..n)
                .map(|_| {
                    let digit = code % radix;
                    code /= radix;
                    match digit {
                        0 => vec![],
                        a if a <= n => vec![a - 1],
                        a => {
                            let v = a - n - 1;
                            vec![v / n, v % n]
                        }
                    }
                })
                .collect();
            totals.run(&Graph {
                roots: vec![0],
                sources,
            });
        }
    }
    let exhaustive = totals.cases;
    passive(&mut totals);
    invisible_sharing(&mut totals);
    // Sorties confondues, composant caché, degré cinq, cycle, aucune sortie.
    let g = Graph {
        roots: vec![2, 0, 2],
        sources: vec![vec![2], vec![], vec![2, 1, 1, 0, 1], vec![3]],
    };
    let visible = totals.run(&g);
    let mut h = g.clone();
    h.sources.pop();
    assert_eq!(visible, totals.run(&h));
    assert!(totals.run(&Graph { roots: vec![], ..g }).sources.is_empty());
    for n in [7, 8, 9, 17, 33, 65, 129, 256] {
        let sources = (0..n)
            .map(|i| vec![(i + 1) % n, (i * 17 + 3) % n])
            .collect();
        totals.run(&Graph {
            roots: vec![0, n / 2, 0],
            sources,
        });
    }
    println!(
        concat!(
            "{{\"status\":\"PASS_EXACT\",\"exhaustive\":{},\"cases\":{},\"full\":{},",
            "\"vertices\":{},\"arcs\":{},\"reads\":{},\"writes\":{},",
            "\"batch_writes\":{},\"batch_reads\":{},\"batch_resets\":{},",
            "\"gate_checks\":{},\"digest\":{},\"boolean_rows\":16,\"phase_rows\":256}}"
        ),
        exhaustive,
        totals.cases,
        totals.full,
        totals.vertices,
        totals.arcs,
        totals.reads,
        totals.writes,
        totals.batch_writes,
        totals.batch_reads,
        totals.batch_resets,
        totals.gate_checks,
        totals.digest
    );
}
