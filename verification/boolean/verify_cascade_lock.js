'use strict';
function verifyCascade(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const totals={profiles:0,graphs:0,sourceMasks:0,lockStates:0,residualCases:0,residualSteps:0,rankConfigurations:0,rankBoundChecks:0,globalLowerChecks:0,officialSingleSeeds:0,nonSufficientRankSteps:0},rows=[];
 function solve(L,S,d,theta,w){
  const g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),H=S-d,D=H-theta+1,N=S+1,Q=Math.ceil(D/d),rank=h=>h<theta?0:1+Math.floor((h-theta)/d);
  const F=(h,b)=>Math.max(0,(b?(h?Math.min(S,h+c):g):h)-d);
  const edges=[];for(let i=0;i<w;i++)for(let j=i+1;j<w;j++)edges.push([i,j]);
  const decode=(k,base,len)=>Array.from({length:len},()=>{let h=k%base;k=Math.floor(k/base);return h});
  let graphs=w<=3?Array.from({length:2**edges.length},(_,m)=>edges.filter((_,i)=>m>>i&1)):[edges,edges.filter(([a,b])=>b===a+1),edges.filter(([a,b])=>b===a+1||a===0&&b===w-1),edges.filter(([a])=>a===0),[[0,1],[2,3]]];
  for(let ed of graphs){
   let nb=Array.from({length:w},(_,i)=>ed.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));
   const step=h=>h.map((v,i)=>F(v,nb[i].every(j=>h[j]<theta)));
   let mis=Array.from({length:1<<w},(_,i)=>i).filter(m=>nb.every((ns,i)=>Boolean(m>>i&1)===ns.every(j=>!(m>>j&1))));
   for(let z=0;z<N**w;z++){
    let h=decode(z,N,w),r=h.map(rank),y=h.slice(),locked=r.map((k,i)=>k>Math.max(0,...nb[i].map(j=>r[j])));
    let maxRank=Math.max(0,...r);
    if(locked.some(Boolean)){
     for(let k=0;k<=maxRank;k++){
      for(let i=0;i<w;i++)if(locked[i])assert(y[i]>=theta,"rank lock high");
      y=step(y);
     }
     for(let i=0;i<w;i++)if(locked[i])assert(nb[i].every(j=>y[j]<theta),"rank lock neighbors low");
     totals.lockStates++;
    }
   }
   for(let I of mis){
    let src=Array.from({length:w},(_,i)=>I>>i&1?H:0),is=src.map((h,i)=>h?i:-1).filter(i=>i>=0);
    for(let z=0;z<(H+1)**is.length;z++){
     let vals=decode(z,H+1,is.length),h=src.slice();is.forEach((i,j)=>h[i]=vals[j]);
     let U=is.filter(i=>h[i]>=theta),blocked=new Set(U.flatMap(i=>nb[i])),W=Array.from({length:w},(_,i)=>i).filter(i=>!U.includes(i)&&!blocked.has(i));
     let x=h.slice(),res=W.map(i=>h[i]),rn=W.map(i=>nb[i].filter(j=>W.includes(j)).map(j=>W.indexOf(j)));
     let seen=new Set();while(!seen.has(x.join())){
      seen.add(x.join());assert(U.every(i=>x[i]>=theta)&&[...blocked].every(i=>x[i]===0),"frozen protected subgraph");
      assert(W.every((i,j)=>x[i]===res[j]),"exact residual");
      x=step(x);res=res.map((v,i)=>F(v,rn[i].every(j=>res[j]<theta)));totals.residualSteps++;
     }totals.residualCases++;
    }
    for(let J of mis){if(I===J)continue;let removed=is.filter(i=>!(J>>i&1)),outside=Array.from({length:w},(_,i)=>i).filter(i=>!(I>>i&1));
     let best=Infinity;
     for(let z=0;z<(Q+1)**outside.length;z++){
      let k=decode(z,Q+1,outside.length),m=Array(w).fill(0);outside.forEach((i,j)=>m[i]=k[j]);
      let lb=k.reduce((s,v)=>s+(v?theta+d*(v-1):0),0)+removed.reduce((s,i)=>s+Math.max(0,D-d*Math.max(0,...nb[i].map(j=>m[j]))),0);
      best=Math.min(best,lb);totals.rankConfigurations++;
     }
     for(let z=0;z<N**w;z++){
      let h=decode(z,N,w),cost=h.reduce((s,x,i)=>s+Math.abs(x-src[i]),0);
      if(cost>=best)continue;
      assert(removed.some(i=>rank(h[i])>Math.max(0,...nb[i].map(j=>rank(h[j])))),"lower bound has rank-lock witness");totals.rankBoundChecks++;
     }
     totals.globalLowerChecks++;
    }
    totals.sourceMasks++;
   }totals.graphs++;
  }totals.profiles++;rows.push({L,S,d,theta,w,graphs:graphs.length});
 }
 for(let [L,S,d,theta,w] of [[3,5,1,2,3],[3,8,1,3,3],[4,9,1,4,4],[4,12,1,6,4],[4,17,2,7,3]]){let c=Math.ceil((S-Math.floor(S/(2*L)))/4);if(d<c)solve(L,S,d,theta,w)}
 let official=[];
 for(let [d,theta] of [[7,500],[10,500],[1,250]]){
  let L=6,S=1000,H=S-d,D=H-theta+1,Q=Math.ceil(D/d),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),seed=k=>k?theta+d*(k-1):0,loss=k=>Math.max(0,D-d*k);
  let min=Infinity,attaining=0;
  // On C6 the pairwise maxima depend only on the two largest ranks.
  // A positive smallest rank adds cost without improving any constraint.
  // Enumerate sorted rank pairs, counting their labelled permutations.
  for(let a=0;a<=Q;a++)for(let b=0;b<=a;b++){
   let cost=seed(a)+seed(b)+2*loss(a)+loss(b);
   let multiplicity=a===0?1:b===0||a===b?3:6;
   if(cost<min){min=cost;attaining=multiplicity}else if(cost===min)attaining+=multiplicity;
   totals.rankConfigurations++;
  }
  let deficit=Math.max(...Array.from({length:Q},(_,i)=>2*Math.min(D,d*(i+1))-seed(i+1)));
  if(deficit<=0)assert(min===3*D,"analytic degree bound");
  let single=[];
  if(d===7){
   for(let w of [4,6]){
    let nb=Array.from({length:w},(_,i)=>[(i+w-1)%w,(i+1)%w]),src=Array.from({length:w},(_,i)=>i%2?0:H),target=src.map(v=>H-v),targetCount=0,minSeed=null,other=0,sourceCount=0;
    const step=h=>h.map((v,i)=>Math.max(0,(nb[i].every(j=>h[j]<theta)?v?Math.min(S,v+c):g:v)-d));
    for(let h=0;h<=S;h++){
     let x=src.slice();x[1]=h;let seen=new Set(),n=0;
     while(!seen.has(x.join())){seen.add(x.join());if(x.join()===target.join()){targetCount++;if(!minSeed)minSeed={h,n};break}if(x.join()===src.join()){sourceCount++;break}x=step(x);n++}
     if(x.join()!==target.join()&&x.join()!==src.join())other++;
     totals.officialSingleSeeds++;
    }
    if(w===6)assert(targetCount===0,"single seed C6 impossible");
    if(w===4)assert(minSeed.h===theta+d*(Math.ceil(D/d)-1),"rank lower bound attained");
    single.push({w,targetCount,sourceCount,other,minSeed});
   }
  }
  let insufficientWitness=null;
  if(d===1){
   let h=[H,H,H,0,theta-1,0],x=h.slice(),seen=new Map(),n=0;
   assert(h.reduce((s,v,i)=>s+Math.abs(v-(i%2?0:H)),0)===min,"rank minimum endpoint");
   while(!seen.has(x.join())){seen.set(x.join(),n++);x=x.map((v,i)=>Math.max(0,((x[(i+5)%6]<theta&&x[(i+1)%6]<theta)?v?Math.min(S,v+c):g:v)-d));totals.nonSufficientRankSteps++;}
   assert(n-seen.get(x.join())===230,"rank constraints not sufficient");
   insufficientWitness={h,entry:x,transient:seen.get(x.join()),period:n-seen.get(x.join())};
  }
  official.push({d,theta,D,Q,rankLower:min,attaining,symmetricUpper:3*D,degreeMargin:-deficit,single,insufficientWitness});
 }
 return {status:"PASS_EXACT",totals,rows,official,scope:"rank-lock and deletion residual graph checks; exact finite lower-bound minimization (not full six-dimensional basin enumeration); single-seed exhaustive force scan on C4/C6"};
}
console.log(JSON.stringify(verifyCascade(),null,2));
