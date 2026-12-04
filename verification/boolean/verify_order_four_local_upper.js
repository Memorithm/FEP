"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)},safe=x=>{check(Number.isSafeInteger(x),"exact coefficient arithmetic");return x};
 const T=[1,0,0],X=[0,1,0],C=x=>[0,0,x],add=(a,b)=>a.map((x,i)=>safe(x+b[i])),mul=(a,n)=>a.map(x=>safe(x*n)),sub=(a,b)=>add(a,mul(b,-1));
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 let feasibleCalls=0,eliminations=0,branches=0,rangeChecks=0,outputChecks=0,layerCells=0,smallStates=0,smallEdges=0,smallRoots=0,replaySteps=0;
 function simplify(cs){
  const map=new Map();
  for(let a of cs){check(a.every(Number.isSafeInteger),"exact coefficients");let g=gcd(a[0],a[1]);if(g){const c=BigInt(a[2]),d=BigInt(g),q=c/d-(c<0n&&c%d!==0n?1n:0n);a=[a[0]/g,a[1]/g,safe(Number(q))];}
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
  const sequence=r===0?[B(3,1,4,-2),one(C(0)),one(C(0)),one(C(2)),B(2,0,3,-1)]:
   r===1?[B(3,2,4,0),one(C(0)),one(C(2)),B(2,1,3,0)]:
   r===2?[B(3,3,4,0),one(C(0)),one(C(0)),one(C(2)),B(2,1,3,1)]:
   [B(3,5,4,2),one(affine(4,2)),one(C(2)),one(C(3)),B(2,2,3,1),one(affine(3,4)),one(affine(3,3))];
  const image=r===0?[affine(1,1),affine(1,2),affine(3,-1),affine(3,1)]:
   r===1?[affine(1,1),affine(1,2),affine(3,0),affine(3,1)]:
   r===2?[affine(1,2),affine(1,3),affine(3,1),affine(3,2)]:
   [affine(1,-1),T,affine(1,5),affine(3,3)];
  const expected=add(m,C(odd+Number(r!==1)));
  const base=[ge(T,C(4)),ge(X,C(0)),lt(X,K)];
  for(let i=0;i<image.length;i++){assertGe(base,image[i],C(0),"image lower");assertLt(base,image[i],K,"image upper");if(i)assertGe(base,image[i],add(image[i-1],C(1)),"image order");}
  check(sequence.map(x=>x.n).reduce(add,C(0)).every((x,i)=>x===expected[i]),"word length identity");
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
  let wholeHist=null;
  {
   const whole=run(base,X);wholeHist=whole.hist;
   for(const {cs,v} of whole.cells){
    const bad=[[lt(v,image[0])],...image.slice(1).map((a,i)=>[gt(v,image[i]),lt(v,a)]),[gt(v,image[3])]];
    for(const cond of bad){check(!feasible(cs.concat(cond)),"image containment");outputChecks++}
   }
  }
  const pointHists=[];
  for(let i=0;i<4;i++){
   const result=run(base,image[i]),target=image[(i+1)%4];pointHists.push(result.hist);
   for(const {cs,v} of result.cells){check(!feasible(cs.concat([lt(v,target)]))&&!feasible(cs.concat([gt(v,target)])),"cyclic output r="+r);outputChecks+=2}
  }
  return{residue:r,parameterLower:4,image,wordLength:expected,wholeHist,pointHists};
 }
 const symbolicRows=[0,1,2,3].map(symbolic);
 const range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i),mod=(x,K)=>(x%K+K)%K;
 const dir=(x,b,K)=>{const a=mod(b-x,K);return a===0||2*a===K?0:2*a<K?1:-1};
 const small={7:[4,6,1,3,6,2],8:[4,5,0,0,2],9:[4,2,1,7,5],10:[0,0,2,5,6,7],11:[7,10,10,3,3,6],12:[10,0,0,2,6,7,8],13:[5,3,2,1,9,7,6],14:[12,0,0,1,7,8,9,10],15:[7,6,4,2,1,12,11,9]};
 function word(K){if(K<16)return small[K];const t=Math.floor(K/4),r=K%4;
  if(r===0)return [...range(3*t+1,4*t-2),0,0,2,...range(2*t,3*t-1)];
  if(r===1)return [...range(3*t+2,4*t),0,2,...range(2*t+1,3*t)];
  if(r===2)return [...range(3*t+3,4*t),0,0,2,...range(2*t+1,3*t+1)];
  return [...range(3*t+5,4*t+2),4*t+2,2,3,...range(2*t+2,3*t+1),3*t+4,3*t+3]
 }
 const rows=[];
 for(let K=7;K<=301;K++){
  const w=word(K).map(b=>mod(b,K)),c=K===7?6:K===8?5:K===10?6:K===14?8:Math.ceil(K/2);
  check(w.length>=c&&w.length<=c+1,"local upper bound");
  let F=range(0,K-1);
  for(const b of w){F=F.map(x=>mod(x+dir(x,b,K),K));replaySteps++}
  const I=[...new Set(F)].sort((a,b)=>a-b);
  check(I.length%4===0&&I.every(x=>F[F[F[F[x]]]]===x&&F[F[x]]!==x),"local order four K="+K);
  rows.push({K,cycleMinimum:c,localUpper:w.length,rank:I.length,image:I,permutation:I.map(x=>F[x])})
 }
 return{status:"PASS_EXACT",feasibleCalls,eliminations,branches,rangeChecks,outputChecks,layerCells,replaySteps,symbolicRows,rows};
}
console.log(JSON.stringify(verify(),null,2));
