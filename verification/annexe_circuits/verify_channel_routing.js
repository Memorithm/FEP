'use strict';
function verifyRouting(){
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

 const profiles=[];for(let B of [2,3])for(let L of [1,2,3])for(let K of [2,3,5,8])for(let S of [1,2,5,17])profiles.push([B,L,K,S]);profiles.push([36,6,8,1000]);
 let totals={profiles:profiles.length,singleRoutes:0,negativeRoutes:0,rawRoutes:0,packedGathers:0,packedOutputLanes:0,presencePolarity:0,polarityPresence:0,phaseRoundTrips:0,emptyCongruence:0};
 let seed=0x9e3779b9;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
 const rows=[];
 for(let [B,L,K,S] of profiles){
  const {A,T,E,tau}=kernel(L,K,S),d=Math.min(B,L),N=2**d;
  const empty=(s=1,t=0,r=0)=>({m:[],h:[],r,t,s});
  const one=(i,s=1,t=0,r=0,h=tau)=>({m:[i],h:[h],r,t,s});
  const P=(mask,s=1)=>{let m=Array.from({length:d},(_,i)=>i).filter(i=>mask>>i&1);return {m,h:m.map(()=>tau),r:0,t:0,s}};
  const J=(i,s)=>one(i,s,0,S,S),M=P(N-1),iso=(x,i,s=1)=>T(one(i,s),x);
  function rawNeg(x,i,j){return E(A(iso(x,i,-1),J(j,1)),J(i,1))}
  function rawPosStage(x,i){return E(A(iso(x,i),J(i,-1)),J(i,-1))}
  function rawPos(x,i,j){return E(A(rawPosStage(x,i),J(j,1)),J(i,1))}
  function gather(x,sel,flips){
   let acc=empty(),cache=new Map();
   for(let j=0;j<sel.length;j++){let i=sel[j],v;if(flips[j])v=rawNeg(x,i,j);else {if(!cache.has(i))cache.set(i,rawPosStage(x,i));v=E(A(cache.get(i),J(j,1)),J(i,1))}acc=A(acc,v)}
   return T(M,acc);
  }
  function pow(x,n){let acc=null;while(n){if(n%2)acc=acc===null?x:T(acc,x);n=Math.floor(n/2);if(n)x=T(x,x)}return acc}
  for(let m=0;m<N;m++){let x=P(m);
   for(let i=0;i<d;i++){let b=m>>i&1;
    let pol=T(A(iso(x,i),J(i,-1)),one(i,-1));assert(key(pol)===key(one(i,b?-1:1)),"presence->polarity");totals.presencePolarity++;
    for(let j=0;j<d;j++){
     let want=P(b<<j),pn=rawNeg(x,i,j),pp=rawPos(x,i,j);
     assert(key(T(M,A(empty(),pn)))===key(P((1-b)<<j)),"negative route");totals.negativeRoutes++;
     assert(key(T(M,A(empty(),pp)))===key(want),"raw route");totals.rawRoutes++;
     if(L>=2&&i!==j){let direct=T(one(j),E(A(iso(x,i),J(j,1)),J(j,-1)));assert(key(direct)===key(want),"four-op route");totals.singleRoutes++}
     let v=E(A(E(pol,J(i,1)),J(j,-1)),J(i,-1));
     assert(key(T(one(j,-1),A(empty(-1),v)))===key(want),"polarity->presence");totals.polarityPresence++;
    }
    for(let u=1;u<K;u++){
     let code=T(A(iso(x,i),one(i,1,(K-u)%K,tau,tau)),one(i,1,u));
     assert(key(code)===key(one(i,1,b?u:0)),"presence->phase");
     let v=code;for(let k=0;k<tau;k++)v=E(v,one(i,-1,0,1,1));
     let out=pow(v,K);
     assert(key(out)===key(P(b<<i)),"phase->presence");totals.phaseRoundTrips++;
    }
   }
   function check(sel,flips){let want=sel.reduce((s,i,j)=>s|(((m>>i&1)^flips[j])<<j),0);assert(key(gather(x,sel,flips))===key(P(want)),"gather");totals.packedGathers++;totals.packedOutputLanes+=sel.length}
   if(d<=3){for(let code=0;code<(2*d)**d;code++){let z=code,sel=[],flips=[];for(let j=0;j<d;j++){let a=z%(2*d);z=Math.floor(z/(2*d));sel.push(a%d);flips.push(Math.floor(a/d))}check(sel,flips)}}
   else for(let j=0;j<40;j++)check(Array.from({length:d},()=>rand(d)),Array.from({length:d},()=>rand(2)));
  }
  // Quotient that forgets phase and sign exactly when the motif is empty.
  const eq=(x,y)=>x.m.length||y.m.length?key(x)===key(y):x.r===y.r;
  const F=(x,k)=>({...x,m:x.m.filter((_,i)=>x.h[i]>k),h:x.h.filter(h=>h>k).map(h=>h-k),r:Math.max(0,x.r-k)});
  const states=[];
  if(B<=3&&L<=2&&S<=2){
   function gen(m,h){for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({m,h,r,t,s});if(m.length<L)for(let a=0;a<B;a++)for(let v=1;v<=S;v++)gen(m.concat(a),h.concat(v))}gen([],[]);
  }else for(let j=0;j<128;j++){let n=rand(L+1);states.push({m:Array.from({length:n},()=>rand(B)),h:Array.from({length:n},()=>1+rand(S)),r:rand(S+1),t:rand(K),s:rand(2)?1:-1})}
  const rs=S<=5?Array.from({length:S+1},(_,i)=>i):[0,1,tau,S-1,S];
  for(let r of rs)for(let t=0;t<K;t++)for(let s of [-1,1]){
   let a=empty(s,t,r),b=empty(1,0,r);
   for(let x of states){for(let op of [A,T,E]){assert(eq(op(a,x),op(b,x))&&eq(op(x,a),op(x,b)),"empty congruence");totals.emptyCongruence+=2}}
   for(let k of [0,1,tau,S,S+1]){assert(eq(F(a,k),F(b,k)),"forget congruence");totals.emptyCongruence++}
  }
  rows.push({B,L,K,S,width:d,gatherDomain:d<=3?"exhaustive signed gathers":"40 seeded signed gathers per input",congruenceOtherStates:states.length});
 }
 return {status:"PASS_EXACT",totals,rows,scope:"fixed ordered presence codes, native signed gathers, phase conversions and empty-state congruence; complete comparison except congruence quotient; no runtime bit tests in the constructed words"};
}
console.log(JSON.stringify(verifyRouting(),null,2));
