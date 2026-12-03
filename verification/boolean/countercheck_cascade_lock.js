'use strict';
function countercheckCascade(){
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



 let totals={profiles:0,nativeSteps:0,endpointChecks:0,lockSteps:0,commonForceChecks:0},rows=[];
 for(let [L,K,S,d,theta,w,kind] of [[6,8,1000,7,500,4,"ring"],[6,8,1000,7,500,6,"ring"],[6,8,1000,10,500,6,"ring"],[4,5,17,1,5,4,"star"],[6,8,1000,7,500,6,"star"]]){
  const {A,E,T,tau}=kernel(L,K,S),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),H=S-d,v=c-d,D=H-theta+1,Q=Math.ceil(D/d);
  const empty=(s=1)=>({m:[],h:[],r:0,t:0,s}),one=(i,s=1,h=1,r=0)=>({m:[i],h:[h],r,t:0,s}),J=(i,s=1)=>one(i,s,S,S);
  const encode=h=>({m:h.map((a,i)=>a?i:-1).filter(i=>i>=0),h:h.filter(a=>a>0),r:0,t:0,s:1}),M=encode(Array(w).fill(S));
  const C=b=>one(0,b?-1:1),not=x=>T(x,C(1));
  const and=(x,y)=>T(A(T(x,E(y,one(0,-1,tau,tau))),one(0,-1,tau,tau)),C(1));
  const high=(x,i,j)=>{let a=E(A(T(one(i,1),F(x,theta-1)),J(i,-1)),J(i,-1));return E(A(a,J(j)),J(i))};
  const guard=(x,i)=>T(A(A(empty(),high(x,i,0)),J(0,-1)),C(1));
  const pulse=(v,j)=>E(A(E(not(v),J(0,-1)),J(j)),J(0));
  const nb=Array.from({length:w},(_,i)=>kind==="ring"?[(i+w-1)%w,(i+1)%w]:i===0?Array.from({length:w-1},(_,j)=>j+1):[0]);
  const tick=x=>{let b=Array.from({length:w},(_,i)=>not(guard(x,i)));let ps=nb.map((ns,i)=>pulse(ns.reduce((z,j)=>and(z,b[j]),C(1)),i));return T(M,F(ps.reduce((z,p)=>A(z,p),x),d))};
  const step=h=>h.map((a,i)=>Math.max(0,(nb[i].every(j=>h[j]<theta)?a?Math.min(S,a+c):g:a)-d));
  const src=Array.from({length:w},(_,i)=>(kind==="ring"?i%2===0:i===0)?H:0),target=src.map(h=>H-h);
  let plans=[{name:"all-source-cap",h:src.map(h=>h?theta-1:0),expected:target}];
  if(kind==="ring"&&d===7){
   let h=src.slice();h[1]=theta+d*(Q-1);plans.push({name:"single-high-seed",h,expected:w===4?target:null,lock:w===6?[4]:[]});
   h=src.slice();h[0]=theta-1;plans.push({name:"single-source-cap",h,expected:src,lock:Array.from({length:w},(_,i)=>i).filter(i=>i>0&&i%2===0)});
  }
  for(let plan of plans){
   let h=plan.h.slice(),added=h.map((a,i)=>!src[i]&&a?Math.max(tau,a):0),x=encode(src);
   if(added.some(Boolean))x=A(x,{...encode(added),r:S});
   x=T(encode(h),x);assert(key(x)===key(encode(h)),"native endpoint");totals.endpointChecks++;
   let seen=new Set(),n=0;
   while(!seen.has(key(x))){
    seen.add(key(x));
    if(plan.lock?.length){assert(plan.lock.every(i=>h[i]>=theta),"protected high");totals.lockSteps++;for(let i of plan.lock)if(src[i]===H&&plan.name==="single-source-cap"){assert(h[i]===H,"preserved high force");totals.commonForceChecks++}}
    if(plan.expected&&key(x)===key(encode(plan.expected)))break;
    x=tick(x);h=step(h);assert(key(x)===key(encode(h)),"native cascade step");totals.nativeSteps++;assert(++n<=5000,"bounded witness");
   }
   if(plan.expected)assert(key(x)===key(encode(plan.expected)),"target");
   else assert(key(x)!==key(encode(target)),"single seed obstruction");
   rows.push({L,K,S,d,theta,w,kind,plan:plan.name,cost:plan.h.reduce((s,h,i)=>s+Math.abs(h-src[i]),0),steps:n,final:h,expected:plan.expected});
  }totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,rows,scope:"native full-state trajectories for ring and star cascades; locked lanes and exact fixed-point witnesses; no exhaustive six-force enumeration"};
}
console.log(JSON.stringify(countercheckCascade(),null,2));
