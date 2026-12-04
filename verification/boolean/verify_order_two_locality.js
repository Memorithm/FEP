"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)},mod=(x,K)=>(x%K+K)%K,range=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
 const dir=(x,b,K)=>{const a=mod(b-x,K);return a===0||2*a===K?0:2*a<K?1:-1};
 const apply=(F,b,K)=>F.map(x=>mod(x+dir(x,b,K),K));
 function word(K){const m=Math.floor(K/2),t=Math.floor(K/4);
  if(K===6)return[2,3,5,0,1];if(K===8)return[3,4,5,0,1,2];if(K===10)return[5,5,6,0,1,2,3];
  if(K%4===1)return [...range(m,m+t),...range(t-1,m-1)];
  if(K%4===3)return [...range(m,m+t),0,...range(t,m-1)];
  if(K%4===0)return [...range(m-1,m+t-2),t-3,3*t,...range(t-1,m-2)];
  return [...range(m-2,m+t-3),t-5,3*t,3*t+1,...range(t-2,m-3)].map(x=>mod(x,K));
 }
 let constructionSteps=0,blockChecks=0,states=0,terminals=0,edges=0;
 const families=[];
 for(let K=5;K<=301;K++){
  const m=Math.floor(K/2),L=m+2,t=Math.floor(K/4),special=K%4===2&&K>=14,w=word(K);
  check(w.length===L+Number(special),"local length");
  let F=range(0,K-1);
  for(const b of w){F=apply(F,b,K);constructionSteps++}
  const I=[...new Set(F)].sort((a,b)=>a-b);
  check(I.length===(special?4:2)&&I.every(x=>F[x]!==x&&F[F[x]]===x),"local order two");
  const cyc=K===6?w:range(K%2?m:m-1,K%2?2*m+1:2*m).map(x=>mod(x,K));
  check(cyc.length===L,"cyclic length");
  let G=range(0,K-1);for(const b of cyc){G=apply(G,b,K);constructionSteps++}
  check(G.some((x,j)=>x!==j&&G[x]===j),"cycle order two");
  // Closed formula for consecutive targets, checked directly on all inputs
  // for the two block lengths needed by the analytic constructions.
  for(const n of [t,t+1])for(const b of [0,m,m-1,t-2]){
   let H=range(0,K-1);for(let i=0;i<n;i++)H=apply(H,b+i,K);
   for(let x=0;x<K;x++){
    const y=mod(x-b,K);let z;
    if(y===0)z=K-1;
    else if(2*y<K)z=y-2*n>=0?y-2*n:K-1;
    else if(2*y===K)z=m+1-2*n>=0?m+1-2*n:K-1;
    else z=y;
    check(H[x]===mod(b+n+z,K),"consecutive block");blockChecks++;
   }
  }
  families.push({K,cycleLength:L,localUpper:w.length,localRank:I.length,localImage:I,localPermutation:I.map(x=>F[x]),word:w});
 }
 // Exact negative searches at the cyclic minimum. Translation and
 // reflection normalize the lift to 0,a -> a,K, a<=floor(K/2).
 const exclusions=[];
 for(let K=14;K<=58;K+=4){
  const m=K/2,L=m+2,T=range(0,K-1).map(b=>range(0,K-1).map(x=>dir(x,b,K)));
  const rows=[];
  for(let a=K-L;a<=m;a++){
   const memo=new Set();let visits=0,ends=0,extensions=0;
   function dfs(i,x,y,F){
    if(Math.abs(a-x)>L-i||Math.abs(K-y)>L-i)return;
    if(i===L){
     if(x!==a||y!==K)return;
     ends++;const I=new Set(F);
     check(new Set([...I].map(z=>F[z])).size!==I.size,"unexpected local witness K="+K+" a="+a);
     return;
    }
    const key=i+":"+x+":"+y+":"+String.fromCharCode(...F);
    if(memo.has(key))return;memo.add(key);visits++;
    for(let b=0;b<K;b++){
     const xx=x+T[b][mod(x,K)],yy=y+T[b][mod(y,K)];
     if(mod(xx,K)===mod(yy,K)||Math.abs(a-xx)>L-i-1||Math.abs(K-yy)>L-i-1)continue;
     extensions++;dfs(i+1,xx,yy,F.map(z=>mod(z+T[b][z],K)));
    }
   }
   dfs(0,0,a,range(0,K-1));states+=visits;terminals+=ends;edges+=extensions;
   rows.push({a,visits,terminals:ends,extensions});
  }
  exclusions.push({K,cycleMinimum:L,localMinimum:L+1,rows});
 }
 return {status:"PASS_EXACT",constructionSteps,blockChecks,states,terminals,edges,families,exclusions};
}
console.log(JSON.stringify(verify(),null,2));
