'use strict';
function verifyPhaseRetention(){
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
 const totals={profiles:0,phaseAddresses:0,reinforcementSteps:0,retentionChecks:0,selectiveEraseChecks:0,signaturePairs:0,addressReadouts:0,phaseDriftTests:0,periodicCases:0,periodicSteps:0},rows=[];
 for(let L of [1,2,6])for(let K of [2,3,4,5,7,8,12,13])for(let S of [1,2,3,4,5,8,17,63,1000]){
  let {A,E,T,tau}=kernel(L,K,S),c=Math.ceil(tau/4),H=Math.floor(S/2),maxN=Math.ceil((S-tau)/c);
  const x=(t,s,h=tau,r=0)=>({m:Array(L).fill(0),h:Array(L).fill(h),r,t,s});
  const z=(t,s,u,v)=>{let d=Math.abs(t-u);return s*v*(K-2*Math.min(d,K-d))};
  const addresses=Array.from({length:2*K},(_,i)=>[i>>1,i%2?1:-1]);
  function pow(a,n){let out=null;while(n){if(n%2)out=out===null?a:T(out,a);n=Math.floor(n/2);if(n)a=T(a,a)}return out}
  const normalize=a=>T(x(0,1,1),pow(a,2*K));
  const empty={m:[],h:[],r:0,t:0,s:1};
  for(let i=0;i<addresses.length;i++)for(let j=0;j<addresses.length;j++){
    let [t,s]=addresses[i],[u,v]=addresses[j],zz=z(t,s,u,v);
    assert((zz===K)===(i===j),"unique maximum");
    assert((zz===-K)===(t===u&&s!==v),"unique minimum");
    totals.signaturePairs++;
    let a=x(t,s,S),b=x(u,-v,S,S),y=normalize(E(a,b));
    assert(key(y)===key(i===j?empty:x(0,1,1)),"address readout");totals.addressReadouts++;
  }
  for(let [t,s] of addresses){
   let b=x(0,1,tau,tau),zz=z(t,s,0,1),y=x(t,s);
   let checkpoints=new Set([0,1,2,Math.min(12,maxN+2),maxN,maxN+1]);
   for(let n=0;n<=maxN+1;n++){
    let h=zz===K?Math.min(S,tau+n*c):tau,r=zz===K?Math.min(S,n*Math.max(0,tau-H)):0;
    assert(key(y)===key(x(t,s,h,r)),"threshold reinforcement");
    if(checkpoints.has(n)){
     let delays=[...new Set([0,Math.max(0,tau-1),tau,Math.max(0,h-1),h,S])];
     for(let d of delays){let expected=h>d?x(t,s,h-d,Math.max(0,r-d)):{...empty,t,s,r:Math.max(0,r-d)};
      assert(key(F(y,d))===key(expected),"retention");totals.retentionChecks++;}
    }
    if(n<maxN+1){y=A(y,b);totals.reinforcementSteps++}
   }
   let e=E(x(t,s),x(0,-1,1,1));
   assert(key(e)===key(zz===K?F(x(t,s),1):x(t,s)),"selective unit erase");totals.selectiveEraseChecks++;
   let w=Math.floor(S*(K+zz)/(2*K)),p=A(x(t,s),x(0,1,S,S));
   if(zz>0&&w>=tau){let next=t===0||2*t===K?t:(t+(2*t<K?-1:1)+K)%K;
    assert(key(p)===key(x(next,s,Math.min(S,tau+Math.ceil(w/4)),Math.max(0,w-H))),"phase drift");totals.phaseDriftTests++}
   totals.phaseAddresses++;
  }
  const ds=[...new Set([0,1,Math.max(0,c-1),c,c+1,tau,S-1,S])].filter(d=>d>=0&&d<=S);
  for(let h0 of [...new Set([1,tau,S])])for(let d of ds){
   let h=h0,y=x(0,1,h),b=x(0,1,tau,tau),r=0;
   let h1=Math.max(0,Math.min(S,h0+c)-d),extinction=h1===0?1:d>c?1+Math.ceil(h1/(d-c)):null;
   let horizon=extinction??(d===c?3:Math.max(3,Math.ceil(S/Math.max(1,c-d))+2));
   for(let n=1;n<=horizon;n++){
    y=F(A(y,b),d);totals.periodicSteps++;
    let expected=d<=c?Math.max(0,Math.min(S-d,h0+n*(c-d))):Math.max(0,h1-(n-1)*(d-c));
    r=Math.max(0,Math.min(S,Math.max(0,r+tau-H))-d);
    assert(key(y)===key(expected?x(0,1,expected,r):{...empty,r}),"periodic "+[L,K,S,h0,d,n]);h=expected;
    assert((h===0)===(extinction===n),"first extinction");
    if(!h)break;
   }
   if(extinction===null)assert(h>0,"persistence");
   totals.periodicCases++;
  }
  rows.push({L,K,S,tau,c,distinctInterferenceAddresses:2*K,maxUsefulPulses:maxN,maximumExtraLifetime:S-tau});totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,rows,scope:"threshold-selective reinforcement and forgetting, universal saturated address readout, aligned periodic survival until first extinction; finite uniform-word sector; exact full state assertions"};
}
console.log(JSON.stringify(verifyPhaseRetention(),null,2));
