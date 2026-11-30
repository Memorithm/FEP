/* Exact shortest paths to two target kernels, K=16, with unit cost per transition. */
function verifyShortest(){
 const K=16,m=K/2,mod=x=>(x+K)%K;
 const ts=Array.from({length:K},(_,b)=>Array.from({length:K},(_,a)=>{const d=mod(b-a);return mod(a+ +(0<2*d&&2*d<K)- +(2*d>K));}));
 const enc=f=>String.fromCharCode(...f);
 const targetCuts=new Set([0,1,4,6,11,13]);
 // BFS after T1 (the only allowed first generator), retaining all target-compatible states.
 const start=enc(ts[1]),queue=[start],parent=[-1],edge=["T1"],seen=new Map([[start,0]]);
 const allowed=f=>{for(let i=0;i<K;i++)if(f[i]===f[(i+1)%K]&&!targetCuts.has(i))return false;return true;};
 const reached={};
 let checked=0;
 for(let h=0;h<queue.length;h++){
  const f=Array.from(queue[h],x=>x.charCodeAt(0)),I=new Set(f);
  const missing=Array.from({length:K},(_,i)=>i).filter(i=>f[i]===f[(i+1)%K]);
  const c5=missing.length===5&&missing.every(i=>i!==13);
  const c6=missing.length===6;
  if((c5&&!reached.C5)||(c6&&!reached.C6)){
   const path=[];for(let i=h;i>=0;i=parent[i])path.push(edge[i]);path.reverse();
   reached[c5?"C5":"C6"]={length:path.length,path,output:f,statesVisited:h+1};
   if(reached.C5&&reached.C6)break;
  }
  function add(g,name){checked++;if(!allowed(g))return;const z=enc(g);if(!seen.has(z)){seen.set(z,queue.length);queue.push(z);parent.push(h);edge.push(name);}}
  for(let b=0;b<K;b++)add(f.map(x=>ts[b][x]),`T${b}`);
  for(const x of I)for(const d of [-1,1]){const y=mod(x+d);if(!I.has(y))add(f.map(z=>z===x?y:z),`S${x}>${y}`);}
  if(queue.length>1500000)throw Error("bounded BFS exceeded");
 }
 if(!reached.C5||!reached.C6)throw Error("target not reached");
 return {reached,statesDiscovered:queue.length,successorsChecked:checked};
}
console.log(JSON.stringify(verifyShortest(),null,2));
