"use strict";
// A17: exact sector contraction slots and a necessary marked-path relaxation.
// Relaxation is necessary only; exact mode retains image and periodic candidates.
const assert=(ok,m)=>{if(!ok)throw Error(m)};
function model(K){
 const I=Array.from({length:K},(_,i)=>i),mod=x=>(x%K+K)%K;
 const V=I.map(b=>I.map(x=>{const d=mod(b-x);return d===0||2*d===K?0:2*d<K?1:-1}));
 return {I,mod,V};
}
function rankFloor(K,L){return Math.max(1,Math.ceil((K-2*L)/5),Math.ceil(2*K/5)-L)}
function search(K,L,mode="relax"){
 const full=mode==="local",cyclic=mode==="cycle";
 assert(full||cyclic||mode==="relax","mode");
 assert(K>=7&&L>=1&&2*L<K&&Number.isSafeInteger((L+1)**6),"strict half horizon");
 const {I,mod,V}=model(K),rad=L+1,zero=[0,0,0,0,0],d=zero.slice();
 const stats={K,L,mode,roots:0,rootRejected:0,states:0,liveRoots:0,capacityRejected:0,visits:0,prefixRejected:0,duplicates:0,edges:0};
 let witness=null;
 const key=(e,i)=>e.reduce((s,x)=>s*rad+x,0)*rad+i;
 function root(){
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
  const T=V.map(v=>I.map(x=>mod(x+v[x]))),memo=new Map();
  function live(e,i){
   const k=key(e,i);if(memo.has(k))return memo.get(k);stats.states++;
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
   stats.visits++;
   upper=Math.min(upper,node.pack);
   const lower=Math.max(lo,...g.map((x,j)=>x-paid[j]-node.cap[j]));
   if(lower>upper){stats.prefixRejected++;return;}
   const k=key(e,i)+":"+paid.join(",")+":"+upper;if(seen.has(k)){stats.duplicates++;return;}seen.add(k);
   if(i===L){witness={gaps:g,word:word.slice(),h:lower,upper};return;}
   for(const {f,b,c,child} of node.arcs){stats.edges++;word.push(b);dfs(child,f,i+1,clip(paid.map((x,j)=>x+c[j])),upper);word.pop();if(witness)return;}
  }
  function exact(node,e,i,S,F,N,upper){
   stats.visits++;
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
   const k=key(e,i)+":"+S+":"+N+":"+upper+":"+String.fromCharCode(...[...bits(N)].map(x=>F[x]));
   if(seen.has(k)){stats.duplicates++;return;}seen.add(k);
   if(i===L){witness={gaps:g,word:word.slice(),h:lower,upper};assert(checkWitness(K,L,witness).local,"exact terminal");return;}
   for(const {f,b,child} of node.arcs){let newS=0n,newF=Array(K).fill(-1);for(const x of bits(S))newS|=B[T[b][x]];for(const x of bits(N))newF[x]=T[b][F[x]];stats.edges++;word.push(b);exact(child,f,i+1,newS,newF,N,upper);word.pop();if(witness)return;}
  }
  if(full)exact(r,zero,0,all,I,all,hi);else dfs(r,zero,0,zero,hi);
 }
 function gen(j,rem){if(witness)return;if(j===5){if(rem===0)root();return;}for(let x=j?d[0]:1;x<=L&&x<=rem-(4-j);x++){if(rem-x>(4-j)*L)continue;d[j]=x;gen(j+1,rem-x);if(witness)return;}}
 gen(0,K);
 if(!cyclic)assert(stats.visits===stats.liveRoots-stats.capacityRejected+stats.edges,"traversal count");
 return {...stats,witness,excluded:witness===null};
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
// Independent word enumerator, with first centre zero by translation covariance.
function directWords(K,L,local){
 const {I,mod,V}=model(K),T=V.map(v=>I.map(x=>mod(x+v[x]))),maps=Array.from({length:L+1},()=>I.slice()),w=Array(L).fill(0);let leaves=0,witness=null;
 function visit(i){
  if(i===L){leaves++;const F=maps[i],P=I.map(x=>{let y=x;for(let t=1;t<=5;t++){y=F[y];if(y===x)return t===5;}return false;});if(P.some(Boolean)&&(!local||F.every(x=>P[x])))witness=w.slice();return;}
  for(let b=0;b<(i===0?1:K);b++){w[i]=b;for(const x of I)maps[i+1][x]=T[b][maps[i][x]];visit(i+1);if(witness)return;}
 }
 visit(0);return {K,L,local,leaves,witness};
}
function verify(){
 let intervals=0,halfBoundaryExceptions=0,oracleHorizons=0,oracleMaps=0,oracleLocal=0;
 for(let K=5;K<=128;K++){
  const {mod,V}=model(K),v=V[0];
  for(let p=0;p<K;p++)for(let d=1;d<=Math.floor(K/2);d++){
   const z=p+d;let c=0,e=0;for(let x=p;x<z;x++){const s=1+v[mod(x+1)]-v[mod(x)];assert(s>=0,"monotone edge");c+=s===0?1:0;e+=Math.max(0,s-1);}
   assert(c<=2&&e<=2&&d+e-c===d+v[mod(z)]-v[mod(p)],"edge budget");
   if(2*d<K){assert(!(c&&e)&&c===Math.max(0,v[mod(p)]-v[mod(z)]),"strict sector");intervals++;}
   else if(c&&e)halfBoundaryExceptions++;
  }
 }
 for(let K=7;K<=12;K++){
  const {I,mod,V}=model(K),T=V.map(v=>I.map(x=>mod(x+v[x])));let maps=[I];
  for(let L=1;2*L<K;L++){
   const m=new Map();for(const F of maps)for(const t of T){const f=F.map(x=>t[x]);m.set(f.join(","),f);}maps=[...m.values()];
   let c=false,g=false;for(const F of maps){const P=I.filter(x=>{let y=x;for(let i=1;i<=5;i++){y=F[y];if(y===x)return i===5;}return false;});if(P.length){c=true;if(F.every(x=>P.includes(x))){g=true;oracleLocal++;}}}
   assert(Boolean(search(K,L,"cycle").witness)===c&&Boolean(search(K,L,"local").witness)===g,"small oracle parity");
   if(g)assert(Boolean(search(K,L,"relax").witness),"relaxation false negative");
   oracleHorizons++;oracleMaps+=maps.length;
  }
 }
 const positiveOracle=[];for(const L of [6,7])for(const local of [false,true]){
  const r=directWords(15,L,local),exact=search(15,L,local?"local":"cycle");
  assert(Boolean(r.witness)===Boolean(exact.witness)&&Boolean(r.witness)===(L===7),"positive and negative direct word oracle");positiveOracle.push(r);
 }
 const family=[];for(const n of [...Array.from({length:16},(_,i)=>i+1),32,64]){
  const choices=n<=16?Array.from({length:Math.ceil(n/2)},(_,i)=>Math.floor(n/2)+1+i):[Math.floor(n/2)+1,n];
  for(const a of choices){const word=[];for(const [b,r] of [[17,a],[18,n],[19,n],[24,n],[25,n],[0,n],[4,n],[5,n],[10,n],[11,n],[12,n]])for(let k=0;k<r;k++)word.push(b*n);
   const replay=checkWitness(27*n,10*n+a,{gaps:[4*n,4*n,4*n,4*n+a,11*n-a],word});
   assert(replay.minGap===4*n&&replay.paid[3]===2*a-n&&replay.defectLower>=n-a&&replay.defect>=n-a,"A15 shortened family");
   family.push({n,a,...replay});
  }
 }
 const rows=[];for(const [K,L,mode,excluded] of [[27,11,"relax",false],[33,12,"cycle",true],[33,13,"cycle",false],[33,13,"local",true],[33,14,"local",true],[33,15,"local",false],[34,12,"cycle",true],[34,13,"cycle",true],[34,14,"cycle",false],[34,14,"local",true]]){
  const r=search(K,L,mode);assert(r.excluded===excluded,"expected horizon result");const replay=r.witness?checkWitness(K,L,r.witness):null;
  if(mode==="relax")assert(replay&&!replay.local,"relaxation false positive");
  if(mode==="local"&&replay)assert(replay.local,"local witness");rows.push({...r,replay});
 }
 return {status:"PASS_EXACT",intervals,halfBoundaryExceptions,oracleHorizons,oracleMaps,oracleLocal,positiveOracle,familyCases:family.length,familyMinSlack:Math.min(...family.map(r=>r.defect-r.defectLower)),familySamples:family.filter(r=>[1,2,3,4,8,16,32,64].includes(r.n)&&(r.a===Math.floor(r.n/2)+1||r.a===r.n)),rows};
}
if(require.main===module)console.log(JSON.stringify(verify(),null,2));
module.exports={search,checkWitness,verify};
