"use strict";

function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let profiles=0, sync=0, exceptional=0, pairEdges=0, pairStates=0, resetSteps=0, maxReset=0;
 const groups=[];
 for(let p=1;p<=100;p++)for(let q=0;q<p;q++){
  if(gcd(p,q)!==1)continue;
  const mod=d=>((d%p)+p)%p;
  const u=d=>{const r=mod(d*q);return r===0||2*r===p?0:2*r<p?1:-1};
  const T=(x,b)=>mod(x+u(b-x));
  const rev=Array.from({length:p},()=>[]);
  for(let d=0;d<p;d++)for(let b=0;b<p;b++){rev[mod(T(d,b)-T(0,b))].push([d,b]);pairEdges++}
  const dist=Array(p).fill(-1), policy=Array(p).fill(-1),queue=[0];dist[0]=0;
  for(let i=0;i<queue.length;i++)for(const [d,b] of rev[queue[i]])if(dist[d]<0){dist[d]=dist[queue[i]]+1;policy[d]=b;queue.push(d)}
  const exception=p<=2||(p%2===1&&2*q===p+1);
  assert(queue.length===(exception?1:p),`pair classification ${p},${q}`);
  pairStates+=p;profiles++;
  if(exception){
   exceptional++;
   for(let b=0;b<p;b++){
    const perm=Array.from({length:p},(_,x)=>T(x,b));
    assert(new Set(perm).size===p,`permutation ${p},${q}`);
    assert(perm.every((y,x)=>perm[y]===x),`involution ${p},${q}`);
   }
   if(p>=3&&p<=7){
    const id=Array.from({length:p},(_,x)=>x), seen=new Set([id.join(",")]), work=[id];
    for(let i=0;i<work.length;i++)for(let b=0;b<p;b++){
     const perm=work[i].map(x=>T(x,b)), key=perm.join(",");
     if(!seen.has(key)){seen.add(key);work.push(perm)}
    }
    const factorial=Array.from({length:p},(_,i)=>i+1).reduce((a,b)=>a*b,1);
    assert(seen.size===factorial/(p%4===1?2:1),`group ${p}`);
    groups.push({p,order:seen.size})
   }
  }else{
   sync++;
   let image=Array.from({length:p},(_,x)=>x),steps=0;
   while(image.length>1){
    let x=image[0],y=image[1];
    while(x!==y){
     const d=mod(y-x),b=mod(x+policy[d]);
     assert(dist[mod(T(y,b)-T(x,b))]===dist[d]-1,`policy ${p},${q}`);
     image=[...new Set(image.map(z=>T(z,b)))];
     x=T(x,b);y=T(y,b);steps++;
    }
   }
   assert(steps<=(p-1)*(Math.floor(p/2)+1),`bound ${p},${q}`);
   resetSteps+=steps;maxReset=Math.max(maxReset,steps);
  }
 }
 return {profiles,sync,exceptional,pairEdges,pairStates,resetSteps,maxReset,groups}
}
console.log(JSON.stringify(verify()));
