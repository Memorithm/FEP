"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const pop=a=>a.reduce((s,x)=>s+x,0),P=Array.from({length:128},(_,i)=>Array.from({length:7},(_,j)=>(i>>j)&1)).filter(a=>pop(a)%3===0);
 const A=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>i<4?Number(j<4&&j!==i):Number(j===0||j===1||j===i)));
 const lg=x=>{let k=0,v=1;while(v<x){v*=2;k++}return k};
 let forms=0,formEvaluations=0,rigid=0,budgetChecks=0,terminalChecks=0,highDensityChecks=0,ambiguousChecks=0,profiles=0,distinct=0,baseChecks=0,boundChecks=0;
 for(let mask=0;mask<128;mask++){
  const b=Array.from({length:7},(_,j)=>(mask>>j)&1),sum=b.slice(0,4).reduce((a,x)=>a+x,0),c=b.slice(0,4).map(x=>sum-3*x);
  for(let i=4;i<7;i++)c.push(3*b[i]-c[0]-c[1]);
  check(A.every((a,j)=>a.reduce((s,x,i)=>s+x*c[i],0)===3*b[j]),"basis inverse");forms++;
  let ok=true;for(const a of P){const y=a.reduce((s,x,i)=>s+x*c[i],0);formEvaluations++;if(y!==0&&y!==3){ok=false;break}}
  if(ok){check(c.every(x=>x===0||x===3)&&c.filter(x=>x===3).length<=1,"rigid");rigid++}
 }
 check(rigid===8,"rigid forms");
 // Independent dynamic budget for the abstract state-reduction proof.
 const T=[null,0,1];
 for(let s=3;s<=1024;s++){
  let best=Math.floor((s-1)/2);terminalChecks++;
  check(best<=2*s-3,"terminal");
  for(let v=2;v<=2*s;v++){
   const h=v===2?s-1:Math.floor(2*s/v);
   const cost=v>=2*s-1?s-1:v-1;
   check(h>=1&&h<s,"decreasing state bound");
   check(cost<=2*(s-h),"transition budget");budgetChecks++;
   if(h===1)check(cost<=2*s-3,"one-state terminal");
   best=Math.max(best,cost+T[h]);
   if(v>=2*s-1){check(cost===s-1&&h===1,"dense exceptional case");highDensityChecks++}
  }
  T[s]=best;check(best<=2*s-3,"independent recurrence");boundChecks++;
 }
 // If a unique ambiguous value is present, at most two shifts can
 // place either of two distinct local values at that ambiguity.
 for(let d=1;d<=12;d++)for(let a=-12;a<=12;a++)for(let z=-12;z<=12;z++){
  let shifts=[];for(let u=-24;u<=24;u++)if(a+u===z||a+d+u===z)shifts.push(u);
  check(shifts.length<=2,"two bad shifts");ambiguousChecks++;
 }
 // Reduced locking bases using integer Hadamard comparisons, as DYAD-09.
 function upper(n){
  const L=BigInt(n+1)**BigInt(n+1),D=4n**BigInt(n);
  let lo=0n,hi=1n;while(hi*hi*D<=L)hi*=2n;
  while(hi-lo>1n){const m=(lo+hi)/2n;if(m*m*D<=L)lo=m;else hi=m}
  check(lo*lo*D<=L&&hi*hi*D>L,"strict upper");baseChecks++;return hi
 }
 let seed=9102;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 const cases=[];
 for(const t of [1,2,3,4,5,6,7,8,14,15,16,30,31]){
  const r=7*t,b=lg(2*t+1),R=r+b-1,lower=lg(t+3)-1,up=b-1;
  check(lower<=up&&up-lower<=1,"bounds");boundChecks++;
  let U=0n;for(let n=1;n<=R+1;n++){const h=upper(n);if(h>U)U=h}
  let B=U;while(B%3n!==1n)B++;
  let old=1n;for(let n=2;n<=R+1;n++)old*=BigInt(n);old++;
  check(B<old&&B>=U,"reduced base");baseChecks++;
  const N=Array.from({length:r},(_,i)=>B**BigInt(i));let count=0,max=0n;const V=new Set();
  function audit(ids){
   const a=ids.flatMap(i=>P[i]),h=pop(a)/3,z=a.reduce((s,x,i)=>s+BigInt(x)*N[i],0n);
   check(z%3n===0n,"integral");
   const v=z/3n;let w=0n;for(let i=1;i<r;i++)if(a[i])w+=(N[i]-1n)/3n;
   for(let j=0;j<b;j++)if(h&(1<<j))w+=1n<<BigInt(j);
   check(w===v,"upper witness");
   if(t<=2){check(!V.has(String(v)),"distinct");V.add(String(v));distinct++}
   if(v>max)max=v;count++;profiles++;
  }
  if(t<=2){function gen(ids){if(ids.length===t){audit(ids);return}for(let i=0;i<P.length;i++)gen([...ids,i])}gen([])}
  else{audit(Array(t).fill(0));audit(Array(t).fill(P.findLastIndex(a=>pop(a)===6)));for(let i=0;i<128;i++)audit(Array.from({length:t},()=>rng()%P.length))}
  cases.push({blocks:t,realDimension:r,gapLower:lower,gapUpper:up,exact:lower===up,cardinality:String(43n**BigInt(t)),baseDigits:String(B).length,oldBaseDigits:String(old).length,base:t<=3?String(B):undefined,checked:count,exhaustive:t<=2,maxObservedDigits:String(max).length})
 }
 return{status:"PASS_EXACT",forms,formEvaluations,rigid,budgetChecks,terminalChecks,highDensityChecks,ambiguousChecks,profiles,distinct,baseChecks,boundChecks,abstractBudget:T.slice(1,17),cases}
}
console.log(JSON.stringify(verify(),null,2));
