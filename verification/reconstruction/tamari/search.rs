use super::trees::{digits, Catalan};
use std::collections::HashMap;

#[derive(Clone, Copy)]
struct Query {
    code: u32,
    flipped: bool,
}

struct Row {
    bits: Vec<u64>,
    query: Query,
    count: usize,
}
type Distinct = HashMap<Vec<u64>, Query>;

fn tail(n: usize) -> u64 {
    u64::MAX >> ((64 - n % 64) % 64)
}

fn insert(map: &mut Distinct, mut bits: Vec<u64>, mut q: Query, n: usize) {
    // Identify equal partitions, including complementary labels; keep the
    // word and its polarity so the two actual FEP answers stay distinguishable.
    if bits[0] & 1 != 0 {
        for v in &mut bits {
            *v = !*v;
        }
        *bits.last_mut().unwrap() &= tail(n);
        q.flipped = !q.flipped;
    }
    if bits.iter().any(|&v| v != 0) {
        map.entry(bits).or_insert(q);
    }
}

fn rows(map: Distinct, n: usize) -> Vec<Row> {
    let mut list: Vec<_> = map
        .into_iter()
        .map(|(bits, query)| {
            let count = bits.iter().map(|m| m.count_ones() as usize).sum();
            Row { bits, query, count }
        })
        .collect();
    list.sort_unstable_by_key(|r| (r.count.abs_diff(n - r.count), r.query.code));
    list
}

struct Dag {
    children: Vec<(usize, usize)>,
    start: usize,
    leaves: usize,
}

impl Dag {
    fn new(n: usize, c: &Catalan) -> Self {
        let mut children = Vec::new();
        let mut base = vec![vec![0; n + 1]; n + 1];
        for i in 0..n {
            base[1][i] = i;
        }
        for size in 2..=n {
            for offset in 0..=n - size {
                base[size][offset] = n + children.len();
                for k in 1..size {
                    for l in 0..c.0[k] {
                        for r in 0..c.0[size - k] {
                            children.push((base[k][offset] + l, base[size - k][offset + k] + r));
                        }
                    }
                }
            }
        }
        Self {
            children,
            start: base[n][0],
            leaves: n,
        }
    }

    fn bank(&self, n: usize, budget: usize) -> Vec<Row> {
        let mut values = vec![0u8; self.children.len() + self.leaves];
        let count = values.len() - self.start;
        let words = 3usize.pow((n - 1) as u32);
        let mut distinct = Distinct::new();
        for index in 0..budget.min(words) {
            // 65537 is coprime to every power of three; full budget visits all words.
            let code = ((index as u64 * 65537 + 19) % words as u64) as u32;
            let word = digits(n, code as usize * 3 + 2);
            values[..n].copy_from_slice(&word);
            for (j, &(a, b)) in self.children.iter().enumerate() {
                let (x, y) = (values[a], values[b]);
                values[n + j] = x + (y > x) as u8 - (y < x) as u8;
            }
            let mut bits = vec![0u64; count.div_ceil(64)];
            for (i, &v) in values[self.start..].iter().enumerate() {
                bits[i / 64] |= ((v == 2) as u64) << (i % 64);
            }
            insert(
                &mut distinct,
                bits,
                Query {
                    code,
                    flipped: false,
                },
                count,
            );
        }
        rows(distinct, count)
    }
}

// Compress the selected ranks into consecutive positions for the next node.
// Precompute the shifts once per selected limb, then reuse them for every row.
struct Gather {
    index: usize,
    mask: u64,
    pos: usize,
    shifts: [u64; 6],
}
fn selection(filter: &[u64]) -> Vec<Gather> {
    let mut parts = Vec::new();
    let mut pos = 0;
    for (index, &mask) in filter.iter().enumerate() {
        if mask == 0 {
            continue;
        }
        let mut m = mask;
        let mut gaps = (!m) << 1;
        let mut shifts = [0; 6];
        for (i, step) in shifts.iter_mut().enumerate() {
            let mut prefix = gaps;
            for k in 0..6 {
                prefix ^= prefix << (1 << k);
            }
            *step = prefix & m;
            m = (m ^ *step) | (*step >> (1 << i));
            gaps &= !prefix;
        }
        parts.push(Gather {
            index,
            mask,
            pos,
            shifts,
        });
        pos += mask.count_ones() as usize;
    }
    parts
}
fn project(pool: &[Row], filter: &[u64], n: usize) -> Vec<Row> {
    let parts = selection(filter);
    let mut distinct = Distinct::new();
    for row in pool {
        let mut out = vec![0u64; n.div_ceil(64)];
        for p in &parts {
            let mut v = row.bits[p.index] & p.mask;
            for (i, &step) in p.shifts.iter().enumerate() {
                v = (v & !step) | ((v & step) >> (1 << i));
            }
            let (j, shift) = (p.pos / 64, p.pos % 64);
            out[j] |= v << shift;
            if shift != 0 && j + 1 < out.len() {
                out[j + 1] |= v >> (64 - shift);
            }
        }
        insert(&mut distinct, out, row.query, n);
    }
    rows(distinct, n)
}

struct Search {
    visited: usize,
    tries: usize,
}
impl Search {
    fn solve(
        &mut self,
        pool: &[Row],
        n: usize,
        depth: usize,
        output: &mut Vec<u32>,
        limit: usize,
    ) -> bool {
        if n == 1 {
            return true;
        }
        if self.visited >= limit || depth == 0 {
            return false;
        }
        self.visited += 1;
        let cap = 1usize << (depth - 1);
        let start = output.len();
        for row in pool.iter().take(self.tries) {
            if row.count.max(n - row.count) > cap || self.visited >= limit {
                break;
            }
            output.push(row.query.code);
            let mut ok = true;
            for two in [false, true] {
                let use_mask = two != row.query.flipped;
                let size = if use_mask { row.count } else { n - row.count };
                if size == 1 {
                    continue;
                }
                let mut filter = row.bits.clone();
                if !use_mask {
                    for v in &mut filter {
                        *v = !*v;
                    }
                    *filter.last_mut().unwrap() &= tail(n);
                }
                let child = project(pool, &filter, size);
                let child_limit = limit.min(self.visited + size * 10 + 32);
                if !self.solve(&child, size, depth - 1, output, child_limit) {
                    ok = false;
                    break;
                }
            }
            if ok {
                return true;
            }
            output.truncate(start);
        }
        false
    }
}
pub fn search(n: usize, d: usize, budget: usize, tries: usize, limit: usize) -> Option<Vec<u32>> {
    let c = Catalan::new(n);
    let count = c.0[n];
    let pool = Dag::new(n, &c).bank(n, budget);
    eprintln!(
        "words={} distinct={} candidates={count}",
        budget.min(3usize.pow((n - 1) as u32)),
        pool.len()
    );
    let mut s = Search { visited: 0, tries };
    let mut codes = Vec::new();
    let solved = s.solve(&pool, count, d, &mut codes, limit);
    eprintln!("visited={} solved={solved}", s.visited);
    solved.then_some(codes)
}
