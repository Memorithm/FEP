use super::trees::{digits, Catalan, Tree};
use std::collections::BTreeMap;

enum Policy {
    Leaf(usize),
    Ask {
        word: Vec<u8>,
        one: Box<Policy>,
        two: Box<Policy>,
    },
}
fn parse(
    codes: &mut std::str::SplitWhitespace<'_>,
    n: usize,
    trees: &[Tree],
    mut ranks: Vec<usize>,
    depth: usize,
) -> Result<Policy, String> {
    if ranks.len() == 1 {
        return Ok(Policy::Leaf(ranks[0]));
    }
    if depth == 0 {
        return Err("certificate exceeds requested depth".into());
    }
    let code: usize = codes
        .next()
        .ok_or("truncated policy")?
        .parse()
        .map_err(|_| "invalid query")?;
    if code >= 3usize.pow((n - 1) as u32) {
        return Err("query outside ternary word space".into());
    }
    let word = digits(n, code * 3 + 2);
    let (one, two): (Vec<_>, Vec<_>) = ranks
        .drain(..)
        .partition(|&r| trees[r].evaluate(&word) == 1);
    if one.is_empty() || two.is_empty() {
        return Err("constant decision".into());
    }
    Ok(Policy::Ask {
        one: Box::new(parse(codes, n, trees, one, depth - 1)?),
        two: Box::new(parse(codes, n, trees, two, depth - 1)?),
        word,
    })
}
pub fn replay(n: usize, depth: usize, text: &str) -> Result<BTreeMap<usize, usize>, String> {
    let c = Catalan::new(n);
    let trees: Vec<_> = (0..c.0[n]).map(|r| c.unrank(n, r)).collect();
    let mut codes = text.split_whitespace();
    let policy = parse(&mut codes, n, &trees, (0..trees.len()).collect(), depth)?;
    if codes.next().is_some() {
        return Err("trailing query".into());
    }
    let mut hist = BTreeMap::new();
    for (rank, tree) in trees.iter().enumerate() {
        let mut node = &policy;
        let mut calls = 0;
        while let Policy::Ask { word, one, two } = node {
            node = match tree.evaluate(word) {
                1 => one,
                2 => two,
                _ => return Err("unexpected answer".into()),
            };
            calls += 1;
        }
        if !matches!(node,Policy::Leaf(r) if *r==rank) {
            return Err("wrong Catalan rank".into());
        }
        *hist.entry(calls).or_default() += 1;
    }
    Ok(hist)
}
