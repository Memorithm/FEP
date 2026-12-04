'use strict';
function verifyMutualBasins(){
 const assert=(v,m)=>{if(!v)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a;
 const profiles=[];for(let L of [2,3,6])for(let S of [5,8,16,17,31,32,63])profiles.push([L,S]);
 const totals={profiles:0,maps:0,states:0,cycles:0,cycleStates:0,rotationStates:0,exclusiveStates:0};
 let rows=[],official=[];
 function classify(L,S,d,theta){
  const g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),r=gcd(c,d),q=c/r,lo=theta-d,hi=lo+c-1,N=S+1,n=N*N;
  const F=(h,b)=>Math.max(0,(b?(h?Math.min(S,h+c):g):h)-d);
  const index=(a,b)=>a*N+b,decode=k=>[Math.floor(k/N),k%N];
  const next=new Int32Array(n),labels=new Int32Array(n).fill(-1),depth=new Int32Array(n),seen=new Int32Array(n),cycles=[],basins=[];
  for(let a=0;a<N;a++)for(let b=0;b<N;b++)next[index(a,b)]=index(F(a,b<theta),F(b,a<theta));
  let stamp=0,maxTransient=0;
  for(let k=0;k<n;k++){
   if(labels[k]>=0)continue;stamp++;let path=[],x=k;
   while(labels[x]<0&&seen[x]!==stamp){seen[x]=stamp;depth[x]=path.length;path.push(x);x=next[x]}
   let id;
   if(labels[x]>=0)id=labels[x];
   else{
    let j=depth[x],cycle=path.slice(j);id=cycles.length;cycles.push(cycle);basins.push(0);
    for(let v of cycle){labels[v]=id;depth[v]=0;basins[id]++}path.length=j;
   }
   for(let j=path.length-1;j>=0;j--){let v=path[j];labels[v]=id;depth[v]=depth[next[v]]+1;maxTransient=Math.max(maxTransient,depth[v]);basins[id]++}
  }
  assert(cycles.length===r*r+2,"attractor count");
  let left=labels[index(S-d,0)],right=labels[index(0,S-d)];assert(left!==right&&cycles[left].length===1&&cycles[right].length===1,"fixed points");
  let rot=0,cycleStates=0;
  for(let [i,cycle] of cycles.entries()){
   cycleStates+=cycle.length;if(i===left||i===right)continue;
   assert(cycle.length===q,"period");
   for(let k of cycle){let [a,b]=decode(k);assert(a>=lo&&a<=hi&&b>=lo&&b<=hi&&Math.floor((a-lo)/r)===Math.floor((b-lo)/r),"synchronous block");rot++}
  }
  assert(rot===c*r,"rotating state count");
  assert(basins[left]===basins[right]&&basins.reduce((a,b)=>a+b,0)===n,"basin symmetry");
  // Classify each initial state independently of the functional graph walk:
  // simultaneous branches reduce to two scalar negative-feedback maps until a split.
  for(let a=0;a<N;a++)for(let b=0;b<N;b++){
   let k=index(a,b),x=a,y=b;
   for(let j=0;j<=2*S+q+2;j++){
    if((x>=theta)!==(y>=theta)){assert(labels[k]===(x>=theta?left:right),"winner prediction");break}
    if(x>=lo&&x<=hi&&y>=lo&&y<=hi&&Math.floor((x-lo)/r)===Math.floor((y-lo)/r)){
     assert(labels[k]!==left&&labels[k]!==right,"synchronous prediction");break;
    }
    assert(j<2*S+q+2,"classification horizon");[x,y]=[F(x,x<theta),F(y,y<theta)];
   }
  }
  if(r===1&&theta<=g-c){let diag=basins.reduce((a,b,i)=>a+(i===left||i===right?0:b),0);assert(diag===N,"exact diagonal basin");for(let a=0;a<N;a++)assert(labels[index(a,a)]!==left&&labels[index(a,a)]!==right,"diagonal");}
  totals.maps++;totals.states+=n;totals.cycles+=cycles.length;totals.cycleStates+=cycleStates;totals.rotationStates+=rot;totals.exclusiveStates+=basins[left]+basins[right];
  return {L,S,g,c,d,theta,r,q,states:n,attractors:cycles.length,rotatingCycles:r*r,rotatingStates:rot,basinLeft:basins[left],basinRight:basins[right],basinRotating:n-basins[left]-basins[right],maxTransient,cycleLengths:[...new Set(cycles.map(x=>x.length))].sort((a,b)=>a-b)};
 }
 for(let [L,S] of profiles){
  let g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4);
  for(let d of [...new Set([1,Math.floor(c/2),c-1])])for(let theta of [...new Set([d+1,Math.ceil(S/4),Math.floor(S/2),S-c+1])]){
   if(d<=0||d>=c||theta<=d||theta+c-1>S)continue;
   rows.push(classify(L,S,d,theta));
  }totals.profiles++;
 }
 for(let [d,theta] of [[1,250],[7,500],[10,500]])official.push(classify(6,1000,d,theta));
 return {status:"PASS_EXACT",totals,rows,official,scope:"exhaustive functional graph of the two-force scalar recurrence; all initial pairs on selected profiles; independent threshold-split classification; not full decorated-state enumeration"};
}
console.log(JSON.stringify(verifyMutualBasins(),null,2));
