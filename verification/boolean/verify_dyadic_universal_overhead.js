"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const mod=(a,b)=>(a%b+b)%b;
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const pop=a=>a.reduce((s,x)=>s+x,0);
 const cube=r=>Array.from({length:2**r},(_,i)=>Array.from({length:r},(_,j)=>(i>>j)&1));
 function signed(a,q){const u=mod(a,q);return 2n*u>q?u-q:u}
 const abs=a=>a<0n?-a:a;
 const sum=a=>a.reduce((s,x)=>s+x,0n);
 const ceilLog=n=>{let b=0,k=1;while(k<n){k*=2;b++}return b};
 let patterns=0,scales=0,doublingChecks=0,periodicChecks=0,finiteChecks=0,profileChecks=0,bitChecks=0,sharpChecks=0,blockCases=0,blockProfiles=0,blockChecks=0,smallerSpectra=0,smallerProfiles=0,hadamardChecks=0,detChecks=0;
 function choose(N,q,period=true){
  check(q>0n&&q%2n===1n,"odd denominator");
  const s=N.filter(x=>x%q!==0n).length,L=Math.floor(s/2)+1;
  let a=N.map(x=>signed(x,q)),min=null,best=null,prev=null;
  for(let j=0;j<L;j++){
   const D=sum(a.map(abs));scales++;
   if(prev!==null){check(2n*prev+D<=BigInt(s)*q,"doubling inequality");doublingChecks++}
   if(min===null||D<min){min=D;best={j,a:a.slice(),D,s}}
   prev=D;a=a.map(x=>signed(2n*x,q))
  }
  check(best.D<BigInt(Math.floor(s/3)+1)*q,"bounded search width");
  finiteChecks++;
  if(period){
   let a=N.map(x=>signed(x,q)),start=a.join(","),total=0n,t=0,allThirds=true;
   do {
    const d=sum(a.map(abs));total+=d;t++;
    if(a.some(x=>x!==0n&&3n*abs(x)!==q))allThirds=false;
    a=a.map(x=>signed(2n*x,q))
   }while(a.join(",")!==start);
   check(3n*total<=BigInt(s*t)*q,"period mean");
   check((3n*total===BigInt(s*t)*q)===allThirds,"period equality criterion");
   periodicChecks++;
  }
  return best
 }
 function audit(N,q,all,period=true){
  const best=choose(N,q,period),{j,a,D,s}=best,M=1n<<BigInt(j);
  const W=N.map((n,i)=>(M*n-a[i])/q);
  check(W.every((w,i)=>w*q+a[i]===M*N[i]),"rounding identity");
  let lo=0n,hi=0n;const P=[];
  for(const x of all){
   const v=sum(N.map((n,i)=>n*BigInt(x[i])));
   if(v%q!==0n)continue;
   const z=sum(a.map((n,i)=>n*BigInt(x[i])));
   check(z%q===0n,"integer correction");
   const H=z/q;if(H<lo)lo=H;if(H>hi)hi=H;
   P.push({x,v:v/q,H});profileChecks++;
  }
  check((hi-lo)*q<=D&&hi-lo<=BigInt(Math.floor(s/3)),"integer span");
  const b=ceilLog(Number(hi-lo)+1);
  check(b<=ceilLog(Math.floor(s/3)+1),"extra term bound");
  for(const {x,v,H} of P){
   let correction=lo;const h=H-lo;
   for(let i=0;i<b;i++)if(h&(1n<<BigInt(i)))correction+=1n<<BigInt(i);
   check(correction===H,"binary correction");
   check(sum(W.map((w,i)=>w*BigInt(x[i])))+correction===M*v,"dyadic reconstruction");bitChecks++;
  }
  return {s,j,lo:String(lo),hi:String(hi),bits:b,profiles:P.length}
 }
 // Exhaust all residue multisets up to five coordinates, q odd <=11.
 // Signed and permuted coordinates are covered by the analytic theorem;
 // a separate signed test set below exercises the arithmetic explicitly.
 for(const q0 of [1,3,5,7,9,11]){
  const q=BigInt(q0);
  for(let r=1;r<=5;r++){
   const P=cube(r),N=[];
   function gen(start){
    if(N.length===r){patterns++;audit(N,q,P);return}
    for(let i=start;i<q0;i++){N.push(BigInt(i));gen(i);N.pop()}
   }gen(0)
  }
 }
 let seed=923;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 for(const q of [3n,5n,7n,9n,15n,21n,25n,31n,45n,63n,105n,315n,65537n]){
  for(let r=1;r<=10;r++){
   const N=Array.from({length:r},()=>BigInt(rng()%1000001)-500000n);
   patterns++;audit(N,q,cube(r),q<1000n)
  }
 }
 const sharp=[];
 for(let r=1;r<=15;r++){
  const q=3n,N=Array(r).fill(1n),P=cube(r),a=audit(N,q,P);
  check(Number(a.hi)-Number(a.lo)===Math.floor(r/3)&&a.bits===ceilLog(Math.floor(r/3)+1),"sharp rounding span");sharpChecks++;
  sharp.push({r,...a})
 }
 // Disjoint connected components of the prime-sharing graph.
 // Use a common odd denominator q, with individually reduced denominators.
 function blocks(N,q){
  const den=N.map(x=>q/gcd(x,q)),seen=Array(N.length).fill(false),out=[];
  for(let i=0;i<N.length;i++)if(!seen[i]){
   const g=[i];seen[i]=true;
   for(let j=0;j<g.length;j++)for(let k=0;k<N.length;k++)if(!seen[k]&&gcd(den[g[j]],den[k])>1n){seen[k]=true;g.push(k)}
   out.push({indices:g,den:g.reduce((a,j)=>lcm(a,den[j]),1n)})
  }return out
 }
 const blockExamples=[];
 const inputs=[
  {q:105n,N:[35n,35n,35n,21n,21n,21n,21n,21n,15n,15n]},
  {q:315n,N:[105n,-105n,70n,63n,126n,45n,90n,315n]},
  {q:105n,N:[35n,21n,7n,15n,5n,3n,1n,105n]},
  {q:385n,N:[77n,154n,-77n,55n,110n,35n,70n,385n]},
  {q:1n,N:[2n,-3n,7n]},
 ];
 for(let i=0;i<60;i++){
  const q=[105n,315n,385n,1155n][i%4];
  const d=[1n,3n,5n,7n,9n,11n,15n,21n,35n,55n,77n,105n].filter(x=>q%x===0n);
  inputs.push({q,N:Array.from({length:8},()=>q/d[rng()%d.length]*(BigInt(rng()%31)-15n))})
 }
 for(const {q,N} of inputs){
  const G=blocks(N,q);blockCases++;
  for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){check(gcd(G[i].den,G[j].den)===1n,"coprime components");blockChecks++}
  let count=0;
  for(const a of cube(N.length)){
   const v=sum(N.map((n,i)=>n*BigInt(a[i])));
   if(v%q!==0n)continue;
   let t=0n;
   for(const g of G){
    const z=sum(g.indices.map(i=>N[i]*BigInt(a[i])));
    check(z%q===0n,"component integer");t+=z/q;blockChecks++
   }
   check(t===v/q,"block reconstruction");blockProfiles++;count++
  }
  if(blockExamples.length<5)blockExamples.push({q:String(q),componentSizes:G.map(g=>g.indices.length),componentDenominators:G.map(g=>String(g.den)),integerProfiles:count})
 }
 // Improved base in DYAD-08: relation coefficient is itself a
 // binary determinant of size k+1, not a sum of factorial bounds.
 function strictUpper(n){
  let b=1n;const L=BigInt(n+1)**BigInt(n+1),D=4n**BigInt(n);
  while(b*b*D<=L)b++;
  check((b-1n)*(b-1n)*D<=L&&b*b*D>L,"strict Hadamard bound");hadamardChecks++;return b
 }
 function det(A){
  if(A.length===0)return 1n;
  let z=0n;for(let j=0;j<A.length;j++)if(A[0][j])z+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(a=>a.filter((_,k)=>k!==j)));return z
 }
 for(let k=1;k<=5;k++){
  const U=strictUpper(k+1);
  for(let c=0;c<80;c++){
   const A=Array.from({length:k+1},()=>Array.from({length:k+1},()=>BigInt((rng()>>>16)&1)));
   const z=det(A);
   const v=A.reduce((s,row,i)=>s+(i%2===k%2?1n:-1n)*row[k]*det(A.filter((_,j)=>i!==j).map(r=>r.slice(0,k))),0n);
   check(z===v&&abs(z)<U,"augmented determinant identity");detChecks++
  }
 }
 const bases=[];
 for(let r=7;r<=11;r++){
  let U=0n;for(let k=1;k<=r+1;k++){const a=strictUpper(k);if(a>U)U=a}
  let B=U;while(B%3n!==1n)B++;
  let old=1n;for(let i=2;i<=r+1;i++)old*=BigInt(i);old++;
  check(B>=U&&B<old,"smaller base");
  const N=Array.from({length:r},(_,i)=>B**BigInt(i)),V=new Set();let max=0n;
  for(const a of cube(r)){
   const h=pop(a);if(h%3!==0)continue;
   const z=sum(N.map((n,i)=>n*BigInt(a[i])));
   check(z%3n===0n,"integral spectrum");const v=z/3n;
   check(!V.has(String(v)),"injective spectrum");V.add(String(v));
   const u=BigInt(h/3)+sum(N.slice(1).map((n,i)=>(n-1n)/3n*BigInt(a[i+1])));
   check(u===v,"integer witness");if(v>max)max=v;smallerProfiles++
  }
  smallerSpectra++;
  bases.push({r,base:String(B),oldBase:String(old),strictDeterminantUpper:String(U),profiles:V.size,maxValue:String(max)})
 }
 return {status:"PASS_EXACT",patterns,scales,doublingChecks,periodicChecks,finiteChecks,profileChecks,bitChecks,sharpChecks,blockCases,blockProfiles,blockChecks,smallerSpectra,smallerProfiles,hadamardChecks,detChecks,sharp,blockExamples,bases}
}
console.log(JSON.stringify(verify(),null,2));
