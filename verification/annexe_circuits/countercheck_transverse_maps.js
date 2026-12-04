'use strict';
function verifyTransverse(){
 const assert=(v,m)=>{if(!v)throw Error(m)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]);
 function ops(L,S){
  const tau=Math.ceil(S/4),cl=r=>Math.min(S,Math.max(0,r));
  function A(x,y){
   assert(x.t===0&&y.t===0,"phase");
   const aligned=x.s===y.s,admitted=y.m.map((m,i)=>({m,i,e:(!x.m.length||aligned)?Math.min(y.r,y.h[i]):0})).filter(v=>v.e>=tau);
   let pool=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),evidence=[];
   for(let v of admitted){let j=admitted.filter(a=>a.m===v.m&&a.i<v.i).length,idx=x.m.map((a,i)=>a===v.m?i:-1).filter(i=>i>=0);
    if(aligned&&j<idx.length){pool[idx[j]].h=Math.min(S,pool[idx[j]].h+Math.ceil(v.e/4));evidence.push(v.e)}else pool.push({m:v.m,h:v.e,i:v.i,res:0});
   }
   assert(pool.length<=L,"construction must not evict");
   const keep=pool.filter(v=>pool.filter(w=>w.h>v.h||w.h===v.h&&(w.res>v.res||w.res===v.res&&w.i<v.i)).length<L);
   evidence.push(...keep.filter(v=>!v.res).map(v=>v.h));
   if(!evidence.length)return x;
   return {m:keep.map(v=>v.m),h:keep.map(v=>v.h),r:cl(x.r+Math.floor(evidence.reduce((s,v)=>s+v,0)/evidence.length)-Math.floor(S*evidence.length/(2*L))),t:0,s:x.m.length?x.s:y.s};
  }
  function T(x,y){
   assert(x.r===0||y.r===0,"zero resilience factor");
   let m=[],h=[];for(let i=0;i<x.m.length;i++){let a=x.m[i],j=x.m.slice(0,i).filter(v=>v===a).length,I=y.m.map((v,k)=>v===a?k:-1).filter(k=>k>=0);
    if(j<I.length){m.push(a);h.push(Math.min(x.h[i],y.h[I[j]]))}
   }
   return {m,h,r:0,t:0,s:x.s*y.s};
  }
  function E(x,y){
   if(x.s===y.s||!y.m.length||y.m.length>x.m.length||y.m.some((a,i)=>a!==x.m[i]))return x;
   let losses=x.h.map((h,i)=>i<y.m.length?Math.min(h,y.r,y.h[i]):0),h=x.h.map((v,i)=>v-losses[i]);
   return {...x,m:x.m.filter((_,i)=>h[i]>0),h:h.filter(v=>v>0),r:Math.max(0,x.r-Math.floor(losses.reduce((s,v)=>s+v,0)/y.m.length))};
  }
  return {tau,A,T,E};
 }

 const profiles=[[2,1,1],[2,2,5],[3,3,1],[3,3,17],[36,6,1000]];
 let totals={profiles:profiles.length,truthTables:0,truthTableStates:0,mixedMaps:0,mixedMapStates:0},rows=[],seed=0x9e3779b9;
 const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
 for(let [B,L,S] of profiles){
  let {tau,A,T,E}=ops(L,S),d=Math.min(B,L),N=2**d;
  const P=(mask,s=1)=>{let m=Array.from({length:d},(_,i)=>i).filter(i=>mask>>i&1);return {m,h:m.map(()=>tau),r:0,t:0,s}};
  const J=(i,s)=>({m:[i],h:[S],r:S,t:0,s}),single=(i,s)=>P(1<<i,s),M=P(N-1),Z=P(0);
  // One uniform positive active singleton exactly when the selected bit is one.
  function active(x,i,j){let v=T(single(i,1),x);v=E(A(v,J(i,-1)),J(i,-1));return E(A(v,J(j,1)),J(i,1))}
  function broadcast(x,i){let v=Z;for(let j=0;j<d;j++)v=A(v,active(x,i,j));return T(M,v)}
  function not(x){let v=Z;for(let j=0;j<d;j++){let y=E(A(T(single(j,-1),x),J(j,1)),J(j,1));v=A(v,y)}return T(M,v)}
  const and=T,or=(x,y)=>not(and(not(x),not(y))),xor=(x,y)=>and(or(x,y),not(and(x,y)));
  // Offline compiler: compile a vector of truth tables to a shared vector ANF.
  // One vector coefficient for every monomial; no input-dependent branch
  // in the composition of primitive operations.
  function compile(table){
   let coeff=table.slice();
   for(let i=0;i<d;i++)for(let m=0;m<N;m++)if(m&(1<<i))coeff[m]^=coeff[m^(1<<i)];
   let terms=coeff.map((v,m)=>({v,m})).filter(t=>t.v);
   return x=>{
    let B=Array.from({length:d},(_,i)=>broadcast(x,i)),out=Z;
    for(let {v,m} of terms){let term=P(v);for(let i=0;i<d;i++)if(m>>i&1)term=and(term,B[i]);out=xor(out,term)}
    return out;
   }
  }
  function check(table,kind){let f=compile(table);for(let x=0;x<N;x++){assert(key(f(P(x)))===key(P(table[x])),"transverse "+[B,L,S,x]);totals[kind+"States"]++}totals[kind==="truthTable"?"truthTables":"mixedMaps"]++}
  if(d<=3)for(let f=0;f<2**N;f++)check(Array.from({length:N},(_,x)=>(f>>x&1)?N-1:0),"truthTable");
  let cross=Array.from({length:N},(_,x)=>{let v=0;for(let i=0;i<d;i++){let a=x>>i&1,b=x>>((i+1)%d)&1,c=x>>((i+2)%d)&1;v|=(a^(b&(1^c)))<<i}return v});
  check(cross,"mixedMap");check(Array.from({length:N},(_,x)=>((x<<1)|(x>>(d-1)))&(N-1)),"mixedMap");
  for(let i=0;i<8;i++)check(Array.from({length:N},()=>rand(N)),"mixedMap");
  rows.push({B,L,S,d,states:N,allScalarFunctions:d<=3?2**N:0,mixedMaps:10});
 }
 return {status:"PASS_EXACT",totals,rows,scope:"independent phase-zero rank-count oracle; offline vector ANF on broadcast inputs; all scalar functions through three bits and sampled complete vector maps at six bits"};
}
console.log(JSON.stringify(verifyTransverse(),null,2));
