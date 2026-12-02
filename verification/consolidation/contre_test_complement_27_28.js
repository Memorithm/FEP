'use strict';
function audit(){
 const assert=(x,s)=>{if(!x)throw Error(s)},range=n=>Array.from({length:n},(_,i)=>i),tab=m=>range(m).map(a=>range(m).map(b=>{let d=(b-a+m)%m;return (a+Math.sign(m-2*d)*(d!==0)+m)%m})),C={quotientPairs:0,symmetriserOrbits:0,symmetriserTensors:0,leftKernelRanks:0,leftKernelWitnesses:0,idealProducts:0,tableEntries:0};
 const t=tab(4),E=[0,1,0,2],O=[1,0,2,0],pe=[0,1,1],po=[1,0,0];
 const q=(a,b)=>a===0?b:b===0?0:a;
 const images=range(4).map(i=>[E[i],O[i]]);
 assert(new Set(images.map(String)).size===4,"injectivity");
 assert(range(3).flatMap(a=>range(3).filter(b=>pe[a]===po[b]).map(b=>[a,b])).every(x=>images.some(v=>String(v)===String(x))),"fiber product surjective");
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  assert(E[t[a][b]]===q(E[a],E[b])&&O[t[a][b]]===q(O[a],O[b]),"quotient product");C.quotientPairs++;
 }
 const choose=(n,k)=>{if(k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)};
 // Actual tensor orbit sums mod 2, by direct permutations, on bounded domains.
 function perm(a,cb){if(a.length===0){cb([]);return}for(let i=0;i<a.length;i++)perm(a.slice(0,i).concat(a.slice(i+1)),b=>cb([a[i],...b]))}
 for(let m=1;m<=6;m++)for(let n=1;n<=5;n++){
  let rank=0,seen=new Set();const all=m**n;
  for(let i=0;i<all;i++){let x=i,w=[];for(let j=0;j<n;j++){w.push(x%m);x=Math.floor(x/m)}let k=w.slice().sort((a,b)=>a-b).join(",");if(seen.has(k))continue;seen.add(k);
   const v=new Set();perm(w,u=>{const s=u.join(",");if(v.has(s))v.delete(s);else v.add(s)});
   assert(v.size===(new Set(w).size===n?Array.from({length:n},(_,j)=>j+1).reduce((a,b)=>a*b,1):0),"orbit");
   if(v.size){rank++;if(n>=2){const z=new Set();for(const s of v)perm(s.split(",").map(Number),u=>{let k=u.join(",");if(z.has(k))z.delete(k);else z.add(k)});assert(z.size===0,"N^2")}}
   C.symmetriserOrbits++;C.symmetriserTensors+=v.size;
  }
  assert(rank===choose(m,n),"N rank");
 }
 const mod=(a,p)=>(a%p+p)%p;
 function rank(A,p,n){let B=A.map(a=>a.map(x=>mod(x,p))),r=0;for(let j=0;j<n;j++){let i=B.findIndex((a,k)=>k>=r&&a[j]);if(i<0)continue;[B[i],B[r]]=[B[r],B[i]];let u=1;while(mod(u*B[r][j],p)!==1)u++;B[r]=B[r].map(x=>mod(x*u,p));for(let k=r+1;k<B.length;k++)if(B[k][j]){let c=B[k][j];B[k]=B[k].map((x,l)=>mod(x-c*B[r][l],p))}r++}return r}
 for(let m=5;m<=32;m++)for(const p of [2,3,5,7]){
  let f=tab(m),A=[];for(let a=0;a<m;a++)for(let y of [a,(a+1)%m,(a+m-1)%m])A.push(range(m).map(b=>Number(f[a][b]===y)));
  assert(m-rank(A,p,m)===Number(m%4===2),"common left kernel");C.leftKernelRanks++;
  if(m%4===2){let h=range(m).map(i=>i%2?-1:1);for(const row of A){assert(mod(row.reduce((s,v,i)=>s+v*h[i],0),p)===0,"alternating witness");C.leftKernelWitnesses++}}
 }
 const base=[[1,0,0,0],[-1,1,0,0],[-1,0,1,0],[0,-1,0,1]];
 const mul=(a,b)=>{let r=[0,0,0,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++)r[t[i][j]]+=a[i]*b[j];return r};
 const neg=a=>a.map(x=>-x),z=[0,0,0,0],[T,W,U,V]=base;
 const expected=[[T,W,z,V],[z,z,U,neg(V)],[U,neg(U),z,z],[z,V,z,z]];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){assert(String(mul(base[i],base[j]))===String(expected[i][j]),"integral table");C.tableEntries++}
 for(const p of [2,3,5,7])for(const [A,B,dim] of [[base.slice(1),base.slice(1),2],[base.slice(1),base.slice(2),2],[base.slice(2),base.slice(1),2],[base.slice(2),base.slice(2),0]]){assert(rank(A.flatMap(a=>B.map(b=>mul(a,b))),p,4)===dim,"ideal product");C.idealProducts++}
 return {scope:"PR27–28, complementary finite rechecks; no original verifier imports",counts:C,status:"PASS_FINITE"};
}
console.log(JSON.stringify(audit(),null,2));
