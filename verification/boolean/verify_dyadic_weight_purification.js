"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
 const norm=(a,d)=>{if(d<0n){a=-a;d=-d}const g=gcd(a,d);return[a/g,d/g]};
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const odd=d=>{while(d%2n===0n)d/=2n;return d};
 const is2=a=>a>0&&(a&(a-1))===0;
 const cube=Array.from({length:64},(_,i)=>Array.from({length:6},(_,j)=>(i>>j)&1));
 const primes=[3,5,7,11,13];
 let patterns=0,ordinary=0,special=0,scalarTrials=0,predicateChecks=0,replacementChecks=0,valuationChecks=0,fullPurifications=0,steps=0,projectionChecks=0,rankChecks=0;
 function predicate(N,p){
  let r=null,j=-1;
  for(let t=1;t<p;t++){
   scalarTrials++;
   const s=N.map(x=>{const a=mod(t*x,p);return a>p/2?a-p:a});
   const q=s.findIndex(x=>is2(Math.abs(x)));
   if(q>=0&&s.reduce((a,b)=>a+Math.abs(b),0)<2*p){r=s;j=q;break}
  }
  if(r){
   const h0=-Math.ceil(r.reduce((a,b)=>a+Math.min(0,b),0)/p);
   check(h0===0||h0===1,"zero predicate");
   if(h0===1)r=r.map(x=>-x);
   return {s:r,j,kind:"ordinary"};
  }
  check(p===3&&N.length===6&&N.every(x=>mod(x,p)!==0),"exception only");
  r=N.map(x=>mod(x,3)===1?1:-1);
  const negs=r.filter(x=>x<0).length,c=negs%3;
  const h0=c===0?negs/3-(r[0]<0?1:0):(negs-c)/3;
  check(h0===0||h0===1,"exception h0");
  if(c===0)r[0]*=-2;
  if(h0===1)r=r.map(x=>-x);
  return {s:r,j:1,kind:"exception"};
 }
 function onSlice(N,p){return cube.filter(a=>mod(a.reduce((s,x,i)=>s+x*N[i],0),p)===0)}
 function transform(N,p,profiles){
  const q=predicate(N,p),{s,j}=q;
  check(is2(Math.abs(s[j])),"dyadic pivot");
  let inv=0;for(let k=1;k<p;k++)if(mod(N[j]*k,p)===1){inv=k;break}
  const t=mod(s[j]*inv,p);
  check(t!==0&&s.every((x,i)=>mod(x-t*N[i],p)===0),"congruence");
  const out=profiles.map(a=>{
   const dot=a.reduce((sum,x,i)=>sum+x*s[i],0);
   check(dot===0||dot===p,"Boolean predicate");predicateChecks++;
   const b=a.slice();b[j]=dot/p;return b
  });
  return {q,out}
 }
 for(const p of primes){
  const row=[];
  function gen(start){
   if(row.length<6){for(let i=start;i<=Math.floor(p/2);i++){row.push(i);gen(i);row.pop()}return}
   if(!row.some(Boolean))return;
   patterns++;
   let N=row.slice();
   const q=predicate(N,p);if(q.kind==="ordinary")ordinary++;else special++;
   for(let mask=0;mask<64;mask++){
    if(row.some((v,i)=>!v&&(mask&(1<<i))))continue;
    N=row.map((v,i)=>mask&(1<<i)?-v:v);
    const P=onSlice(N,p),a=transform(N,p,P),{s,j}=a.q;
    const W=N.map((v,i)=>BigInt(v+p*(3*i-7))),D=BigInt(p),J=BigInt(s[j]);
    const v=W.map((w,i)=>i===j?norm(w*BigInt(p),D*J):norm(w*J-W[j]*BigInt(s[i]),D*J));
    check(v.every(w=>odd(w[1])===1n),"eliminate odd factor");valuationChecks++;
    let den=1n;for(const w of v)den=lcm(den,w[1]);
    for(let i=0;i<P.length;i++){
     const x=P[i],y=a.out[i],left=x.reduce((s,b,k)=>s+BigInt(b)*W[k],0n),right=y.reduce((s,b,k)=>s+BigInt(b)*v[k][0]*(den/v[k][1]),0n);
     check(left*den===right*D,"weight preservation");replacementChecks++;
    }
   }
  }gen(0)
 }
 function purify(W,P){
  let den=1n;for(const v of W)den=lcm(den,v[1]);
  while(odd(den)>1n){
   const p=primes.find(x=>den%BigInt(x)===0n);check(Boolean(p),"supported primes");
   const N=W.map(v=>v[0]*(den/v[1])),res=N.map(x=>Number((x%BigInt(p)+BigInt(p))%BigInt(p)));
   check(res.some(Boolean),"minimal common denominator");
   const {q,out}=transform(res,p,P),{s,j}=q,J=BigInt(s[j]);
   const V=N.map((w,i)=>i===j?norm(w*BigInt(p),den*J):norm(w*J-N[j]*BigInt(s[i]),den*J));
   let newDen=1n;for(const v of V)newDen=lcm(newDen,v[1]);
   check(odd(newDen)<=odd(den)/BigInt(p)&&odd(den)%odd(newDen)===0n,"strict odd denominator reduction");
   for(let i=0;i<P.length;i++){
    const a=P[i].reduce((z,b,k)=>z+BigInt(b)*N[k],0n),b=out[i].reduce((z,b,k)=>z+BigInt(b)*V[k][0]*(newDen/V[k][1]),0n);
    check(a*newDen===b*den,"iterative preservation");projectionChecks++;
   }
   W=V;P=out;den=newDen;steps++;
  }
  check(W.every(v=>odd(v[1])===1n),"purified");fullPurifications++;
 }
 let seed=119;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 for(const D of [9n,15n,21n,25n,45n,65n,105n,315n,429n,630n]){
  for(let i=0;i<24;i++){
   const N=Array.from({length:6},()=>BigInt(rng()%101)-50n),P=cube.filter(a=>a.reduce((z,x,k)=>z+BigInt(x)*N[k],0n)%D===0n);
   purify(N.map(x=>norm(x,D)),P)
  }
 }
 const detBounds=[];
 for(let n=1;n<=6;n++){
  let b=1n;const L=BigInt(n+1)**BigInt(n+1),D=4n**BigInt(n);
  while(b*b*D<=L)b++;
  check(b<=15n,"Hadamard bound");rankChecks++;
  detBounds.push({n,strictUpper:String(b)})
 }
 return {status:"PASS_EXACT",patterns,ordinary,special,scalarTrials,predicateChecks,replacementChecks,valuationChecks,fullPurifications,steps,projectionChecks,rankChecks,detBounds}
}
console.log(JSON.stringify(verify(),null,2));
