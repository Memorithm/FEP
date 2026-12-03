'use strict';
function verifyNetworkBasins(){
 const assert=(v,m)=>{if(!v)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a;
 const binom=(n,k)=>{let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
 let totals={maps:0,states:0,attractors:0,periodicStates:0,basinComparisons:0,itineraryChecks:0},rows=[],official=[];
 function classify(L,S,d,theta,w,exhaustive){
  const g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),r=gcd(c,d),q=c/r,lo=theta-d,hi=lo+c-1,N=S+1;
  const F=(h,b)=>Math.max(0,(b?(h?Math.min(S,h+c):g):h)-d),neg=h=>F(h,h<theta);
  let histories=Array.from({length:N},(_,h)=>({h,x:h,word:""})),steps=0;
  while(histories.some(v=>v.x<lo||v.x>hi)){
   for(let v of histories){v.word+=v.x>=theta?"1":"0";v.x=neg(v.x)}
   assert(++steps<=S+1,"scalar transient bound");
  }
  const transient=steps;
  for(let n=0;n<q;n++)for(let v of histories){v.word+=v.x>=theta?"1":"0";v.x=neg(v.x)}
  let trie={n:0};for(let v of histories){let node=trie;node.n++;for(let b of v.word){node[b]??={n:0};node=node[b];node.n++}}
  let byK=Array(w+1).fill(0n),rot=0n,leaves=0,leafSizes={};
  function visit(t){
   if(!t[0]&&!t[1]){rot+=BigInt(t.n)**BigInt(w);leaves++;leafSizes[t.n]=(leafSizes[t.n]||0)+1;return}
   if(t[0]&&t[1])for(let k=1;k<w;k++)byK[k]+=BigInt(t[1].n)**BigInt(k)*BigInt(t[0].n)**BigInt(w-k);
   if(t[0])visit(t[0]);if(t[1])visit(t[1]);
  }visit(trie);
  let stateCount=BigInt(N)**BigInt(w),fixed=2**w-2,cyc=BigInt(r)**BigInt(w),rotStates=cyc*BigInt(q);
  assert(rot+byK.reduce((a,b,k)=>a+binom(w,k)*b,0n)===stateCount,"partition");
  if(r===1&&theta<=g-c){assert(leaves===N&&rot===BigInt(N),"diagonal");}
  if(exhaustive){
   let n=Number(stateCount),next=new Int32Array(n),labels=new Int32Array(n).fill(-1),depth=new Int32Array(n),seen=new Int32Array(n),cycles=[],basins=[];
   const decode=v=>Array.from({length:w},()=>{let h=v%N;v=Math.floor(v/N);return h}),encode=a=>a.reduceRight((s,h)=>s*N+h,0);
   for(let i=0;i<n;i++){let a=decode(i),k=a.filter(h=>h>=theta).length;next[i]=encode(a.map(h=>F(h,k===0||k<w&&h>=theta)))}
   let stamp=0;
   for(let i=0;i<n;i++){if(labels[i]>=0)continue;let x=i,path=[];stamp++;
    while(labels[x]<0&&seen[x]!==stamp){seen[x]=stamp;depth[x]=path.length;path.push(x);x=next[x]}
    let id=labels[x];
    if(id<0){let j=depth[x],cycle=path.slice(j);id=cycles.length;cycles.push(cycle);basins.push(0);for(let z of cycle){labels[z]=id;basins[id]++}path.length=j}
    for(let z of path){labels[z]=id;basins[id]++}
   }
   assert(BigInt(cycles.length)===BigInt(fixed)+cyc,"cycle count");
   let fixedCount=0,periodic=0,rotBasin=0,rotCount=0;
   for(let [i,cycle] of cycles.entries()){
    if(cycle.length===1){let a=decode(cycle[0]),k=a.filter(h=>h===S-d).length;assert(k>0&&k<w&&a.every(h=>h===0||h===S-d),"fixed shape");assert(BigInt(basins[i])===byK[k],"fixed basin size");fixedCount++;totals.basinComparisons++}
    else {assert(cycle.length===q,"period");for(let z of cycle){let a=decode(z);assert(a.every(h=>h>=lo&&h<=hi&&Math.floor((h-lo)/r)===Math.floor((a[0]-lo)/r)),"synchronized block")}rotCount++;periodic+=cycle.length;rotBasin+=basins[i]}
   }
   assert(fixedCount===fixed&&BigInt(rotCount)===cyc&&BigInt(periodic)===rotStates&&BigInt(rotBasin)===rot,"rotating basin");totals.basinComparisons++;
   for(let i=0;i<n;i++){let a=decode(i),words=a.map(h=>histories[h].word),mask=0;
    for(let j=0;j<words[0].length;j++){mask=words.reduce((m,v,k)=>m|(Number(v[j])<<k),0);if(mask!==0&&mask!==2**w-1)break;mask=0}
    let cycle=cycles[labels[i]];
    if(mask){assert(cycle.length===1&&decode(cycle[0]).every((h,k)=>h===(mask>>k&1?S-d:0)),"itinerary fixed identity")}else assert(cycle.length===q,"itinerary periodic");
    totals.itineraryChecks++;
   }
   totals.maps++;totals.states+=n;totals.attractors+=cycles.length;totals.periodicStates+=periodic;
  }
  return {L,S,d,theta,w,g,c,r,q,stateCount:String(stateCount),fixed,cycles:String(cyc),rotatingStates:String(rotStates),rotatingBasin:String(rot),fixedBasinBySubsetSize:byK.slice(1,w).map(String),itineraryLength:transient+q,leafCount:leaves,leafSizes};
 }
 for(let L of [3,4,6])for(let S of [5,8,12,16,17,31])for(let w=3;w<=Math.min(L,4);w++){
  let c=Math.ceil((S-Math.floor(S/(2*L)))/4);
  if((S+1)**w>150000)continue;
  for(let d of [...new Set([1,Math.floor(c/2),c-1])])for(let theta of [...new Set([d+1,Math.ceil(S/4),S-c+1])]){
   if(d>0&&d<c&&theta>d&&theta+c-1<=S)rows.push(classify(L,S,d,theta,w,true))
  }
 }
 for(let w of [2,3,6])for(let d of [7,10])official.push(classify(6,1000,d,500,w,w===2));
 return {status:"PASS_EXACT",totals,rows,official,scope:"collective inhibition, exact itinerary trie and exhaustive small functional graphs; official widths 3 and 6 counted analytically by trie without enumerating Cartesian products"};
}
console.log(JSON.stringify(verifyNetworkBasins(),null,2));
