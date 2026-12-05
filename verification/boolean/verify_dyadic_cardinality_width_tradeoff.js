"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const range=n=>Array.from({length:n},(_,i)=>i);
 const choose=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r};
 const bits=m=>{const a=[];while(m){const k=31-Math.clz32(m&-m);a.push(k);m&=m-1}return a};
 const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
 const mask=a=>a.reduce((s,j)=>s|(1<<j),0);
 const qMasks=(n,q)=>{const a=[];function go(k,left,m){if(!left){a.push(m);return}for(let j=k;j<=n-left;j++)go(j+1,left-1,m|(1<<j))}go(0,q,0);return a};
 let probabilityChecks=0,unionChecks=0,basisChecks=0,coverageChecks=0,formCandidates=0,formEvaluations=0,greedyEvaluations=0,greedySteps=0,finalForms=0,lowerChecks=0,witnessChecks=0;
 for(let q=2;q<=128;q++)for(let c=2;c<=q;c++){
  const n=2*q+c;
  for(const d of [n,n-1]){
   const Q=BigInt(q),D=BigInt(d);
   check(6n*Q*(D-Q)>=D*(D-1n),"pair swap probability");
   check(60n*Q*(Q-1n)*(D-Q)*(D-Q-1n)>=D*(D-1n)*(D-2n)*(D-3n),"double swap probability");
   check(3*q>=d&&3*(d-q)>=d,"singleton probability");probabilityChecks+=3
  }
  check(2*(n-q)>=n,"face conditioning");probabilityChecks++;
  check(BigInt(n+1)<(1n<<BigInt(n)),"union factor");unionChecks++;
  const g=Math.ceil(n/Math.floor(c/2)),lo=choose(n,2),den=choose(c,2);
  const lower=(lo+den-1n)/den,upper=BigInt(244*n+3)+choose(g,2);
  check(lower<=upper&&BigInt(n+1)<=upper,"cardinal interval");lowerChecks++;
 }
 const cases=[];
 for(let q=2;q<=5;q++)for(let c=2;c<=q;c++){
  const n=2*q+c,ids=range(n),I1=ids.slice(0,q),I2=ids.slice(q,2*q),refs=[I1,I2],all=(1<<n)-1,S=new Set([0]);
  const layer=qMasks(n,q), layerRows=layer.map(m=>({m,a:bits(m)}));
  for(const I of refs){
   const J=ids.filter(i=>!I.includes(i)),base=mask(I);
   S.add(base);
   for(const i of I)for(const j of J.slice(0,2))S.add(base^(1<<i)^(1<<j));
   for(const i of I.slice(0,2))for(const j of J)S.add(base^(1<<i)^(1<<j))
  }
  const baseCount=S.size;
  const gsize=Math.floor(c/2),groups=[];
  for(let i=0;i<n;i+=gsize)groups.push(ids.slice(i,i+gsize));
  const cover=new Map();
  for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){
   const omitted=[...groups[i],...groups[j]];
   for(const v of ids)if(omitted.length<c&&!omitted.includes(v))omitted.push(v);
   check(omitted.length===c,"cover padding");const m=all^mask(omitted);
   S.add(m);cover.set(`${i},${j}`,m)
  }
  for(const [i,j] of pairs(ids)){
   let a=Math.floor(i/gsize),b=Math.floor(j/gsize);
   if(a===b){b=a===0?1:0;if(a>b)[a,b]=[b,a]}
   const m=cover.get(`${a},${b}`);check(m!==undefined&&!(m&(1<<i))&&!(m&(1<<j))&&bits(m).length===2*q,"pair cover");coverageChecks++
  }
  const initial=S.size;
  function enumerate(f,record){
   const free=ids.filter(i=>i!==f),I=refs.find(I=>!I.includes(f)),J=free.filter(i=>!I.includes(i)),root=I[0],anchor=J[0],base=mask(I);
   const edges=[...J.map(j=>[root,j]),...I.slice(1).map(i=>[i,anchor])];
   const bm=[base,...edges.map(([i,j])=>base^(1<<i)^(1<<j))];
   check(bm.length===free.length&&bm.every(m=>S.has(m)&&!(f>=0&&(m&(1<<f)))),"hereditary basis membership");
   const rr=[...S].filter(m=>f<0||!(m&(1<<f))).map(m=>bits(m));
   const candidates=[];
   for(let code=0;code<2**free.length;code++){
    const b0=code&1,d=Array(n).fill(0);
    for(let j=0;j<J.length;j++)d[J[j]]=((code>>(j+1))&1)-b0;
    for(let i=1;i<I.length;i++)d[I[i]]=d[anchor]-(((code>>(J.length+i))&1)-b0);
    const a0=b0-I.reduce((s,i)=>s+d[i],0),w=Array(n).fill(0);
    for(const i of free)w[i]=a0+q*d[i];
    check(I.reduce((s,i)=>s+w[i],0)===q*b0&&edges.every(([i,j],k)=>w[j]-w[i]===q*(((code>>(k+1))&1)-b0)),"tree inverse");basisChecks++;
    if(record)formCandidates++;else finalForms++;
    if(free.every(i=>w[i]===0||w[i]===q)&&free.filter(i=>w[i]===q).length<=1)continue;
    let ok=true;for(const row of rr){
     let z=0;for(const i of row)z+=w[i];formEvaluations++;if(z!==0&&z!==q){ok=false;break}
    }
    if(ok)candidates.push({f,w})
   }
   return candidates
  }
  let pending=[];
  for(let f=-1;f<n;f++)pending.push(...enumerate(f,true));
  const initialBad=pending.length,added=[];
  function violates(x,row){
   if(x.f>=0&&(row.m&(1<<x.f)))return false;
   let z=0;for(const i of row.a)z+=x.w[i];return z!==0&&z!==q
  }
  // Exact greedy elimination: exponential in n, linear cardinal guarantee.
  while(pending.length){
   let best=null,kill=0;
   for(const row of layerRows){
    if(S.has(row.m))continue;
    let v=0;for(const x of pending){greedyEvaluations++;if(violates(x,row))v++}
    if(v>kill){kill=v;best=row}
   }
   check(best&&120*kill>=pending.length,"greedy probability guarantee");
   S.add(best.m);added.push(best.m);pending=pending.filter(x=>!violates(x,best));greedySteps++;
   check(added.length<=240*n,"greedy cardinal");
  }
  for(let f=-1;f<n;f++)check(enumerate(f,false).length===0,"independent final rigidity replay");
  const coverCount=initial-baseCount,lower0=(choose(n,2)+choose(c,2)-1n)/choose(c,2),lower=lower0>BigInt(n+1)?lower0:BigInt(n+1);
  const upper=244*n+3+Number(choose(groups.length,2));
  check(BigInt(S.size)>=lower&&S.size<=upper,"certified cardinal bounds");
  const R=n+1;let fac=1n;for(let i=2;i<=R+1;i++)fac*=BigInt(i);
  const B=BigInt(q)*fac+1n,N=ids.map(i=>B**BigInt(i));
  for(const m of S){
   const a=bits(m),h=a.length/q;check([0,1,2].includes(h),"truncated layers");
   const z=a.reduce((s,i)=>s+N[i],0n);check(z%BigInt(q)===0n,"integer spectrum");
   const w=BigInt(h&1)+2n*BigInt((h>>1)&1)+a.filter(i=>i>0).reduce((s,i)=>s+(N[i]-1n)/BigInt(q),0n);
   check(w===z/BigInt(q),"integer witness");witnessChecks++
  }
  const faceSizes=ids.map(f=>[...S].filter(m=>!(m&(1<<f))).length);
  cases.push({q,c,n,cardinality:S.size,fullTruncated:String(1n+choose(n,q)+choose(n,2*q)),lower:String(lower),upper,baseCount,coverCount,initialBad,greedyAdded:added.length,faceMin:Math.min(...faceSizes),faceMax:Math.max(...faceSizes),profiles:[...S].sort((a,b)=>a-b)})
 }
 return{status:"PASS_EXACT",probabilityChecks,unionChecks,basisChecks,coverageChecks,formCandidates,formEvaluations,greedyEvaluations,greedySteps,finalForms,lowerChecks,witnessChecks,cases}
}
console.log(JSON.stringify(verify(),null,2));
