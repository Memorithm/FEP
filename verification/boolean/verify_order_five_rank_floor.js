"use strict";
// A16: exact finite order-five search, independent of any prescribed prefix.
// Derived from A12/A13's marked-deficit automaton. Uses unsigned 32-bit masks.
function assert(x, m) { if (!x) throw Error(m); }
function admissible(K,L){
  if(2*L>=K)return true;
  const M=Math.floor(K/2)+2,b=3*L-K;
  return b>=0&&K>=M-2*b+3*Math.max(1,Math.min(M-L,L-2*b));
}
function pop(s){s>>>=0;s-= (s>>>1)&0x55555555;s=(s&0x33333333)+((s>>>2)&0x33333333);return (((s+(s>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function* bits(s){s>>>=0;while(s){const bit=s&-s;yield 31-Math.clz32(bit);s=(s^bit)>>>0;}}
function model(K){
  const I=Array.from({length:K},(_,i)=>i),mod=x=>(x%K+K)%K;
  const V=I.map(b=>I.map(x=>{const d=mod(b-x);return d===0||2*d===K?0:2*d<K?1:-1}));
  const T=V.map(v=>I.map(x=>mod(x+v[x]))),B=I.map(x=>(1<<x)>>>0),all=K===32?0xffffffff:(2**K-1)>>>0;
  function replay(w){let F=I.slice();for(const b of w)F=F.map(x=>T[b][x]);const S=[...new Set(F)].sort((a,b)=>a-b),P=I.filter(x=>{let y=x;for(let i=1;i<=5;i++){y=F[y];if(y===x)return i===5}return false});return {rank:S.length,periodic:P.length,local:P.length>0&&S.every(x=>P.includes(x)),image:S};}
  return {I,mod,V,T,B,all,replay};
}
function search(K,L,local,useRankFloor=true){
  assert(K>=7&&K<=32&&L<=Math.floor(K/2),"bounded horizon");
  const {I,mod,V,T,B,all,replay}=model(K),rad=L+1;
  const key=(e,i)=>e.reduce((s,x)=>s*rad+x,0)*rad+i;
  const stats={K,L,local,roots:0,canonicalRejected:0,rootPruned:0,rankRootPruned:0,states:0,liveRoots:0,visits:0,rankPrefixPruned:0,pruned:0,duplicates:0,edges:0};
  let found=null;const d=Array(5).fill(0),zero=[0,0,0,0,0];
  function root(){
    for(let j=1;j<5;j++)for(let s=0;s<5;s++){const x=d[(s+j)%5];if(x<d[s]){stats.canonicalRejected++;return;}if(x>d[s])break;}
    const g=d.slice(),pos=[0];for(let j=1;j<5;j++)pos.push(pos[j-1]+g[j-1]);
    const goal=g.map(x=>L-x),h0=Math.max(1,...g.map((x,j)=>x+g[(j+1)%5]-L)),hmax=Math.min(...g,Math.floor((K-2)/5));
    const floor=useRankFloor?Math.max(1,Math.ceil((K-2*L)/5)):1;
    const hmin=Math.max(h0,floor);stats.roots++;
    if(local&&h0>hmax){stats.rootPruned++;return;}
    if(local&&hmin>hmax){stats.rankRootPruned++;return;}
    const P=pos.reduce((s,x)=>(s|B[x])>>>0,0),sector=I.map(x=>pos.findLastIndex(y=>y<=x)),sec=Array(5).fill(0);
    for(const x of I)if(!(P&B[x]))sec[sector[x]]=(sec[sector[x]]|B[x])>>>0;
    const memo=new Map();
    function live(e,i){
      const k=key(e,i);if(memo.has(k))return memo.get(k);stats.states++;
      if(i===L){const ok=e.every((x,j)=>x===goal[j]);const ans=ok?{arcs:[],any:B}:null;memo.set(k,ans);return ans;}
      const p=pos.map((x,j)=>mod(x+i-e[j])),arcs=[],any=local?new Uint32Array(K):null,oldSum=e.reduce((a,b)=>a+b,0);
      for(let b=0;b<K;b++){
        const f=e.map((x,j)=>x+1-V[b][p[j]]);
        if(f.some((x,j)=>x>goal[j]||goal[j]-x>2*(L-i-1))||g.some((x,j)=>x+f[j]-f[(j+1)%5]<=0))continue;
        const sum=f.reduce((a,b)=>a+b,0);if(sum<oldSum+2||sum>5*L-K-2*(L-i-1))continue;
        const child=live(f,i+1);if(!child)continue;
        arcs.push({f,b,child});
        if(!local){const ans={arcs,any:null};memo.set(k,ans);return ans;}
        for(const x of I)any[x]|=child.any[T[b][x]];
      }
      const ans=arcs.length?{arcs,any}:null;memo.set(k,ans);return ans;
    }
    const r=live(zero,0);if(!r)return;stats.liveRoots++;
    if(!local){let n=r,w=[];while(n.arcs.length){const a=n.arcs[0];w.push(a.b);n=a.child;}assert(replay(w).periodic>0,"cycle replay");found=w;return;}
    const seen=new Set(),word=[];
    function dfs(node,e,i,S,F,N){
      stats.visits++;
      assert(((N&P)>>>0)===P&&pos.every((x,j)=>F[x]===mod(x+i-e[j])&&Boolean(S&B[F[x]])),"marked invariant");
      const cand=(N&~P)>>>0,adj=new Uint32Array(K);
      for(const x of bits(cand))adj[x]=node.any[F[x]]&sec[(sector[x]+1)%5]&cand;
      let viable=0;
      for(const x of bits(cand)){let s=B[x];for(let j=0;j<5&&s;j++){let v=0;for(const y of bits(s))v|=adj[y];s=v>>>0;}if(s&B[x])viable|=B[x];}
      N=(P|viable)>>>0;
      const upper=Math.min(...sec.map(s=>pop(s&N)),hmax-1);
      const prefixFloor=useRankFloor?Math.max(1,Math.ceil((pop(S)-2*(L-i))/5)):1;
      if(prefixFloor-1>upper){stats.rankPrefixPruned++;return;}
      const p=pos.map((x,j)=>x+i-e[j]),size=Array(5).fill(0);
      for(const x of bits(S)){let y=mod(x-p[0])+p[0];for(let j=0;j<5;j++)if(p[j]<y&&y<(j===4?p[0]+K:p[j+1]))size[j]++;}
      const lower=Math.max(hmin-1,...size.map((s,j)=>s-(goal[(j+1)%5]-e[(j+1)%5])));
      if(lower>upper){stats.pruned++;return;}
      for(const x of bits(S))if(!(node.any[x]&N)){stats.pruned++;return;}
      const k=key(e,i)+":"+S+":"+N+":"+String.fromCharCode(...[...bits(N)].map(x=>F[x]));
      if(seen.has(k)){stats.duplicates++;return;}seen.add(k);
      if(i===L){assert(replay(word).local,"terminal must replay local");found=word.slice();return;}
      for(const {f,b,child} of node.arcs){
        let newS=0,newF=Array(K).fill(-1);
        for(const x of bits(S))newS|=B[T[b][x]];
        for(const x of bits(N))newF[x]=T[b][F[x]];
        stats.edges++;word.push(b);dfs(child,f,i+1,newS>>>0,newF,N);word.pop();if(found)return;
      }
    }
    dfs(r,zero,0,all,I,all);
  }
  function gen(j,rem){if(found)return;if(j===5){if(rem===0)root();return;}for(let x=j?d[0]:1;x<=L&&x<=rem-(4-j);x++){if(rem-x>(4-j)*L)continue;d[j]=x;gen(j+1,rem-x);if(found)return;}}
  gen(0,K);
  if(local)assert(stats.visits===stats.liveRoots+stats.edges,"complete visited traversal");
  return {...stats,found,complete:found===null};
}
function verify(){
  const cases=[
    {K:31,c:13,g:15,cycle:[19,20,21,22,27,28,0,0,4,5,10,11,12],local:[19,20,21,22,23,24,5,28,10,10,11,12,13,14,18]},
    {K:32,c:14,g:15,cycle:[16,20,21,22,23,24,1,2,3,4,5,10,11,12],local:[17,20,22,23,24,25,1,2,3,6,9,11,12,13,14]}
  ];
  let parityHorizons=0;
  for(const x of [0,1,0x80000000,0xffffffff,0xaaaaaaaa,0x12345678])assert(pop(x)===[...bits(x)].length,"mask parity");
  for(const K of [7,8,9,10,11,12]){
    const {I,T}=model(K);let maps=[I];
    for(let L=1;L<=Math.floor(K/2);L++){
      const m=new Map();for(const F of maps)for(const t of T){const f=F.map(x=>t[x]);m.set(f.join(","),f);}maps=[...m.values()];
      let c=false,g=false;for(const F of maps){const P=I.filter(x=>{let y=x;for(let i=1;i<=5;i++){y=F[y];if(y===x)return i===5;}return false;});if(P.length){c=true;if(F.every(x=>P.includes(x)))g=true;}}
      assert(Boolean(search(K,L,false).found)===c&&Boolean(search(K,L,true).found)===g&&Boolean(search(K,L,true,false).found)===g,"small oracle parity");parityHorizons++;
    }
  }
  const rows=[];
  for(const a of cases){
    const {K,c,g,cycle,local}=a,exclusions=[],analyticExclusions=[];
    assert(cycle.length===c&&local.length===g,"lengths");
    const cycleReplay=model(K).replay(cycle),localReplay=model(K).replay(local);
    assert(cycleReplay.periodic>0&&localReplay.local,"full witnesses");
    for(let L=Math.ceil(K/3);L<c;L++){
      if(!admissible(K,L)){analyticExclusions.push(L);continue;}
      const r=search(K,L,false);assert(r.complete,"shorter cycle");exclusions.push(r);
    }
    for(let L=c;L<g;L++){
      const r=search(K,L,true);assert(r.complete,"shorter local word");exclusions.push(r);
    }
    rows.push({...a,cycleReplay,localReplay,analyticExclusions,exclusions});
  }
  return {status:"PASS_EXACT",parityHorizons,rows};
}
if(require.main===module)console.log(JSON.stringify(verify(),null,2));
module.exports={search,model,admissible,pop,bits,verify};
