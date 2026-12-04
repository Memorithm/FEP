"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)},safe=x=>{check(Number.isSafeInteger(x),"exact coefficient arithmetic");return x};
 const T=[1,0,0],X=[0,1,0],C=x=>[0,0,x],add=(a,b)=>a.map((x,i)=>safe(x+b[i])),mul=(a,n)=>a.map(x=>safe(x*n)),sub=(a,b)=>add(a,mul(b,-1));
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 let feasibleCalls=0,eliminations=0,branches=0,rangeChecks=0,outputChecks=0,layerCells=0,smallStates=0,smallEdges=0,smallRoots=0,replaySteps=0;
 function simplify(cs){
  const map=new Map();
  for(let a of cs){check(a.every(Number.isSafeInteger),"exact coefficients");let g=a.reduce(gcd,0);if(g)a=a.map(x=>x/g);
   if(a.slice(0,2).every(x=>!x)){if(a[2]<0)return null;continue}
   const k=a.slice(0,2).join(","),prev=map.get(k);if(!prev||a[2]<prev[2])map.set(k,a)
  }return [...map.values()]
 }
 function feasible(cs){feasibleCalls++;let a=simplify(cs);if(!a)return false;
  const left=[0,1];
  while(left.length){
   left.sort((i,j)=>a.filter(x=>x[i]>0).length*a.filter(x=>x[i]<0).length-a.filter(x=>x[j]>0).length*a.filter(x=>x[j]<0).length||i-j);
   const v=left.shift(),p=a.filter(x=>x[v]>0),n=a.filter(x=>x[v]<0),z=a.filter(x=>x[v]===0);
   for(const x of p)for(const y of n){z.push(add(mul(x,-y[v]),mul(y,x[v])));eliminations++}
   a=simplify(z);if(!a)return false
  }return true
 }
 const ge=(a,b)=>sub(a,b),le=(a,b)=>sub(b,a),gt=(a,b)=>sub(sub(a,b),C(1)),lt=(a,b)=>gt(b,a),eq=(a,b)=>[ge(a,b),le(a,b)];
 function branch(cs,conds,v){branches++;const a=cs.concat(conds);return feasible(a)?[{cs:simplify(a),v}]:[]}
 function assertGe(cs,a,b,m){check(!feasible(cs.concat([lt(a,b)])),m);rangeChecks++}
 function assertLt(cs,a,b,m){check(!feasible(cs.concat([ge(a,b)])),m);rangeChecks++}
 function symbolic(r){
  const K=add(mul(T,4),C(r)),m=add(mul(T,2),C(Math.floor(r/2))),odd=r%2;
  const affine=(a,b)=>add(mul(T,a),C(b)),one=b=>({b,n:C(1),kind:"letter"}),block=(b,n)=>({b,n,kind:"block"});
  const B=(a,b,c,d)=>block(affine(a,b),add(sub(affine(c,d),affine(a,b)),C(1)));
  const sequence=r===0?[one(C(0)),B(0,2,1,2),one(affine(3,1)),one(affine(3,1)),B(3,3,4,-1),one(C(0))]:
   r===1?[B(0,2,1,2),one(affine(3,2)),one(affine(3,1)),B(3,3,4,-1),one(C(0)),one(C(1))]:
   r===2?[B(0,2,1,3),one(affine(3,3)),one(affine(3,4)),B(3,4,4,0),one(C(0)),one(C(0))]:
   [one(affine(2,1)),one(affine(2,2)),one(C(0)),B(2,4,3,2),one(affine(3,5)),B(1,1,2,0)];
  const image=[C(0),C(r===0?3:r===1?1:2),affine(2,r===0?2:r===1?3:r===2?4:0)];
  const base=[ge(T,C(4)),ge(X,C(0)),lt(X,K)];
  check(sequence.map(x=>x.n).reduce(add,C(0)).every((x,i)=>x===add(m,C(2))[i]),"word length identity");
  function reduce(cs,x){
   assertGe(cs,x,mul(K,-2),"modulo lower coverage");assertLt(cs,x,mul(K,3),"modulo upper coverage");
   let out=[];for(let j=-2;j<=2;j++){const v=sub(x,mul(K,j));out.push(...branch(cs,[ge(v,C(0)),lt(v,K)],v))}return out
  }
  function letter(cells,b){
   const out=[];
   for(const {cs,v} of cells)for(const {cs:a,v:y} of reduce(cs,sub(b,v))){
    const twice=mul(y,2);
    const cases=[...branch(a,eq(y,C(0)),v),...branch(a,[gt(y,C(0)),lt(twice,K)],add(v,C(1))),...branch(a,[gt(twice,K)],sub(v,C(1)))];
    if(!odd)cases.push(...branch(a,eq(y,m),v));
    for(const {cs:z,v:x} of cases)out.push(...reduce(z,x))
   }return out
  }
  function applyBlock(cells,b,n){
   const out=[];
   for(const {cs,v} of cells){
    assertGe(cs,n,C(1),"positive block length");
    for(const {cs:a,v:y} of reduce(cs,sub(v,b))){
     const z=sub(y,mul(n,2)),zm=sub(add(m,C(1)),mul(n,2)),last=sub(K,C(1)),twice=mul(y,2);
     const parts=[...branch(a,eq(y,C(0)),last),...branch(a,[gt(y,C(0)),lt(twice,K),ge(z,C(0))],z),...branch(a,[gt(y,C(0)),lt(twice,K),lt(z,C(0))],last),...branch(a,[gt(twice,K)],y)];
     if(!odd)parts.push(...branch(a,[...eq(y,m),ge(zm,C(0))],zm),...branch(a,[...eq(y,m),lt(zm,C(0))],last));
     for(const {cs:z,v:x} of parts)out.push(...reduce(z,add(add(b,n),x)))
    }
   }return out
  }
  function run(cs,x){
   let cells=[{cs,v:x}],hist=[1];
   for(const op of sequence){cells=op.kind==="letter"?letter(cells,op.b):applyBlock(cells,op.b,op.n);hist.push(cells.length);layerCells+=cells.length}
   check(cells.length>0,"symbolic replay");return{cells,hist}
  }
  const whole=run(base,X);
  for(const {cs,v} of whole.cells){
   for(const bad of [[lt(v,image[0])],[gt(v,image[0]),lt(v,image[1])],[gt(v,image[1]),lt(v,image[2])],[gt(v,image[2])]]){check(!feasible(cs.concat(bad)),"image containment r="+r);outputChecks++}
  }
  const pointHists=[];
  for(let i=0;i<3;i++){
   const result=run(base,image[i]),target=image[(i+1)%3];pointHists.push(result.hist);
   for(const {cs,v} of result.cells){check(!feasible(cs.concat([lt(v,target)]))&&!feasible(cs.concat([gt(v,target)])),"cyclic output r="+r);outputChecks+=2}
  }
  return{residue:r,parameterLower:4,image,wordLength:add(m,C(2)),wholeHist:whole.hist,pointHists};
 }
 const symbolicRows=[0,1,2,3].map(symbolic);
 const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i),mod=(x,K)=>(x%K+K)%K;
 const dir=(x,b,K)=>{const a=mod(b-x,K);return a===0||2*a===K?0:2*a<K?1:-1};
 const smallWitness={5:[0,2,4,1,3],6:[2,3,5,0],7:[0,2,3,5,0],8:[0,2,3,4,7,0],9:[4,5,6,0,2,2],10:[2,3,4,5,9,0,0],11:[5,6,0,8,0,3,4],12:[0,2,3,4,5,10,10,0],13:[2,3,4,5,11,10,0,1],14:[2,3,4,5,6,12,13,0,0],15:[7,8,0,10,11,14,4,5,6]};
 function word(K){if(K<16)return smallWitness[K];const t=Math.floor(K/4),r=K%4;
  if(r===0)return [0,...range(2,t+2),3*t+1,3*t+1,...range(3*t+3,4*t-1),0];
  if(r===1)return [...range(2,t+2),3*t+2,3*t+1,...range(3*t+3,4*t-1),0,1];
  if(r===2)return [...range(2,t+3),3*t+3,3*t+4,...range(3*t+4,4*t),0,0];
  return [2*t+1,2*t+2,0,...range(2*t+4,3*t+2),3*t+5,...range(t+1,2*t)]
 }
 const small=[];
 // Independent exhaustive BFS of ordered marked triples. Translate first
 // cycle point to zero; test both possible 3-cycle rotations.
 for(let K=5;K<=15;K++){
  const G=range(0,K-1).map(b=>range(0,K-1).map(x=>mod(x+dir(x,b,K),K)));
  const key=(a,b,c)=>(a*K+b)*K+c;
  let best=Infinity;
  for(let a=1;a<K;a++)for(let b=a+1;b<K;b++){
   smallRoots++;const init=key(0,a,b),goals=[key(a,b,0),key(b,0,a)],dist=new Int32Array(K**3).fill(-1),Q=[init];dist[init]=0;
   for(let j=0;j<Q.length;j++){
    const s=Q[j],d=dist[s];smallStates++;
    if(goals.includes(s)){best=Math.min(best,d);break}
    if(d>=best)continue;
    const x=Math.floor(s/(K*K)),y=Math.floor(s/K)%K,z=s%K;
    for(const g of G){const u=g[x],v=g[y],w=g[z];smallEdges++;if(u===v||u===w||v===w)continue;
     const q=key(u,v,w);if(dist[q]<0){dist[q]=d+1;Q.push(q)}}
   }
  }
  check(best===(K===5?5:K===6?4:Math.floor(K/2)+2),"small minimum K="+K);small.push({K,minimum:best})
 }
 const rows=[];
 for(let K=5;K<=301;K++){
  const w=word(K).map(b=>mod(b,K)),expected=K===5?5:K===6?4:Math.floor(K/2)+2;
  check(w.length===expected,"word length K="+K);
  let F=range(0,K-1);
  for(const b of w){F=F.map(x=>mod(x+dir(x,b,K),K));replaySteps++}
  const I=[...new Set(F)].sort((a,b)=>a-b);
  check(I.length===3&&I.every(x=>F[x]!==x&&F[F[F[x]]]===x),"local order three K="+K);
  rows.push({K,minimum:expected,image:I,permutation:I.map(x=>F[x]),word:w})
 }
 return{status:"PASS_EXACT",feasibleCalls,eliminations,branches,rangeChecks,outputChecks,layerCells,smallRoots,smallStates,smallEdges,replaySteps,symbolicRows,small,rows};
}
console.log(JSON.stringify(verify(),null,2));
