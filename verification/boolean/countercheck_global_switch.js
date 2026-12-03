'use strict';
function countercheckGlobalSwitch(){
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


 let totals={profiles:0,nativeSteps:0,endpointChecks:0,echoOnlySwitches:0,frontierWitnesses:0},rows=[];
 for(let [L,K,S,d,theta,w] of [[3,3,8,1,3,2],[6,8,17,1,5,2],[6,8,1000,7,500,2],[6,8,1000,1,250,2],[6,8,1000,10,500,2],[6,8,1000,7,500,6],[6,8,1000,10,500,6]]){
  const {A,E,T,tau}=kernel(L,K,S),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),H=S-d,v=c-d;
  assert(theta>d&&g>=theta-1+c+d&&g-d>=theta&&d<c,"theorem hypotheses");
  const empty=(s=1)=>({m:[],h:[],r:0,t:0,s}),one=(i,s=1,h=1,r=0)=>({m:[i],h:[h],r,t:0,s}),J=(i,s=1)=>one(i,s,S,S);
  const encode=h=>({m:h.map((a,i)=>a?i:-1).filter(i=>i>=0),h:h.filter(a=>a>0),r:0,t:0,s:1}),M=encode(Array(w).fill(S));
  const C=b=>one(0,b?-1:1),not=x=>T(x,C(1));
  const and=(x,y)=>T(A(T(x,E(y,one(0,-1,tau,tau))),one(0,-1,tau,tau)),C(1));
  const high=(x,i,j)=>{let a=E(A(T(one(i,1),F(x,theta-1)),J(i,-1)),J(i,-1));return E(A(a,J(j)),J(i))};
  const guard=(x,i)=>T(A(A(empty(),high(x,i,0)),J(0,-1)),C(1));
  const pulse=(v,j)=>E(A(E(not(v),J(0,-1)),J(j)),J(0));
  const nb=Array.from({length:w},(_,i)=>w===2?[1-i]:[(i+w-1)%w,(i+1)%w]);
  const tick=x=>{let b=Array.from({length:w},(_,i)=>not(guard(x,i)));let ps=nb.map((ns,i)=>pulse(ns.reduce((z,j)=>and(z,b[j]),C(1)),i));return T(M,F(ps.reduce((z,p)=>A(z,p),x),d))};
  const pair=(a,b)=>Array.from({length:w},(_,i)=>i%2?b:a);
  const R=(h,b)=>Math.max(0,(b?(h?Math.min(S,h+c):g):h)-d);
  let k=Math.ceil(v/d),a2=Math.max(0,theta-1+v-k*d),b2=g-d-k*d,arrival=1+k+Math.max(Math.ceil(a2/d),Math.ceil((H-b2)/v));
  let plans=[{a:theta-1,b:0,t:arrival}];
  if(S===1000&&d===7)plans.push({a:50,b:0,t:40},{a:190,b:0,t:60},{a:274,b:0,t:72},{a:7,b:770,t:1},{a:14,b:547,t:2});
  for(let {a:a0,b:b0,t} of plans){
   let src=encode(pair(H,0)),a=a0,b=b0;
   // For known source, add absent target lanes at sufficient force, then cap.
   // For the deletion-only plan, the single echo suffices.
   let x=b0===0?T(encode(pair(a0,0)),src):T(encode(pair(a0,b0)),A(src,{...encode(pair(0,Math.max(tau,b0))),r:S}));
   assert(key(x)===key(encode(pair(a,b))),"native endpoint");totals.endpointChecks++;
   if(b0===0)totals.echoOnlySwitches++;
   for(let n=0;n<=t;n++){
    assert((key(x)===key(encode(pair(0,H))))===(n===t),"exact arrival");
    if(n===t)break;
    x=tick(x);[a,b]=[R(a,b<theta),R(b,a<theta)];
    assert(key(x)===key(encode(pair(a,b))),"full state trajectory");totals.nativeSteps++;
   }
   totals.frontierWitnesses++;
  }
  totals.profiles++;rows.push({L,K,S,d,theta,w,arrival,echoOnlyCost:(w/2)*(H-theta+1),minimumScope:w===2?"entire two-force sector":"equal-force bipartition sector only"});
 }
 return {status:"PASS_EXACT",totals,rows,scope:"full-state native graph circuits; one-echo switch and selected frontier witnesses, two-node and symmetric C6 sectors"};
}
console.log(JSON.stringify(countercheckGlobalSwitch(),null,2));
