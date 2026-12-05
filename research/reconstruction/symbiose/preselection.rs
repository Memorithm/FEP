#[allow(dead_code)]
#[path="../../../verification/reconstruction/tamari/trees.rs"] mod trees;
use trees::{digits,Catalan,Tree};
use std::collections::BTreeSet;
use std::hint::black_box;
// Linux libc clock() reports process CPU time in microseconds.
extern "C" {fn clock()->i64;}
fn cpu()->i64 {unsafe {clock()}}
struct Q {code:usize,row:Vec<u8>}
enum Policy {Leaf(usize),Ask(usize,Box<Policy>,Box<Policy>)}
fn build(ids:&[usize],bank:&[&Q],tested:&mut usize)->Option<Policy>{
    if ids.len()==1{return Some(Policy::Leaf(ids[0]))}
    *tested+=bank.len();
    let q=bank.iter().min_by_key(|q|{
        let k=ids.iter().filter(|&&i|q.row[i]==2).count();
        (k.abs_diff(ids.len()-k),q.code)
    })?;
    let (a,b):(Vec<_>,Vec<_>)=ids.iter().copied().partition(|&i|q.row[i]==1);
    if a.is_empty()||b.is_empty(){return None}
    Some(Policy::Ask(q.code,Box::new(build(&a,bank,tested)?),Box::new(build(&b,bank,tested)?)))
}
fn select<'a>(all:&'a[Q],ts:&[Tree],cat:&Catalan,arm:usize,budget:usize)->Vec<&'a Q>{
    if arm==0{return all.iter().collect()}
    let mut seen=BTreeSet::new();
    let mut pool:Vec<_>=all.iter().filter(|q|{
        let key:Vec<_>=q.row.iter().map(|x|*x!=q.row[0]).collect();
        key.iter().any(|&v|v)&&seen.insert(key)
    }).collect();
    if arm==2{
        let edges:Vec<_>=ts.iter().enumerate().flat_map(|(i,t)|t.up().into_iter()
            .map(|v|(i,cat.rank(&v).1)).collect::<Vec<_>>()).collect();
        pool.sort_by_cached_key(|q|(std::cmp::Reverse(edges.iter().filter(|&&(i,j)|q.row[i]!=q.row[j]).count()),q.code));
    }
    pool.truncate(budget);pool
}
fn replay(p:&Policy,ts:&[Tree])->(usize,usize){
    let mut total=0;let mut worst=0;
    for (i,t) in ts.iter().enumerate(){let mut node=p;let mut d=0;
        while let Policy::Ask(q,a,b)=node{node=if t.evaluate(&digits(7,3*q+2))==1{a}else{b};d+=1}
        assert!(matches!(node,Policy::Leaf(r) if *r==i));total+=d;worst=worst.max(d);
    }(total,worst)
}
fn main(){
 let cat=Catalan::new(7);let ts:Vec<_>=(0..cat.0[7]).map(|i|cat.unrank(7,i)).collect();
 let all:Vec<_>=(0..729).map(|code|{let w=digits(7,3*code+2);Q{code,row:ts.iter().map(|t|t.evaluate(&w)).collect()}}).collect();
 let ids:Vec<_>=(0..ts.len()).collect();
 println!("budget,arm,available,tested,total,worst,cpu_us_median,cpu_us_q1,cpu_us_q3");
 for budget in [64,128,160,182]{
    let mut samples=[vec![],vec![],vec![]];let mut results=[(0,0,0,0);3];
    for run in 0..22{for j in 0..3{let arm=(run+j)%3;let start=cpu();
        let pool=select(&all,&ts,&cat,arm,budget);let mut tested=0;
        let p=black_box(build(&ids,&pool,&mut tested));let elapsed=cpu()-start;
        if run>0{samples[arm].push(elapsed)}
        let (total,worst)=p.as_ref().map(|v|replay(v,&ts)).unwrap_or((0,0));
        results[arm]=(pool.len(),tested,total,worst);
    }}
    for arm in 0..3{samples[arm].sort();let s=&samples[arm];let (k,t,total,w)=results[arm];
       println!("{budget},{arm},{k},{t},{total},{w},{},{},{}",s[10],s[5],s[15]);}
 }
}
