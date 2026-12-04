"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const abs=x=>x<0n?-x:x;
 const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
 const odd=x=>{x=abs(x);if(!x)return 0n;while(x%2n===0n)x/=2n;return x};
 const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n));
 const mv=(A,b)=>A.map(r=>r.reduce((s,x,j)=>s+x*b[j],0n));
 const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)));
 const eq=(A,B)=>A.length===B.length&&A.every((r,i)=>r.length===B[i].length&&r.every((x,j)=>x===B[i][j]));
 let swaps=0,additions=0,divisions=0,diagonalChecks=0,solutionChecks=0,obstructionChecks=0,systems=0,realOnly=0,inconsistent=0,solvable=0;
 function solve(A,b){
  const m=A.length,n=A[0].length,B=A.map(r=>r.slice()),U=eye(m),V=eye(n);
  function sr(i,j){if(i===j)return;[B[i],B[j]]=[B[j],B[i]];[U[i],U[j]]=[U[j],U[i]];swaps++}
  function sc(i,j){if(i===j)return;for(const T of [B,V])for(const r of T)[r[i],r[j]]=[r[j],r[i]];swaps++}
  function ar(i,j,q){if(!q)return;for(const T of [B,U])for(let k=0;k<T[i].length;k++)T[i][k]+=q*T[j][k];additions++}
  function ac(i,j,q){if(!q)return;for(const T of [B,V])for(const r of T)r[i]+=q*r[j];additions++}
  let rank=0;
  for(let k=0;k<Math.min(m,n);k++){
   let p=null;
   for(let i=k;i<m&&!p;i++)for(let j=k;j<n;j++)if(B[i][j]){p=[i,j];break}
   if(!p)break;
   sr(k,p[0]);sc(k,p[1]);
   while(true){
    let restart=false;
    for(let i=k+1;i<m;i++)if(B[i][k]){const before=abs(B[k][k]);ar(i,k,-B[i][k]/B[k][k]);divisions++;if(B[i][k]){sr(i,k);check(abs(B[k][k])<before,"decrease row");restart=true;break}}
    if(restart)continue;
    for(let j=k+1;j<n;j++)if(B[k][j]){const before=abs(B[k][k]);ac(j,k,-B[k][j]/B[k][k]);divisions++;if(B[k][j]){sc(j,k);check(abs(B[k][k])<before,"decrease col");restart=true;break}}
    if(!restart)break;
   }
   rank++;
  }
  check(eq(mm(mm(U,A),V),B)&&B.every((r,i)=>r.every((x,j)=>i===j&&i<rank?x!==0n:x===0n)),"diagonal certificate");diagonalChecks++;
  const c=mv(U,b);
  // A zero row has priority: it rules out even a real solution.
  for(let i=rank;i<m;i++)if(c[i]){
   const lambda=U[i],la=mm([lambda],A)[0];
   check(la.every(x=>x===0n)&&c[i]!==0n,"real obstruction");obstructionChecks++;inconsistent++;systems++;
   return{kind:"inconsistent",rank,lambda}
  }
  let p=0;const ys=Array(n).fill(0n),exps=Array(n).fill(0);
  for(let i=0;i<rank;i++){
   const d=B[i][i],o=odd(d);
   if(c[i]%o!==0n){
    const lambda=U[i],la=mm([lambda],A)[0];
    check(o>1n&&la.every(x=>x%o===0n)&&c[i]%o!==0n,"odd obstruction");obstructionChecks++;realOnly++;systems++;
    return{kind:"real-only",rank,lambda,modulus:o}
   }
   let den=abs(d)/o,e=0;while(den>1n){den/=2n;e++}
   ys[i]=c[i]/o*(d<0n?-1n:1n);exps[i]=e;p=Math.max(p,e)
  }
  const w=mv(V,ys.map((x,j)=>x<<BigInt(p-exps[j])));
  const z=mv(A,w);
  check(z.every((x,i)=>x===(b[i]<<BigInt(p))),"solution certificate");solutionChecks++;solvable++;systems++;
  let q=p;while(q>0&&w.every(x=>x%2n===0n)){for(let i=0;i<n;i++)w[i]/=2n;q--}
  return{kind:"dyadic",rank,numerators:w,exponent:q}
 }
 function choose(n,k){const out=[];function go(a,s){if(a.length===k){out.push(a);return}for(let i=s;i<=n-k+a.length;i++)go([...a,i],i+1)}go([],0);return out}
 function det(A){if(A.length===0)return 1n;if(A.length===1)return A[0][0];let s=0n;for(let j=0;j<A.length;j++)if(A[0][j])s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return s}
 function divs(A){
  for(let k=Math.min(A.length,A[0].length);k>=1;k--){let g=0n;
   for(const I of choose(A.length,k))for(const J of choose(A[0].length,k)){g=gcd(g,det(I.map(i=>J.map(j=>A[i][j]))));if(g===1n)return{rank:k,g}}
   if(g)return{rank:k,g}
  }return{rank:0,g:1n}
 }
 function oracle(A,b){
  const a=divs(A),c=divs(A.map((r,i)=>[...r,b[i]]));
  return a.rank!==c.rank?"inconsistent":odd(a.g)!==odd(c.g)?"real-only":"dyadic"
 }
 const binary=(m,n,mask)=>Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>BigInt((mask>>(i*n+j))&1)));
 let oracleChecks=0,detChecks=0,cramerChecks=0;
 for(const [m,n] of [[3,4],[4,3]]){
  for(let mask=0;mask<2**(m*n);mask++){
   const A=binary(m,n,mask),b=Array.from({length:m},(_,i)=>BigInt(i*i-2));
   const a=solve(A,b);check(a.kind===oracle(A,b),"maximal minors oracle");oracleChecks++;
   if(mask%31===0){const c=mv(A,Array.from({length:n},(_,i)=>BigInt(i-2)));check(solve(A,c).kind==="dyadic","constructed rhs");oracleChecks++}
  }
 }
 const detHist={};let oddMinorCases=0;
 for(let mask=0;mask<65536;mask++){
  const A=binary(4,4,mask),D=det(A);check(abs(D)<=3n,"4x4 det bound");detChecks++;
  detHist[D.toString()]=(detHist[D.toString()]||0)+1;
  if(D===0n|| (abs(D)!==3n&&mask%31!==0))continue;
  const b=[1n,2n,4n,8n],w=Array.from({length:4},(_,j)=>det(A.map((r,i)=>r.map((v,k)=>k===j?b[i]:v))));
  const expected=w.every(x=>x%odd(D)===0n)?"dyadic":"real-only";
  const a=solve(A,b);check(a.kind===expected,"Cramer oracle");cramerChecks++;
  if(abs(D)===3n)oddMinorCases++;
 }
 let rng=42;function next(){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng}
 for(let i=0;i<160;i++){
  const m=1+next()%6,n=1+next()%7,A=Array.from({length:m},()=>Array.from({length:n},()=>BigInt(next()%11-5))),b=Array.from({length:m},()=>BigInt(next()%15-7));
  check(solve(A,b).kind===oracle(A,b),"signed rectangular oracle");oracleChecks++;
  const c=mv(A,Array.from({length:n},()=>BigInt(next()%17-8)));check(solve(A,c).kind==="dyadic","signed constructed");oracleChecks++;
 }
 const A=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?0n:1n)),b=[1n,1n,1n,1n];
 const failure=solve(A,b);
 check(failure.kind==="real-only"&&failure.modulus===3n,"dictionary separation");
 const explicit={matrix:A.map(r=>r.map(String)),rhs:b.map(String),realWeights:["1/3","1/3","1/3","1/3"],lambda:failure.lambda.map(String),oddModulus:String(failure.modulus)};
 // Residue classes of non-dyadic full-rank real representations in 4 terms.
 let residues=0,fullAffineRank=0,maxFullRankProfiles=0;
 for(let code=1;code<81;code++)for(let c=0;c<3;c++){
  const r=Array.from({length:4},(_,i)=>Math.floor(code/3**i)%3),P=[];
  for(let k=0;k<16;k++){const x=Array.from({length:4},(_,j)=>BigInt((k>>j)&1));if(x.reduce((s,v,j)=>s+Number(v)*r[j],0)%3===c)P.push(x)}
  const rank=P.length>0?divs(P.map(x=>[1n,...x])).rank-1:-1;residues++;
  if(rank===4){fullAffineRank++;maxFullRankProfiles=Math.max(maxFullRankProfiles,P.length);check(P.length<=5,"four-dimensional residue obstruction")}
 }
 check(maxFullRankProfiles===5,"attained bound");
 return {status:"PASS_EXACT",systems,solvable,realOnly,inconsistent,swaps,additions,divisions,diagonalChecks,solutionChecks,obstructionChecks,oracleChecks,detChecks,cramerChecks,oddMinorCases,detHist,residues,fullAffineRank,maxFullRankProfiles,explicit}
}
console.log(JSON.stringify(verify(),null,2));
