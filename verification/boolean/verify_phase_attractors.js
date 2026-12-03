'use strict';
function verifyPhaseAttractors(){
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

 function step(t,u,R,K){let d=(u-t+K)%K,r=Math.min(d,K-d);return r>0&&r<=R&&2*r<K?(t+(2*d<K?1:-1)+K)%K:t}
 function radius(K,w,tau){return w<tau?0:Math.min(Math.floor((K-1)/2),Math.floor(K*(w-tau)/w))}
 function F(x,d){return {...x,m:x.m.filter((_,i)=>x.h[i]>d),h:x.h.filter(h=>h>d).map(h=>h-d),r:Math.max(0,x.r-d)}}
 const totals={profiles:0,phaseSteps:0,liftChecks:0,captureCases:0,captureSteps:0,survivingCaptures:0,failedCaptures:0,twoPulseMaps:0,twoPulseOrbits:0,threePulseMaps:0,threePulseOrbits:0,oscillationSteps:0,officialOscillationSteps:0},rows=[];
 for(let L of [1,3,6])for(let K of [2,3,4,5,7,8,12,13])for(let S of [1,2,3,4,5,8,17,63,1000]){
  let {A,tau}=kernel(L,K,S),H=Math.floor(S/2);
  const x=(t,s,h,r=0)=>({m:h?Array(L).fill(0):[],h:h?Array(L).fill(h):[],r,t,s});
  let ws=S<=8?Array.from({length:S+1},(_,i)=>i):[0,tau-1,tau,tau+1,Math.floor(S/2),S-1,S];
  let hs=[...new Set([1,tau,Math.max(1,S-1),S])],ds=S<=8?Array.from({length:S+1},(_,i)=>i):[0,1,Math.ceil(tau/4),Math.ceil(tau/4)+1,Math.ceil(S/4),S-1,S];
  for(let w of new Set(ws)){
   let R=radius(K,w,tau),lift=t=>{let u=((t%K)+K)%K,d=(K-u)%K,r=Math.min(d,K-d);return t+(r>0&&r<=R&&2*r<K?(2*d<K?1:-1):0)};
   for(let t=-K;t<K;t++){assert(lift(t+1)>=lift(t)&&lift(t+K)===lift(t)+K,"monotone lift");totals.liftChecks++}
   for(let t=0;t<K;t++)for(let s of [-1,1])for(let h of hs){
    let a=x(t,s,h),b=x(0,s,w,w),v=A(a,b);
    assert(v.t===step(t,0,R,K)&&v.s===s&&v.m.length===L,"phase map");totals.phaseSteps++;
    if(s!==1||t===0||Math.min(t,K-t)>R)continue;
    let rho=Math.min(t,K-t),cs=Array.from({length:rho},(_,i)=>Math.ceil(Math.floor(w*(K-rho+i)/K)/4));
    for(let d of new Set(ds)){
     let D=cs.reduce((v,c)=>v+Math.max(0,d-c),0),D1=cs.slice(1).reduce((v,c)=>v+Math.max(0,d-c),0);
     let predicted=d<S&&h>D&&S-d>D1,cur=a,r=0,force=h,survived=true;
     for(let i=0;i<rho;i++){
      cur=F(A(cur,b),d);force=Math.max(0,Math.min(S,force+cs[i])-d);
      let e=Math.floor(w*(K-rho+i)/K);
      r=Math.max(0,Math.min(S,Math.max(0,r+e-H))-d);
      let tnext=(t+(2*t<K?-1:1)*(i+1)+K)%K;
      assert(key(cur)===key(x(tnext,s,force,r)),"capture recurrence");totals.captureSteps++;
      if(!force){survived=false;break}
     }
     assert(survived===predicted&&(!survived||cur.t===0),"capture criterion");
     totals.captureCases++;if(survived)totals.survivingCaptures++;else totals.failedCaptures++;
    }
   }
  }
  totals.profiles++;rows.push({L,K,S,tau,maxRadius:radius(K,S,tau)});
 }
 // For two pulses, all radius combinations and relative phases, independent
 // of S and L. Translation invariance fixes the first target at zero.
 let maxTransient=0;
 function checkMap(map,kind){
  let K=map.length;assert(map.some((v,i)=>v===i),"fixed point");
  for(let t=0;t<K;t++){
   let x=t,n=0;while(map[x]!==x&&n<K){x=map[x];n++}
   assert(map[x]===x&&n<=K-1,"finite convergence");maxTransient=Math.max(maxTransient,n);totals[kind+"Orbits"]++;
  }
  totals[kind+"Maps"]++;
 }
 for(let K=2;K<=24;K++)for(let R=0;R<=Math.floor((K-1)/2);R++)for(let Q=0;Q<=Math.floor((K-1)/2);Q++)for(let u=0;u<K;u++)
  checkMap(Array.from({length:K},(_,t)=>step(step(t,0,R,K),u,Q,K)),"twoPulse");
 // Three equal-radius pulses: finite search only, not a universal theorem.
 for(let K=2;K<=16;K++)for(let R=0;R<=Math.floor((K-1)/2);R++)for(let u=0;u<K;u++)for(let v=0;v<K;v++)
  checkMap(Array.from({length:K},(_,t)=>step(step(step(t,0,R,K),u,R,K),v,R,K)),"threePulse");
 const witness={K:5,S:16,w:8,d:1,targets:[0,3,2,1],radius:2,stroboscopicMap:[2,2,1,1,2],cycle:[1,2],traces:[]};
 for(let L of [1,2,6]){
  let {A}=kernel(L,5,16),x=t=>({m:Array(L).fill(0),h:Array(L).fill(15),r:0,t,s:1}),trace=[];
  for(let t=0;t<5;t++){
   let y=x(t),p=[];
   for(let u of witness.targets){y=F(A(y,{...x(u),h:Array(L).fill(8),r:8}),1);p.push(y.t);
    assert(key(y)===key(x(y.t)),"oscillation full state");totals.oscillationSteps++}
   assert(y.t===witness.stroboscopicMap[t],"oscillation map");trace.push(p);
  }
  let y=x(1);for(let n=0;n<8;n++){let u=witness.targets[n%4];y=F(A(y,{...x(u),h:Array(L).fill(8),r:8}),1);assert(key(y)===key(x(y.t)),"persistent oscillation");totals.oscillationSteps++;if(n===3)assert(y.t===2,"half period")}
  assert(key(y)===key(x(1)),"two-cycle return");
  witness.traces.push({L,phasePaths:trace});
 }
 const official={B:36,L:6,K:8,S:1000,w:500,d:1,targets:[0,2,4,6],radius:3,stroboscopicMap:[2,2,4,4,5,6,7,2],cycle:[2,4,5,6,7],initialForce:998,trace:[]};
 {
  let {A}=kernel(6,8,1000),state=(t,h=999)=>({m:Array(6).fill(0),h:Array(6).fill(h),r:0,t,s:1});
  let x=state(2,998);
  for(let n=0;n<40;n++){
   let u=official.targets[n%4],p={...state(u,500),r:500},y=F(A(x,p),1);
   let rho=Math.min((u-x.t+8)%8,(x.t-u+8)%8),e=Math.floor(500*(8-rho)/8);
   let h=rho===4?x.h[0]-1:Math.min(1000,x.h[0]+Math.ceil(e/4))-1;
   assert(key(y)===key(state(step(x.t,u,3,8),h))&&h>0,"official oscillation");
   x=y;totals.officialOscillationSteps++;
   if(n%4===3)official.trace.push({period:(n+1)/4,t:x.t,h:x.h[0]});
   if(n===19||n===39)assert(key(x)===key(state(2,998)),"official 5-period exact return");
  }
  assert(official.trace.slice(0,5).map(x=>x.t).join(",")==="4,5,6,7,2","official cycle");
  for(let t=0;t<8;t++){let y=state(t);for(let u of official.targets){y=F(A(y,{...state(u,500),r:500}),1);totals.officialOscillationSteps++}assert(y.t===official.stroboscopicMap[t]&&y.m.length===6,"official basin")}
 }
 return {status:"PASS_EXACT",totals,rows,maxTransient,witness,official,scope:"full uniform motif and same-polarity fixed pulse; capture before first extinction; abstract two-pulse map exhaustive through K=24, equal-radius three-pulse through K=16; full-state persistent four-pulse counterexample"};
}
console.log(JSON.stringify(verifyPhaseAttractors(),null,2));
