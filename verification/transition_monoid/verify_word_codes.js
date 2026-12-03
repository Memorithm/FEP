'use strict';
function verify(){
 const assert=(x,s)=>{if(!x)throw Error(s)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),cl=(r,S)=>Math.max(0,Math.min(S,r)),sum=a=>a.reduce((s,v)=>s+v,0);
 function A(x,b,L,K,S){const z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t))),P=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),V=[],seen=new Set();for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=x.m.length?Math.floor(w*(K+z)/(2*K)):w;if(e<Math.ceil(S/4))continue;let i=z>0?x.m.findIndex((m,i)=>m===b.m[j]&&!seen.has(i)):-1;if(i>=0){seen.add(i);P[i].h=Math.min(S,P[i].h+Math.ceil(e/4));V.push(e)}else P.push({m:b.m[j],h:e,i:j,res:0})}
 let Q=P.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);for(let v of Q)if(!v.res)V.push(v.h);
 let G=V.length?Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L)):0,d=(b.t-x.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
 return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(x.r+G,S),t:V.length?x.m.length?(x.t+(z>0?step:0)+K)%K:b.t:x.t,s:V.length&&!x.m.length?b.s:x.s}}
 function E(x,b,K){let z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t)));if(!b.m.length||b.m.length>x.m.length||z>=0||!b.m.every((m,i)=>m===x.m[i]))return x;
 let m=[],h=[],loss=0;for(let i=0;i<x.m.length;i++){let d=i<b.m.length?Math.min(x.h[i],Math.floor(Math.min(b.r,b.h[i])*(-z)/K)):0;loss+=d;if(x.h[i]>d){m.push(x.m[i]);h.push(x.h[i]-d)}}return {...x,m,h,r:Math.max(0,x.r-Math.floor(loss/b.m.length))}}
 function words(B,L){let a=[[]];for(let i=0;i<L;i++)a=a.flatMap(w=>Array.from({length:B},(_,j)=>w.concat(j)));return a}
 function codes(B,L,K,S){return words(B,L).flatMap(m=>(K%2===0?[0,K/2]:[0]).flatMap(t=>[-1,1].map(s=>({m,h:m.map(()=>S),r:S,t,s}))))}
 const kill=x=>({...x,s:-x.s});
 const move=(x,a,b,L,K,S)=>A(A(E(x,kill(a),K),b,L,K,S),b,L,K,S);
 const profiles=[];let checks=0;
 for(const [B,L] of [[2,1],[2,2],[2,3],[3,1],[3,2],[4,1]])for(const K of [2,3,4,5,8,9])for(const S of [1,2,3,5,16,1000]){
 const C=codes(B,L,K,S),keys=C.map(key);let n=0;
 for(let a=0;a<C.length;a++)for(let b=0;b<C.length;b++)if(a!==b)for(let k=0;k<C.length;k++){assert(key(move(C[k],C[a],C[b],L,K,S))===keys[k===a?b:k],"transfer "+[B,L,K,S,a,b,k]);n++}
 checks+=n;profiles.push({B,L,K,S,N:C.length,checks:n});
 }
 // Exact local monoid on 7 points for binary B=2,L=1,K=2,S=1 (24 states).
 const B=2,L=1,K=2,S=1,C=codes(B,L,K,S),states=[];
 for(let m of [[],[0],[1]])for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({m,h:m.map(()=>S),r,t,s});
 const I=new Map(states.map((x,i)=>[key(x),i])),id=states.map((_,i)=>i),idx=x=>{let i=I.get(key(x));assert(i!==undefined,"state lookup");return i},comp=(a,b)=>a.map(i=>b[i]),word=(...f)=>f.reduce(comp,id),k=f=>f.join(","),rank=f=>new Set(f).size;
 const transfers=(a,b)=>states.map(x=>idx(move(x,C[a],C[b],L,K,S)));
 let projection=states.map(x=>idx(C.reduce((y,b)=>A(y,b,L,K,S),x)));assert(rank(projection)===8&&k(comp(projection,projection))===k(projection),"projection");
 const e=word(projection,transfers(7,0)),D=C.slice(0,7).map(idx);
 assert(rank(e)===7&&k(comp(e,e))===k(e)&&D.every(i=>e[i]===i),"local identity");
 const swap=(a,b)=>word(e,transfers(a,7),transfers(b,a),transfers(7,b),e);
 const p=swap(0,1),q=word(...Array.from({length:6},(_,i)=>swap(0,i+1)));
 const close=(unit,gens)=>{let Q=[unit],seen=new Set([k(unit)]);for(let i=0;i<Q.length;i++)for(let g of gens){let v=comp(Q[i],g),s=k(v);if(!seen.has(s)){seen.add(s);Q.push(v)}}return Q};
 let G=close(e,[p,q]),restr=G.map(f=>D.map(i=>D.indexOf(f[i])));
 assert(G.length===5040&&new Set(restr.map(k)).size===5040&&G.every(f=>rank(f)===7&&k(comp(e,f))===k(f)&&k(comp(f,e))===k(f)),"S7");
 let hist={};for(let f of G){let v=f,n=1;while(k(v)!==k(e)){v=comp(v,f);n++;assert(n<=12,"order bound")}hist[n]=(hist[n]||0)+1}
 // Verify all seven-point elementary maps on the full domain using projection.
 let fusion=0;for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b){let v=word(e,transfers(a,b),e);assert(D.every((i,j)=>v[i]===D[j===a?b:j]),"local fusion");fusion++}
 // Projection algorithm for arbitrary S and L, K=2: saturate H via fixed word in each phase/sign, then all code inputs twice.
 let projectionChecks=0,projectionProfiles=[];
 for(const [BB,LL,SS] of [[2,1,1],[2,1,2],[2,1,5],[2,2,2],[2,2,3],[2,3,1],[3,2,2]]){
 const codes2=codes(BB,LL,2,SS),base=codes2.filter(x=>x.m.every(v=>v===0)),schedule=base.flatMap(x=>Array(LL*SS).fill(x)).concat(codes2.flatMap(x=>[x,x])),all=[];
 function gen(m,h){for(let r=0;r<=SS;r++)for(let t=0;t<2;t++)for(let s of [-1,1])all.push({m,h,r,t,s});if(m.length<LL)for(let v=0;v<BB;v++)for(let f=1;f<=SS;f++)gen(m.concat(v),h.concat(f))}gen([],[]);
 const Skeys=new Set(codes2.map(key));for(let x of all){let v=schedule.reduce((y,b)=>A(y,b,LL,2,SS),x);assert(Skeys.has(key(v)),"projection image");if(Skeys.has(key(x)))assert(key(v)===key(x),"projection fixes code");projectionChecks++}
 projectionProfiles.push({B:BB,L:LL,K:2,S:SS,states:all.length,schedule:schedule.length});
 }
 return {status:"PASS_EXACT",profileCount:profiles.length,checks,profiles,binary:{B,L,K,S,states:states.length,codes:C.length,projectionRank:rank(projection),groupRank:rank(e),groupOrder:G.length,faithfulRestrictions:new Set(restr.map(k)).size,orders:hist,localFusions:fusion,certificate:{projection,e,p,q}},projectionChecks,projectionProfiles};
}
console.log(JSON.stringify(verify(),null,2));
