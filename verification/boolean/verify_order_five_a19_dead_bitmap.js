"use strict";
// A18 experimental bounded search, derived from A17 blob 0f0e45983c76bb1f006d9aad84f07faae8b08b78.
// This file is non-normative. A timeout is UNKNOWN, never an exclusion.
// Relaxation is necessary only; exact mode retains image and periodic candidates.
const assert=(ok,m)=>{if(!ok)throw Error(m)};
function model(K){
 const I=Array.from({length:K},(_,i)=>i),mod=x=>(x%K+K)%K;
 const V=I.map(b=>I.map(x=>{const d=mod(b-x);return d===0||2*d===K?0:2*d<K?1:-1}));
 return {I,mod,V};
}
function rankFloor(K,L){return Math.max(1,Math.ceil((K-2*L)/5),Math.ceil(2*K/5)-L)}
function packedKey(e,i,S,N,upper,F,K){
 const a=[...e,i,upper];
 for(const m of [S,N])for(let q=0;q<K;q+=16)a.push(Number((m>>BigInt(q))&65535n));
 for(let x=0;x<K;x++)if(N&(1n<<BigInt(x)))a.push(F[x]);
 return String.fromCharCode(...a);
}
// A19: paged exact bitmap for dead states; live nodes retain A18 semantics.
function deadMemo(enabled){
 const live=new Map(),pages=new Map(),pageBits=32768;
 return {
  has(k){if(live.has(k))return true;if(!enabled)return false;const p=pages.get(Math.floor(k/pageBits)),i=k%pageBits;return p!==undefined&&Boolean(p[i>>>5]&(1<<(i&31)));},
  get(k){return live.has(k)?live.get(k):null;},
  set(k,v){if(!enabled||v!==null){live.set(k,v);return;}const q=Math.floor(k/pageBits),i=k%pageBits;let p=pages.get(q);if(!p){p=new Uint32Array(pageBits/32);pages.set(q,p);}p[i>>>5]|=1<<(i&31);}
 };
}
function search(K,L,mode="local",{compact=true,budgetMs=20000,bitmap=true}={}){
 assert(Number.isSafeInteger(budgetMs)&&budgetMs>0,"positive bounded budget");
 assert(K<=65535,"fixed-width key");
 const start=Date.now(),timeout=new Error("TIME_LIMIT");
 const limit=()=>{if(Date.now()-start>=budgetMs)throw timeout;};
 const full=mode==="local",cyclic=mode==="cycle";
 assert(full||cyclic||mode==="relax","mode");
 assert(K>=7&&L>=1&&2*L<K&&Number.isSafeInteger((L+1)**6),"strict half horizon");
 const {I,mod,V}=model(K),rad=L+1,zero=[0,0,0,0,0],d=zero.slice();
 const stats={K,L,mode,roots:0,rootRejected:0,states:0,liveRoots:0,capacityRejected:0,visits:0,prefixRejected:0,duplicates:0,edges:0,keyUnits:0};
 let witness=null;
 const key=(e,i)=>e.reduce((s,x)=>s*rad+x,0)*rad+i;
 function root(){
  limit();
  for(let j=1;j<5;j++)for(let s=0;s<5;s++){const x=d[(s+j)%5];if(x<d[s])return;if(x>d[s])break;}
  stats.roots++;
  const g=d.slice(),pos=[0];for(let j=1;j<5;j++)pos.push(pos[j-1]+g[j-1]);
  const goal=g.map(x=>L-x),lo=cyclic?1:Math.max(rankFloor(K,L),...g.map((x,j)=>x+g[(j+1)%5]-L)),hi=Math.min(...g,Math.floor((K-2)/5));
  if(lo>hi){stats.rootRejected++;return;}
  const gaps=e=>g.map((x,j)=>x+e[j]-e[(j+1)%5]);
  const B=I.map(x=>1n<<BigInt(x)),all=(1n<<BigInt(K))-1n,idx=new Map(B.map((b,i)=>[b,i]));
  const bits=function*(s){while(s){const bit=s&-s;yield idx.get(bit);s^=bit;}};
  const count=s=>{let n=0;while(s){s&=s-1n;n++;}return n;};
  const P=pos.reduce((s,x)=>s|B[x],0n),sector=I.map(x=>pos.findLastIndex(y=>y<=x)),sec=Array(5).fill(0n);
  for(const x of I)if(!(P&B[x]))sec[sector[x]]|=B[x];
  const T=V.map(v=>I.map(x=>mod(x+v[x]))),memo=deadMemo(bitmap);
  function live(e,i){
   const k=key(e,i);if(memo.has(k))return memo.get(k);stats.states++;if((stats.states&1023)===0)limit();
   if(i===L){const ok=e.every((x,j)=>x===goal[j]);const ans=ok?{arcs:[],cap:zero.slice(),pack:Math.min(...gaps(e)),any:B}:null;memo.set(k,ans);return ans;}
   const p=pos.map((x,j)=>mod(x+i-e[j])),arcs=[],cap=zero.slice(),a=gaps(e),any=full?Array(K).fill(0n):null,oldSum=e.reduce((x,y)=>x+y,0);let pack=0;
   for(const b of I){
    const f=e.map((x,j)=>x+1-V[b][p[j]]),z=gaps(f),sum=f.reduce((x,y)=>x+y,0);
    if(f.some((x,j)=>x>goal[j]||goal[j]-x>2*(L-i-1))||z.some(x=>x<lo)||sum<oldSum+2||sum>5*L-K-2*(L-i-1))continue;
    const child=live(f,i+1);if(!child)continue;
    const c=a.map((x,j)=>Math.max(0,x-z[j]));assert(c.reduce((x,y)=>x+y,0)===2,"two contraction edges");
    arcs.push({f,b,c,child});
    if(cyclic){const ans={arcs,cap,pack:1};memo.set(k,ans);return ans;}
    for(let j=0;j<5;j++)cap[j]=Math.max(cap[j],c[j]+child.cap[j]);pack=Math.max(pack,Math.min(...a,child.pack));
    if(full)for(const x of I)any[x]|=child.any[T[b][x]];
   }
   const ans=arcs.length?{arcs,cap,pack,any}:null;memo.set(k,ans);return ans;
  }
  const r=live(zero,0);if(!r)return;stats.liveRoots++;
  if(cyclic){let node=r,w=[];while(node.arcs.length){const a=node.arcs[0];w.push(a.b);node=a.child;}witness={gaps:g,word:w};return;}
  if(Math.max(lo,...g.map((x,j)=>x-r.cap[j]))>Math.min(hi,r.pack)){stats.capacityRejected++;return;}
  const seen=new Set(),word=[];
  // Cap the already paid budget at g[j]-lo; more contractions cannot improve feasibility.
  const clip=c=>c.map((x,j)=>Math.min(x,g[j]-lo));
  function dfs(node,e,i,paid,upper){
   stats.visits++;if((stats.visits&1023)===0)limit();
   upper=Math.min(upper,node.pack);
   const lower=Math.max(lo,...g.map((x,j)=>x-paid[j]-node.cap[j]));
   if(lower>upper){stats.prefixRejected++;return;}
   const k=key(e,i)+":"+paid.join(",")+":"+upper;if(seen.has(k)){stats.duplicates++;return;}seen.add(k);
   if(i===L){witness={gaps:g,word:word.slice(),h:lower,upper};return;}
   for(const {f,b,c,child} of node.arcs){stats.edges++;word.push(b);dfs(child,f,i+1,clip(paid.map((x,j)=>x+c[j])),upper);word.pop();if(witness)return;}
  }
  function exact(node,e,i,S,F,N,upper){
   stats.visits++;if((stats.visits&1023)===0)limit();
   assert((N&P)===P&&pos.every((x,j)=>F[x]===mod(x+i-e[j])&&Boolean(S&B[F[x]])),"marked invariant");
   const cand=N&~P,adj=Array(K).fill(0n);
   for(const x of bits(cand))adj[x]=node.any[F[x]]&sec[(sector[x]+1)%5]&cand;
   let viable=0n;
   for(const x of bits(cand)){let s=B[x];for(let j=0;j<5&&s;j++){let v=0n;for(const y of bits(s))v|=adj[y];s=v;}if(s&B[x])viable|=B[x];}
   N=P|viable;upper=Math.min(upper,node.pack,...sec.map(s=>count(s&N)+1));
   const p=pos.map((x,j)=>x+i-e[j]),size=Array(5).fill(0);
   for(const x of bits(S)){let y=mod(x-p[0])+p[0];for(let j=0;j<5;j++)if(p[j]<y&&y<(j===4?p[0]+K:p[j+1]))size[j]++;}
   const lower=Math.max(lo,Math.ceil((count(S)-2*(L-i))/5),...size.map((s,j)=>s+1-Math.min(node.cap[j],goal[(j+1)%5]-e[(j+1)%5])));
   if(lower>upper||[...bits(S)].some(x=>!(node.any[x]&N))){stats.prefixRejected++;return;}
   const k=compact?packedKey(e,i,S,N,upper,F,K):key(e,i)+":"+S+":"+N+":"+upper+":"+String.fromCharCode(...[...bits(N)].map(x=>F[x]));
   if(seen.has(k)){stats.duplicates++;return;}seen.add(k);stats.keyUnits+=k.length;
   if(i===L){witness={gaps:g,word:word.slice(),h:lower,upper};assert(checkWitness(K,L,witness).local,"exact terminal");return;}
   for(const {f,b,child} of node.arcs){let newS=0n,newF=Array(K).fill(-1);for(const x of bits(S))newS|=B[T[b][x]];for(const x of bits(N))newF[x]=T[b][F[x]];stats.edges++;word.push(b);exact(child,f,i+1,newS,newF,N,upper);word.pop();if(witness)return;}
  }
  if(full)exact(r,zero,0,all,I,all,hi);else dfs(r,zero,0,zero,hi);
 }
 function gen(j,rem){if(witness)return;if(j===5){if(rem===0)root();return;}for(let x=j?d[0]:1;x<=L&&x<=rem-(4-j);x++){if(rem-x>(4-j)*L)continue;d[j]=x;gen(j+1,rem-x);if(witness)return;}}
 let complete=true;try{gen(0,K)}catch(e){if(e!==timeout)throw e;complete=false;}
 if(complete&&!cyclic)assert(stats.visits===stats.liveRoots-stats.capacityRejected+stats.edges,"traversal count");
 return {...stats,compact,complete,witness,excluded:complete&&witness===null,replay:witness?checkWitness(K,L,witness):null,elapsedMs:Date.now()-start,maxRSSKiB:process.resourceUsage().maxRSS};
}
function checkWitness(K,L,w){
 assert(w.word.length===L&&w.gaps.length===5&&w.gaps.every(x=>x>0)&&w.gaps.reduce((x,y)=>x+y,0)===K,"witness dimensions");
 const {I,mod,V}=model(K),a=[0];for(let j=1;j<5;j++)a.push(a[j-1]+w.gaps[j-1]);let p=a.slice(),minGap=Math.min(...w.gaps),paid=[0,0,0,0,0],F=I.slice();
 for(const b of w.word){const z=p.map(x=>x+V[b][mod(x)]);for(let j=0;j<5;j++){const end=j===4?p[0]+K:p[j+1];let c=0;for(let x=p[j];x<end;x++)if(1+V[b][mod(x+1)]-V[b][mod(x)]===0)c++;paid[j]+=c;const D=(j===4?z[0]+K:z[j+1])-z[j];minGap=Math.min(minGap,D);assert(D>0,"distinct witness paths");}p=z;F=F.map(x=>mod(x+V[b][x]));}
 assert(p.every((x,j)=>x===(j===4?a[0]+K:a[j+1])),"cycle witness");
 if(w.h!==undefined)assert(w.h<=minGap&&w.h>=rankFloor(K,L)&&w.gaps.every((x,j)=>x-w.h<=paid[j]&&x+w.gaps[(j+1)%5]<=L+w.h),"relaxation witness");
 const P=I.filter(x=>{let y=x;for(let i=1;i<=5;i++){y=F[y];if(y===x)return i===5;}return false;});
 const rank=new Set(F).size,periodic=P.length,defect=rank-periodic,defectLower=w.gaps.reduce((s,x,j)=>s+Math.max(0,x-paid[j]-minGap),0);
 assert(periodic>0&&periodic%5===0&&periodic/5<=minGap&&defect>=defectLower,"defect bound");
 return {minGap,paid,rank,periodic,defect,defectLower,local:F.every(x=>P.includes(x))};
}

// Compare all deterministic search counters and witness, not wall time or memory.
// Run separately with a bounded V8 heap: node --max-old-space-size=1024 <file> parity 30000
function parity(budgetMs, quick=false){
 // Verify boundaries independently: adjacent indices in this test must not overlap.
 for(const k of [0,31,32,32767,32768,4294967296,Number.MAX_SAFE_INTEGER-2]){
  const m=deadMemo(true); // Fresh map: adjacent boundary cases must not contaminate one another.
  assert(!m.has(k)&&!m.has(k+1),"unset");
  m.set(k,null);
  assert(m.has(k)&&m.get(k)===null,"dead roundtrip");
  assert(!m.has(k+1),"neighbor");
  m.set(k+1,{live:true});
  assert(m.has(k+1)&&m.get(k+1).live&&m.has(k),"live and dead separation");
 }
 const m=deadMemo(true);m.set(7,{live:true});assert(m.has(7)&&m.get(7).live,"live roundtrip");
 const rows=[];
 const cases=quick?[[15,6,true],[15,7,false]]:[[15,6,true],[15,7,false],[33,14,true],[33,15,false]];
 for(const [K,L,excluded] of cases){
  const a=search(K,L,"local",{compact:true,budgetMs,bitmap:false}),b=search(K,L,"local",{compact:true,budgetMs,bitmap:true});
  assert(a.complete&&b.complete,"parity incomplete; increase explicit budget");
  const deterministic=r=>{const {compact,keyUnits,elapsedMs,maxRSSKiB,...rest}=r;return rest;};
  assert(JSON.stringify(deterministic(a))===JSON.stringify(deterministic(b)),"key parity");
  assert(a.excluded===excluded,"A17 expected result");
  rows.push({K,L,excluded,referenceKeyUnits:a.keyUnits,compactKeyUnits:b.keyUnits,witness:b.witness});
 }
 return {status:"PASS_PARITY",rows};
}
if(require.main===module){
 const [first,second,third,fourth]=process.argv.slice(2);
 // CI invokes each registered verifier without arguments. Keep explicit CLI modes.
 if(first===undefined)console.log(JSON.stringify(parity(10000,true),null,2));
 else if(first==="parity")console.log(JSON.stringify(parity(Number(second||30000)),null,2));
 else console.log(JSON.stringify(search(Number(first),Number(second),"local",{compact:true,bitmap:third!=="reference",budgetMs:Number(fourth||20000)}),null,2));
}
module.exports={search,packedKey,parity,checkWitness,deadMemo};
