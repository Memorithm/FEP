'use strict';
function verify(){
 const assert=(x,s)=>{if(!x)throw Error(s)}, key=f=>f.join(","), comp=(a,b)=>a.map(i=>b[i]), rank=f=>new Set(f).size;
 function assemble(a,b,K,L,S){
  const z=a.s*b.s*(K-2*Math.min(Math.abs(a.t-b.t),K-Math.abs(a.t-b.t))),tau=Math.ceil(S/4);
  let p=a.m.length,P=a.m.map((m,i)=>({m,h:a.h[i],i,res:1})),V=[],used=new Set();
  for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=p?Math.floor(w*(K+z)/(2*K)):w;if(e<tau)continue;
   let i=z>0?a.m.findIndex((v,i)=>v===b.m[j]&&!used.has(i)):-1;
   if(i>=0){used.add(i);P[i].h=Math.min(S,P[i].h+Math.ceil(e/4));V.push(e)}else P.push({m:b.m[j],h:e,i:j,res:0});
  }
  let Q=[];while(Q.length<L&&P.length){let k=0;for(let i=1;i<P.length;i++){let x=P[i],y=P[k];if(x.h>y.h||x.h===y.h&&(x.res>y.res||x.res===y.res&&x.i<y.i))k=i}Q.push(P.splice(k,1)[0])}
  for(let x of Q)if(!x.res)V.push(x.h);Q.sort((a,b)=>b.res-a.res||a.i-b.i);let G=V.length?Math.floor(V.reduce((s,v)=>s+v,0)/V.length)-Math.floor(S*V.length/(2*L)):0;
  let d=(b.t-a.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
  return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:Math.min(S,Math.max(0,a.r+G)),t:V.length?p?(a.t+(z>0?step:0)+K)%K:b.t:a.t,s:V.length&&!p?b.s:a.s};
 }
 function erase(a,b,K){let z=a.s*b.s*(K-2*Math.min(Math.abs(a.t-b.t),K-Math.abs(a.t-b.t)));if(!b.m.length||b.m.length>a.m.length||z>=0||!b.m.every((m,i)=>m===a.m[i]))return a;
 let m=[],h=[],loss=0;for(let i=0;i<a.m.length;i++){let d=i<b.m.length?Math.min(a.h[i],Math.floor(Math.min(b.r,b.h[i])*(-z)/K)):0;loss+=d;if(a.h[i]>d){m.push(a.m[i]);h.push(a.h[i]-d)}}return {...a,m,h,r:Math.max(0,a.r-Math.floor(loss/b.m.length))}}
 const code=(i,L,S)=>({m:Array(L).fill(i),h:Array(L).fill(S),r:S,t:0,s:1});
 const kill=(i,L)=>({m:Array(L).fill(i),h:Array(L).fill(1),r:1,t:0,s:-1});
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 let checks=0,profiles=[];
 for(let L=1;L<=8;L++)for(let K=2;K<=12;K++)for(let S of [1,2,3,4,5,16,63,1000]){
  let B=6,n=0;for(let i=0;i<B;i++)for(let j=0;j<B;j++)if(i!==j)for(let k=0;k<B;k++){
   let x=code(k,L,S),out=assemble(erase(x,kill(i,L),K),code(j,L,S),K,L,S);
   assert(same(out,code(k===i?j:k,L,S)),"elementary action");n++;
  }checks+=n;profiles.push({B,L,K,S,checks:n});
 }
 const official={B:36,L:6,K:8,S:1000,checks:0};for(let i=0;i<36;i++)for(let j=0;j<36;j++)if(i!==j)for(let k=0;k<36;k++){
  const out=assemble(erase(code(k,6,1000),kill(i,6),8),code(j,6,1000),8,6,1000);
  assert(same(out,code(k===i?j:k,6,1000)),"official action");official.checks++;
 }
 // Complete state maps for the 156-state profile.
 const states=[];for(let m=-1;m<6;m++)for(let h=m<0?0:1;h<=(m<0?0:2);h++)for(let r=0;r<=2;r++)for(let t=0;t<2;t++)for(let s of [-1,1])states.push({m:m<0?[]:[m],h:m<0?[]:[h],r,t,s});
 const lookup=new Map(states.map((x,i)=>[JSON.stringify(x),i])),id=states.map((_,i)=>i),idx=x=>{let i=lookup.get(JSON.stringify(x));assert(i!==undefined,"state lookup");return i};
 const word=(...v)=>v.reduce(comp,id), elementary=(a,b)=>states.map(x=>idx(assemble(erase(x,kill(a,1),2),code(b,1,2),2,1,2)));
 const swap=(a,b)=>word(elementary(a,5),elementary(b,a),elementary(5,b));
 const p=swap(0,1),q=word(swap(0,1),swap(0,2),swap(0,3),swap(0,4)),domain=Array.from({length:5},(_,i)=>idx(code(i,1,2))),perm=f=>domain.map(i=>domain.indexOf(f[i]));
 const close=(unit,gens)=>{let Q=[unit],seen=new Set([key(unit)]);for(let i=0;i<Q.length;i++)for(let g of gens){let x=comp(Q[i],g),k=key(x);if(!seen.has(k)){seen.add(k);Q.push(x);assert(Q.length<=100000,"closure limit")}}return Q};
 const T=close(id,[p,q]),e=word(q,q,q,q,q),ep=word(e,p,e),eq=word(e,q,e);
 assert(T.length===123&&Math.min(...T.map(rank))===118&&rank(e)===118&&key(comp(e,e))===key(e),"idempotent");
 const G=close(e,[ep,eq]),gs=new Set(G.map(key)),restrict=new Set(G.map(f=>key(perm(f))));
 assert(G.length===120&&restrict.size===120,"S5 faithful");
 const inverses=new Map();for(let x of G){assert(rank(x)===118&&key(comp(e,x))===key(x)&&key(comp(x,e))===key(x),"group identity");let inv=G.find(y=>key(comp(x,y))===key(e)&&key(comp(y,x))===key(e));assert(inv,"inverse");inverses.set(key(x),inv)}
 let products=0;for(let x of G)for(let y of G){assert(gs.has(key(comp(x,y))),"group closure");products++}
 function derived(A){const comms=new Map();for(let x of A)for(let y of A){const z=word(inverses.get(key(x)),inverses.get(key(y)),x,y);comms.set(key(z),z)}return close(e,[...comms.values()])}
 let D=derived(G),D2=derived(D);assert(D.length===60&&D2.length===60&&new Set(D2.map(key)).size===60&&D2.every(f=>D.some(g=>key(f)===key(g))),"derived subgroup");
 // Verify 60-element derived group consists exactly of even permutations.
 const parity=p=>p.reduce((s,x,i)=>s+p.slice(i+1).filter(y=>y<x).length,0)%2;assert(D.every(x=>parity(perm(x))===0),"A5");
 let hist={};for(let g of G){let n=1,h=g;while(key(h)!==key(e)){h=comp(h,g);n++;assert(n<=120,"order")}hist[n]=(hist[n]||0)+1}
 return {status:"PASS_EXACT",profileCount:profiles.length,normalizedElementaryChecks:checks,official,small:{B:6,L:1,K:2,S:2,N:states.length,submonoidSize:T.length,minimumRank:118,idempotent:"q^5",p:perm(p),q:perm(q),groupOrder:G.length,faithfulRestriction:restrict.size,derivedSeries:[120,60,60],groupProducts:products,orders:hist,certificate:{e,ep,eq}}};
}
console.log(JSON.stringify(verify(),null,2));
