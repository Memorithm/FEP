/* FEP: rank-preserving vacancy-slide extension of the phase transition graph. Exact enumeration and constructive path checks. Node.js. */
function verify() {
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>((a%k)+k)%k;
 const step=(a,b,k)=>{const d=mod(b-a,k);return mod(a+ +(0<2*d&&2*d<k)- +(2*d>k),k);};
 const generators=k=>Array.from({length:k},(_,b)=>Array.from({length:k},(_,a)=>step(a,b,k)));
 const key=f=>String.fromCharCode(...f);
 const rank=f=>new Set(f).size;
 const choose=(n,r)=>{if(r<0||r>n)return 0n;let v=1n;for(let i=1;i<=r;i++)v=v*BigInt(n-i+1)/BigInt(i);return v;};
 const A=(k,r)=>choose(k,r)-BigInt(k)*choose(r,k-r)/BigInt(r);
 function expected(k,r){return r===k?1n:r===1?BigInt(k):r===k-1?0n:BigInt(r)*A(k,r)*choose(k,r);}
 let states=0,edges=0,lines=[];
 for(let k=4;k<=9;k++){
  const ts=generators(k),id=key(Array.from({length:k},(_,i)=>i)),seen=new Set([id]),todo=[id],counts=Array(k+1).fill(0);
  for(let n=0;n<todo.length;n++){
   const f=Array.from(todo[n],c=>c.charCodeAt(0)),I=new Set(f),r=I.size;counts[r]++;
   if(r>=2&&r<k){
    assert(r<=k-2,"rank K-1");
    assert(f.some((x,i)=>x===f[(i+1)%k]&&x===f[(i+2)%k]),"admissible kernel");
    assert(f.reduce((s,x,i)=>s+mod(f[(i+1)%k]-x,k),0)===k,"circular order");
   }else if(r===k)assert(todo[n]===id,"nonidentity permutation");
   const add=g=>{edges++;const z=key(g);if(!seen.has(z)){seen.add(z);todo.push(z);}};
   for(const t of ts)add(f.map(x=>t[x]));
   for(const x of I)for(const d of [-1,1]){const y=mod(x+d,k);if(!I.has(y))add(f.map(z=>z===x?y:z));}
  }
  for(let r=1;r<=k;r++)assert(BigInt(counts[r])===expected(k,r),`count K=${k} r=${r}: ${counts[r]} vs ${expected(k,r)}`);
  states+=todo.length;lines.push(`K=${k}: extended cardinal=${todo.length}; ranks 1..K=${counts.slice(1).join(",")}`);
 }
 // Construct paths by canonicalizing configurations of labelled image points.
 // A slide path acts on image values, never separates any existing fiber.
 function canonical(k,positions){
  let p=positions.slice(),ops=[];
  const move=(i,y)=>{const x=p[i];assert(mod(y-x,k)===1||mod(x-y,k)===1,"not adjacent");assert(!p.includes(y),"occupied destination");ops.push([x,y]);p[i]=y;};
  for(let i=1;i<p.length;i++){const want=mod(p[0]+i,k);while(p[i]!==want)move(i,mod(p[i]-1,k));}
  while(p[0]!==0){
   const initial=p.slice(),hole=Array.from({length:k},(_,j)=>j).find(j=>!initial.includes(j));assert(hole!==undefined,"no vacancy");
   for(let j=1;j<=k;j++){const x=mod(hole-j,k),i=initial.indexOf(x);if(i!==-1)move(i,mod(x+1,k));}
  }
  assert(p.every((x,i)=>x===i),"canonical failed");return ops;
 }
 function solve(k,target){
  const ts=generators(k),id=Array.from({length:k},(_,i)=>i);
  let f=id.slice(),slides=0,contractions=0,log=[];
  const compatible=()=>f.every((x,i)=>f.every((y,j)=>x!==y||target[i]===target[j]));
  const applyT=b=>{f=f.map(x=>ts[b][x]);contractions++;log.push(`T${b}`);assert(compatible(),"incompatible fusion");};
  const applyS=(x,y)=>{assert(f.includes(x)&&!f.includes(y),"invalid slide");assert(mod(y-x,k)===1||mod(x-y,k)===1,"nonadjacent slide");const r=rank(f);f=f.map(z=>z===x?y:z);assert(rank(f)===r&&compatible(),"slide lost kernel");slides++;log.push(`S${x}>${y}`);};
  function mobility(from,to){assert(from.length===to.length,"configuration size");for(const [x,y] of canonical(k,from))applyS(x,y);for(const [x,y] of canonical(k,to).reverse())applyS(y,x);}
  if(key(f)===key(target))return {slides,contractions,log};
  const b=target.findIndex((x,i)=>x===target[mod(i-1,k)]&&x===target[mod(i+1,k)]);assert(b>=0,"target not admissible");applyT(b);
  const targetRank=rank(target);
  while(rank(f)>targetRank){
   const i=f.findIndex((x,j)=>x!==f[(j+1)%k]&&target[j]===target[(j+1)%k]);assert(i>=0,"missing compatible pair");
   const from=[];for(let j=0;j<k;j++){const x=f[(i+j)%k];if(!from.includes(x))from.push(x);}
   assert(from[0]===f[i]&&from[1]===f[(i+1)%k],"wrong pair order");
   const to=from.map((_,j)=>j<2?j:j+1);
   mobility(from,to);
   const r=rank(f);applyT(1);assert(rank(f)===r-1,"wrong rank loss");
  }
  const from=[...new Set(f)],to=from.map(x=>target[f.indexOf(x)]);
  mobility(from,to);assert(key(f)===key(target),"wrong final target");
  return {slides,contractions,log};
 }
 function targetFromCuts(k,missing,shift=0){
  const C=new Set(missing),D=Array.from({length:k},(_,i)=>i).filter(i=>!C.has(i));assert(D.length>0,"empty cuts");
  const f=Array(k).fill(0),start=(D[0]+1)%k;let j=0;
  for(let i=0;i<k;i++){let x=(start+i)%k;f[x]=mod(j+shift,k);if(!C.has(x))j++;}
  assert(j===D.length,"wrong cuts");return f;
 }
 let targets=0,totalSlides=0,totalContractions=0;
 for(let k=16;k<=64;k+=2){
  let m=k/2;
  for(const C of [[0,1,4,6,m+3],[0,1,4,6,m+3,m+5]]){
   const f=targetFromCuts(k,C),r=solve(k,f);
   if(k===16)lines.push(`K=16 missing cuts ${C.join(",")}: target=${f.join(",")}; T steps=${r.contractions}, vacancy slides=${r.slides}; path=${r.log.join(" ")}`);
   targets++;totalSlides+=r.slides;totalContractions+=r.contractions;
  }
 }
 let seed=20261130;
 const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
 for(let k=4;k<=48;k++)for(let trial=0;trial<12;trial++){
  const h=2+rng(k-2),start=rng(k),C=new Set([start,(start+1)%k]);
  while(C.size<h)C.add(rng(k));
  let f=targetFromCuts(k,[...C],rng(k)),r=solve(k,f);targets++;totalSlides+=r.slides;totalContractions+=r.contractions;
 }
 lines.push(`${states} distinct extended states enumerated; ${edges} successor checks`);
 lines.push(`${targets} constructive target paths, including 50 previously inaccessible kernels; ${totalContractions} original-generator steps; ${totalSlides} reversible slides`);
 lines.push("All assertions passed.");
 return lines.join("\n")+"\n";
}
process.stdout.write(verify());
