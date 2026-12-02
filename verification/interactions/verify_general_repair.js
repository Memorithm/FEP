'use strict';
function verifyGeneralRepair(){
 const assert=(v,m)=>{if(!v)throw Error(m)},cl=(v,S)=>Math.max(0,Math.min(S,v)),sum=a=>a.reduce((s,v)=>s+v,0),key=(m,h)=>JSON.stringify([m,h]);
 const profiles=[[2,2,2,2],[2,2,3,3],[2,2,5,4],[2,3,2,2],[3,2,2,2]];
 const counts={oracleDecorInputs:0,oracleScalarInputs:0,decorPairs:0,scalarCases:0,repairable:0,emptyCases:0,partialCases:0,fullTargetCases:0,noDeletionCases:0,alignedGainChecks:0,candidateGainChecks:0,canonicalWitnesses:0};
 let rows=[],witnesses={};
 for(const [B,L,K,S] of profiles){
 const tau=Math.ceil(S/4),M=Math.floor(S*(K-K%2)/(2*K)),decs=[];
 function gen(m,h){decs.push({m,h});if(m.length<L)for(let a=0;a<B;a++)for(let v=1;v<=S;v++)gen([...m,a],[...h,v])}gen([],[]);
 const inputs=[];for(let b of decs)for(let rb=0;rb<=S;rb++)for(let t=0;t<K;t++)for(let s of [-1,1])inputs.push({...b,rb,t,s});
 // Direct oracle: sequential first-free pairing and literal sorting, returns gain for any r.
 function oracle(y,b){
 const z=b.s*(K-2*Math.min(b.t,K-b.t)),P=y.m.map((m,i)=>({m,h:y.h[i],i,res:1})),V=[],used=new Set();
 for(let j=0;j<b.m.length;j++){let w=Math.min(b.rb,b.h[j]),e=y.m.length?Math.floor(w*(K+z)/(2*K)):w;if(e<tau)continue;
 let i=z>0?y.m.findIndex((m,i)=>m===b.m[j]&&!used.has(i)):-1;
 if(i>=0){used.add(i);P[i].h=Math.min(S,P[i].h+Math.ceil(e/4));V.push(e)}else P.push({m:b.m[j],h:e,i:j,res:0});
 }
 const Q=P.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);
 for(const q of Q)if(!q.res)V.push(q.h);
 let G=V.length?Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L)):0,step=b.t===0||2*b.t===K?0:2*b.t<K?1:K-1;
 return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),G,t:V.length?y.m.length?(z>0?step:0):b.t:0,s:V.length&&!y.m.length?b.s:1,mode:!V.length?"inactive":!y.m.length?"empty":z>0?"aligned":"candidate"};
 }
 // Exact planner on target decorated prefix, selected original positions and confirmation intervals.
 function plans(y,x){
 let A=new Map(),C=new Map(),n=y.m.length,p=x.m.length;
 if(!n){if(!p){A.set(0,{m:[],h:[],rb:S,t:0,s:1});return {A,C}}if(x.h.every(h=>h>=tau)){let G=Math.floor(sum(x.h)/p)-Math.floor(S*p/(2*L));A.set(G,{m:x.m,h:x.h,rb:S,t:0,s:1})}return {A,C}}
 for(let mask=0;mask<2**n;mask++){
 let R=Array.from({length:n},(_,i)=>i).filter(i=>mask&(1<<i)),k=R.length;
 if(k>p||R.some((i,j)=>y.m[i]!==x.m[j])||p<L&&k!==n)continue;
 let tailM=x.m.slice(k),tailH=x.h.slice(k),ell=p-k;
 let keep=new Map(R.map((i,j)=>[i,x.h[j]])),caps=y.h.map((h,i)=>{
  if(keep.has(i))return S;
  let c=S;for(let [j,v] of keep)c=Math.min(c,v-Number(i<j));for(let v of tailH)c=Math.min(c,v-1);return c;
 });
 if(tailH.every(h=>h>=tau&&h<=M)&&R.every(i=>y.h[i]===keep.get(i))&&y.h.every((h,i)=>keep.has(i)||h<=caps[i])){
  let G=ell?Math.floor(sum(tailH)/ell)-Math.floor(S*ell/(2*L)):0;
  let t=Math.floor(K/2),s=K%2===0?1:-1,z=s*(K-2*Math.min(t,K-t)),w=tailH.map(e=>{for(let v=0;v<=S;v++)if(Math.floor(v*(K+z)/(2*K))===e)return v;throw Error("candidate inverse")});
  C.set(G,{m:tailM,h:w,rb:S,t,s});
 }
 if(tailH.some(h=>h<tau))continue;
 let opts=[];
 for(let a=0;a<B;a++){
 let I=y.m.map((m,i)=>m===a?i:-1).filter(i=>i>=0),arr=[];
 for(let j=0;j<=I.length;j++){
  if(j<I.length&&tailM.includes(a))continue;
  let bounds=[],ok=true;
  for(let k=0;k<I.length;k++){
   let i=I[k],h=y.h[i],v=keep.get(i),selected=keep.has(i);
   if(k>=j){if(selected?h!==v:h>caps[i]){ok=false;break}continue}
   let lo=tau,hi=S;
   if(selected){let delta=v-h;lo=Math.max(tau,4*delta-3);hi=v===S?S:Math.min(S,4*delta);}
   else if(caps[i]<S)hi=Math.min(S,4*(caps[i]-h));
   if(lo>hi){ok=false;break}bounds.push({m:a,lo,hi});
  }
  if(ok)arr.push(bounds);
 }
 opts.push(arr);
 }
 function combine(a,list){
 if(a<B){for(let opt of opts[a])combine(a+1,list.concat(opt));return}
 let N=list.length+ell;if(N>L)return;
 if(!N){A.set(0,{m:[],h:[],rb:S,t:0,s:1});return}
 let lo=sum(list.map(v=>v.lo))+sum(tailH),hi=sum(list.map(v=>v.hi))+sum(tailH),f=Math.floor(S*N/(2*L));
 for(let G=Math.floor(lo/N)-f;G<=Math.floor(hi/N)-f;G++){
  let target=Math.max(lo,(G+f)*N),delta=target-lo,h=list.map(v=>{let add=Math.min(delta,v.hi-v.lo);delta-=add;return v.lo+add;});assert(delta===0,"sum interval");
  A.set(G,{m:list.map(v=>v.m).concat(tailM),h:h.concat(tailH),rb:S,t:0,s:1});
 }
 }
 combine(0,[]);
 }
 return {A,C};
 }
 // Exhaustive gain sets; include every pair of decorated states, beyond actual erasure images.
 let row={B,L,K,S,decorPairs:0,scalarCases:0,repairable:0};
 for(const y of decs){
 let actual=new Map(),activeA=new Map(),activeC=new Map();
 for(const b of inputs){let v=oracle(y,b);counts.oracleDecorInputs++;if(v.t!==0||v.s!==1)continue;let k=key(v.m,v.h);
  if(!actual.has(k))actual.set(k,new Set());actual.get(k).add(v.G);
  if(v.mode==="aligned"||v.mode==="empty"){if(!activeA.has(k))activeA.set(k,new Set());activeA.get(k).add(v.G)}
  if(v.mode==="candidate"){if(!activeC.has(k))activeC.set(k,new Set());activeC.get(k).add(v.G)}
 }
 for(const x of decs){const k=key(x.m,x.h),plan=plans(y,x),pred=new Set([...plan.A.keys(),...plan.C.keys()]),got=actual.get(k)||new Set();
 assert(pred.size===got.size&&[...pred].every(g=>got.has(g)),"gain set "+JSON.stringify({B,L,K,S,y,x,pred:[...pred],got:[...got]}));
 counts.decorPairs++;row.decorPairs++;
 for(const [g,b] of [...plan.A,...plan.C]){let v=oracle(y,b);assert(key(v.m,v.h)===k&&v.G===g&&v.t===0&&v.s===1,"constructive witness");counts.canonicalWitnesses++;}
 for(let rp=0;rp<=S;rp++)for(let r=rp;r<=S;r++){
  let a=[...pred].some(g=>cl(rp+g,S)===r),b=[...got].some(g=>cl(rp+g,S)===r);
  assert(a===b,"repair scalar");counts.scalarCases++;row.scalarCases++;if(a){counts.repairable++;row.repairable++}
 }
 if(!y.m.length)counts.emptyCases++;else if(y.m.length<x.m.length)counts.partialCases++;else if(y.m.length===x.m.length)counts.noDeletionCases++;
 if(x.m.length===L)counts.fullTargetCases++;
 }
 }
 rows.push(row);
 }
 return {profiles,counts,rows,status:"PASS_FINITE",scope:"All decorated source/target pairs (including non-erasure pairs), equal normalized phase/polarity, all possible input gains and 0<=r_source<=r_target<=S. No original verifier imports."};
}
console.log(JSON.stringify(verifyGeneralRepair(),null,2));
