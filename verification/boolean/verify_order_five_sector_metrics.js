"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 let intervalChecks=0,subsetChecks=0;
 // Sector contraction lemma with stationary endpoints allowed.
 for(let K=5;K<=80;K++){
  const m=Math.floor(K/2),mod=x=>(x%K+K)%K,dir=x=>{const d=mod(-x);return d===0||2*d===K?0:2*d<K?1:-1},move=x=>x+dir(x);
  for(let a=0;a<K;a++)for(let d=1;d<=m;d++){
   const b=a+d;if(move(a)>=move(b))continue;
   const I=Array.from({length:d+1},(_,j)=>a+j);
   check(I.length-new Set(I.map(move)).size<=1-dir(b),"interval loss");intervalChecks++;
   if(K<=16)for(let mask=0;mask<2**(d-1);mask++){
    const S=I.filter((_,j)=>j===0||j===d||Boolean(mask&(1<<(j-1))));
    check(S.length-new Set(S.map(move)).size<=1-dir(b),"subset loss");subsetChecks++;
   }
  }
 }
 const cases=[
 {K:17,c:8,g:9,cycle:[9,11,12,14,0,1,2,5],local:[9,11,11,12,3,15,5,6,7]},
 {K:18,c:9,g:9,cycle:[10,11,12,13,16,17,0,3,4],local:[9,11,12,14,16,3,1,5,7]},
 {K:19,c:9,g:9,cycle:[11,12,13,14,17,0,0,4,5],local:[13,14,15,2,0,7,7,8,12]},
 {K:20,c:9,g:10,cycle:[12,13,14,17,0,1,6,7,8],local:[12,13,15,15,0,0,5,6,7,8]},
 {K:21,c:9,g:10,cycle:[13,14,0,16,0,3,7,8,9],local:[12,13,15,16,19,1,5,6,8,9]},
 {K:22,c:10,g:10,cycle:[13,14,15,16,0,0,1,6,7,8],local:[18,19,2,3,4,9,10,11,16,17]},
 {K:23,c:10,g:11,cycle:[14,15,16,20,0,0,3,7,8,9],local:[15,16,17,18,3,22,8,8,9,10,14]},
 {K:24,c:11,g:12,cycle:[14,15,16,17,20,0,0,1,6,7,8],local:[14,15,16,17,0,0,20,6,7,8,9,10]}];
 let witnessSteps=0,rankChecks=0;
 function exclude(K,L,local){
  const mod=x=>(x%K+K)%K,dir=(x,b)=>{const a=mod(b-x);return a===0||2*a===K?0:2*a<K?1:-1},T=Array.from({length:K},(_,b)=>Array.from({length:K},(_,x)=>dir(x,b))),rad=L+1,key=e=>e.reduce((s,x)=>s*rad+x,0),I=Array.from({length:K},(_,i)=>i),B=I.map(x=>1n<<BigInt(x)),all=(1n<<BigInt(K))-1n;
  check(L<=Math.floor(K/2)&&Number.isSafeInteger(rad**6)&&K<=30,"horizon and encoding");
  let roots=0,rootPruned=0,states=0,liveRoots=0,visits=0,pruned=0,edges=0,duplicates=0,markedChecks=0;
  const bits=function*(s){while(s){const bit=s&-s;yield 31-Math.clz32(Number(bit));s^=bit}};
  const count=s=>{let n=0;while(s){s&=s-1n;n++}return n};
  const d=Array(5).fill(0);
  function root(){
   const g=d.slice(),pos=[0];for(let j=1;j<5;j++)pos.push(pos[j-1]+g[j-1]);
   const goal=g.map(x=>L-x);roots++;
   const hmin=Math.max(1,...g.map((x,j)=>x+g[(j+1)%5]-L)),hmax=Math.min(...g,Math.floor((K-2)/5));
   if(local&&hmin>hmax){rootPruned++;return}
   const P=pos.reduce((s,x)=>s|B[x],0n),sector=I.map(x=>pos.findLastIndex(y=>y<=x)),sec=Array(5).fill(0n);
   for(const x of I)if(!(P&B[x]))sec[sector[x]]|=B[x];
   const memo=new Map();
   function live(e,i){
    const k=key(e)*rad+i;if(memo.has(k))return memo.get(k);states++;
    if(i===L){const ok=e.every((x,j)=>x===goal[j]);check(local||!ok,"unexpected shorter cycle");const ans=ok?{arcs:[],any:B}:null;memo.set(k,ans);return ans}
    const p=pos.map((x,j)=>mod(x+i-e[j])),arcs=[],any=local?Array(K).fill(0n):null;
    for(let b=0;b<K;b++){
     const f=e.map((x,j)=>x+1-T[b][p[j]]);
     if(f.some((x,j)=>x>goal[j]||goal[j]-x>2*(L-i-1))||g.some((x,j)=>x+f[j]-f[(j+1)%5]<=0))continue;
     // Five marked trajectories have total increment at most three,
     // hence accumulate at least two deficit units per letter.
     const sum=f.reduce((a,b)=>a+b,0);
     if(sum<2*(i+1)||sum>5*L-K-2*(L-i-1))continue;
     const child=live(f,i+1);if(!child)continue;
     arcs.push({f,b,child});
     if(!local)throw Error("unexpected shorter cycle");
     for(const x of I)any[x]|=child.any[mod(x+T[b][x])];
    }
    const ans=arcs.length?{arcs,any}:null;memo.set(k,ans);return ans;
   }
   const r=live(Array(5).fill(0),0);if(!r)return;
   liveRoots++;check(local,"shorter cyclic horizon");
   const seen=new Set();
   function dfs(node,e,i,S,F,N){
    visits++;markedChecks++;
    check((N&P)===P&&pos.every((x,j)=>F[x]===mod(x+i-e[j])&&Boolean(S&B[F[x]])),"marked state retained");
    const cand=N&~P,adj=Array(K).fill(0n);
    for(const x of bits(cand))adj[x]=node.any[F[x]]&sec[(sector[x]+1)%5]&cand;
    let viable=0n;
    for(const x of bits(cand)){let s=B[x];for(let j=0;j<5&&s;j++){let v=0n;for(const y of bits(s))v|=adj[y];s=v}if(s&B[x])viable|=B[x]}
    N=P|viable;
    const p=pos.map((x,j)=>x+i-e[j]),size=Array(5).fill(0);
    for(const x of bits(S)){let y=mod(x-p[0])+p[0];for(let j=0;j<5;j++)if(p[j]<y&&y<(j===4?p[0]+K:p[j+1]))size[j]++}
    const upper=Math.min(...sec.map(s=>count(s&N)),hmax-1),lower=Math.max(hmin-1,...size.map((s,j)=>s-(goal[(j+1)%5]-e[(j+1)%5])));
    if(lower>upper){pruned++;return}
    for(const x of bits(S))if(!(node.any[x]&N)){pruned++;return}
    const k=key(e)+":"+i+":"+S+":"+N+":"+String.fromCharCode(...[...bits(N)].map(x=>F[x]));
    if(seen.has(k)){duplicates++;return}seen.add(k);
    if(i===L)throw Error("unexpected local word at K="+K+" L="+L);
    for(const {f,b,child} of node.arcs){
     let newS=0n,newF=Array(K).fill(-1);
     for(const x of bits(S))newS|=B[mod(x+T[b][x])];
     for(const x of bits(N))newF[x]=mod(F[x]+T[b][F[x]]);
     edges++;dfs(child,f,i+1,newS,newF,N)
    }
   }
   dfs(r,Array(5).fill(0),0,all,I,all);
  }
  function gen(j,rem){if(j===5){if(rem===0)root();return}for(let x=j?d[0]:1;x<=L&&x<=rem-(4-j);x++){d[j]=x;gen(j+1,rem-x)}}
  gen(0,K);
  check(!local||visits===liveRoots+edges,"complete local traversal");
  return {K,L,local,roots,rootPruned,states,liveRoots,visits,pruned,edges,duplicates,markedChecks}
 }
 const rows=[];
 for(const a of cases){
  const K=a.K,mod=x=>(x%K+K)%K;
  function replay(w,local){
   let F=Array.from({length:K},(_,x)=>x);
   for(const b of w){F=F.map(x=>{const d=mod(b-x);return mod(x+(d===0||2*d===K?0:2*d<K?1:-1))});witnessSteps++}
   const I=[...new Set(F)].sort((a,b)=>a-b),cycle=[];
   for(let x=0;x<K;x++){let y=x,n=0;do{y=F[y];n++}while(y!==x&&n<6);if(y===x&&n===5)cycle.push(x)}
   check(cycle.length>0,"order five witness "+K);
   if(local)check(I.every(x=>cycle.includes(x)),"local witness "+K);
   rankChecks++;
   return {rank:I.length,periodic:cycle.length,image:I}
  }
  check(a.cycle.length===a.c&&a.local.length===a.g,"witness lengths");
  const cycle=replay(a.cycle,false),local=replay(a.local,true),exclusions=[];
  for(let L=Math.ceil(K/3);L<a.c;L++)exclusions.push(exclude(K,L,false));
  if(a.g>a.c)exclusions.push(exclude(K,a.c,true));
  rows.push({...a,cycle,local,cycleWord:a.cycle,localWord:a.local,exclusions})
 }
 const counts={};for(const r of rows)for(const e of r.exclusions)for(const k of Object.keys(e))if(!["K","L","local"].includes(k))counts[k]=(counts[k]||0)+e[k];
 return {status:"PASS_EXACT",intervalChecks,subsetChecks,witnessSteps,rankChecks,counts,rows}
}
console.log(JSON.stringify(verify(),null,2));
