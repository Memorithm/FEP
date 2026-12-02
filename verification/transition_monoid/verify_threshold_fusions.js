'use strict';
function verifyFusion(){
 const assert=(x,s)=>{if(!x)throw Error(s)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),cl=(r,S)=>Math.max(0,Math.min(S,r));
 // Independent oracle: count rank competitors instead of sorting; ordinal pairing by admitted rank.
 function A(x,b,L,K,S){let p=x.m.length,d=(b.t-x.t+K)%K,zz=x.s*b.s*(K-2*Math.min(d,K-d)),tau=Math.ceil(S/4);
 const admitted=b.m.map((m,j)=>({m,j,e:p?Math.floor(Math.min(b.r,b.h[j])*(K+zz)/(2*K)):Math.min(b.r,b.h[j])})).filter(v=>v.e>=tau);
 const pool=x.m.map((m,i)=>({m,i,h:x.h[i],resident:true})),V=[];
 for(const a of admitted){let k=admitted.filter(v=>v.m===a.m&&v.j<a.j).length,I=x.m.map((v,i)=>v===a.m?i:-1).filter(i=>i>=0);if(zz>0&&k<I.length){pool[I[k]].h=Math.min(S,pool[I[k]].h+Math.ceil(a.e/4));V.push(a.e)}else pool.push({m:a.m,i:a.j,h:a.e,resident:false})}
 const Q=pool.filter(x=>pool.filter(y=>y.h>x.h||y.h===x.h&&(y.resident&&!x.resident||y.resident===x.resident&&y.i<x.i)).length<L);
 for(const a of Q)if(!a.resident)V.push(a.h);let G=V.length?Math.floor(V.reduce((s,v)=>s+v,0)/V.length)-Math.floor(S*V.length/(2*L)):0;
 return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(x.r+G,S),t:V.length?p?(x.t+(zz>0?Math.sign(K-2*d)*(d!==0):0)+K)%K:b.t:x.t,s:V.length&&!p?b.s:x.s};
 }
 function E(x,b,K){let d=(b.t-x.t+K)%K,z=x.s*b.s*(K-2*Math.min(d,K-d)),q=b.m.length;if(!q||z>=0||q>x.m.length||b.m.some((v,i)=>v!==x.m[i]))return x;
 let loss=x.h.map((h,i)=>i<q?Math.min(h,Math.floor(Math.min(b.r,b.h[i])*(-z)/K)):0),h=x.h.map((v,i)=>v-loss[i]);return {...x,m:x.m.filter((_,i)=>h[i]>0),h:h.filter(v=>v>0),r:Math.max(0,x.r-Math.floor(loss.reduce((s,v)=>s+v,0)/q))}
 }
 function words(B,L){let W=[[]];for(let j=0;j<L;j++)W=W.flatMap(w=>Array.from({length:B},(_,a)=>w.concat(a)));return W}
 function C(W,K,S){let tau=Math.ceil(S/4),r=Math.max(0,tau-Math.floor(S/2));return W.flatMap(m=>Array.from({length:K},(_,t)=>[-1,1].map(s=>({m,h:m.map(()=>tau),r,t,s}))).flat())}
 let checks=0,projections=0,rows=[];
 for(const [B,L] of [[2,1],[2,2],[3,1]])for(const K of [2,3,5,8])for(const S of [1,2,5,16]){
 let codes=C(Array.from({length:B},(_,a)=>Array(L).fill(a)),K,S),tau=Math.ceil(S/4),n=0;
 const drop=(x,a)=>{let b={...a,h:a.h.map(()=>1),r:1,s:-a.s};for(let j=0;j<tau;j++)x=E(x,b,K);return x};
 for(let a=0;a<codes.length;a++)for(let b=0;b<codes.length;b++)if(a!==b)for(let k=0;k<codes.length;k++){
  let y=A(drop(drop(codes[k],codes[a]),codes[b]),{...codes[b],r:tau},L,K,S);assert(key(y)===key(codes[k===a?b:k]),"fusion "+[B,L,K,S,a,b,k]);n++;
 }checks+=n;rows.push({B,L,K,S,fusionChecks:n});
 }
 // S=1: all words, all phases and signs, projection by single pass.
 const projectionRows=[];
 for(const [B,L,K] of [[2,1,2],[2,1,3],[2,1,5],[2,2,3],[2,3,3],[3,2,3],[2,2,5]]){
 const S=1,W=words(B,L),codes=C(W,K,S),cs=new Set(codes.map(key)),states=[];
 for(let n=0;n<=L;n++)for(const m of words(B,n))for(let r=0;r<=1;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({m,h:m.map(()=>1),r,t,s});
 let image=new Set();for(let x of states){let y=codes.reduce((v,b)=>A(v,b,L,K,S),x);assert(cs.has(key(y)),"projection image");if(cs.has(key(x)))assert(key(y)===key(x),"projection fixes code");image.add(key(y));projections++}
 assert(image.size===codes.length,"rank");projectionRows.push({B,L,K,S,states:states.length,rank:codes.length,localFullTransformationDegree:codes.length-1});
 }
 return {status:"PASS_EXACT",fusionProfiles:rows.length,fusionChecks:checks,projectionChecks:projections,rows,projectionRows};
}
console.log(JSON.stringify(verifyFusion(),null,2));
