use super::trees::{digits, distances, Catalan, Tree};
use std::collections::{BTreeMap, BTreeSet};

pub struct Metrics {
    pub pairs: BTreeMap<usize, BTreeMap<usize, usize>>,
    pub convex: usize,
    pub intervals: usize,
    pub classes: usize,
}

// (number of assignments, number with output 0). Reflection gives the
// identical count for output 2. Compare the analytic weight to full tables.
fn extreme(t: &Tree) -> (usize, usize) {
    match t {
        Tree::Leaf => (3, 1),
        Tree::Fork(a, b) => {
            let (left, zero_left) = extreme(a);
            let (right, zero_right) = extreme(b);
            (left * right, (left - zero_left) * zero_right)
        }
    }
}
fn edge_weight(before: &Tree, after: &Tree) -> usize {
    let (Tree::Fork(l, r), Tree::Fork(u, v)) = (before, after) else {
        panic!("expected a cover")
    };
    if r == v {
        return extreme(r).1 * edge_weight(l, u);
    }
    if l == u {
        let (words, zero) = extreme(l);
        return (words - zero) * edge_weight(r, v);
    }
    let (Tree::Fork(a, b), Tree::Fork(b2, c)) = (l.as_ref(), v.as_ref()) else {
        panic!("invalid root rotation")
    };
    assert!(a == u && b == b2 && c == r);
    2 * extreme(a).1 * extreme(b).0 * extreme(c).1
}

pub fn measure(n: usize, c: &Catalan) -> Metrics {
    let count = c.0[n];
    let mut up = vec![Vec::new(); count];
    let mut graph = vec![Vec::new(); count];
    let words = (0..3usize.pow(n as u32))
        .map(|k| digits(n, k))
        .collect::<Vec<_>>();
    let mut table = Vec::new();
    for i in 0..count {
        let t = c.unrank(n, i);
        for adjacent in t.up() {
            let j = c.rank(&adjacent).1;
            up[i].push(j);
            graph[i].push(j);
            graph[j].push(i);
        }
        let row: Vec<_> = words.iter().map(|word| t.evaluate(word)).collect();
        table.push(row);
    }
    let mut pairs: BTreeMap<usize, BTreeMap<usize, usize>> = BTreeMap::new();
    for i in 0..count {
        let before = c.unrank(n, i);
        let hamming = |j: usize| {
            table[i]
                .iter()
                .zip(&table[j])
                .filter(|(a, b)| a != b)
                .count()
        };
        for &j in &up[i] {
            let h = hamming(j);
            assert_eq!(edge_weight(&before, &c.unrank(n, j)), h);
            assert!(h % 6 == 0);
            *pairs.entry(1).or_default().entry(h).or_default() += 1;
        }
        if n <= 6 {
            let d = distances(&graph, i);
            assert!(d.iter().all(|&x| x != usize::MAX));
            for j in i + 1..count {
                if d[j] > 1 {
                    *pairs
                        .entry(d[j])
                        .or_default()
                        .entry(hamming(j))
                        .or_default() += 1;
                }
            }
        }
    }

    let weights = &pairs[&1];
    assert_eq!(weights.first_key_value().unwrap().0, &6);
    assert_eq!(
        weights.last_key_value().unwrap().0,
        &(2 * 3usize.pow(n as u32 - 2))
    );
    let mut metrics = Metrics {
        pairs,
        convex: 0,
        intervals: 0,
        classes: 0,
    };
    if n == 5 {
        let reach: Vec<_> = (0..count).map(|i| distances(&up, i)).collect();
        for word in 0..words.len() {
            for value in 0..=2 {
                let class: Vec<_> = (0..count).filter(|&i| table[i][word] == value).collect();
                if class.is_empty() {
                    continue;
                }
                metrics.classes += 1;
                let le = |i: usize, j: usize| reach[i][j] != usize::MAX;
                let convex = class.iter().all(|&a| {
                    class.iter().all(|&b| {
                        (0..count).all(|x| !(le(a, x) && le(x, b)) || table[x][word] == value)
                    })
                });
                let bottom = class.iter().any(|&a| class.iter().all(|&b| le(a, b)));
                let top = class.iter().any(|&b| class.iter().all(|&a| le(a, b)));
                metrics.convex += convex as usize;
                metrics.intervals += (convex && bottom && top) as usize;
            }
        }
        // Verify the exact oriented covers in the proposed five-leaf example.
        let chain = [8, 7, 2];
        assert!(chain.windows(2).all(|p| up[p[0]].contains(&p[1])));
        let answers = chain.map(|r| c.unrank(5, r).evaluate(&[0, 2, 0, 2, 2]));
        assert_eq!(answers, [1, 2, 1]);
    }
    metrics
}

pub fn graft_family(c: &Catalan, left: usize, right: usize) -> BTreeSet<usize> {
    let mut ranks = BTreeSet::new();
    let n = left + right - 1;
    for i in 0..c.0[left] {
        let a = c.unrank(left, i);
        for j in 0..c.0[right] {
            let b = c.unrank(right, j);
            for t in [a.over(&b), a.under(&b)] {
                let (size, rank) = c.rank(&t);
                assert_eq!(size, n);
                ranks.insert(rank);
            }
        }
    }
    ranks
}

// Enumeration independent of rank and unrank, with the opposite split order.
pub fn enumerate(n: usize) -> Vec<Tree> {
    if n == 1 {
        return vec![Tree::Leaf];
    }
    let mut out = Vec::new();
    for k in (1..n).rev() {
        let left = enumerate(k);
        let right = enumerate(n - k);
        for a in &left {
            for b in &right {
                out.push(super::trees::fork(a.clone(), b.clone()));
            }
        }
    }
    out
}
