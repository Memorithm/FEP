use std::collections::VecDeque;

#[derive(Clone, Debug, Eq, PartialEq)]
pub enum Tree {
    Leaf,
    Fork(Box<Tree>, Box<Tree>),
}
use Tree::{Fork, Leaf};

pub fn fork(a: Tree, b: Tree) -> Tree {
    Fork(Box::new(a), Box::new(b))
}

pub struct Catalan(pub Vec<usize>);
impl Catalan {
    pub fn new(n: usize) -> Self {
        assert!((1..=12).contains(&n));
        let mut c = vec![0; n + 1];
        c[1] = 1;
        for m in 2..=n {
            c[m] = (1..m).map(|k| c[k] * c[m - k]).sum();
        }
        Self(c)
    }
    pub fn unrank(&self, n: usize, mut i: usize) -> Tree {
        assert!(i < self.0[n]);
        if n == 1 {
            return Leaf;
        }
        for k in 1..n {
            let right = self.0[n - k];
            let block = self.0[k] * right;
            if i < block {
                return fork(self.unrank(k, i / right), self.unrank(n - k, i % right));
            }
            i -= block;
        }
        unreachable!()
    }
    pub fn rank(&self, t: &Tree) -> (usize, usize) {
        match t {
            Leaf => (1, 0),
            Fork(a, b) => {
                let (l, i) = self.rank(a);
                let (r, j) = self.rank(b);
                let offset: usize = (1..l).map(|k| self.0[k] * self.0[l + r - k]).sum();
                (l + r, offset + i * self.0[r] + j)
            }
        }
    }
}

impl Tree {
    pub fn shape(&self) -> String {
        match self {
            Leaf => "x".into(),
            Fork(l, r) => format!("({}{})", l.shape(), r.shape()),
        }
    }
    pub fn read_shape(s: &str) -> Result<Tree, String> {
        // A 12-leaf shape uses 12 letters and 22 parentheses.
        if s.len() > 34 {
            return Err("shape exceeds the supported size".into());
        }
        fn read(it: &mut std::str::Bytes<'_>) -> Result<Tree, String> {
            match it.next() {
                Some(b'x') => Ok(Leaf),
                Some(b'(') => {
                    let l = read(it)?;
                    let r = read(it)?;
                    if it.next() != Some(b')') {
                        return Err("missing closing parenthesis".into());
                    }
                    Ok(fork(l, r))
                }
                _ => Err("expected x or a pair (LR)".into()),
            }
        }
        let mut it = s.bytes();
        let tree = read(&mut it)?;
        if it.next().is_some() {
            return Err("trailing shape data".into());
        }
        Ok(tree)
    }
    // All upward Tamari covers, including rotations strictly below the root.
    pub fn up(&self) -> Vec<Tree> {
        let mut next = Vec::new();
        if let Fork(left, right) = self {
            if let Fork(a, b) = left.as_ref() {
                next.push(fork((**a).clone(), fork((**b).clone(), (**right).clone())));
            }
            next.extend(left.up().into_iter().map(|t| fork(t, (**right).clone())));
            next.extend(right.up().into_iter().map(|t| fork((**left).clone(), t)));
        }
        next
    }
    pub fn over(&self, other: &Tree) -> Tree {
        match other {
            Leaf => self.clone(),
            Fork(l, r) => fork(self.over(l), (**r).clone()),
        }
    }
    pub fn under(&self, other: &Tree) -> Tree {
        match self {
            Leaf => other.clone(),
            Fork(l, r) => fork((**l).clone(), r.under(other)),
        }
    }
    pub fn evaluate(&self, word: &[u8]) -> u8 {
        fn visit(t: &Tree, it: &mut std::slice::Iter<'_, u8>) -> u8 {
            match t {
                Leaf => *it.next().expect("short word"),
                Fork(l, r) => {
                    let a = visit(l, it);
                    let b = visit(r, it);
                    const TABLE: [[u8; 3]; 3] = [[0, 1, 1], [0, 1, 2], [1, 1, 2]];
                    TABLE[a as usize][b as usize]
                }
            }
        }
        let mut it = word.iter();
        let value = visit(self, &mut it);
        assert!(it.next().is_none());
        value
    }
}
pub fn digits(n: usize, mut code: usize) -> Vec<u8> {
    let mut v = vec![0; n];
    for x in v.iter_mut().rev() {
        *x = (code % 3) as u8;
        code /= 3;
    }
    assert_eq!(code, 0);
    v
}
pub fn distances(graph: &[Vec<usize>], s: usize) -> Vec<usize> {
    let mut d = vec![usize::MAX; graph.len()];
    let mut queue = VecDeque::from([s]);
    d[s] = 0;
    while let Some(u) = queue.pop_front() {
        for &v in &graph[u] {
            if d[v] == usize::MAX {
                d[v] = d[u] + 1;
                queue.push_back(v);
            }
        }
    }
    d
}
