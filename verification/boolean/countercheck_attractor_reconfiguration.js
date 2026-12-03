'use strict';
function countercheckReconfiguration(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 let totals={profiles:0,graphs:0,pairs:0,endpointStates:0,deadlineMinima:0,robustPerturbations:0},rows=[];
 for(let [L,S,d,theta,w] of [[3,8,1,1,3],[3,8,1,3,3],[4,9,1,4,4],[4,12,1,6,4],[4,17,2,7,3]]){
  const g=S-Math.floor(S/(2*L)),c=Math.ceil(g/4),H=S-d,N=S+1;
  assert(d>0&&d<c&&theta>=1&&theta<=H,"hypotheses");
  let edges=[];for(let i=0;i<w;i++)for(let j=i+1;j<w;j++)edges.push([i,j]);
  const pop=m=>{let k=0;while(m){k+=m&1;m>>>=1}return k};
  const fixed=m=>Array.from({length:w},(_,i)=>m>>i&1?H:0);
  const maxT=Math.max(Math.ceil((H-theta)/(c-d)),Math.ceil((theta-1)/d));
  for(let graph=0;graph<2**edges.length;graph++){
   let nb=Array.from({length:w},(_,i)=>edges.flatMap(([a,b],k)=>graph>>k&1?(a===i?[b]:b===i?[a]:[]):[]));
   const step=h=>h.map((x,i)=>Math.max(0,(nb[i].some(j=>h[j]>=theta)?x:x>0?Math.min(S,x+c):g)-d));
   let masks=Array.from({length:2**w},(_,m)=>m).filter(m=>nb.every((ns,i)=>Boolean(m>>i&1)===!ns.some(j=>m>>j&1)));
   // Enumerate the entire rectangular region of each target independently.
   for(let J of masks){
    let target=fixed(J),costs=new Map(masks.filter(I=>I!==J).map(I=>[I,Array(maxT+2).fill(Infinity)]));
    for(let n=0;n<N**w;n++){
     let z=n,h=Array.from({length:w},()=>{let x=z%N;z=Math.floor(z/N);return x});
     if(!h.every((x,i)=>(x>=theta)===Boolean(J>>i&1)))continue;
     let radius=Math.min(H-theta,theta-1);
     if(h.every((x,i)=>Math.abs(x-target[i])<=radius))totals.robustPerturbations++;
     let a=h.slice(),t=0;while(a.join()!==target.join()){
      a=step(a);assert(a.every((x,i)=>(x>=theta)===Boolean(J>>i&1)),"invariant");
      assert(++t<=maxT+1,"settling");
     }
     totals.endpointStates++;
     for(let [I,arr] of costs){
      let cost=h.reduce((s,x,i)=>s+Math.abs(x-fixed(I)[i]),0);
      for(let k=t;k<arr.length;k++)arr[k]=Math.min(arr[k],cost);
     }
    }
    for(let [I,arr] of costs){
     for(let T=0;T<arr.length;T++){
      let predicted=pop(I&~J)*(H-Math.min(theta-1,T*d))+pop(J&~I)*Math.max(theta,H-T*(c-d));
      assert(arr[T]===predicted,"brute endpoint minimum");
      totals.deadlineMinima++;
     }totals.pairs++;
    }
   }totals.graphs++;
  }
  totals.profiles++;rows.push({L,S,d,theta,w,maxT});
 }
 return {status:"PASS_EXACT",totals,rows,scope:"independent exhaustive scalar endpoint search over entire certified target orthants; minimum L1 cost by exact arrival deadline; no native kernel reuse and no claim of global basin optimum"};
}
console.log(JSON.stringify(countercheckReconfiguration(),null,2));
