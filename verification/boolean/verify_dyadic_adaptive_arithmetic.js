"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m,bit=p=>1n<<BigInt(p);
 function split(n){check(n>0n,"positive");let e=0;while(n%2n===0n){n/=2n;e++}return[e,n]}
 const sign=u=>u%4n===1n?1:-1;
 const inv2=m=>(m+1n)/2n;
 function powmod(a,k,m){let r=1n%m;while(k>0){if(k%2===1)r=r*a%m;a=a*a%m;k=Math.floor(k/2)}return r}
 function prefix(u,p){return u%bit(p)}
 function add(e,f,u,v,p,m){
  if(e>f)return add(f,e,v,u,p,m);
  const d=f-e,um=u%m,vm=v%m;
  if(d){return {e,r:mod(prefix(u,p)+bit(d)*prefix(v,Math.max(1,p-d)),bit(p)),odd:mod(um+powmod(2n,d,m)*vm,m),precision:[p,Math.max(1,p-d)]}}
  let t=1;
  while(((prefix(u,t+1)>>BigInt(t))&1n)!==((prefix(v,t+1)>>BigInt(t))&1n))t++;
  const r=mod(prefix(u,p+t)+prefix(v,p+t),bit(p+t))/bit(t);
  return {e:e+t,r,odd:mod((um+vm)*powmod(inv2(m),t,m),m),precision:[p+t,p+t],t}
 }
 let sums=0,equal=0,unequal=0,minChecks=0,obsChecks=0,distinguish=0,carryChecks=0,highCarryChecks=0;
 let maxT=0;
 const oddMods=[1n,3n,5n,9n,15n];
 for(let x=1n;x<=128n;x++)for(let y=1n;y<=128n;y++){
  const [e,u]=split(x),[f,v]=split(y),[g,w]=split(x+y);
  for(const p of [2,3,5,8])for(const m of oddMods){
   const a=add(e,f,u,v,p,m);
   check(a.e===g&&a.r===w%bit(p)&&a.odd===w%m,"addition exact");sums++;
   if(e===f){
    equal++;const t=g-e;maxT=Math.max(maxT,t);check(a.t===t,"carry length");carryChecks++;
    const z=bit(p+t-1)*m;
    for(const [U,V] of [[u+z,v],[u,v+z]]){
     const b=add(e,f,U,V,p,m);
     check(prefix(U,p+t-1)===prefix(u,p+t-1)&&prefix(V,p+t-1)===prefix(v,p+t-1)&&U%m===u%m&&V%m===v%m,"same truncated input");
     check(b.e===g&&b.odd===a.odd&&b.r!==a.r,"necessary highest bit");minChecks++
    }
   }else{
    unequal++;const [E,F,U,V]=e<f?[e,f,u,v]:[f,e,v,u],d=F-E;
    let z=bit(p-1)*m,b=add(E,F,U+z,V,p,m);
    check(prefix(U+z,p-1)===prefix(U,p-1)&&b.e===a.e&&b.r!==a.r,"necessary low operand");minChecks++;
    if(p-d>=2){z=bit(p-d-1)*m;b=add(E,F,U,V+z,p,m);check(prefix(V+z,p-d-1)===prefix(V,p-d-1)&&b.e===a.e&&b.r!==a.r,"necessary high operand");minChecks++}
   }
  }
  for(const K of [2n,3n,4n,6n,8n,12n,16n,27n,32n,100n,256n]){
   const [s,m]=split(K),p=Math.max(2,s-g),a=add(e,f,u,v,p,m);
   const v2=powmod(2n,a.e,bit(s))*a.r%bit(s),vm=powmod(2n,a.e,m)*a.odd%m;
   check(v2===(x+y)%bit(s)&&vm===(x+y)%m&&sign(a.r)===sign(w),"phase/polarity observable");obsChecks++
  }
 }
 // Long carries, beyond machine word width.
 for(const t of [1,2,31,32,63,64,127,128,255,256,1024,4096]){
  const u=bit(t)-1n,v=1n;
  const a=add(0,0,u,v,8,15n);
  check(a.t===t&&a.e===t&&a.r===1n&&a.odd===1n,"long carry");highCarryChecks++
 }
 // Every pair is separated by an additive translation observing polarity alone.
 for(let x=1n;x<=128n;x++)for(let y=x+1n;y<=128n;y++){
  const [v,u]=split(y-x),h=sign(u)===1?3n:1n;
  let a=h*bit(v+2);while(a<x)a*=2n;const z=a-x;
  check(z>=0n&&sign(split(x+z)[1])!==sign(split(y+z)[1]),"additive separation");distinguish++
 }
 // Exact dyadic refinement of integer quotient and square root.
 const isqrt=n=>{let lo=0n,hi=n+1n;while(hi-lo>1n){const mid=(lo+hi)>>1n;if(mid*mid<=n)lo=mid;else hi=mid}return lo};
 const clamp=(x,S)=>x<0n?0n:x>S?S:x;
 let quotientChecks=0,sqrtChecks=0,frictionChecks=0,echoChecks=0,coherenceChecks=0,entangleChecks=0;
 for(let D=1n;D<=32n;D++)for(let N=0n;N<=128n;N++){
  let q=N/D,r=N%D;
  for(let j=1;j<=8;j++){const b=2n*r/D;q=2n*q+b;r=2n*r-b*D;check(b===0n||b===1n,"quotient digit");check(q===bit(j)*N/D&&r===bit(j)*N%D,"quotient refinement");quotientChecks++}
 }
 for(let N=0n;N<=1024n;N++){
  let q=isqrt(N),r=N-q*q;
  for(let j=1;j<=8;j++){const b=4n*r>=4n*q+1n?1n:0n;r=4n*r-b*(4n*q+1n);q=2n*q+b;check(q===isqrt(bit(2*j)*N)&&r===bit(2*j)*N-q*q,"sqrt refinement");sqrtChecks++}
 }
 for(const S of [1n,7n,16n,31n,1000n])for(let L=1n;L<=8n;L++)for(let len=0n;len<=2n*L;len++){
  for(const ra of [0n,S/2n,S])for(const rb of [0n,S/2n,S])for(let j=1;j<=5;j++){
   const n=bit(j),phi=S*len/(2n*L),F=clamp(ra+rb-phi,S),finePhi=n*S*len/(2n*L),F2=clamp(n*(ra+rb)-finePhi,n*S);
   const carry=n*(S*len%(2n*L))/(2n*L);
   check(finePhi===n*phi+carry&&F2===clamp(n*(ra+rb-phi)-carry,n*S)&&F2<=n*F&&n*F-F2<n,"friction refinement");frictionChecks++
  }
 }
 for(const S of [1n,7n,16n,31n,1000n])for(const ra of [0n,1n,S/2n,S])for(const rb of [0n,1n,S/2n,S]){
  for(const alpha of [0n,S/5n,S,11n*S/10n,6n*S/5n,2n*S])for(let j=1;j<=6;j++){
   const n=bit(j),N=ra*rb*alpha,D=S*S,q=N/D,r=N%D,E=clamp(q,S),E2=clamp(n*N/D,n*S);
   check(E2===clamp(n*q+n*r/D,n*S)&&E2>=n*E&&E2-n*E<n,"echo refinement");echoChecks++;
  }
  for(let j=1;j<=6;j++){const n=bit(j),P=ra*rb,Q=isqrt(P),Q2=isqrt(n*n*P);check(Q2>=n*Q&&Q2-n*Q<n,"entangle refinement");entangleChecks++}
 }
 for(let K=2n;K<=64n;K++)for(let d=0n;d<=K/2n;d++)for(const S of [1n,7n,31n,1000n])for(let j=1;j<=6;j++){
  const n=bit(j),q=2n*S*d/K,r=2n*S*d%K,C=S-q,C2=n*S-n*2n*S*d/K;
  check(C2===n*C-n*r/K&&C2<=n*C&&n*C-C2<n,"coherence refinement");coherenceChecks++
 }
 return {status:"PASS_EXACT",sums,equal,unequal,minChecks,obsChecks,distinguish,carryChecks,highCarryChecks,maxT,quotientChecks,sqrtChecks,frictionChecks,echoChecks,coherenceChecks,entangleChecks}
}
console.log(JSON.stringify(verify(),null,2));
