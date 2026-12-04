"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 let roots=0,liveRoots=0,markedStates=0,markedEdges=0,fullStates=0,duplicateStates=0,terminalStates=0,fullEdges=0;
 const rows=[];
 for(const K of [12,16,18,20,22,24]){
  const L=K/2,mod=x=>(x%K+K)%K,dir=(x,b)=>{const a=mod(b-x);return a===0||a===L?0:a<L?1:-1};
  const T=Array.from({length:K},(_,b)=>Array.from({length:K},(_,x)=>dir(x,b)));
  const rad=L+1,key=e=>e.reduce((s,x)=>s*rad+x,0),rankHist=new Map(),initial=Array.from({length:K},(_,i)=>i);
  const counters=()=>({roots,liveRoots,markedStates,markedEdges,fullStates,duplicateStates,terminalStates,fullEdges});
  const before=counters();
  for(let a=1;a<=L;a++)for(let b=a;b<=L;b++)for(let c=a;c<=L;c++){
   const d=K-a-b-c;if(d<a||d>L)continue;
   const g=[a,b,c,d],pos=[0,a,a+b,a+b+c],goal=g.map(x=>L-x);
   if(goal.some(x=>x%2))continue;
   roots++;const memo=new Map(),adj=new Map();
   function live(e,i){
    check(e.reduce((s,x)=>s+x,0)===2*i,"depth from total deficit");
    const k=key(e);if(memo.has(k))return memo.get(k);
    markedStates++;
    if(i===L){const ok=e.every((x,j)=>x===goal[j]);memo.set(k,ok);return ok}
    const p=pos.map((x,j)=>mod(x+i-e[j])),ok=[];
    for(let b=0;b<K;b++){
     const v=p.map(x=>1-T[b][x]);
     if(v.filter(x=>x===2).length!==1||v.some(x=>x===1))continue;
     const f=e.map((x,j)=>x+v[j]);
     if(f.some((x,j)=>x>goal[j]||goal[j]-x>2*(L-i-1))||g.some((x,j)=>x+f[j]-f[(j+1)%4]<=0))continue;
     markedEdges++;
     if(live(f,i+1))ok.push([f,b])
    }
    adj.set(k,ok);memo.set(k,ok.length>0);return ok.length>0
   }
   if(!live([0,0,0,0],0))continue;liveRoots++;
   const seen=new Set();
   function dfs(e,i,F){
    const k=key(e)+":"+String.fromCharCode(...F);if(seen.has(k)){duplicateStates++;return}seen.add(k);fullStates++;
    check(pos.every((x,j)=>F[x]===mod(x+i-e[j])),"marked/full replay invariant");
    if(i===L){
     terminalStates++;const I=[...new Set(F)];
     check(pos.every((x,j)=>F[x]===pos[(j+1)%4]),"terminal cycle");
     check(!I.every(x=>F[F[F[F[x]]]]===x&&F[F[x]]!==x),"unexpected local minimum");
     rankHist.set(I.length,(rankHist.get(I.length)||0)+1);return
    }
    for(const [f,b] of adj.get(key(e))){fullEdges++;dfs(f,i+1,F.map(x=>mod(x+T[b][x])))}
   }
   dfs([0,0,0,0],0,initial);
  }
  check(rankHist.size>0,"cyclic witnesses");
  const after=counters(),counts=Object.fromEntries(Object.keys(after).map(k=>[k,after[k]-before[k]]));
  rows.push({K,cycleMinimum:L,localMinimum:L+1,counts,rankHistogram:[...rankHist].sort((a,b)=>a[0]-b[0])});
 }
 return {status:"PASS_EXACT",roots,liveRoots,markedStates,markedEdges,fullStates,duplicateStates,terminalStates,fullEdges,rows}
}
console.log(JSON.stringify(verify(),null,2));
