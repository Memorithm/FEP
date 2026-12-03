'use strict';
function verifyReconfiguration(){
 const assert=(v,m)=>{if(!v)throw Error(m)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),cl=(r,S)=>Math.max(0,Math.min(S,r));
 function kernel(L,K,S){
  const tau=Math.ceil(S/4);
  function z(a,b){let d=(b.t-a.t+K)%K;return a.s*b.s*(K-2*Math.min(d,K-d))}
  function A(a,b){
   let zz=z(a,b),pool=a.m.map((m,i)=>({m,h:a.h[i],i,res:1})),V=[],used=new Set();
   for(let j=0;j<b.m.length;j++){
    let w=Math.min(b.r,b.h[j]),e=a.m.length?Math.floor(w*(K+zz)/(2*K)):w;
    if(e<tau)continue;
    let i=zz>0?a.m.findIndex((v,i)=>v===b.m[j]&&!used.has(i)):-1;
    if(i>=0){used.add(i);pool[i].h=Math.min(S,pool[i].h+Math.ceil(e/4));V.push(e)}
    else pool.push({m:b.m[j],h:e,i:j,res:0});
   }
   let Q=pool.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);
   for(let q of Q)if(!q.res)V.push(q.h);
   if(!V.length)return a;
   let d=(b.t-a.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
   return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(a.r+Math.floor(V.reduce((u,v)=>u+v,0)/V.length)-Math.floor(S*V.length/(2*L)),S),t:a.m.length?(a.t+(zz>0?step:0)+K)%K:b.t,s:a.m.length?a.s:b.s};
  }
  function T(a,b){
   let used=new Set(),m=[],h=[];
   for(let i=0;i<a.m.length;i++){let j=b.m.findIndex((v,j)=>v===a.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(a.m[i]);h.push(Math.min(a.h[i],b.h[j]))}}
   let dp=Array(b.m.length+1).fill(0);for(let x of a.m){let p=0;for(let j=1;j<=b.m.length;j++){let v=dp[j];dp[j]=x===b.m[j-1]?p+1:Math.max(dp[j],dp[j-1]);p=v}}
   let n=a.m.length+b.m.length,P=n?2*K*n+(8*K+z(a,b))*(m.length+dp.at(-1)):1,Q=n?10*K*n:5;
   return {m,h,r:cl(Math.floor(a.r*b.r*P/(S*Q)),S),t:(a.t+b.t)%K,s:a.s*b.s}
  }
  function E(a,b){let zz=z(a,b),q=b.m.length;if(!q||zz>=0||q>a.m.length||b.m.some((v,i)=>v!==a.m[i]))return a;
   let losses=a.h.map((h,i)=>i<q?Math.min(h,Math.floor(Math.min(b.r,b.h[i])*(-zz)/K)):0),h=a.h.map((v,i)=>v-losses[i]);
   return {...a,m:a.m.filter((_,i)=>h[i]>0),h:h.filter(v=>v>0),r:Math.max(0,a.r-Math.floor(losses.reduce((u,v)=>u+v,0)/q))}
  }
  return {A,T,E,tau}
 }


 function F(x,d){return {...x,m:x.m.filter((_,i)=>x.h[i]>d),h:x.h.filter(h=>h>d).map(h=>h-d),r:Math.max(0,x.r-d)}}


 let totals={profiles:0,graphs:0,fixedPairs:0,directSwitches:0,guardedSwitches:0,budgetSwitches:0,preservedLaneChecks:0,nativeRelaxationSteps:0,scalarRelaxationSteps:0,deadlineChecks:0,orthantChecks:0},rows=[],official=null;
 const pop=m=>{let n=0;while(m){n+=m&1;m>>>=1}return n};
 for(let [L,K,S,d,theta,w] of [[2,2,5,1,1,2],[3,3,8,1,2,3],[4,5,17,1,5,4],[4,4,32,2,1,4],[6,8,1000,7,500,6],[6,8,1000,1,50,6]]){
  const {A,E,T,tau}=kernel(L,K,S),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),H=S-d,v=c-d;
  if(!(d>0&&d<c&&theta>=1&&theta<=H))continue;
  const empty=(s=1)=>({m:[],h:[],r:0,t:0,s}),one=(i,s=1,h=1,r=0)=>({m:[i],h:[h],r,t:0,s}),J=i=>one(i,1,S,S);
  const encode=h=>({m:h.map((a,i)=>a?i:-1).filter(i=>i>=0),h:h.filter(a=>a>0),r:0,t:0,s:1}),M=encode(Array(w).fill(S));
  const read=x=>{let h=Array(w).fill(0);x.m.forEach((a,i)=>h[a]=x.h[i]);return h};
  const fixed=m=>Array.from({length:w},(_,i)=>m>>i&1?H:0);
  const C=b=>one(0,b?-1:1),not=x=>T(x,C(1));
  const and=(x,y)=>T(A(T(x,E(y,one(0,-1,tau,tau))),one(0,-1,tau,tau)),C(1));
  const low=(x,i,j)=>E(A(T(one(i,-1),F(x,theta-1)),J(j)),J(i));
  // Threshold -> bit, computed on immutable copy, as in feedback verifier.
  const guard=(x,i)=>T(A(A(empty(),low(x,i,0)),one(0,-1,S,S)),C(1));
  // guard encodes the low category (not the high category).
  const pulse=(v,j)=>E(A(E(not(v),one(0,-1,S,S)),J(j)),J(0));
  const pairs=[];for(let i=0;i<w;i++)for(let j=i+1;j<w;j++)pairs.push([i,j]);
  const allGraphs=w<=4?Array.from({length:2**pairs.length},(_,m)=>pairs.filter((_,i)=>m>>i&1)):[
   pairs,Array.from({length:w-1},(_,i)=>[i,i+1]),[...Array.from({length:w-1},(_,i)=>[i,i+1]),[0,w-1]],pairs.filter(([a,b])=>Math.floor(a/3)===Math.floor(b/3)),[[0,1],[2,3],[4,5]],pairs.filter(([a])=>a===0)];
  let capT=Math.max(Math.ceil((H-theta)/v),Math.ceil((theta-1)/d)),repeat=1+Math.ceil(Math.max(0,H-g)/c);
  function preserve(x,common){let h=read(x);for(let i=0;i<w;i++)if(common>>i&1){assert(h[i]===H,"common lane changed");totals.preservedLaneChecks++}}
  function change(x,I,Jm,deadline){
   // No decisions from X in the composed circuit: constants compiled from I,Jm,deadline.
   let U=deadline===0?H:Math.max(theta,H-deadline*v);
   let D=deadline===0?0:Math.min(theta-1,deadline*d);
   let inputs=Array.from({length:w},(_,i)=>(Jm>>i&1)&&!(I>>i&1)?Math.max(tau,U):0);
   let mask=Array.from({length:w},(_,i)=>Jm>>i&1?(I>>i&1?H:U):I>>i&1?D:0);
   let a=A(x,{...encode(inputs),r:S});preserve(a,I&Jm);
   let y=T(encode(mask),a);preserve(y,I&Jm);assert(key(y)===key(encode(mask)),"deadline endpoint");
   let cost=pop(I&~Jm)*(H-D)+pop(Jm&~I)*U;
   assert(read(y).reduce((s,h,i)=>s+Math.abs(h-fixed(I)[i]),0)===cost,"L1 cost");
   return {y,U,D,cost};
  }
  function unknownSource(x,Jm){
   let q=Array.from({length:w},(_,i)=>i).filter(i=>Jm>>i&1);
   // All missing-symbol guards are computed on the original input; threshold 1.
   let raw=q.map(i=>E(A(T(one(i,-1),x),J(i)),J(i)));
   let a=x;
   for(let p of raw)for(let k=0;k<repeat;k++){a=A(a,p);preserve(a,q.reduce((m,i)=>m|(x.m.includes(i)?1<<i:0),0))}
   return T(encode(fixed(Jm)),a);
  }
  // Independent scalar search of the least perturbation per lane for each deadline.
  let deadlines=S<=32?Array.from({length:capT+2},(_,i)=>i):[0,1,2,5,10,Math.floor(capT/2),Math.max(0,capT-1),capT,capT+1];
  for(let n of [...new Set(deadlines)]){
   let hi=Infinity,lo=Infinity;
   for(let h=0;h<=S;h++){
    if(h>=theta){let a=h;for(let k=0;k<n;k++)a=Math.min(H,a+v);if(a===H)hi=Math.min(hi,h)}
    else {let a=h;for(let k=0;k<n;k++)a=Math.max(0,a-d);if(a===0)lo=Math.min(lo,H-h)}
   }
   assert(hi===Math.max(theta,H-n*v)&&lo===H-Math.min(theta-1,n*d),"deadline independent minima");totals.deadlineChecks++;
  }
  for(let edges of allGraphs){
   let nb=Array.from({length:w},(_,i)=>edges.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));
   let masks=Array.from({length:1<<w},(_,i)=>i).filter(m=>nb.every((ns,i)=>Boolean(m>>i&1)===ns.every(j=>!(m>>j&1))));
   const scalar=h=>h.map((a,i)=>Math.max(0,(nb[i].every(j=>h[j]<theta)?a?Math.min(S,a+c):g:a)-d));
   const native=x=>{let bits=Array.from({length:w},(_,i)=>guard(x,i)),ps=nb.map((ns,i)=>pulse(ns.reduce((z,j)=>and(z,bits[j]),C(1)),i));return T(M,F(ps.reduce((z,p)=>A(z,p),x),d))};
   for(let I of masks)for(let Jm of masks){
    if(I===Jm)continue;
    assert((I&~Jm)!==0&&(Jm&~I)!==0&&pop(Jm)<L,"incomparable maximal independent sets");
    let x=encode(fixed(I)),target=encode(fixed(Jm)),a=change(x,I,Jm,0);
    assert(key(a.y)===key(target),"direct switch");totals.directSwitches++;totals.fixedPairs++;
    assert(key(unknownSource(x,Jm))===key(target),"guarded switch");totals.guardedSwitches++;
    for(let n of [...new Set(deadlines)]){
     let z=change(x,I,Jm,n),h=read(z.y),limit=Math.max(Math.ceil((H-z.U)/v),Math.ceil(z.D/d));
     assert(limit<=n,"settling deadline");
     let y=z.y;
     for(let k=0;k<=limit;k++){
      assert(h.every((a,i)=>(a>=theta)===Boolean(Jm>>i&1)),"orthant invariant");totals.orthantChecks++;
      assert((h.join()===fixed(Jm).join())===(k===limit),"exact settling time");
      if(k===limit)break;
      h=scalar(h);totals.scalarRelaxationSteps++;
      // All small profiles and one representative official trajectory per graph.
      if(S<=32||I===masks[0]&&Jm===masks.at(-1)&&n===capT){y=native(y);assert(key(y)===key(encode(h)),"native relaxation");totals.nativeRelaxationSteps++}
     }
     totals.budgetSwitches++;
    }
   }
   totals.graphs++;
  }
  if(S===1000&&d===7){
   // Opposite maximal independent sets on C6, with no common lanes.
   let I=21,Jm=42,x=encode(fixed(I)),costs=[];
   for(let n of [0,1,2,3,10,20,40,60,capT]){let z=change(x,I,Jm,n);costs.push({deadline:n,cost:z.cost,seed:z.U,retainedLow:z.D,settling:Math.max(Math.ceil((H-z.U)/v),Math.ceil(z.D/d))})}
   official={S,L,K,d,theta,H,g,c,capT,repeat,source:I,target:Jm,costs,robustRadius:Math.min(H-theta,theta-1)};
  }
  totals.profiles++;rows.push({L,K,S,d,theta,w,g,c,H,repeat,capT,graphs:allGraphs.length});
 }
 return {status:"PASS_EXACT",totals,rows,official,scope:"known-source exact and deadline-optimal endpoint switching; unknown-source native missing guards; certified target orthant and relaxation, not global basin optimality"};
}
console.log(JSON.stringify(verifyReconfiguration(),null,2));
