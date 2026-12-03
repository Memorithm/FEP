'use strict';
function countercheckGraphInhibition(){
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

 let totals={profiles:0,fixedChecks:0,fullSteps:0,witnessSteps:0,extinctionSteps:0},rows=[];
 for(let [L,K,S,theta] of [[4,3,17,5],[6,8,17,5],[6,8,1000,250],[6,8,1000,50]]){
  const {A,E,T,tau}=kernel(L,K,S),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),d=1,w=4;
  const empty=(s=1)=>({m:[],h:[],r:0,t:0,s}),one=(i,s=1,h=1,v=0)=>({m:[i],h:[h],r:v,t:0,s}),J=(i,s=1)=>one(i,s,S,S);
  const encode=h=>({m:h.map((v,i)=>v?i:-1).filter(i=>i>=0),h:h.filter(v=>v>0),r:0,t:0,s:1}),M=encode(Array(w).fill(S));
  const C=b=>one(0,b?-1:1),not=x=>T(x,C(1));
  const and=(x,y)=>T(A(T(x,E(y,one(0,-1,tau,tau))),one(0,-1,tau,tau)),C(1));
  const high=(x,i,j)=>{let v=E(A(T(one(i,1),F(x,theta-1)),J(i,-1)),J(i,-1));return E(A(v,J(j)),J(i))};
  const guard=(x,i)=>T(A(A(empty(),high(x,i,0)),J(0,-1)),C(1));
  const pulse=(v,j)=>E(A(E(not(v),J(0,-1)),J(j)),J(0));
  const adj=edges=>Array.from({length:w},(_,i)=>edges.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));
  function compose(nb){return x=>{let b=Array.from({length:w},(_,i)=>not(guard(x,i)));let ps=nb.map((ns,i)=>pulse(ns.reduce((z,j)=>and(z,b[j]),C(1)),i));return T(M,F(ps.reduce((z,p)=>A(z,p),x),d))}}
  const edgeSets=[[],[[0,1],[1,2],[2,3]],[[0,1],[1,2],[2,3],[3,0]],[[0,1],[0,2],[0,3]],[[0,1],[2,3]],[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]];
  for(let edges of edgeSets){let nb=adj(edges),map=compose(nb);
   for(let m=0;m<16;m++){let h=Array.from({length:w},(_,i)=>m>>i&1?S-d:0),x=encode(h),fixed=nb.every((ns,i)=>Boolean(m>>i&1)===ns.every(j=>!(m>>j&1)));assert((key(map(x))===key(x))===fixed,"fixed mask");totals.fixedChecks++;}
   let sample=[0,1,theta-1,theta,S-d,S];
   for(let a of sample)for(let b of sample)for(let z of sample)for(let v of sample){let h=[a,b,z,v],p=h.map((x,i)=>Math.max(0,(nb[i].every(j=>h[j]<theta)?x?Math.min(S,x+c):g:x)-d));assert(key(map(encode(h)))===key(encode(p)),"graph step");totals.fullSteps++;}
  }
  let p=2*(g-theta+1);assert(g>=2*theta+c-2,"witness hypotheses");let nb=adj(edgeSets[2]),map=compose(nb),h=[0,0,theta-1,theta-1],x=encode(h),origin=key(x),seen=new Set();
  for(let n=0;n<p;n++){assert(!seen.has(key(x)),"minimal period");seen.add(key(x));let on=h.every(v=>v<theta);h=h.map(v=>Math.max(0,(on?(v?Math.min(S,v+c):g):v)-d));x=map(x);assert(key(x)===key(encode(h))&&x.m.length>0,"full state cycle");if(x.m.length===2)totals.extinctionSteps++;totals.witnessSteps++;if(n+1===p/2)assert(key(x)===key(encode([theta-1,theta-1,0,0])),"half period");}
  assert(key(x)===origin,"return");rows.push({L,K,S,theta,g,c,period:p});totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,rows,scope:"full-state native Boolean threshold and refresh circuits for selected graphs; exact full period of adjacent-pair C4 oscillators"};
}
console.log(JSON.stringify(countercheckGraphInhibition(),null,2));
