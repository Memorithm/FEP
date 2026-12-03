'use strict';
function verifyGlobalSwitch(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 let totals={maps:0,states:0,basinStates:0,deadlineChecks:0,theoremCases:0,theoremStates:0},rows=[],official=[];
 function solve(L,S,d,theta,adj,name){
  let g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),H=S-d,N=S+1,w=adj.length,n=N**w;
  const decode=x=>Array.from({length:w},()=>{let h=x%N;x=Math.floor(x/N);return h}),encode=h=>h.reduceRight((s,v)=>s*N+v,0);
  const F=(h,b)=>Math.max(0,(b?(h?Math.min(S,h+c):g):h)-d);
  let head=new Int32Array(n).fill(-1),link=new Int32Array(n);
  for(let k=0;k<n;k++){let h=decode(k),y=encode(h.map((v,i)=>F(v,adj[i].every(j=>h[j]<theta))));link[k]=head[y];head[y]=k}
  let masks=Array.from({length:2**w},(_,i)=>i).filter(m=>adj.every((ns,i)=>Boolean(m>>i&1)===ns.every(j=>!(m>>j&1))));
  let fixed=m=>Array.from({length:w},(_,i)=>m>>i&1?H:0),report=[];
  for(let J of masks){
   let target=encode(fixed(J)),dist=new Int32Array(n).fill(-1),queue=new Int32Array(n),end=1;queue[0]=target;dist[target]=0;
   for(let k=0;k<end;k++){let x=queue[k];for(let y=head[x];y>=0;y=link[y])if(dist[y]<0){dist[y]=dist[x]+1;queue[end++]=y}}
   totals.basinStates+=end;
   for(let I of masks){if(I===J)continue;
    let src=fixed(I),best=[],cost=Infinity,first=null,rect=src.reduce((z,h,i)=>z+((I>>i&1)&&!(J>>i&1)?H-theta+1:!(I>>i&1)&&(J>>i&1)?theta:0),0);
    for(let k=0;k<end;k++){let x=queue[k],h=decode(x),v=h.reduce((z,h,i)=>z+Math.abs(h-src[i]),0),t=dist[x];if(v<cost){cost=v;first={t,h,cost};if(best.length&&best.at(-1).t===t)best[best.length-1]=first;else best.push(first)}}
    assert(cost<=rect,"global optimum vs rectangle");
    if(w===2&&theta>d&&g>=theta-1+c+d&&g-d>=theta){
      let a=I===1?0:1,b=1-a,h=src.slice();h[a]=theta-1;let x=encode(h);
      let v=c-d,k=Math.ceil(v/d),a2=Math.max(0,theta-1+v-k*d),b2=g-d-k*d,arrival=1+k+Math.max(Math.ceil(a2/d),Math.ceil((H-b2)/v));assert(cost===H-theta+1&&dist[x]===arrival,"theorem optimum and exact arrival");
      let D=H-theta+1;
      for(let k=0;k<n;k++){let h=decode(k);if(h.reduce((z,v,i)=>z+Math.abs(v-src[i]),0)<D){assert(dist[k]<0,"strict lower bound");totals.theoremStates++}}
      totals.theoremCases++;
    }
    for(let t=0;t<best.length;t++){assert(t===0||best[t].t>best[t-1].t&&best[t].cost<best[t-1].cost,"Pareto frontier");totals.deadlineChecks++}
    report.push({I,J,basin:end,rect,global:cost,first,frontier:best});
   }
  }
  totals.maps++;totals.states+=n;return {L,S,d,theta,g,c,H,name,w,states:n,report};
 }
 for(let [L,S] of [[3,8],[6,17],[6,31]]){let c=Math.ceil((S-Math.floor(S/(2*L)))/4);for(let d=1;d<c;d++)for(let theta of [...new Set([d+1,Math.ceil(S/4),Math.floor(S/2),S-d])]){
   if(theta>S-d)continue;
   rows.push(solve(L,S,d,theta,[[1],[0]],"edge"));
   if(S<=17)for(let [name,a] of [["path3",[[1],[0,2],[1]]],["triangle",[[1,2],[0,2],[0,1]]],["ring4",[[1,3],[0,2],[1,3],[0,2]]]])rows.push(solve(L,S,d,theta,a,name));
 }}
 for(let [d,t] of [[7,500],[1,250],[10,500]])official.push(solve(6,1000,d,t,[[1],[0]],"edge"));
 return {status:"PASS_EXACT",totals,rows,official,scope:"reverse reachability from fixed targets; exact global one-shot L1 endpoint/deadline frontiers in tested scalar sectors, official edge exhaustive; C6 symmetric two-group sector follows same recurrence"};
}
console.log(JSON.stringify(verifyGlobalSwitch(),null,2));
