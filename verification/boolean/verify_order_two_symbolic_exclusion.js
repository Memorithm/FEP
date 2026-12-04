"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const safe=x=>{check(Number.isSafeInteger(x),"exact coefficient arithmetic");return x};
 const T=[1,0,0,0],P=[0,1,0,0],U=[0,0,1,0],C=x=>[0,0,0,x],add=(a,b)=>a.map((x,i)=>safe(x+b[i])),mul=(a,n)=>a.map(x=>safe(x*n)),sub=(a,b)=>add(a,mul(b,-1)),M=add(mul(T,2),C(1)),K=mul(M,2);
 const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
 let feasibleCalls=0,eliminations=0,branches=0,probes=0,maxCells=0,rangeChecks=0,smallWords=0,smallRotations=0,smallSteps=0;
 function simplify(cs){
  const map=new Map();
  for(let a of cs){check(a.every(Number.isSafeInteger),"exact coefficients");let g=a.reduce(gcd,0);if(g)a=a.map(x=>x/g);
   if(a.slice(0,3).every(x=>!x)){if(a[3]<0)return null;continue}
   const k=a.slice(0,3).join(",");const prev=map.get(k);if(!prev||a[3]<prev[3])map.set(k,a)
  }
  return [...map.values()]
 }
 // Fourier-Motzkin elimination over the rationals. A rationally
 // infeasible system cannot contain an integer parameter triple.
 function feasible(cs){feasibleCalls++;let a=simplify(cs);if(!a)return false;
  const left=[0,1,2];
  while(left.length){
   left.sort((i,j)=>a.filter(x=>x[i]>0).length*a.filter(x=>x[i]<0).length-a.filter(x=>x[j]>0).length*a.filter(x=>x[j]<0).length||i-j);
   const v=left.shift(),p=a.filter(x=>x[v]>0),n=a.filter(x=>x[v]<0),z=a.filter(x=>x[v]===0);
   for(const x of p)for(const y of n){z.push(add(mul(x,-y[v]),mul(y,x[v])));eliminations++}
   a=simplify(z);if(!a)return false
  }
  return true
 }
 const ge=(a,b)=>sub(a,b),le=(a,b)=>sub(b,a),gt=(a,b)=>sub(sub(a,b),C(1)),lt=(a,b)=>gt(b,a),eq=(a,b)=>[ge(a,b),le(a,b)];
 function branch(cs,conds,v){branches++;const a=cs.concat(conds);return feasible(a)?[{cs:simplify(a),v}]:[]}
 function assertGe(cs,a,b,m){check(!feasible(cs.concat([lt(a,b)])),m);rangeChecks++}
 function assertLt(cs,a,b,m){check(!feasible(cs.concat([ge(a,b)])),m);rangeChecks++}
 function reduce(cs,x){
  assertGe(cs,x,mul(K,-2),"modulo lower coverage");
  assertLt(cs,x,mul(K,3),"modulo upper coverage");
  const out=[];
  for(let j=-2;j<=2;j++){const v=sub(x,mul(K,j));out.push(...branch(cs,[ge(v,C(0)),lt(v,K)],v))}
  return out
 }
 function letter(cells,b){
  const out=[];
  for(const {cs,v} of cells)for(const {cs:a,v:y} of reduce(cs,sub(b,v))){
   for(const {cs:z,v:x} of [...branch(a,eq(y,C(0)),v),...branch(a,eq(y,M),v),...branch(a,[gt(y,C(0)),lt(y,M)],add(v,C(1))),...branch(a,[gt(y,M)],sub(v,C(1)))])out.push(...reduce(z,x))
  }
  return out
 }
 function block(cells,b,n){
  const out=[];
  for(const {cs,v} of cells){
   assertGe(cs,n,C(1),"positive block length");
   for(const {cs:a,v:y} of reduce(cs,sub(v,b))){
    const z=sub(y,mul(n,2)),zm=sub(add(M,C(1)),mul(n,2)),last=sub(K,C(1));
    const parts=[...branch(a,eq(y,C(0)),last),...branch(a,[gt(y,C(0)),lt(y,M),ge(z,C(0))],z),...branch(a,[gt(y,C(0)),lt(y,M),lt(z,C(0))],last),...branch(a,[...eq(y,M),ge(zm,C(0))],zm),...branch(a,[...eq(y,M),lt(zm,C(0))],last),...branch(a,[gt(y,M)],y)];
    for(const {cs:z,v:x} of parts)out.push(...reduce(z,add(add(b,n),x)))
   }
  }
  return out
 }
 // Check the three exception patterns independently by deficit increments.
 const patterns=[];
 function walk(d,seq){
  if(d===4){patterns.push(seq);return}
  for(const e of [1,2])if(d+e<=4&&(e===2||d!==2))walk(d+e,[...seq,e])
 }
 walk(0,[]);check(JSON.stringify(patterns)===JSON.stringify([[1,1,2],[1,2,1],[2,2]]),"exception patterns");
 const rows=[];
 for(const id of [0,1,2]){
  const j=id===0?2:3,b=C(j-3),n=add(M,C(2-j));
  const E=id===0?[P,U]:id===1?[M,M,U]:[M,U,sub(K,C(1))];
  const base=[ge(T,C(5)),...(id===0?[ge(P,add(M,C(1))),le(P,sub(K,C(3))),ge(U,M),le(U,sub(K,C(2)))]:[...eq(P,C(0)),ge(U,add(M,C(1))),le(U,sub(K,C(id===1?1:2)))])];
  for(let off=-1-j;off<=4;off++){
   const s=add(T,C(off)),c=sub(n,s),a=add(s,C(j-4)),z=add(add(M,s),C(j-2)),start=add(b,s);
   assertGe(base,a,C(0),"first marked representative");assertLt(base,z,K,"second marked representative");
   assertGe(base,s,C(1),"prefix length");assertGe(base,c,C(1),"suffix length");
   // Exact symbolic replay of both marked points at every possible cut.
   for(const [x,target] of [[a,z],[z,a]]){
    let g=block(reduce(base,x),start,c);
    for(const e of E)g=letter(g,e);
    g=block(g,b,s);
    check(g.length>0,"marked replay coverage");
    for(const {cs,v} of g){assertGe(cs,v,target,"marked output lower");assertLt(cs,v,add(target,C(1)),"marked output upper")}
   }
   let cells=[base],hist=[1];
   const points=[...[-2,-1,1,2].map(d=>add(a,C(d))),...[-2,-1,1,2].map(d=>add(z,C(d))),C(0),M,T,add(mul(T,3),C(1)),sub(start,C(1)),start,add(start,C(1))];
   for(const x of points){if(!cells.length)break;probes++;
    let next=[];
    for(const cs of cells){
     let g=block(reduce(cs,x),start,c);
     for(const e of E)g=letter(g,e);
     g=block(g,b,s);
     for(const {cs:h,v} of g)for(const target of [a,z])for(const q of branch(h,eq(v,target),v))next.push(q.cs)
    }
    cells=next;hist.push(cells.length);maxCells=Math.max(maxCells,cells.length)
   }
   check(cells.length===0,"symbolic rank-two exclusion");
   rows.push({id,off,hist,survivors:cells.length})
  }
 }
 // Full normal-form and rotation enumeration for the two small cases.
 const small=[];
 for(const m of [7,9]){
  const K=2*m,mod=x=>(x%K+K)%K,range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i),dir=(x,b)=>{const a=mod(b-x);return a===0||a===m?0:a<m?1:-1};
  const Es=[[],[],[]];
  for(let p=m+1;p<=2*m-3;p++)for(let q=m;q<=2*m-2;q++)Es[0].push([p,q]);
  for(let q=m+1;q<=2*m-1;q++)Es[1].push([m,m,q]);
  for(let q=m+1;q<=2*m-2;q++)Es[2].push([m,q,2*m-1]);
  const result=[];
  for(let id=0;id<3;id++){
   let minimum=K;
   for(const E of Es[id]){
    const j=E.length,B=range(j-3,m-2).map(mod),w=E.concat(B);check(w.length===m+2,"normal form length");smallWords++;
    for(let s=0;s<w.length;s++){
     const v=w.slice(s).concat(w.slice(0,s));let F=range(0,K-1);
     for(const b of v){F=F.map(x=>mod(x+dir(x,b)));smallSteps++}
     const I=[...new Set(F)],periodic=range(0,K-1).filter(x=>F[F[x]]===x&&F[x]!==x);
     check(periodic.length===2&&I.length>=3,"small exclusion");smallRotations++;minimum=Math.min(minimum,I.length)
    }
   }
   result.push({id,words:Es[id].length,minimumRank:minimum})
  }
  small.push({m,K,result})
 }
 return{status:"PASS_EXACT",feasibleCalls,eliminations,branches,probes,maxCells,rangeChecks,smallWords,smallRotations,smallSteps,rows,small};
}
console.log(JSON.stringify(verify(),null,2));
