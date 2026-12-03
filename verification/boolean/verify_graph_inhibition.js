'use strict';
function verifyGraphInhibition(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const path=w=>Array.from({length:w-1},(_,i)=>[i,i+1]),ring=w=>[...path(w),[w-1,0]],clique=w=>Array.from({length:w},(_,i)=>Array.from({length:i},(_,j)=>[i,j])).flat();
 const adj=(w,edges)=>Array.from({length:w},(_,i)=>edges.flatMap(([a,b])=>a===i?[b]:b===i?[a]:[]));
 const totals={graphs:0,states:0,fixed:0,cycles:0,graphMasks:0,witnessSteps:0},rows=[];
 for(let [L,S,d,theta] of [[4,8,1,3],[6,17,1,5],[6,17,2,5]]){
 const g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),N=S+1;
 if(d>=c)continue;
 for(let [name,w,edges] of [["path3",3,path(3)],["ring3",3,ring(3)],["path4",4,path(4)],["ring4",4,ring(4)],["clique4",4,clique(4)],["star4",4,[[0,1],[0,2],[0,3]]],["disjoint4",4,[[0,1],[2,3]]]]){
 let a=adj(w,edges),n=N**w,decode=k=>Array.from({length:w},()=>{let h=k%N;k=Math.floor(k/N);return h}),encode=h=>h.reduceRight((s,v)=>s*N+v,0),map=new Int32Array(n),labels=new Int32Array(n).fill(-1),seen=new Int32Array(n),depth=new Int32Array(n),cycles=[],basins=[];
 for(let k=0;k<n;k++){let h=decode(k);map[k]=encode(h.map((v,i)=>Math.max(0,(a[i].every(j=>h[j]<theta)?v?Math.min(S,v+c):g:v)-d)))}
 let stamp=0,maxTransient=0;
 for(let k=0;k<n;k++){if(labels[k]>=0)continue;let x=k,p=[];stamp++;while(labels[x]<0&&seen[x]!==stamp){seen[x]=stamp;depth[x]=p.length;p.push(x);x=map[x]}let id=labels[x];if(id<0){let j=depth[x],cycle=p.slice(j);id=cycles.length;cycles.push(cycle);basins.push(0);for(let v of cycle){labels[v]=id;depth[v]=0;basins[id]++}p.length=j}for(let j=p.length-1;j>=0;j--){let v=p[j];labels[v]=id;basins[id]++;depth[v]=depth[map[v]]+1;maxTransient=Math.max(maxTransient,depth[v])}}
 let masks=[];for(let m=0;m<2**w;m++){let valid=a.every((nb,i)=>Boolean(m>>i&1)===nb.every(j=>!(m>>j&1)));let h=Array.from({length:w},(_,i)=>m>>i&1?S-d:0),k=encode(h);assert((map[k]===k)===valid,"independent dominating set");if(valid)masks.push(m);totals.graphMasks++}
 let periods={},fixed=[];for(let [i,cy] of cycles.entries()){periods[cy.length]=(periods[cy.length]||0)+1;if(cy.length===1){let h=decode(cy[0]);assert(h.every(v=>v===0||v===S-d),"fixed height");fixed.push(h.reduce((m,v,j)=>m|(v?1<<j:0),0));}}
 assert(fixed.sort((a,b)=>a-b).join()===masks.join(),"all fixed points");assert(basins.reduce((a,b)=>a+b,0)===n,"basin partition");
 rows.push({L,S,d,theta,name,w,states:n,periods,fixedMasks:masks,maxTransient});totals.graphs++;totals.states+=n;totals.fixed+=fixed.length;totals.cycles+=cycles.length-fixed.length;
 }}
 // All simple undirected graphs on six labelled vertices: count maximal independent sets.
 let histogram={},max=0,attaining=0;let pairs=clique(6);
 for(let e=0;e<2**pairs.length;e++){let a=adj(6,pairs.filter((_,i)=>e>>i&1)),count=0;for(let m=0;m<64;m++){if(a.every((nb,i)=>Boolean(m>>i&1)===nb.every(j=>!(m>>j&1))))count++;totals.graphMasks++}histogram[count]=(histogram[count]||0)+1;if(count>max){max=count;attaining=1}else if(count===max)attaining++;}
 let witnesses=[];for(let [L,S,theta] of [[6,17,5],[6,1000,250],[6,1000,50]]){let g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),d=1;assert(g>=2*theta+c-2&&theta>1&&c>1,"witness conditions");let p=2*(g-theta+1),h=[0,theta-1],origin=h.join(),seen=new Set(),min=S,max=0;
 for(let n=0;n<p;n++){assert(!seen.has(h.join()),"minimal period");seen.add(h.join());assert(h.some(Boolean),"nonempty");min=Math.min(min,...h);max=Math.max(max,...h);let on=h.every(v=>v<theta);h=h.map(v=>Math.max(0,(on?(v?Math.min(S,v+c):g):v)-1));totals.witnessSteps++;if(n+1===p/2)assert(h.join()===[theta-1,0].join(),"half period")}
 assert(h.join()===origin,"return");witnesses.push({L,S,theta,g,c,d,period:p,origin:[0,theta-1],min,max});
 }
 return {status:"PASS_EXACT",totals,rows,sixVertexGraphCounts:{graphs:32768,histogram,max,attaining},witnesses,scope:"exhaustive selected small graph functional dynamics; exhaustive labelled six-vertex simple graphs for fixed-state mask counts only; analytical witness cycles in adjacent-pair invariant sector of C4"};
}
console.log(JSON.stringify(verifyGraphInhibition(),null,2));
