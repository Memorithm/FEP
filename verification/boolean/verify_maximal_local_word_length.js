"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const mod=(a,k)=>(a%k+k)%k;
 const key=f=>String.fromCharCode(...f);
 let completeStates=0,completeEdges=0,rankStates=0,rankEdges=0,formulaChecks=0,wordChecks=0;
 function letters(K){return Array.from({length:K},(_,b)=>Array.from({length:K},(_,x)=>{const d=mod(b-x,K);return mod(x+(d===0||2*d===K?0:2*d<K?1:-1),K)}))}
 function cycles(f){
  const done=new Uint8Array(f.length),out=[];
  for(let j=0;j<f.length;j++){if(done[j])continue;let x=j,a=[];while(!done[x]&&!a.includes(x)){a.push(x);x=f[x]}if(a.includes(x))out.push(a.slice(a.indexOf(x)));for(const v of a)done[v]=1}
  return out
 }
 function local(f){const I=[...new Set(f)].sort((a,b)=>a-b),r=I.length,s=I.indexOf(f[I[0]]);
  if(new Set(I.map(x=>f[x])).size!==r)return null;
  check(I.every((x,j)=>f[x]===I[(j+s)%r]),"local rotation");
  return {r,s,order:r/gcd(r,s)}
 }
 const complete=[];
 for(let K=2;K<=9;K++){
  const T=letters(K),I=Array.from({length:K},(_,x)=>x),queue=[{f:I,L:0}],seen=new Set([key(I)]),cycleMin=new Map(),localMin=new Map();
  for(let i=0;i<queue.length;i++){
   const {f,L}=queue[i];completeStates++;
   const cs=cycles(f),r=cs[0].length;check(cs.every(c=>c.length===r),"common cycle period");
   if(r>1&&!cycleMin.has(r))cycleMin.set(r,L);
   const g=local(f);if(g&&g.order>1&&!localMin.has(g.order))localMin.set(g.order,L);
   for(const t of T){const v=f.map(x=>t[x]),k=key(v);completeEdges++;if(!seen.has(k)){seen.add(k);queue.push({f:v,L:L+1})}}
  }
  complete.push({K,states:queue.length,periods:[...cycleMin].sort((a,b)=>a[0]-b[0]).map(([r,L])=>({r,cycleMinimum:L,localMinimum:localMin.get(r)??null}))})
 }
 const rank=[];
 for(let K=5;K<=41;K+=2){
  const mu=(K-1)/2,r=K-2,T=letters(K),start=T[0],queue=[{f:start,b:0,L:1}],seen=new Set([key(start)]),byClass=new Map();
  for(let i=0;i<queue.length;i++){
   const {f,b,L}=queue[i];rankStates++;
   check(new Set(f).size===r,"maximal rank");
   const g=local(f),eps=b===mod(-mu,K)?1:b===mu?-1:0;
   check(Boolean(g)===Boolean(eps),"closed image criterion");
   if(g){
    const t=g.s<=Math.floor(r/2)?g.s:g.s-r;
    const predicted=t===0?2:K*Math.abs(t)+(Math.sign(t)===eps?0:2);
    check(L===predicted,"exact local length K="+K+" b="+b+" s="+g.s+" actual="+L+" expected="+predicted);formulaChecks++;
    const idx=eps+":"+g.s;check(!byClass.has(idx),"one element per rotation");byClass.set(idx,L)
   }
   for(const e of [-1,1]){const c=mod(b+e*mu,K),v=f.map(x=>T[c][x]),k=key(v);rankEdges++;if(!seen.has(k)){seen.add(k);queue.push({f:v,b:c,L:L+1})}}
  }
  check(queue.length===K*r&&byClass.size===2*r,"rank classification");
  rank.push({K,rank:r,states:queue.length,localElements:byClass.size,maxLength:Math.max(...byClass.values())})
 }
 const explicit=[];
 for(let K=5;K<=101;K+=2){
  const mu=(K-1)/2,r=K-2,T=letters(K);
  for(const eps of [-1,1])for(const s of [...new Set([0,1,r-1,Math.floor(r/2),Math.ceil(r/2)])]){
   const t=s<=Math.floor(r/2)?s:s-r;
   const N=t===0?2:K*Math.abs(t)+(Math.sign(t)===eps?0:2);
   const signs=t===0?[eps,-eps]:Math.sign(t)===eps?Array(N).fill(eps):[eps,...Array(N-1).fill(-eps)];
   let b=0,F=T[0].slice();
   for(let j=1;j<N;j++){b=mod(b+signs[j]*mu,K);F=F.map(x=>T[b][x]);wordChecks++}
   const g=local(F);
   check(b===mod(-eps*mu,K)&&g&&g.r===r&&g.s===s,"explicit word");
   explicit.push({K,eps,s,L:N})
  }
 }
 return{status:"PASS_EXACT",completeStates,completeEdges,rankStates,rankEdges,formulaChecks,wordChecks,complete,rank,explicit};
}
console.log(JSON.stringify(verify(),null,2));
