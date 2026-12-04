"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const mod=(a,k)=>(a%k+k)%k;
 let graphs=0,vertices=0,arcs=0,rotationChecks=0,components=0,potentialChecks=0,rootsChecked=0,markedStates=0,markedEdges=0,wordChecks=0,alternativePaths=0,reverseStates=0,smallChecks=0,spectrumChecks=0,localGapChecks=0,extraPaths=0;
 const known=[[],[],[],[4,5],[5,4],[5,5,6,7],[6,6,5,4],[6,6,5,5,9,9]];
 const spectrum=[[],[],[],[2,3],[2,3],[2,3,4,5],[2,3,4,5],[2,3,4,5,6,7],[2,3,4,5,6,7],[2,3,4,5,6,7,8,9],[2,3,4,5,6,7,8],[2,3,4,5,6,7,8,9,10,11],[2,3,4,5,6,7,8,9],[2,3,4,5,6,7,8,9,10,11,12,13],[2,3,4,5,6,7,8,9,10,11]];
 const cases=[];
 for(let K=2;K<=16;K++){
  const T=Array.from({length:K},(_,b)=>Array.from({length:K},(_,x)=>{const d=mod(b-x,K);return mod(x+(d===0||2*d===K?0:2*d<K?1:-1),K)}));
  const N=1<<K,pos=Array.from({length:N},(_,s)=>Array.from({length:K},(_,j)=>j).filter(j=>s&(1<<j)));
  const canon=s=>{let m=s;for(let i=1;i<K;i++){s=((s<<1)&(N-1))|(s>>(K-1));m=Math.min(s,m)}return m};
  function replay(w){
   let F=pos[N-1].slice();for(const b of w)F=F.map(x=>T[b][x]);
   const I=[...new Set(F)],seen=new Uint8Array(K),periods=[];
   for(let j=0;j<K;j++){if(seen[j])continue;let x=j,a=[];while(!seen[x]&&!a.includes(x)){a.push(x);x=F[x]}if(a.includes(x))periods.push(a.length-a.indexOf(x));for(const v of a)seen[v]=1}
   check(periods.length>0&&periods.every(r=>r===periods[0]),"common period");
   wordChecks++;return{F,rank:I.length,period:periods[0],local:new Set(I.map(x=>F[x])).size===I.length};
  }
  const rows=[];
  for(let r=2;r<=K-2;r++){
   graphs++;
   const sets=pos.map((p,s)=>p.length===r?s:0).filter(Boolean),ix=new Int32Array(N).fill(-1);sets.forEach((s,i)=>ix[s]=i);
   const M=sets.length,edges=sets.map(()=>[]),rev=sets.map(()=>[]);vertices+=M;
   for(let i=0;i<M;i++)for(let b=0;b<K;b++){
    const p=pos[sets[i]],v=p.map(x=>T[b][x]);let s=0;for(const x of v)s|=1<<x;
    const j=ix[s];if(j<0)continue;
    const w=pos[s].indexOf(v[0]);check(v.every((x,l)=>x===pos[s][(l+w)%r]),"edge rotation");rotationChecks++;
    edges[i].push([j,w,b]);rev[j].push([i,w,b]);arcs++;
   }
   const seen=new Uint8Array(M),finish=[];
   for(let i=0;i<M;i++){if(seen[i])continue;const st=[[i,0]];seen[i]=1;
    while(st.length){const top=st.at(-1),x=top[0];if(top[1]===edges[x].length){finish.push(x);st.pop();continue}const y=edges[x][top[1]++][0];if(!seen[y]){seen[y]=1;st.push([y,0])}}
   }
   check(finish.length===M,"DFS coverage");
   const comp=new Int32Array(M).fill(-1),pot=new Int32Array(M).fill(-1),divs=[];
   for(let a=M-1;a>=0;a--){
    const root=finish[a];if(comp[root]>=0)continue;const id=divs.length,q=[root];comp[root]=id;
    for(let i=0;i<q.length;i++)for(const [y] of rev[q[i]])if(comp[y]<0){comp[y]=id;q.push(y)}
    let g=r;const w=[root];pot[root]=0;
    for(let i=0;i<w.length;i++){const x=w[i];for(const [y,t] of edges[x])if(comp[y]===id){if(pot[y]<0){pot[y]=(pot[x]+t)%r;w.push(y)}g=gcd(g,Math.abs(pot[x]+t-pot[y]));potentialChecks++}}
    check(w.length===q.length,"SCC forward coverage");divs.push(g);components++;
   }
   let best=Infinity,word=null,rootSet=null,local=null,localRank=null,winningRoots=[];
   const eligible=[],dist=new Int32Array(M*r),parent=new Int32Array(M*r),letter=new Int8Array(M*r),queue=new Int32Array(M*r);
   function tryLocal(w){
    for(let j=0;j<w.length;j++){
     const v=w.slice(j).concat(w.slice(0,j)),g=replay(v);
     check(g.period===r,"cyclic word rotation period");
     if(g.local){local=v;localRank=g.rank;return true}
    }return false;
   }
   for(let i=0;i<M;i++){
    if(canon(sets[i])!==sets[i]||divs[comp[i]]!==1)continue;
    eligible.push(i);rootsChecked++;dist.fill(-1);let end=1;queue[0]=i*r;dist[i*r]=0;let won=false;
    for(let a=0;a<end;a++){
     const s=queue[a],x=Math.floor(s/r),z=s%r,L=dist[s];if(L>best)break;markedStates++;
     if(x===i&&gcd(z,r)===1){
      const w=[];let v=s;while(dist[v]>0){w.push(letter[v]);v=parent[v]}w.reverse();
      if(L<best){best=L;word=w;rootSet=sets[i];local=null;localRank=null;winningRoots=[];won=false}
      if(!won){winningRoots.push(i);won=true}
      if(!local)tryLocal(w);continue;
     }
     if(L>=best)continue;
     for(const [y,t,b] of edges[x]){
      if(comp[y]!==comp[i])continue;markedEdges++;
      const v=y*r+(z+t)%r;
      if(dist[v]<0){dist[v]=L+1;parent[v]=s;letter[v]=b;queue[end++]=v}
     }
    }
   }
   // Enumerate all words of specified length returning a coprime shift.
   // Reverse distance supplies a necessary bound, not a heuristic.
   function searchLocal(length,roots,shortestOnly){
    let attempts=0,checkedRoots=0;
    const limit=20000;
    for(const i of roots){
     if(local||attempts>=limit)break;
     checkedRoots++;dist.fill(-1);let end=0;
     for(let z=1;z<r;z++)if(gcd(z,r)===1){const s=i*r+z;dist[s]=0;queue[end++]=s}
     for(let a=0;a<end;a++){
      const s=queue[a],x=Math.floor(s/r),z=s%r,L=dist[s];reverseStates++;if(L>=length)continue;
      for(const [y,t] of rev[x])if(comp[y]===comp[i]){
       const v=y*r+mod(z-t,r);if(dist[v]<0){dist[v]=L+1;queue[end++]=v}
      }
     }
     if(shortestOnly)check(dist[i*r]===length,"reverse shortest path");
     if(dist[i*r]<0||dist[i*r]>length)continue;
     const w=[];
     function dfs(s,remaining){
      if(local||attempts>=limit)return;
      if(remaining===0){check(dist[s]===0,"return with coprime shift");attempts++;if(shortestOnly)alternativePaths++;else extraPaths++;tryLocal(w);return}
      const x=Math.floor(s/r),z=s%r;
      for(const [y,t,b] of edges[x]){
       if(comp[y]!==comp[i])continue;const v=y*r+(z+t)%r;
       if(dist[v]<0||dist[v]>remaining-1||shortestOnly&&dist[v]!==remaining-1)continue;
       w.push(b);dfs(v,remaining-1);w.pop();
       if(local||attempts>=limit)return;
      }
     }
     dfs(i*r,length);
    }
    return {length,attempts,checkedRoots,exhausted:!local&&attempts<limit&&checkedRoots===roots.length};
   }
   const localSearches=[];let localLower=word?best:null;
   if(word&&!local){
    const s=searchLocal(best,winningRoots,true);localSearches.push(s);
    if(!local&&s.exhausted){localGapChecks++;localLower=best+1;
     for(let L=best+1;L<=best+2&&!local;L++){
      const t=searchLocal(L,eligible,false);localSearches.push(t);
      if(!local&&t.exhausted)localLower=L+1;else break;
     }
    }
   }
   if(word){
    const g=replay(word),I=pos[rootSet];check(g.period===r,"cyclic witness period");
    let x=I[0];const orbit=new Set();for(let j=0;j<r;j++){orbit.add(x);x=g.F[x]}
    check(x===I[0]&&orbit.size===r&&I.every(x=>orbit.has(x)),"marked witness orbit");
    check(best>=Math.ceil(K/Math.min(r,Math.floor((K-1)/2),K-r-1)),"analytical bound");
    if(local){const a=replay(local);check(a.local&&a.period===r&&local.length===localLower&&a.rank===localRank,"local witness and minimality")}
   }
   const possible=divs.includes(1);check(possible===Boolean(word),"SCC existence");
   if(K<=9){const e=known[K-2][r-2]??null;check((word?best:null)===e,"complete monoide oracle");if(e!==null)check(local!==null&&local.length===e,"known local equality");smallChecks++}
   rows.push({r,minimum:word?best:null,word,rootSet,localLower,localMinimum:local?local.length:null,localWitness:local,localRank,localSearches});
  }
  check(JSON.stringify(rows.filter(x=>x.minimum!==null).map(x=>x.r))===JSON.stringify(spectrum[K-2]),"A1 exact spectrum");spectrumChecks++;
  cases.push({K,rows});
 }
 return{status:"PASS_EXACT",graphs,vertices,arcs,rotationChecks,components,potentialChecks,rootsChecked,markedStates,markedEdges,wordChecks,alternativePaths,reverseStates,smallChecks,spectrumChecks,localGapChecks,extraPaths,cases};
}
console.log(JSON.stringify(verify(),null,2));
