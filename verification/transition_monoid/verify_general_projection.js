'use strict';
function verifyGeneralProjection(){
 const assert=(x,m)=>{if(!x)throw Error(m)},key=x=>JSON.stringify([x.m,x.h,x.r,x.t,x.s]),cl=(r,S)=>Math.max(0,Math.min(S,r));
 function A(x,b,L,K,S){
  const z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t))),P=x.m.map((m,i)=>({m,h:x.h[i],i,res:1})),V=[],seen=new Set();
  for(let j=0;j<b.m.length;j++){let w=Math.min(b.r,b.h[j]),e=x.m.length?Math.floor(w*(K+z)/(2*K)):w;if(e<Math.ceil(S/4))continue;
   let i=z>0?x.m.findIndex((m,i)=>m===b.m[j]&&!seen.has(i)):-1;
   if(i>=0){seen.add(i);P[i].h=Math.min(S,P[i].h+Math.ceil(e/4));V.push(e)}else P.push({m:b.m[j],h:e,i:j,res:0});
  }
  let Q=P.sort((a,b)=>b.h-a.h||b.res-a.res||a.i-b.i).slice(0,L).sort((a,b)=>b.res-a.res||a.i-b.i);for(let v of Q)if(!v.res)V.push(v.h);
  let G=V.length?Math.floor(V.reduce((s,v)=>s+v,0)/V.length)-Math.floor(S*V.length/(2*L)):0,d=(b.t-x.t+K)%K,step=d===0||2*d===K?0:2*d<K?1:-1;
  return {m:Q.map(v=>v.m),h:Q.map(v=>v.h),r:cl(x.r+G,S),t:V.length?x.m.length?(x.t+(z>0?step:0)+K)%K:b.t:x.t,s:V.length&&!x.m.length?b.s:x.s};
 }
 function E(x,b,K){let z=x.s*b.s*(K-2*Math.min(Math.abs(x.t-b.t),K-Math.abs(x.t-b.t)));if(!b.m.length||b.m.length>x.m.length||z>=0||!b.m.every((m,i)=>m===x.m[i]))return x;
  let m=[],h=[],loss=0;for(let i=0;i<x.m.length;i++){let d=i<b.m.length?Math.min(x.h[i],Math.floor(Math.min(b.r,b.h[i])*(-z)/K)):0;loss+=d;if(x.h[i]>d){m.push(x.m[i]);h.push(x.h[i]-d)}}return {...x,m,h,r:Math.max(0,x.r-Math.floor(loss/b.m.length))};
 }
 const profiles=[[2,1,3,5],[2,2,2,2],[2,2,3,2],[2,2,3,3],[2,2,5,5],[2,3,2,1],[2,3,3,2],[3,2,3,2]];
 let totals={profiles:0,states:0,captureChecks:0,captureFixedCodeChecks:0,greedyBlocks:0,greedyStateApplications:0,projectionChecks:0,localFusionChecks:0},rows=[],example=null;
 for(const [B,L,K,S] of profiles){
  let tau=Math.ceil(S/4),g=Math.max(0,tau-Math.floor(S/2)),q=Math.ceil((S-1)/(L*tau)),C=[],states=[];
  for(let a=0;a<B;a++)for(let t=0;t<K;t++)for(let s of [-1,1])C.push({m:Array(L).fill(a),h:Array(L).fill(tau),r:g,t,s});
  function gen(m,h){for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(let s of [-1,1])states.push({m,h,r,t,s});if(m.length<L)for(let a=0;a<B;a++)for(let f=1;f<=S;f++)gen(m.concat(a),h.concat(f))}gen([],[]);
  const Ckeys=new Set(C.map(key)),idx=new Map(states.map((x,i)=>[key(x),i]));
  const install=(x,c)=>A(x,{...c,r:tau},L,K,S),wipe=(x,c,n)=>{let b={m:[c.m[0]],h:[1],r:1,t:c.t,s:-c.s};for(let k=0;k<n;k++)x=E(x,b,K);return x};
  function block(x,c){let y=install(x,c);y=install(wipe(y,c,L*S),c);for(let j=0;j<q;j++)y=install(wipe(y,c,L*tau),c);return y;}
  const plan=x=>{let mixed=new Set(x.m).size>1,c=x.m.length&&!mixed?C.find(c=>c.m[0]===x.m[0]&&c.t===x.t&&c.s===x.s):C[0];return {c,erase:mixed?{m:x.m,h:x.m.map(()=>S),r:S,t:x.t,s:-x.s}:null}};
  const apply=(x,w)=>block(w.erase?E(x,w.erase,K):x,w.c);
  const ccache=new Set();
  for(let x of states){
   const w=plan(x);assert(key(apply(x,w))===key(w.c),"capture "+[B,L,K,S,JSON.stringify(x)]);totals.captureChecks++;
   let k=JSON.stringify(w);if(!ccache.has(k)){ccache.add(k);for(let c of C){assert(key(apply(c,w))===key(c),"fix codes");totals.captureFixedCodeChecks++;}}
  }
  let maps=states.map((_,i)=>i),schedule=[];
  // Process original states one at a time; each prefix image in C is preserved forever.
  for(let i=0;i<maps.length;i++){
   let x=states[maps[i]];if(Ckeys.has(key(x)))continue;let w=plan(x);
   maps=maps.map(j=>{let k=idx.get(key(apply(states[j],w)));assert(k!==undefined,"lookup");return k});
   assert(Ckeys.has(key(states[maps[i]])),"greedy capture");schedule.push(w);totals.greedyBlocks++;totals.greedyStateApplications+=states.length;
  }
  assert(new Set(maps).size===C.length,"rank");
  for(let i=0;i<maps.length;i++){assert(Ckeys.has(key(states[maps[i]]))&&maps[maps[i]]===maps[i],"projection");if(Ckeys.has(key(states[i])))assert(maps[i]===i,"fixed");totals.projectionChecks++;}
  // Use the ordinary full-word selective fusions from §9, not the singleton normalizer.
  const eraseCode=(x,c)=>{let u={...c,h:c.h.map(()=>1),r:1,s:-c.s};for(let j=0;j<tau;j++)x=E(x,u,K);return x};
  const fusion=(x,a,b)=>install(eraseCode(eraseCode(x,a),b),b),D=C.slice(0,-1),omega=C.at(-1),e=maps.map(i=>idx.get(key(fusion(states[i],omega,D[0]))));
  assert(new Set(e).size===D.length&&e.every(i=>e[i]===i),"local identity");
  for(let a=0;a<D.length;a++)for(let b=0;b<D.length;b++)if(a!==b)for(let k=0;k<D.length;k++){assert(key(fusion(D[k],D[a],D[b]))===key(D[k===a?b:k]),"fusion");totals.localFusionChecks++;}
  let maxBlock=2+L*S+q*(L*tau+1),len=schedule.reduce((s,w)=>s+maxBlock+Number(!!w.erase),0);
  rows.push({B,L,K,S,states:states.length,codes:C.length,localRank:D.length,greedyBlocks:schedule.length,primitiveLength:len,projectionRank:new Set(maps).size});
  if(B===2&&L===2&&K===3&&S===3)example={schedule,projection:maps,localIdentity:e};
  totals.states+=states.length;totals.profiles++;
 }
 return {status:"PASS_EXACT",totals,rows,example};
}
console.log(JSON.stringify(verifyGeneralProjection(),null,2));
