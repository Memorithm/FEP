"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m,bit=k=>1n<<BigInt(k);
 const floor=(a,b)=>{check(b>0n,"denominator");return (a<0n&&a%b!==0n)?a/b-1n:a/b};
 const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
 const norm=(a,b)=>{check(b>0n,"denominator");let g=gcd(a,b);return[a/g,b/g]};
 const plus=(x,y)=>norm(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
 const mul=(x,y)=>norm(x[0]*y[0],x[1]*y[1]);
 const neg=x=>[-x[0],x[1]];
 const clamp=([a,b])=>a<0n?[0n,1n]:a>b?[1n,1n]:[a,b];
 const root=n=>{let lo=0n,hi=n+1n;while(hi-lo>1n){const m=(lo+hi)>>1n;if(m*m<=n)lo=m;else hi=m}return lo};
 const eq=(x,y)=>x[0]*y[1]===y[0]*x[1];
 const isPow2=n=>n>0n&&(n&(n-1n))===0n;
 let words=0,assignments=0,carryChecks=0,bitChecks=0,minPrecisionChecks=0,anfChecks=0,products=0,pointwiseChecks=0,rootChecks=0,bracketChecks=0,refinementChecks=0,nonDyadic=0,fullAdderChecks=0;
 // Boolean masks over a finite domain. Each mask is one Boolean function,
 // not an assumption of independent inputs.
 const d=4,N=1<<d,U=(1n<<BigInt(N))-1n;
 const get=(m,x)=>(m>>BigInt(x))&1n;
 const masks=[...Array(d)].map((_,j)=>{let r=0n;for(let x=0;x<N;x++)if(x&(1<<j))r|=1n<<BigInt(x);return r});
 const [x,y,z,t]=masks;
 const fs=[U,x,y,z,t,x&y,x^z,(x|t)&(U^y),U^(z&t)];
 function fullAdder(a,b,c){return[a^b^c,(a&b)|(a&c)|(b&c)]}
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++){
  const [s,r]=fullAdder(BigInt(a),BigInt(b),BigInt(c));check(s+2n*r===BigInt(a+b+c),"Boolean full adder");fullAdderChecks++
 }
 function ripple(A,B){
  let c=0n;const R=[];
  for(let k=0;k<A.length;k++){const [s,r]=fullAdder(A[k],B[k],c);R.push(s);c=r}
  return R;
 }
 function signedBits(terms,B){
  let R=Array(B).fill(0n);
  for(const [w,f] of terms){const n=mod(w,bit(B));R=ripple(R,Array.from({length:B},(_,k)=>(n&bit(k))?f:0n))}
  return R;
 }
 function decode(R,i){let v=0n;for(let k=0;k<R.length;k++)v+=get(R[k],i)*bit(k)*(k===R.length-1?-1n:1n);return v}
 function direct(terms,i){return terms.reduce((a,[w,f])=>a+w*get(f,i),0n)}
 function anf(f){
  let a=Array.from({length:N},(_,i)=>Number(get(f,i)));
  for(let k=0;k<d;k++)for(let i=0;i<N;i++)if(i&(1<<k))a[i]^=a[i^(1<<k)];
  for(let i=0;i<N;i++){let b=0;for(let j=i;;j=(j-1)&i){b^=a[j];if(j===0)break}check(b===Number(get(f,i)),"ANF inverse");anfChecks++}
  return a;
 }
 function audit(terms,p){
  let bound=terms.reduce((a,[w])=>a+(w<0n?-w:w),0n),B=2;while(bit(B-1)<=bound)B++;
  let R=signedBits(terms,B),all=Array.from({length:N},(_,i)=>direct(terms,i));
  words++;
  for(let i=0;i<N;i++){
   let Q=0n,H=0n;
   // Signed digit carry recurrence, from coefficient magnitudes.
   for(let k=0;k<B;k++){
    let c=0n;for(const [w,f] of terms){const a=w<0n?-w:w;if(a&bit(k))c+=(w<0n?-1n:1n)*get(f,i)}
    const s=Q+c,b=mod(s,2n);Q=floor(s,2n);H+=b*bit(k);
    check(b===get(R[k],i),"carry/ripple parity");carryChecks++
   }
   check(H+bit(B)*Q===all[i]&&(Q===0n||Q===-1n),"signed carry terminal");assignments++;
   check(decode(R,i)===all[i],"canonical signed bit planes");bitChecks++;
  }
  for(const f of R)anf(f);
  let pmin=p;
  while(pmin>0&&all.every(v=>v%bit(p-pmin+1)===0n))pmin--;
  const denom=bit(p),step=bit(p-pmin);
  check(all.every(v=>v%step===0n),"precision sufficient");
  if(pmin>0)check(all.some(v=>v%(2n*step)!==0n),"precision minimal");
  minPrecisionChecks++;
  return {R,all,p,B}
 }
 const cases=[];
 for(const a of [-7n,-3n,-1n,0n,1n,3n,7n])for(const b of [-5n,-1n,0n,1n,5n])for(const c of [-3n,0n,2n]){
  const terms=[[a,fs[1]],[b,fs[2]],[c,fs[5]],[3n,fs[7]],[-2n,fs[8]]];
  cases.push({terms,p:3,...audit(terms,3)})
 }
 // Integer multilinear Moebius and Walsh transforms, on the same
 // Boolean domain as the bit-plane ANFs (but with different arithmetic).
 let mobiusChecks=0,walshChecks=0,partitionChecks=0,partitionObstructions=0;
 for(const A of cases){
  let a=A.all.slice();
  for(let k=0;k<d;k++)for(let i=0;i<N;i++)if(i&(1<<k))a[i]-=a[i^(1<<k)];
  let H=A.all.slice();
  for(let k=0;k<d;k++)for(let i=0;i<N;i++)if(!(i&(1<<k))){let j=i|(1<<k),v=H[i],w=H[j];H[i]=v+w;H[j]=v-w}
  for(let i=0;i<N;i++){
   let v=0n;for(let j=i;;j=(j-1)&i){v+=a[j];if(j===0)break}
   check(v===A.all[i],"integer Moebius inverse");mobiusChecks++;
   let z=0n;for(let j=0;j<N;j++){let s=1n;for(let k=0;k<d;k++)if((i&j)&(1<<k))s=-s;z+=s*H[j]}
   check(z===BigInt(N)*A.all[i],"Walsh inverse");walshChecks++;
  }
 }
 // The generated algebra is exactly the functions constant on the
 // joint fibres of the chosen Boolean features.
 for(const features of [[x&y,x^z], [x|y,z&t,x^z], [x,y,z,t], [0n,U]]){
  const n=1<<features.length,atoms=Array(n).fill(0n);
  for(let s=0;s<n;s++){let a=U;for(let j=0;j<features.length;j++)a&=(s&(1<<j))?features[j]:(U^features[j]);atoms[s]=a}
  let union=0n;for(const a of atoms){check((union&a)===0n,"disjoint atoms");union|=a}check(union===U,"partition");
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   const same=features.every(f=>get(f,i)===get(f,j)),a=atoms.findIndex(f=>get(f,i)),b=atoms.findIndex(f=>get(f,j));
   check(same===(a===b),"joint fibre equivalence");partitionChecks++;
   if(same&&i!==j){check(a===b,"cannot separate through generated algebra");partitionObstructions++}
  }
  const weights=atoms.map((_,j)=>BigInt(3*j-7)),terms=atoms.map((f,j)=>[weights[j],f]),R=signedBits(terms,8);
  for(let i=0;i<N;i++){const j=atoms.findIndex(f=>get(f,i));check(decode(R,i)===weights[j],"arbitrary fibre values");partitionChecks++}
 }
 // Product of weighted functions uses only conjunctions and coefficient products.
 for(let i=0;i<cases.length;i++)for(const j of [0,17,53,104]){
  const A=cases[i],B=cases[j],terms=A.terms.flatMap(([a,f])=>B.terms.map(([b,g])=>[a*b,f&g]));
  const r=audit(terms,A.p+B.p);
  for(let k=0;k<N;k++){check(r.all[k]===A.all[k]*B.all[k],"AND product");products++}
 }
 // Closure under pointwise comparisons, clamp and quantization.
 // Model continuous F/E/J/C on normalized dyadic Boolean-valued inputs.
 const input=Array.from({length:17},(_,i)=>[BigInt(i),16n]);
 for(const a of input)for(const b of input){
  for(const f of [[0n,1n],[1n,4n],[1n,3n],[3n,4n]]){
   const F=clamp(plus(plus(a,b),neg(f))),C=clamp(plus([1n,1n],neg(f)));
   for(const A of [[0n,1n],[1n,1n],[5n,4n],[6n,5n]]){
    const E=clamp(mul(mul(a,b),A)),P=mul(a,b);
    for(let p=0;p<=8;p++){
     const M=bit(p),vals=[F,E,C],q=[];
     for(const v of vals){const l=floor(M*v[0],v[1]),r=M*v[0]%v[1],u=l+(r===0n?0n:1n);check(l*v[1]<=M*v[0]&&M*v[0]<=u*v[1]&&u-l<=1n,"rational dyadic bracket");q.push(l);bracketChecks++}
     const L=root(M*M*P[0]/P[1]),H=L+(L*L*P[1]===M*M*P[0]?0n:1n);
     check(L*L*P[1]<=M*M*P[0]&&M*M*P[0]<=H*H*P[1]&&H-L<=1n,"root bracket");rootChecks++;
     const next=root(4n*M*M*P[0]/P[1]);check(next===2n*L||next===2n*L+1n,"root bit refinement");refinementChecks++;
     for(const v of vals){const j=floor(2n*M*v[0],v[1]),k=floor(M*v[0],v[1]);check(j===2n*k||j===2n*k+1n,"rational bit refinement");refinementChecks++}
     if(p===8){
      const R=norm(P[0],P[1]),s=root(R[0]),t=root(R[1]),dyadic=isPow2(R[1])&&s*s===R[0]&&t*t===R[1];
      check(dyadic===(L===H),"dyadic square root criterion");pointwiseChecks++;
      for(const v of vals){const V=norm(v[0],v[1]);if(!isPow2(V[1])){check(M*V[0]%V[1]!==0n,"odd denominator obstruction");nonDyadic++}}
     }
    }
   }
  }
 }
 // Whole-function Boolean bit-plane refinement; predicates at each
 // resolution depend on all source Boolean functions (including overlaps).
 const layers=[];
 for(let p=0;p<=8;p++){
  const M=bit(p),L=[],H=[];
  for(let i=0;i<N;i++){
   const a=get(x,i)+2n*get(y,i)+4n*get(z,i),b=1n+get(t,i);
   // sqrt((a/8)*(b/2)) = sqrt(a*b/16).
   const Q=root(M*M*a*b/16n),exact=Q*Q*16n===M*M*a*b;L.push(Q);H.push(Q+(exact?0n:1n));
  }
  let R=Array(p+1).fill(0n);for(let i=0;i<N;i++)for(let k=0;k<R.length;k++)if(L[i]&bit(k))R[k]|=bit(i);
  for(let i=0;i<N;i++){let v=0n;for(let k=0;k<R.length;k++)v+=bit(k)*get(R[k],i);check(v===L[i],"Boolean planes of refined root");bitChecks++}
  if(p){const prev=layers.at(-1);for(let i=0;i<N;i++){check(L[i]>=2n*BigInt(prev.lower[i])&&H[i]<=2n*BigInt(prev.upper[i]),"nested pointwise root");refinementChecks++}}
  layers.push({p,lower:L.map(String),upper:H.map(String),planes:R.map(String)})
 }
 return{status:"PASS_EXACT",words,assignments,carryChecks,bitChecks,minPrecisionChecks,anfChecks,products,pointwiseChecks,rootChecks,bracketChecks,refinementChecks,nonDyadic,fullAdderChecks,mobiusChecks,walshChecks,partitionChecks,partitionObstructions,layers}
}
console.log(JSON.stringify(verify(),null,2));
