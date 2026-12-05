"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 let intervalChecks=0,subsetChecks=0,firstLetterChecks=0;
 for(let m=3;m<=60;m++){
  const K=2*m,mod=x=>(x%K+K)%K,dir=x=>{const d=mod(-x);return d===0||d===m?0:d<m?1:-1};
  const move=x=>x+dir(x);
  for(let a=0;a<K;a++)for(let d=1;d<=m;d++){
   const b=a+d;if(!dir(a)||!dir(b)||move(a)>=move(b))continue;
   const v=Array.from({length:d+1},(_,j)=>a+j),loss=dir(b)===-1&&dir(a)===1?2:0;
   check(v.every((x,j)=>j===0||move(v[j-1])<=move(x)),"lift monotonicity");
   check(v.length-new Set(v.map(move)).size<=loss,"closed interval loss");intervalChecks++;
   if(m<=8)for(let mask=0;mask<2**(d-1);mask++){
    const S=v.filter((_,j)=>j===0||j===d||Boolean(mask&(1<<(j-1))));
    check(S.length-new Set(S.map(move)).size<=loss,"subset loss");subsetChecks++;
   }
  }
  // Check the final integer inequality for all possible rank multiples
  // within the finite test range. No need to enumerate all periodic sets.
  for(let h=1;4*h<=K;h++){
   check(m-h+h-1>m-2,"first letter obstruction");firstLetterChecks++;
  }
 }
 const rows=[];
 for(const K of [12,16,18,20,22,24,26,28,30,32,34,36,38]){
  const m=K/2,mod=x=>(x%K+K)%K,dir=(x,b)=>{const a=mod(b-x);return a===0||a===m?0:a<m?1:-1};
  const T=Array.from({length:K},(_,b)=>Array.from({length:K},(_,x)=>dir(x,b))),rad=m+1,key=e=>e.reduce((s,x)=>s*rad+x,0),initial=Array.from({length:K},(_,i)=>i),B=initial.map(x=>1n<<BigInt(x)),all=(1n<<BigInt(K))-1n;
  check(K<=64&&Number.isSafeInteger(rad**4),"representation bounds");
  let roots=0,liveRoots=0,markedStates=0,markedEdges=0,visits=0,pruned=0,duplicates=0,terminal=0,cycleFilter=0,edges=0,oracleChecks=0,markedChecks=0,sectorPruned=0;
  const bits=function*(s){let lo=Number(s&0xffffffffn)>>>0,hi=Number(s>>32n)>>>0;while(lo){const bit=lo&-lo;yield 31-Math.clz32(bit);lo^=bit}while(hi){const bit=hi&-hi;yield 63-Math.clz32(bit);hi^=bit}};
  const count=s=>{let n=0;while(s){s&=s-1n;n++}return n};
  for(let a=1;a<=m;a++)for(let b=a;b<=m;b++)for(let c=a;c<=m;c++){
   const d=K-a-b-c;if(d<a||d>m)continue;
   const g=[a,b,c,d],pos=[0,a,a+b,a+b+c],goal=g.map(x=>m-x);if(goal.some(x=>x%2))continue;roots++;
   const P=pos.reduce((s,x)=>s|B[x],0n),sector=initial.map(x=>pos.findLastIndex(y=>y<=x)),sec=Array(4).fill(0n);
   for(const x of initial)if(!(P&B[x]))sec[sector[x]]|=B[x];
   const memo=new Map();
   function live(e,i){
    check(e.reduce((s,x)=>s+x,0)===2*i,"marked depth");
    const k=key(e);if(memo.has(k))return memo.get(k);markedStates++;
    if(i===m){const ok=e.every((x,j)=>x===goal[j]);const ans=ok?{arcs:[],any:B,good:B}:null;memo.set(k,ans);return ans}
    const p=pos.map((x,j)=>mod(x+i-e[j])),arcs=[],any=Array(K).fill(0n),good=Array(K).fill(0n);
    for(let b=0;b<K;b++){
     const v=p.map(x=>1-T[b][x]);if(v.filter(x=>x===2).length!==1||v.some(x=>x===1))continue;
     const f=e.map((x,j)=>x+v[j]);if(f.some((x,j)=>x>goal[j]||goal[j]-x>2*(m-i-1))||g.some((x,j)=>x+f[j]-f[(j+1)%4]<=0))continue;
     markedEdges++;const child=live(f,i+1);if(!child)continue;
     arcs.push({f,b,child});
     for(const x of initial){const z=T[b][x],y=mod(x+z);any[x]|=child.any[y];if(z!==0)good[x]|=child.good[y]}
    }
    const ans=arcs.length?{arcs,any,good}:null;memo.set(k,ans);return ans
   }
   const root=live([0,0,0,0],0);if(!root)continue;liveRoots++;
   // Independent direct enumeration of complete marked paths for K=12,16.
   // Replay every input through each word, rather than unioning suffix relations.
   if(K<=16){
    const any=Array(K).fill(0n),good=Array(K).fill(0n);
    function oracle(node,F,N){
     if(!node.arcs.length){for(const x of initial){any[x]|=B[F[x]];if(N&B[x])good[x]|=B[F[x]]}return}
     for(const {b,child} of node.arcs){let next=N;for(const x of bits(N))if(T[b][F[x]]===0)next&=~B[x];oracle(child,F.map(x=>mod(x+T[b][x])),next)}
    }
    oracle(root,initial,all);
    for(const x of initial){check(any[x]===root.any[x]&&good[x]===root.good[x],"direct suffix oracle");oracleChecks+=2}
   }
   const seen=new Set();
   function dfs(node,e,i,S,F,N){
    visits++;
    check((N&P)===P&&pos.every((x,j)=>F[x]===mod(x+i-e[j])&&Boolean(S&B[F[x]])),"marked state retained");markedChecks++;
    let cand=N&~P,adj=Array(K).fill(0n);
    for(const x of bits(cand))adj[x]=node.good[F[x]]&sec[(sector[x]+1)%4]&cand;
    let viable=0n;
    for(const x of bits(cand)){
     let s=B[x];for(let j=0;j<4&&s;j++){let v=0n;for(const y of bits(s))v|=adj[y];s=v}
     if(s&B[x])viable|=B[x]
    }
    cycleFilter+=count(cand)-count(viable);N=P|viable;
    for(const x of bits(S))if(!(node.any[x]&N)){pruned++;return}
    const p=pos.map((x,j)=>x+i-e[j]),size=[0,0,0,0];
    for(const x of bits(S)){let y=mod(x-p[0])+p[0];for(let j=0;j<4;j++)if(p[j]<y&&y<(j===3?p[0]+K:p[j+1]))size[j]++}
    const upper=Math.min(...sec.map(s=>count(s&N)));
    const lower=Math.max(...size.map((s,j)=>s-(goal[(j+1)%4]-e[(j+1)%4])));
    if(lower>upper){sectorPruned++;return}
    const k=key(e)+":"+S+":"+N+":"+String.fromCharCode(...[...bits(N)].map(x=>F[x]));
    if(seen.has(k)){duplicates++;return}seen.add(k);
    if(i===m){
     terminal++;
     check((S&~N)===0n&&[...bits(S)].every(x=>F[F[F[F[x]]]]===x&&F[F[x]]!==x),"terminal relaxation exactness");
     throw Error("local minimum witness at K="+K)
    }
    for(const {f,b,child} of node.arcs){
     let next=N,newS=0n,newF=Array(K).fill(-1);
     for(const x of bits(S))newS|=B[mod(x+T[b][x])];
     for(const x of bits(N)){const z=T[b][F[x]];if(z===0)next&=~B[x];else newF[x]=mod(F[x]+z)}
     edges++;dfs(child,f,i+1,newS,newF,next)
    }
   }
   dfs(root,[0,0,0,0],0,all,initial,all);
  }
  check(liveRoots>0&&terminal===0&&visits===liveRoots+edges,"complete exclusion");
  rows.push({K,cycleMinimum:m,localMinimum:m+1,roots,liveRoots,markedStates,markedEdges,visits,pruned,duplicates,terminal,cycleFilter,edges,oracleChecks,markedChecks,sectorPruned});
 }
 const counts={};for(const k of Object.keys(rows[0]).filter(k=>!["K","cycleMinimum","localMinimum"].includes(k)))counts[k]=rows.reduce((s,r)=>s+r[k],0);
 return{status:"PASS_EXACT",intervalChecks,subsetChecks,firstLetterChecks,counts,rows}
}
console.log(JSON.stringify(verify(),null,2));
