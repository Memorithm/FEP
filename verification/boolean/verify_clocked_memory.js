'use strict';
function verifyClock(){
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
 const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
 const totals={profiles:0,clockTransitions:0,clockOrders:0,clockPhaseCases:0,retentionCases:0,retentionSteps:0,persistentCases:0,extinctionCases:0,emptyCases:0,offOrbitCases:0,multiplexedCases:0,multiplexedSteps:0,multiplexedLaneChecks:0,unrefreshedExtinctions:0};
 let official=null,rows=[];
 for(let L of [1,2,6])for(let K of [2,3,4,5,8,13])for(let S of [1,2,3,4,5,8,17,63,1000]){
  let {A,T,tau}=kernel(L,K,S),c=Math.ceil(tau/4),H=Math.floor(S/2);
  const x=(t,s,h,r=0)=>({m:h?Array(L).fill(0):[],h:h?Array(L).fill(h):[],r,t,s});
  let b=x(0,1,tau,tau);
  for(let k=0;k<K;k++)for(let eps of [1,-1]){
   let clock=x(k,eps,S),q=lcm(K/gcd(K,k),eps===1?1:2);
   const shift=a=>T(a,clock),tick=(a,d)=>shift(F(A(a,b),d));
   let orbit=[],t=0,s=1;
   for(let j=0;j<q;j++){orbit.push(t+":"+s);t=(t+k)%K;s*=eps}
   assert(new Set(orbit).size===q&&t===0&&s===1,"clock order");totals.clockOrders++;
   // Pure echo clock preserves a motif and all forces, and zeroes resilience.
   for(let t0=0;t0<K;t0++)for(let s0 of [-1,1]){
    let v=x(t0,s0,tau),y=v;
    for(let n=1;n<=q;n++){y=shift(y);assert(key(y)===key(x((t0+n*k)%K,s0*(eps===-1&&n%2?-1:1),tau)),"clock");totals.clockTransitions++;
      assert((key(y)===key(v))===(n===q),"exact period");}
    totals.clockPhaseCases++;
   }
   let ds=[...new Set([0,1,Math.floor(c/q),Math.floor(c/q)+1,Math.ceil(tau/q),tau,S-1,S])].filter(d=>d>=0&&d<=S);
   let hs=[...new Set([1,tau,Math.max(1,S-1),S])];
   for(let d of ds)for(let h0 of hs){
    let h=h0,y=x(0,1,h),gain=c-q*d,cap=S-q*d;
    // At each visit to the target, a full orbit is one pulse and q forgettings.
    // The following recurrence stops at the first extinction, never at revival.
    let bound=gain<0?Math.ceil(S/(-gain))+1:gain>0?Math.ceil(S/gain)+2:3;
    if(cap<=0)bound=1;
    let extinct=false;
    for(let j=0;j<bound;j++){
     let target=Math.max(0,Math.min(S,h+c)-q*d),force=h;
     for(let n=0;n<q;n++){
      y=tick(y,d);force=Math.max(0,(n===0?Math.min(S,force+c):force)-d);
      let expected=x(((n+1)*k)%K,eps===-1&&(n+1)%2?-1:1,force);
      assert(key(y)===key(expected),"clocked retention "+[L,K,S,k,eps,d,h0,j,n]);totals.retentionSteps++;
      if(!force){extinct=true;break;}
     }
     if(extinct){assert(target===0,"extinction predicted");break;}
     assert(y.h[0]===target,"orbit return");
     h=target;
    }
    let persistent=cap>0&&gain>=0;
    assert(extinct===!persistent,"retention classification");
    if(persistent){totals.persistentCases++;if(gain>0)assert(h===cap,"saturated clock orbit");}
    else totals.extinctionCases++;
    totals.retentionCases++;
   }
   // An empty state always adopts the address of the pulse (when admitted),
   // before the echo shift; the zero-resilience clock clears residual r.
   for(let d of ds){let y=tick(x(K-1,-1,0,S),d);
    assert(key(y)===key(x(k,eps,Math.max(0,tau-d))),"empty reset");
    totals.emptyCases++;
   }
   let outside=[];for(let t0=0;t0<K;t0++)for(let s0 of [-1,1])if(!orbit.includes(t0+":"+s0))outside.push([t0,s0]);
   if(outside.length){let [t0,s0]=outside[0],h=tau,y=x(t0,s0,h),n=0,d=1;
    while(h){n++;y=tick(y,d);h--;assert(key(y)===key(x((t0+n*k)%K,s0*(eps===-1&&n%2?-1:1),h)),"off-address extinction");}
    totals.offOrbitCases++;
   }
   if(L===6&&K===8&&S===1000&&k===1&&eps===1){
    let trace=[],y=x(0,1,944);
    for(let n=1;n<=16;n++){y=tick(y,7);trace.push({n,t:y.t,h:y.h[0],r:y.r,s:y.s});}
    assert(key(y)===key(x(0,1,944)),"official stable clock");
    let z=x(0,1,250),a=0;while(z.m.length){z=tick(z,8);a++;if(a>10000)throw Error("bound")}
    official={L,K,S,k,eps,q,tau,c,d:7,stableForce:944,trace,firstExtinctionAtD8From250:a};
   }
  }
  totals.profiles++;rows.push({L,K,S,tau,c});
 }
 let multiplexedOfficial=null;
 for(let [B,L,K,S] of [[2,2,2,17],[3,3,3,63],[4,4,4,128],[6,6,5,1000],[36,6,8,1000],[3,3,13,1000]]){
  let {A,T,tau}=kernel(L,K,S),c=Math.ceil(tau/4),width=Math.min(B,L),d=Math.floor(c/K);
  if(d<1||S<=K*d)continue;
  const full=Array.from({length:width},(_,i)=>i),clock={m:full,h:full.map(()=>S),r:0,t:1,s:1};
  // Each selected lane has its own refresh phase. The schedule is fixed.
  for(let m of [1,width-1,width]){
   let selected=full.slice(0,m),unselected=full.slice(m),targets=selected.map(i=>i%K);
   // Group lanes sharing an address into one pulse.
   let pulses=Array.from({length:K},(_,t)=>{let a=selected.filter(i=>targets[i]===t);return {m:a,h:a.map(()=>tau),r:tau,t,s:1}}).filter(x=>x.m.length);
   const tick=x=>T(F(pulses.reduce((y,b)=>A(y,b),x),d),clock);
   function state(t,extra){let m=[],h=[];for(let i of full){let v=i<selected.length?S-d*(1+(t-targets[i]-1+K)%K):extra[i-selected.length];if(v>0){m.push(i);h.push(v)}}return {m,h,r:0,t,s:1}}
   let extra=unselected.map(()=>tau),x=state(0,extra),trace=[{t:0,m:x.m,h:x.h}];
   let horizon=Math.max(2*K,Math.ceil(tau/d)+K);
   for(let n=1;n<=horizon;n++){
    let y=tick(x);extra=extra.map(h=>Math.max(0,h-d));let expected=state(n%K,extra);
    assert(key(y)===key(expected),"multiplexed clock "+[B,L,K,S,m,n]);
    totals.multiplexedSteps++;totals.multiplexedLaneChecks+=width;
    if(n===Math.ceil(tau/d)&&unselected.length){assert(y.m.length===selected.length,"unrefreshed extinction");totals.unrefreshedExtinctions+=unselected.length;}
    if(n<=K)trace.push({t:y.t,m:y.m,h:y.h});
    x=y;
   }
   totals.multiplexedCases++;
   if(B===36&&m===width)multiplexedOfficial={B,L,K,S,d,c,refreshPhases:targets,trace};
  }
 }
 return {status:"PASS_EXACT",totals,rows,official,multiplexedOfficial,scope:"uniform-word zero-resilience clock; fixed constant expressions; no input-dependent branching in tick; exact state checks to first extinction; sampled forces and delays"};
}
console.log(JSON.stringify(verifyClock(),null,2));
