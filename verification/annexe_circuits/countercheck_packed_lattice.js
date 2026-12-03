'use strict';
function verifyPackedBooleanIndependent(){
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
 const profiles=[];for(let B of [2,3])for(let L of [1,2,3,4])for(let S of [1,2,3,4,5,8,17,1000])profiles.push([B,L,S]);profiles.push([36,6,1000],[6,7,63]);
 let totals={profiles:profiles.length,fullWidthStates:0,fullWidthPairs:0,fullWidthNot:0,fullWidthOr:0,parallelNot:0,temporaryOr:0,temporaryPairs:0};
 for(let [B,L,S] of profiles){
  let {tau,A,T,E}=ops(L,S),d=Math.min(B,L),N=2**d;
  function P(w,mask,sign=1){let m=Array.from({length:w},(_,i)=>i).filter(i=>mask>>i&1);return {m,h:m.map(()=>tau),r:0,t:0,s:sign}}
  function rawLane(x,i){let mask={m:[i],h:[tau],r:0,t:0,s:1},j={m:[i],h:[S],r:S,t:0,s:-1};return E(A(T(mask,x),j),j)}
  function not(x,w){let acc=P(w,0,-1);for(let i=0;i<w;i++)acc=A(acc,rawLane(x,i));return T(P(w,2**w-1,-1),acc)}
  let codes=Array.from({length:N},(_,i)=>P(d,i)),neg=codes.map(x=>not(x,d));totals.fullWidthStates+=N;
  for(let a=0;a<N;a++){assert(key(neg[a])===key(codes[N-1-a]),"NOT");totals.fullWidthNot++;
   for(let b=0;b<N;b++){let meet=T(codes[a],codes[b]);assert(key(meet)===key(codes[a&b]),"AND");
    let join=not(T(neg[a],neg[b]),d);assert(key(join)===key(codes[a|b]),"full OR via De Morgan");totals.fullWidthOr++;totals.fullWidthPairs++;
   }
  }
  let w=Math.min(B-1,L-1);if(!w)continue;
  const M=2**w-1,W={m:[w],h:[S],r:S,t:0,s:1},join=(x,y)=>T(P(w,M),A(x,A(y,W)));
  function balanced(a){if(a.length===1)return a[0];let k=a.length>>1;return join(balanced(a.slice(0,k)),balanced(a.slice(k)))}
  for(let a=0;a<=M;a++){let x=P(w,a),lanes=Array.from({length:w},(_,i)=>T(P(w,M,-1),A(P(w,0,-1),rawLane(x,i))));
   assert(key(balanced(lanes))===key(P(w,M^a)),"parallel NOT");totals.parallelNot++;
   for(let b=0;b<=M;b++){assert(key(join(x,P(w,b)))===key(P(w,a|b)),"temporary OR");totals.temporaryOr++;totals.temporaryPairs++}
  }
 }
 return {status:"PASS_EXACT",profiles,totals,scope:"independent rank-count/ordinal oracle; invariant zero-phase, full field comparison; no eviction in any assembly; full-width complement and De Morgan OR; includes capacity one; balanced NOT uses negative empty accumulator to normalize empty polarity"};
}
console.log(JSON.stringify(verifyPackedBooleanIndependent(),null,2));
