'use strict';
function verifyThresholdCodes(){
 const assert=(x,s)=>{if(!x)throw Error(s)},cl=(r,S)=>Math.max(0,Math.min(S,r)),key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),sum=a=>a.reduce((s,v)=>s+v,0);
 function A(x,b,L,K,S){const z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t))),P=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),V=[],seen=new Set();for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=x.m.length?Math.floor(w*(K+z)/(2*K)):w;if(e<Math.ceil(S/4))continue;let i=z>0?x.m.findIndex((m,i)=>m===b.m[j]&&!seen.has(i)):-1;if(i>=0){seen.add(i);P[i].h=Math.min(S,P[i].h+Math.ceil(e/4));V.push(e)}else P.push({m:b.m[j],h:e,i:j,res:0})}
 let Q=P.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);for(let v of Q)if(!v.res)V.push(v.h);
 let G=V.length?Math.floor(sum(V)/V.length)-Math.floor(S*V.length/(2*L)):0,d=(b.t-x.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
 return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(x.r+G,S),t:V.length?x.m.length?(x.t+(z>0?step:0)+K)%K:b.t:x.t,s:V.length&&!x.m.length?b.s:x.s}}
 function E(x,b,K){let z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t)));if(!b.m.length||b.m.length>x.m.length||z>=0||!b.m.every((m,i)=>m===x.m[i]))return x;
 let m=[],h=[],loss=0;for(let i=0;i<x.m.length;i++){let d=i<b.m.length?Math.min(x.h[i],Math.floor(Math.min(b.r,b.h[i])*(-z)/K)):0;loss+=d;if(x.h[i]>d){m.push(x.m[i]);h.push(x.h[i]-d)}}return {...x,m,h,r:Math.max(0,x.r-Math.floor(loss/b.m.length))}}
 function codes(B,L,K,S){let tau=Math.ceil(S/4),r=Math.max(0,tau-Math.floor(S/2));return Array.from({length:B},(_,a)=>Array.from({length:K},(_,t)=>[-1,1].map(s=>({m:Array(L).fill(a),h:Array(L).fill(tau),r,t,s})))).flat(2)}
 function move(x,a,b,L,K,S){let tau=Math.ceil(S/4),u={...a,h:a.h.map(()=>1),r:1,s:-a.s};for(let i=0;i<tau;i++)x=E(x,u,K);return A(x,{...b,r:tau},L,K,S)}
 const profiles=[];let transfers=0,swaps=0,primitiveEraseChecks=0,selectiveAdmissionChecks=0;
 for(const [B,L] of [[2,1],[2,2],[3,1]])for(const K of [2,3,4,5,7,9,13])for(const S of [1,2,3,4,5,8,17]){
  const C=codes(B,L,K,S),keys=C.map(key),tau=Math.ceil(S/4);let n=0,m=0;
  // One-unit erasure and threshold admission distinguish the exact phase/sign.
  for(let a=0;a<C.length;a++)for(let k=0;k<C.length;k++){
   let x=C[k],b=C[a],u={...b,h:b.h.map(()=>1),r:1,s:-b.s},y=E(x,u,K);
   if(a!==k)assert(key(x)===key(y),"selective erase");else assert(y.h.every(h=>h===tau-1)&&y.m.length===(tau===1?0:L)&&y.r===Math.max(0,x.r-1),"erase target");
   primitiveEraseChecks++;
   let out=A(x,{...b,r:tau},L,K,S);if(a!==k)assert(key(x)===key(out),"selective admit");selectiveAdmissionChecks++;
  }
  for(let a=0;a<C.length;a++)for(let b=0;b<C.length;b++)if(a!==b)for(let k=0;k<C.length;k++)if(k!==b){assert(key(move(C[k],C[a],C[b],L,K,S))===keys[k===a?b:k],"vacant transfer");n++}
  let omega=C.length-1;for(let a=0;a<omega;a++)for(let b=a+1;b<omega;b++)for(let k=0;k<omega;k++){
   let v=move(move(move(C[k],C[a],C[omega],L,K,S),C[b],C[a],L,K,S),C[omega],C[b],L,K,S);
   assert(key(v)===keys[k===a?b:k===b?a:k],"swap");m++;
  }transfers+=n;swaps+=m;profiles.push({B,L,K,S,codeCount:C.length,transfers:n,swaps:m});
 }
 // Reference scale but targeted six-code sector: all phase/sign combinations for one symbol and an auxiliary.
 let largeChecks=0;const C=codes(2,1,3,1000);for(let a=0;a<C.length;a++)for(let b=0;b<C.length;b++)if(a!==b)for(let k=0;k<C.length;k++)if(k!==b){assert(key(move(C[k],C[a],C[b],1,3,1000))===key(C[k===a?b:k]),"large S");largeChecks++}
 // Exact full-state certificate: five selected codes and one spare on odd K.
 const exact=[];
 for(const S of [1,2,5]){
  const B=2,L=1,K=3,C=codes(B,L,K,S),states=[];
  for(let m=-1;m<B;m++)for(let h=m<0?0:1;h<=(m<0?0:S);h++)for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({m:m<0?[]:[m],h:m<0?[]:[h],r,t,s});
  let I=new Map(states.map((x,i)=>[key(x),i])),id=states.map((_,i)=>i),idx=x=>{let i=I.get(key(x));assert(i!==undefined,"lookup");return i},comp=(a,b)=>a.map(i=>b[i]),word=(...f)=>f.reduce(comp,id),k=f=>f.join(","),rank=f=>new Set(f).size;
  const transfer=(a,b)=>states.map(x=>idx(move(x,C[a],C[b],L,K,S)));
  let omega=5,D=C.slice(0,5).map(idx),swap=(a,b)=>word(transfer(a,omega),transfer(b,a),transfer(omega,b)),p=swap(0,1),q=word(...[1,2,3,4].map(i=>swap(0,i)));
  const close=(unit,gens,bound)=>{let Q=[unit],seen=new Set([k(unit)]),parents=[null];for(let i=0;i<Q.length;i++)for(let j=0;j<gens.length;j++){let v=comp(Q[i],gens[j]),s=k(v);if(!seen.has(s)){if(Q.length>=bound)return null;seen.add(s);Q.push(v);parents.push([i,j])}}return {Q,parents}};
  let T=close(id,[p,q],50000);assert(T!==null,"small closure bound S="+S);
  let minRank=Math.min(...T.Q.map(rank)),i=T.Q.findIndex(f=>rank(f)===minRank),f=T.Q[i],e=f,power=1;while(k(comp(e,e))!==k(e)){e=comp(e,f);power++;assert(power<=10000,"idempotent bound")}
  const ep=word(e,p,e),eq=word(e,q,e),G=close(e,[ep,eq],50000);assert(G!==null,"group closure");
  let restrictions=new Set(G.Q.map(f=>k(D.map(i=>D.indexOf(f[i])))));assert(restrictions.size===120&&G.Q.every(f=>rank(f)===minRank&&k(comp(e,f))===k(f)&&k(comp(f,e))===k(f)),"group quotient");
  // For a finite monoid of bijections on image(e), identity and closure imply group.
  let image=new Set(e);assert(G.Q.every(f=>[...image].every(i=>image.has(f[i]))&&new Set([...image].map(i=>f[i])).size===minRank),"group permutations");
  let path=[];while(T.parents[i]){let [j,g]=T.parents[i];path.push(g);i=j}path.reverse();
  exact.push({B,L,K,S,states:states.length,submonoidSize:T.Q.length,minimumRank:minRank,minimumWord:path,idempotentPower:power,groupOrder:G.Q.length,restrictionOrder:restrictions.size,faithful:G.Q.length===120,certificate:{e,ep,eq}});
 }
 return {status:"PASS_EXACT",profileCount:profiles.length,transfers,swaps,primitiveEraseChecks,selectiveAdmissionChecks,largeChecks,profiles,exact};
}
console.log(JSON.stringify(verifyThresholdCodes(),null,2));
