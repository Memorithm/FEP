/* FEP: independent finite checks of universal even-kernel obstruction. */
function verify(){
 const assert=(p,msg)=>{if(!p)throw Error(msg)};
 let modules=0,targets=0,transitions=0;
 for(let k=16;k<=512;k+=2){
  const m=k/2, t=(b,a)=>{const d=(b-a+k)%k;return (a+ +(0<2*d&&2*d<k)- +(2*d>k)+k)%k;};
  const f=Array.from({length:k},(_,a)=>t(1,a)),p=f.map(a=>t(1+m,a));
  assert(p.every((y,a)=>y===(a<=2?1:a)),`P ${k}`);
  assert(p.map(x=>t(1,x)).every((y,a)=>y===f[a]),`return ${k}`);
  const rank=g=>new Set(g).size;
  for(const [name,v] of [["T",f],["P",p]]){
   const single=[],allowed5=[],allowed6=[];
   const D5=new Set([0,1,4,6,m+3]),D6=new Set([...D5,m+5]);
   for(let b=0;b<k;b++){
    const g=v.map(x=>t(b,x)),newCuts=Array.from({length:k},(_,i)=>i).filter(i=>i!==0&&i!==1&&g[i]===g[(i+1)%k]);
    if(newCuts.length===1)single.push(newCuts[0]);
    if(newCuts.every(i=>D5.has(i)))allowed5.push(b);
    if(newCuts.every(i=>D6.has(i)))allowed6.push(b);
    assert(rank(g)===k-2-newCuts.length,`rank ${k},${name},${b}`);
    transitions++;
   }
   const expected=name==="T"?[m-1,m,m+1,m+2]:[2,3,k-2,k-1];
   assert(single.sort((a,b)=>a-b).join()===expected.join(),`single cuts ${k},${name}`);
   const only=name==="T"?m+1:1;
   assert(allowed5.join()===String(only)&&allowed6.join()===String(only),`closure ${k},${name}`);
  }
  for(const h of [3,4]){
   const g=f.map(x=>t(h===3?m-1:4,x));
   assert(rank(g)===k-h,`seed ${k},${h}`);
   const occupied=new Set(g);
   const b=Array.from({length:k},(_,i)=>i).find(i=>[i,(i+k-1)%k,(i+1)%k].every(j=>occupied.has(j)));
   assert(b!==undefined && rank(g.map(x=>t(b,x)))===k-h-2,`reachable image ${k},${h+2}`);
  }
  modules++;targets+=2;
 }
 return `${modules} even modules K=16..512\n${targets} unreachable target kernels (ranks K-5 and K-6)\n${transitions} exact successor checks; both target-compatible closures consist of T_1 and P_1 only\nReachable images at both target ranks checked independently for every module\nAll assertions passed.\n`;
}
process.stdout.write(verify());
