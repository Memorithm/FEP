"use strict";
// A20: finite checks of a symbolic semicircle occupancy lemma, not minimum search.
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(x,K)=>(x%K+K)%K;
const v=(x,b,K)=>{const d=mod(b-x,K);return d===0||2*d===K?0:2*d<K?1:-1;};
const at=(p,j,K)=>p[j%p.length]+Math.floor(j/p.length)*K;
function bound(K,q){
 const m=Math.floor(q/4);
 return Math.max(m?Math.ceil(K/(q-2*m)):0,Math.floor(K/(2*(m+1)))+1);
}
function span(p,k,K){return Math.max(...p.map((x,j)=>at(p,j+k,K)-x));}
function verify(data){
 let subsets=0,occupancyChecks=0,equalityChecks=0,oddChecks=0,negativeCases=0;
 for(let K=5;K<=12;K++)for(let mask=1;mask<(1<<K);mask++){
  const p=Array.from({length:K},(_,i)=>i).filter(i=>mask&(1<<i));
  if(p.length<2)continue;
  subsets++;
  const deficit=p.reduce((s,x)=>s+1-v(x,0,K),0);
  for(let k=1;k<p.length;k++){
   const S=span(p,k,K);
   if(2*S<=K){
    assert(deficit>=2*k,"semicircle occupancy");
    occupancyChecks++;if(2*S===K)equalityChecks++;if(K%2)oddChecks++;
   }else if(deficit<2*k)negativeCases++;
  }
 }
 assert(equalityChecks>0&&oddChecks>0&&negativeCases>0,"boundary coverage");
 let pairs=0,witnesses=0,shortWitnesses=0,prefixChecks=0,spanChecks=0,deficitChecks=0,disjunctionChecks=0;
 for(const {K,rows} of data.cases)for(const row of rows){
  if(row.minimum===null)continue;
  const q=row.r;
  assert(row.minimum>=bound(K,q),"cyclic lower bound");
  assert(row.localMinimum!==null&&row.localMinimum>=bound(K,q),"local lower bound");
  pairs++;
  for(const [w,local] of [[row.word,false],[row.localWitness,true]]){
   assert(w.length===(local?row.localMinimum:row.minimum),"witness length");
   const I=Array.from({length:K},(_,i)=>i);
   const F=I.map(x=>w.reduce((y,b)=>mod(y+v(y,b,K),K),x));
   const P=I.filter(x=>{let y=x;for(let j=1;j<=q;j++){y=F[y];if(y===x)return j===q;}return false;});
   assert(P.length>0&&(!local||F.every(x=>P.includes(x))),"witness period/locality");
   let x=P[0],cycle=[];for(let j=0;j<q;j++){cycle.push(x);x=F[x];}
   assert(new Set(cycle).size===q&&x===P[0],"cycle");
   witnesses++;
   const L=w.length;if(2*L>K)continue;
   shortWitnesses++;
   let p=cycle.sort((a,b)=>a-b),centers=w.slice();
   let lift=p.map(x=>centers.reduce((y,b)=>y+v(y,b,K),x));
   let a=lift.reduce((s,x,j)=>s+x-p[j],0)/K;
   assert(Number.isInteger(a)&&a!==0,"nonzero integral winding");
   if(a<0){p=p.map(x=>mod(-x,K)).sort((a,b)=>a-b);centers=centers.map(b=>mod(-b,K));a=-a;}
   const goal=p.map((_,j)=>at(p,j+a,K));
   assert(centers.every(b=>Number.isInteger(b)),"centers");
   let current=p.slice(),sum=0;
   for(const b of centers){
    assert(current.every((x,j)=>at(current,j+1,K)>x),"marked order");
    assert(span(current,a,K)<=L,"prefix a-span");prefixChecks++;
    const vs=current.map(x=>v(x,b,K)),deficit=vs.reduce((s,z)=>s+1-z,0);
    for(let m=1;2*m*L<=K;m++){
     assert(m*a<q&&span(current,m*a,K)<=m*L,"span telescoping");spanChecks++;
     assert(deficit>=2*m*a,"collective deficit");deficitChecks++;
    }
    sum+=vs.reduce((s,z)=>s+z,0);current=current.map((x,j)=>x+vs[j]);
   }
   assert(current.every((x,j)=>x===goal[j])&&sum===a*K,"terminal lift");
   for(let m=1;m<=q;m++){
    assert(2*m*L>K||(q-2*m*a)*L>=a*K,"global disjunction");disjunctionChecks++;
   }
  }
 }
 assert(shortWitnesses>0&&spanChecks>0,"short witness coverage");
 return {status:"PASS_EXACT",subsets,occupancyChecks,equalityChecks,oddChecks,negativeCases,pairs,witnesses,shortWitnesses,prefixChecks,spanChecks,deficitChecks,disjunctionChecks};
}
if(require.main===module)console.log(JSON.stringify(verify(require("../../results/boolean/marked_subset_word_metrics.json")),null,2));
module.exports={bound,verify};
