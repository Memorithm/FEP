#[allow(dead_code)]
#[path="../../../verification/reconstruction/tamari/trees.rs"]
mod trees;
use std::collections::{BTreeSet,HashMap};
use std::io::{self,Write};
use trees::{digits,Catalan};

// Minimum sum of remaining depths under a uniform prior on this subset.
fn optimum(state:u128, queries:&[u128], memo:&mut HashMap<u128,u32>)->u32 {
    if state.count_ones()<=1 {return 0}
    if let Some(&v)=memo.get(&state){return v}
    let mut splits:Vec<_>=queries.iter().map(|q|state&q).filter(|&v|v!=0&&v!=state)
        .map(|v|v.min(state^v)).collect::<BTreeSet<_>>().into_iter().collect();
    let lower=|m:u32| {let d=m.next_power_of_two().ilog2();m*(d+1)-(1<<d)};
    let bound=|v:u128|state.count_ones()+lower(v.count_ones())+lower((state^v).count_ones());
    splits.sort_unstable_by_key(|&v|bound(v));
    let mut best=u32::MAX;
    for left in splits {
        if bound(left)>=best {break}
        best=best.min(state.count_ones()+optimum(left,queries,memo)+optimum(state^left,queries,memo));
    }
    assert!(best<u32::MAX);
    memo.insert(state,best);
    best
}
struct Bank { words:Vec<Vec<u8>>, edges:Vec<(usize,usize)> }
#[derive(Default)]
struct Stats {total:usize,worst:usize, scored:usize, label_regret:u32, checks:usize}
fn visit(b:&Bank,s:&[usize],arm:usize,path:&str,stats:&mut Stats,out:&mut impl Write) -> io::Result<()> {
    if s.len()==1 {stats.worst=stats.worst.max(path.len()); stats.total+=path.len(); return Ok(())}
    let mut best=usize::MAX;
    let mut ties=Vec::new();
    for (q,row) in b.words.iter().enumerate(){
        let two=s.iter().filter(|&&i|row[i]==2).count();
        let delta=two.abs_diff(s.len()-two);
        if delta<best {ties.clear();best=delta}
        if delta==best {ties.push(q)}
    }
    assert!(best<s.len());
    let edges:Vec<_>=b.edges.iter().filter(|(i,j)|s.binary_search(i).is_ok() && s.binary_search(j).is_ok()).collect();
    let cuts=|q:usize|edges.iter().filter(|&&&(i,j)|b.words[q][i]!=b.words[q][j]).count();
    let mut selected=ties[0];
    if arm==1 {
        stats.checks+=ties.len()*edges.len();
        selected=*ties.iter().max_by_key(|&&q|(cuts(q),std::cmp::Reverse(q))).unwrap();
    }
    // Both decisions are fixed before any future-cost label is computed.
    {
        let mut labels=Vec::new();
        let mut child_costs=HashMap::new();
        for &q in &ties {
            let mut cost=0;
            for answer in [1,2] {
                let child:Vec<_>=s.iter().copied().filter(|&r|b.words[q][r]==answer).collect();
                cost+=*child_costs.entry(child.clone()).or_insert_with(||{
                    assert!(child.len()<128);
                    let full=(1u128<<child.len())-1;
                    let queries:Vec<_>=b.words.iter().map(|row|{
                        let v=child.iter().enumerate().fold(0u128,|m,(k,&i)|m|(((row[i]==2) as u128)<<k));
                        v.min(full^v)
                    }).collect::<BTreeSet<_>>().into_iter().collect();
                    optimum(full,&queries,&mut HashMap::new())
                });
            }
            labels.push(cost);
        }
        let min=*labels.iter().min().unwrap();
        stats.scored+=1;
        for (&q,cost) in ties.iter().zip(labels){
            if q==selected {stats.label_regret+=cost-min;}
            writeln!(out,"{},{arm},{path},{},{q},{},{},{cost},{min}",b.words[0].len(),s.iter().map(usize::to_string).collect::<Vec<_>>().join("|"),cuts(q),u8::from(q==selected))?;
        }
    }
    for value in [1,2]{let child:Vec<_>=s.iter().copied().filter(|&i|b.words[selected][i]==value).collect();visit(b,&child,arm,&format!("{path}{value}"),stats,out)?;}
    Ok(())
}
fn main()->io::Result<()> {
    let mut out=io::BufWriter::new(io::stdout().lock());
    writeln!(out,"tree_count,arm,path,candidate_ranks,query_code,edges_cut,selected,future_cost,best_tied_cost")?;
    for n in 4..=7 {
        let c=Catalan::new(n);
        let ts:Vec<_>=(0..c.0[n]).map(|i|c.unrank(n,i)).collect();
        let edges=ts.iter().enumerate().flat_map(|(i,t)|t.up().into_iter().map(|u|(i,c.rank(&u).1)).collect::<Vec<_>>()).collect();
        let words=(0..3usize.pow(n as u32-1)).map(|q|{let w=digits(n,3*q+2);ts.iter().map(|t|t.evaluate(&w)).collect()}).collect();
        let b=Bank{edges,words};
        for arm in 0..2 {
            let mut stats=Stats::default();
            visit(&b,&(0..ts.len()).collect::<Vec<_>>(),arm,"",&mut stats,&mut out)?;
            eprintln!("n={n} arm={arm} total={} worst={} labelled={} regret={} extra_edge_checks={}",stats.total,stats.worst,stats.scored,stats.label_regret,stats.checks);
        }
    }
    out.flush()
}
