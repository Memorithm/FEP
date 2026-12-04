"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const decompose=x=>{let e=0;while(x%2n===0n){x/=2n;e++}return [e,x]};
 const sig=u=>u%4n===1n?1:-1;
 function independentSigma(x){
  let s=1;
  for(let p=2n;p*p<=x;p++)while(x%p===0n){if(p%4n===3n)s=-s;x/=p}
  if(x%4n===3n)s=-s;return s
 }
 const powmod=(x,e,m)=>{let a=1n%m;while(e){if(e%2===1)a=a*x%m;x=x*x%m;e=Math.floor(e/2)}return a};
 const code=(x,K)=>{const [e,u]=decompose(x);return {e,r:u%lcm(K,4n)}};
 const eq=(x,y)=>x.e===y.e&&x.r===y.r;
 let polarities=0,numberChecks=0,multiplyChecks=0,divideChecks=0,addChecks=0,obstructions=0,minModChecks=0,crtChecks=0,coherenceChecks=0,signatureWords=0,signatureScales=0,signaturePoints=0,minimalScaleChecks=0;
 for(let x=1n;x<=4096n;x++){check(sig(decompose(x)[1])===independentSigma(x),"factor polarity");polarities++}
 for(let K=2n;K<=80n;K++){
  const M=lcm(K,4n),[s,m]=decompose(K),mask=2n**BigInt(s);
  for(let x=1n;x<=256n;x++){
   const C=code(x,K),phase=powmod(2n,C.e,K)*C.r%K;
   check(phase===x%K&&sig(C.r)===sig(decompose(x)[1]),"number phase/polarity");numberChecks++;
   if(C.e){check(eq(code(x/2n,K),{e:C.e-1,r:C.r}),"dyadic division");divideChecks++}
   const [e,u]=decompose(x);
   const v2=x%mask,vm=x%m;
   check(v2===powmod(2n,e,mask)*(u%mask)%mask&&vm===powmod(2n,e,m)*(u%m)%m,"CRT residues");
   let rec=vm;while(rec%mask!==v2)rec+=m;
   check(rec===phase,"CRT reconstruction");crtChecks++;
   for(const y of [1n,2n,3n,4n,5n,7n,11n,16n,29n,63n]){
    const D=code(y,K),P={e:C.e+D.e,r:C.r*D.r%M};check(eq(P,code(x*y,K)),"multiply");multiplyChecks++;
    if(C.e!==D.e){const [A,B]=C.e<D.e?[C,D]:[D,C];check(eq(code(x+y,K),{e:A.e,r:(A.r+powmod(2n,B.e-A.e,M)*B.r)%M}),"unequal valuation add");addChecks++}
   }
  }
  const [v]=decompose(M),u=2n**BigInt(v+3)-1n,w=u+M;
  check(eq(code(u,K),code(w,K))&&!eq(code(u+1n,K),code(w+1n,K)),"finite addition obstruction");obstructions++;
  for(let d=1n;d<M;d++){
   const z=1n+(d%2n===0n?d:2n*d);
   check(z%d===1n%d&&z%2n===1n&&(z%K!==1n%K||sig(z)!==1),"minimal modulus");minModChecks++
  }
 }
 const md=(a,m)=>(a%m+m)%m,range=n=>Array.from({length:n},(_,i)=>i);
 function step(K,b,x){const d=md(b-x,K);return md(x+(d===0||2*d===K?0:2*d<K?1:-1),K)}
 function replay(K,w,n){let F=range(K*n);for(const b of w)for(let j=0;j<n;j++)F=F.map(x=>step(K*n,n*b,x));return F}
 function decode(K,n,F,x){
  const d=K%2===0?2:4,a=Math.floor(x/n),r=x%n;
  const t=r===0?0:K%2===0?1:2*r<n?1:2*r===n?2:3;
  const y=F[d*a+t],k=y%d,b=Math.floor(y/d);
  check(k===0||k===t,"residue invariant");return n*b+(k===0?0:r)
 }
 for(let K=3;K<=8;K++){
  const w=[];
  function audit(L){if(w.length<L){for(let b=0;b<K;b++){w.push(b);audit(L);w.pop()}return}
   const d=K%2===0?2:4,F=replay(K,w,d);signatureWords++;
   for(let n=1;n<=8;n++){
    const G=replay(K,w,n);signatureScales++;
    for(let x=0;x<K*n;x++){check(decode(K,n,F,x)===G[x],"dyadic signature");signaturePoints++}
   }
  }
  for(let L=0;L<=3;L++)audit(L)
 }
 const scaleExamples=[];
 for(let K=3;K<=101;K++){
  const s=K%2===0?1:2,t=2*s,ell=Math.floor((K-1)/2),w=Array(ell).fill(0),v=w.concat(0),A=replay(K,w,s),B=replay(K,v,s),C=replay(K,w,t),D=replay(K,v,t);
  check(A.every((x,j)=>x===B[j]),"same smaller scale");
  const x=C.findIndex((y,j)=>y!==D[j]);check(x>=0,"different larger scale");minimalScaleChecks++;
  if(K<=9)scaleExamples.push({K,ell,equalScale:s,distinctScale:t,input:x,outputs:[C[x],D[x]]});
 }
 // Normalized coherence at fixed S is invariant under dyadic embeddings.
 for(let K=2;K<=32;K++)for(let d=0;d<K;d++)for(const n of [2,4,8,16]){
  const dist=Math.min(d,K-d),dist2=Math.min(n*d,n*K-n*d);
  const c=1000-Math.floor(2000*dist/K),c2=1000-Math.floor(2000*dist2/(n*K));
  check(c===c2,"coherence scale");coherenceChecks++
 }
 return {status:"PASS_EXACT",polarities,numberChecks,multiplyChecks,divideChecks,addChecks,obstructions,minModChecks,crtChecks,coherenceChecks,signatureWords,signatureScales,signaturePoints,minimalScaleChecks,scaleExamples}
}
console.log(JSON.stringify(verify(),null,2));
