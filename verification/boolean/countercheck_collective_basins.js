'use strict';
function verifyCollectiveKernel(){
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

 const gcd=(a,b)=>b?gcd(b,a%b):a;
 let totals={profiles:0,fullSteps:0,exhaustiveStates:0,fixedPoints:0,cycleSteps:0,periodicCases:0,transientCases:0};
 let seed=0x9e3779b9;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
 for(let [L,K,S,d,theta,w] of [[3,2,8,1,3,3],[3,5,17,1,5,3],[4,3,8,1,3,4],[4,4,17,2,5,4],[6,8,1000,7,500,6],[6,8,1000,10,500,6]]){
  const {A,E,T,tau}=kernel(L,K,S),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),r=gcd(c,d),q=c/r,lo=theta-d,hi=lo+c-1,N=S+1;
  assert(d>0&&d<c&&theta>d&&theta+c-1<=S,"hypotheses");
  const empty=(s=1)=>({m:[],h:[],r:0,t:0,s}),one=(i,s=1,h=1,v=0)=>({m:[i],h:[h],r:v,t:0,s}),J=(i,s=1)=>one(i,s,S,S);
  const encode=h=>({m:h.map((v,i)=>v?i:-1).filter(i=>i>=0),h:h.filter(v=>v>0),r:0,t:0,s:1}),M=encode(Array(w).fill(S));
  const C=b=>one(0,b?-1:1),xor=T,not=x=>T(x,C(1));
  const and=(x,y)=>T(A(T(x,E(y,one(0,-1,tau,tau))),one(0,-1,tau,tau)),C(1));
  const or=(x,y)=>not(and(not(x),not(y)));
  const high=(x,i,j)=>{let v=E(A(T(one(i,1),F(x,theta-1)),J(i,-1)),J(i,-1));return E(A(v,J(j)),J(i))};
  const guard=(x,i)=>T(A(A(empty(),high(x,i,0)),J(0,-1)),C(1));
  const pulse=(v,j)=>E(A(E(not(v),J(0,-1)),J(j)),J(0));
  const map=x=>{
   let bits=Array.from({length:w},(_,i)=>guard(x,i));
   let allLow=bits.map(not).reduce(and),notAllHigh=not(bits.reduce(and));
   let pulses=bits.map((b,j)=>pulse(or(allLow,and(b,notAllHigh)),j));
   return T(M,F(pulses.reduce((z,p)=>A(z,p),x),d));
  };
  const scalar=h=>{let k=h.filter(v=>v>=theta).length;return h.map(v=>Math.max(0,((k===0||k<w&&v>=theta)?(v?Math.min(S,v+c):g):v)-d))};
  function step(x,h){let v=map(x),a=scalar(h);assert(key(v)===key(encode(a)),"full-state step");totals.fullSteps++;return [v,a]}
  if(S<=17&&w<=4){for(let i=0;i<N**w;i++){let z=i,h=Array.from({length:w},()=>{let v=z%N;z=Math.floor(z/N);return v});step(encode(h),h);totals.exhaustiveStates++}}
  for(let m=1;m<(1<<w)-1;m++){let h=Array.from({length:w},(_,i)=>m>>i&1?S-d:0);assert(key(map(encode(h)))===key(encode(h)),"fixed");totals.fixedPoints++}
  let reps= r**w<=64?Array.from({length:r**w},(_,i)=>Array.from({length:w},()=>{let e=i%r;i=Math.floor(i/r);return e})):Array.from({length:64},()=>Array.from({length:w},()=>rand(r)));
  for(let e of reps){let h=e.map(v=>lo+v),x=encode(h),start=key(x);for(let n=1;n<=q;n++){[x,h]=step(x,h);assert(key(x)===key(encode(e.map(v=>lo+(((-n*d)%c+c)%c)+v))),"rotation");assert((key(x)===start)===(n===q),"least period");totals.cycleSteps++}totals.periodicCases++}
  for(let k=0;k<32;k++){let h=Array.from({length:w},()=>rand(S+1)),x=encode(h);let n=0;while(!h.every(v=>v===0||v===S-d)||h.every(v=>v===0)||h.every(v=>v===S-d)){
    if(h.every(v=>v>=lo&&v<=hi&&Math.floor((v-lo)/r)===Math.floor((h[0]-lo)/r)))break;
    [x,h]=step(x,h);assert(++n<=3*S+q+2,"convergence");
   }totals.transientCases++}
  totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,scope:"native threshold/Boolean/refresh compositions, exhaustive one-step states for four small profiles; all fixed points and sampled official cycles; same full kernel oracle as previous feedback work"};
}
console.log(JSON.stringify(verifyCollectiveKernel(),null,2));
