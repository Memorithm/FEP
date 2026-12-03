'use strict';
function verifyMutualKernel(){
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
 let totals={profiles:0,cycles:0,cycleSteps:0,transientCases:0,transientSteps:0,perturbations:0};
 let rows=[];
 for(let [L,K,S,d,theta] of [[2,3,17,1,5],[2,5,32,2,8],[3,4,63,3,16],[6,8,1000,1,250],[6,8,1000,7,500],[6,8,1000,10,500]]){
  const {A,E,T}=kernel(L,K,S),g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),r=gcd(c,d),q=c/r,lo=theta-d,hi=lo+c-1;
  assert(d>0&&d<c&&theta>d&&theta+c-1<=S,"hypotheses");
  const encode=(a,b)=>({m:[a,b].map((h,i)=>h?i:-1).filter(i=>i>=0),h:[a,b].filter(h=>h>0),r:0,t:0,s:1});
  const one=(i,s=1,h=1,v=0)=>({m:[i],h:[h],r:v,t:0,s}),J=i=>one(i,1,S,S),M=encode(S,S);
  const low=(x,i,j)=>E(A(T(one(i,-1),F(x,theta-1)),J(j)),J(i));
  const map=x=>T(M,F(A(A(x,low(x,1,0)),low(x,0,1)),d));
  const Fscalar=(h,b)=>Math.max(0,(b?(h?Math.min(S,h+c):g):h)-d);
  let before=totals.cycleSteps;
  // All r^2 cycles, a representative in the first block; no hidden scalar dynamics in map.
  for(let i=0;i<r;i++)for(let j=0;j<r;j++){
   let x=encode(lo+i,lo+j),origin=key(x);
   for(let n=1;n<=q;n++){
    x=map(x);let z=(((-n*d)%c)+c)%c;
    assert(key(x)===key(encode(lo+z+i,lo+z+j)),"full-state rotation");
    assert((key(x)===origin)===(n===q),"least period");totals.cycleSteps++;
   }
   totals.cycles++;
  }
  for(let [a0,b0] of [[0,0],[S,0],[0,S],[1,2],[2,1],[0,1],[1,0],[theta-1,theta],[theta,theta-1],[S,S],[lo,lo+r],[lo+r,lo]]){
   let a=a0,b=b0,x=encode(a,b),done=false;
   for(let n=0;n<=2*S+q+2;n++){
    if(a===S-d&&b===0||a===0&&b===S-d||a>=lo&&a<=hi&&b>=lo&&b<=hi&&Math.floor((a-lo)/r)===Math.floor((b-lo)/r)){done=true;break}
    x=map(x);[a,b]=[Fscalar(a,b<theta),Fscalar(b,a<theta)];
    assert(key(x)===key(encode(a,b)),"transient full state");totals.transientSteps++;
   }
   assert(done,"convergence");totals.transientCases++;
  }
  // With gcd one, any positive unequal pair on the diagonal's vicinity
  // goes to the initially higher side. Test perturbations of +1 at both sides.
  if(r===1)for(let h=lo;h<hi;h++)for(let side of [0,1]){
   let x=side?encode(h+1,h):encode(h,h+1),target=key(side?encode(S-d,0):encode(0,S-d));
   let n=0;while(key(x)!==target&&n<=2*S+q+2){x=map(x);n++}
   assert(key(x)===target,"one-unit perturbation selects attractor");totals.perturbations++;
  }
  totals.profiles++;rows.push({L,K,S,d,theta,c,r,q,cycleSteps:totals.cycleSteps-before});
 }
 return {status:"PASS_EXACT",totals,rows,scope:"full-state native FEP compositions; complete rotation cycles for selected profiles and exact perturbations of one force unit; phase zero, positive distinct-symbol sector"};
}
console.log(JSON.stringify(verifyMutualKernel(),null,2));
