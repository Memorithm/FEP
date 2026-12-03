'use strict';
function verifyPackedLattice(){
 const assert=(v,m)=>{if(!v)throw Error(m)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),cl=(r,S)=>Math.max(0,Math.min(S,r));
 function kernel(L,K,S){
  const tau=Math.ceil(S/4);
  function z(a,b){let d=(b.t-a.t+K)%K;return a.s*b.s*(K-2*Math.min(d,K-d))}
  function A(a,b){
   let zz=z(a,b),pool=a.m.map((m,i)=>({m,h:a.h[i],i,res:1})),V=[],used=new Set();
   for(let j=0;j<b.m.length;j++){
    let w=Math.min(b.r,b.h[j]),e=a.m.length?Math.floor(w*(K+zz)/(2*K)):w;
    if(e<tau)continue;
    let i=zz>0?a.m.findIndex((v,i)=>v===b.m[j]&&!used.has(i)):-1;
    if(i>=0){used.add(i);pool[i].h=Math.min(S,pool[i].h+Math.ceil(e/4));V.push(e)}
    else pool.push({m:b.m[j],h:e,i:j,res:0});
   }
   let Q=pool.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);
   for(let q of Q)if(!q.res)V.push(q.h);
   if(!V.length)return a;
   let d=(b.t-a.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
   return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(a.r+Math.floor(V.reduce((u,v)=>u+v,0)/V.length)-Math.floor(S*V.length/(2*L)),S),t:a.m.length?(a.t+(zz>0?step:0)+K)%K:b.t,s:a.m.length?a.s:b.s};
  }
  function T(a,b){
   let used=new Set(),m=[],h=[];
   for(let i=0;i<a.m.length;i++){let j=b.m.findIndex((v,j)=>v===a.m[i]&&!used.has(j));if(j>=0){used.add(j);m.push(a.m[i]);h.push(Math.min(a.h[i],b.h[j]))}}
   let dp=Array(b.m.length+1).fill(0);for(let x of a.m){let p=0;for(let j=1;j<=b.m.length;j++){let v=dp[j];dp[j]=x===b.m[j-1]?p+1:Math.max(dp[j],dp[j-1]);p=v}}
   let n=a.m.length+b.m.length,P=n?2*K*n+(8*K+z(a,b))*(m.length+dp.at(-1)):1,Q=n?10*K*n:5;
   return {m,h,r:cl(Math.floor(a.r*b.r*P/(S*Q)),S),t:(a.t+b.t)%K,s:a.s*b.s}
  }
  function E(a,b){let zz=z(a,b),q=b.m.length;if(!q||zz>=0||q>a.m.length||b.m.some((v,i)=>v!==a.m[i]))return a;
   let losses=a.h.map((h,i)=>i<q?Math.min(h,Math.floor(Math.min(b.r,b.h[i])*(-zz)/K)):0),h=a.h.map((v,i)=>v-losses[i]);
   return {...a,m:a.m.filter((_,i)=>h[i]>0),h:h.filter(v=>v>0),r:Math.max(0,a.r-Math.floor(losses.reduce((u,v)=>u+v,0)/q))}
  }
  return {A,T,E,tau}
 }
 let profiles=[[2,2,2,1],[2,3,3,2],[3,3,5,3],[3,4,4,5],[4,2,3,16],[4,5,7,17],[6,7,8,63],[36,6,8,1000]],totals={profiles:0,pairs:0,activation:0,meet:0,join:0,absorption:0,distributivity:0,associativity:0,temporaryPairs:0,temporaryJoin:0,complements:0,fullWidthComplements:0,deMorgan:0,packedNand:0},rows=[];
 let seed=0x9e3779b9;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n};
 for(let [B,L,K,S] of profiles){
  let {A,T,E,tau}=kernel(L,K,S),d=Math.min(B,L-1),N=2**d;
  // A permanent leading occurrence of symbol 0 is the activation sentinel.
  // Optional payload symbol 0 is its second occurrence.
  const C=mask=>{let m=[0],h=[S];for(let i=0;i<d;i++)if(mask>>i&1){m.push(i);h.push(tau)}return {m,h,r:0,t:0,s:1}};
  const J={m:[0],h:[S],r:S,t:0,s:1},U=C(N-1),D=Array.from({length:N},(_,i)=>C(i));
  const meet=(a,b)=>T(a,b),join=(a,b)=>T(U,A(a,A(b,J)));
  let r0=totals.pairs;
  for(let a=0;a<N;a++){let active=A(D[a],J);
   assert(key({...active,r:0})===key(D[a])&&active.r>=tau,"activation");totals.activation++;
   for(let b=0;b<N;b++){
    let x=D[a],y=D[b],m=meet(x,y),j=join(x,y);
    assert(key(m)===key(D[a&b]),"meet");totals.meet++;
    assert(key(j)===key(D[a|b]),"join "+[B,L,K,S,a,b]);totals.join++;
    assert(key(meet(x,j))===key(x)&&key(join(x,m))===key(x),"absorption");totals.absorption+=2;
    let c=rand(N),z=D[c];
    assert(key(meet(x,join(y,z)))===key(join(meet(x,y),meet(x,z))),"distributive meet");totals.distributivity++;
    assert(key(join(x,meet(y,z)))===key(meet(join(x,y),join(x,z))),"distributive join");totals.distributivity++;
    assert(key(join(join(x,y),z))===key(join(x,join(y,z))),"associative join");totals.associativity++;
    totals.pairs++;
   }
  }
  // Temporary sentinel variant when a distinct spare symbol exists.
  let dt=Math.min(B-1,L-1),Nt=2**dt;
  const P=mask=>({m:Array.from({length:dt},(_,i)=>i).filter(i=>mask>>i&1),h:Array.from({length:dt},(_,i)=>i).filter(i=>mask>>i&1).map(()=>tau),r:0,t:0,s:1});
  const M=P(Nt-1),W={m:[dt],h:[S],r:S,t:0,s:1};
  for(let a=0;a<Nt;a++)for(let b=0;b<Nt;b++){let x=P(a),y=P(b),v=T(M,A(x,A(y,W)));
   assert(key(v)===key(P(a|b)),"temporary sentinel");totals.temporaryPairs++;totals.temporaryJoin++;
  }
  // No sentinel in the external encoding. Select each lane, initialize it only
  // if absent, erase the original positive lane, then collect negative active lanes.
  function packed(width,mask,sign=1){let m=Array.from({length:width},(_,i)=>i).filter(i=>mask>>i&1);return {m,h:m.map(()=>tau),r:0,t:0,s:sign}}
  function complement(x,width){
   let acc={m:[],h:[],r:0,t:0,s:-1};
   for(let i=0;i<width;i++){
    let mask={m:[i],h:[tau],r:0,t:0,s:1},j={m:[i],h:[S],r:S,t:0,s:-1};
    let isolated=T(mask,x),a=E(A(isolated,j),j);
    assert(a.m.length===0||a.s===-1&&a.r>=tau&&a.h[0]===S,"active complemented lane");
    acc=A(acc,a);
   }
   return T(packed(width,2**width-1,-1),acc);
  }
  let full=Math.min(B,L),Nf=2**full;
  for(let a=0;a<Nf;a++){let x=packed(full,a),v=complement(x,full);assert(key(v)===key(packed(full,(Nf-1)^a)),"full-width NOT");totals.fullWidthComplements++}
  for(let a=0;a<Nt;a++){
   let x=P(a),nx=complement(x,dt);assert(key(nx)===key(P((Nt-1)^a)),"NOT");assert(key(complement(nx,dt))===key(x),"involution");totals.complements++;
   for(let b=0;b<Nt;b++){let y=P(b),ny=complement(y,dt),u=T(M,A(x,A(y,W))),v=T(x,y),nand=complement(v,dt);
    assert(key(nand)===key(P((Nt-1)^(a&b))),"NAND");totals.packedNand++;
    assert(key(complement(u,dt))===key(T(nx,ny)),"De Morgan union");
    assert(key(nand)===key(T(M,A(nx,A(ny,W)))),"De Morgan meet");totals.deMorgan+=2;
   }
  }
  rows.push({B,L,K,S,payloadLanes:d,codeCount:N,pairs:totals.pairs-r0,temporaryPayloadLanes:dt,temporaryPairs:Nt*Nt,activationResilience:S-Math.floor(S/(2*L)),fullComplementWidth:full,fullComplementChecks:Nf,notCost:4*dt+1});
  totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,rows,scope:"permanent sentinel shares symbol 0 with first payload lane; temporary sentinel uses a distinct spare symbol; exhaustive pairs, complements and De Morgan, sampled third operands; phase/polarity fixed"};
}
console.log(JSON.stringify(verifyPackedLattice(),null,2));
