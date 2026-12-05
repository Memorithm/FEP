#[path = "tamari/geometry.rs"]
mod geometry;
#[path = "tamari/replay.rs"]
mod replay;
#[path = "tamari/search.rs"]
mod search;
#[path = "tamari/trees.rs"]
mod trees;
use std::{env, fs};
use trees::Catalan;

#[derive(Default)]
struct Report {
    roundtrips: usize,
    edges: usize,
    classes: usize,
    convex: usize,
    intervals: usize,
    grafts: usize,
}
fn geometry(details: bool) -> Report {
    let c = Catalan::new(12);
    let mut report = Report::default();
    for n in 1..=12 {
        let mut visited = vec![false; c.0[n]];
        for t in geometry::enumerate(n) {
            let (size, i) = c.rank(&t);
            assert_eq!(size, n);
            assert!(!visited[i]);
            visited[i] = true;
            assert_eq!(c.unrank(n, i), t);
            report.roundtrips += 1;
        }
        assert!(visited.into_iter().all(|v| v));
    }
    for n in 3..=8 {
        let m = geometry::measure(n, &c);
        report.edges += m.pairs[&1].values().sum::<usize>();
        if details {
            println!("n={n} distance -> Hamming -> pair count: {:?}", m.pairs);
        }
        if n == 4 {
            assert_eq!(
                m.pairs[&1]
                    .iter()
                    .map(|(&h, &v)| (h, v))
                    .collect::<Vec<_>>(),
                [(6, 1), (12, 3), (18, 1)]
            );
        }
        if n == 5 {
            report.classes = m.classes;
            report.convex = m.convex;
            report.intervals = m.intervals;
        }
    }
    let y = trees::fork(trees::Tree::Leaf, trees::Tree::Leaf);
    assert_eq!(y.over(&y).shape(), "((xx)x)");
    assert_eq!(y.under(&y).shape(), "(x(xx))");
    report.grafts = geometry::graft_family(&c, 6, 7).len();
    report
}

fn code_text(codes: &[u32]) -> String {
    codes
        .iter()
        .map(|c| c.to_string())
        .collect::<Vec<_>>()
        .join("\n")
        + "\n"
}

fn default_checks() -> Result<(), String> {
    let report = geometry(false);
    let cert = fs::read_to_string("results/reconstruction/ternary_policy_12.txt")
        .map_err(|e| e.to_string())?;
    let hist = replay::replay(12, 16, &cert)?;
    let small = search::search(5, 4, 81, 96, 10000).ok_or("five-leaf search regression")?;
    let sample = code_text(&small);
    replay::replay(5, 4, &sample)?;
    for invalid in [String::new(), "80".into(), format!("{sample}0")] {
        if replay::replay(5, 4, &invalid).is_ok() {
            return Err("malformed certificate accepted".into());
        }
    }
    println!(
        concat!(
            "{{\"status\":\"PASS_EXACT\",\"rank_roundtrips\":{},\"edges\":{},",
            "\"classes5\":{},\"convex5\":{},\"intervals5\":{},\"grafts12\":{},",
            "\"depth15\":{},\"depth16\":{}}}"
        ),
        report.roundtrips,
        report.edges,
        report.classes,
        report.convex,
        report.intervals,
        report.grafts,
        hist.get(&15).unwrap_or(&0),
        hist.get(&16).unwrap_or(&0)
    );
    Ok(())
}

fn number(text: &str, min: usize, max: usize) -> Result<usize, String> {
    text.parse::<usize>()
        .ok()
        .filter(|n| (min..=max).contains(n))
        .ok_or_else(|| format!("expected an integer in {min}..={max}, got {text}"))
}
const USAGE:&str="verify_tamari [geometry | rank SHAPE | unrank N RANK | search N DEPTH WORDS TRIES VISITS FILE | replay N DEPTH FILE]";
fn run() -> Result<(), String> {
    let args: Vec<_> = env::args().skip(1).collect();
    let a: Vec<_> = args.iter().map(String::as_str).collect();
    match a.as_slice() {
        [] => return default_checks(),
        ["geometry"] => {
            let r = geometry(true);
            println!(
                "rank_roundtrips={} edges={} classes5={} convex5={} intervals5={} grafts12={}",
                r.roundtrips, r.edges, r.classes, r.convex, r.intervals, r.grafts
            );
        }
        ["rank", shape] => {
            let t = trees::Tree::read_shape(shape)?;
            let (n, i) = Catalan::new(12).rank(&t);
            println!("{n} {i}");
        }
        ["unrank", n, i] => {
            let n = number(n, 1, 12)?;
            let c = Catalan::new(n);
            println!("{}", c.unrank(n, number(i, 0, c.0[n] - 1)?).shape());
        }
        ["search", n, d, words, tries, visits, file] => {
            let n = number(n, 2, 12)?;
            let d = number(d, 1, 24)?;
            let positive = |v: &str| number(v, 1, usize::MAX);
            let codes = search::search(n, d, positive(words)?, positive(tries)?, positive(visits)?)
                .ok_or("bounded search ended without a certificate")?;
            let text = code_text(&codes);
            let hist = replay::replay(n, d, &text)?;
            fs::write(file, text).map_err(|e| e.to_string())?;
            println!("PASS_REPLAY n={n} depth_histogram={hist:?}");
        }
        ["replay", n, d, file] => {
            let n = number(n, 2, 12)?;
            let text = fs::read_to_string(file).map_err(|e| e.to_string())?;
            let hist = replay::replay(n, number(d, 1, 24)?, &text)?;
            println!("PASS_REPLAY n={n} depth_histogram={hist:?}");
        }
        _ => return Err(USAGE.into()),
    }
    Ok(())
}
fn main() {
    if let Err(e) = run() {
        eprintln!("{e}");
        std::process::exit(2);
    }
}
