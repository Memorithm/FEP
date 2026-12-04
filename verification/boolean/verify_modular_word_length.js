"use strict";

function verify(){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const primes=n=>{const a=[];for(let p=2;p<=n;p++)if(n%p===0){a.push(p);while(n%p===0)n/=p}return a};
 let subsets=0,injectiveSubsets=0,words=0,cycles=0,boundChecks=0,witnessChecks=0,familySteps=0;
 const cases=[];
 for(let K=2;K<=16;K++){
  const h=Math.floor((K-1)/2),dir=(x,b)=>{const d=(b-x+K)%K;return d===0||2*d===K?0:2*d<K?1:-1};
  const T=Array.from({length:K},(_,b)=>Array.from({length:K},(_,x)=>(x+K+dir(x,b))%K));
  const bound=r=>Math.min(r,h,K-r-1);
  for(let mask=1;mask<(1<<K);mask++){
   let r=0,sum=0,image=0;
   for(let x=0;x<K;x++)if(mask&(1<<x)){r++;sum+=dir(x,0);image|=1<<T[0][x]}
   subsets++;
   let size=0;for(let y=image;y;y&=y-1)size++;
   if(size!==r)continue;injectiveSubsets++;
   if(K>=3&&r>=2){check(r<=K-2,"rank");check(Math.abs(sum)<=bound(r),"one-letter net displacement");boundChecks++}
  }
  function getCycles(F){
   const done=new Uint8Array(K),out=[];
   for(let j=0;j<K;j++){if(done[j])continue;let x=j,a=[];while(!done[x]&&!a.includes(x)){a.push(x);x=F[x]}if(a.includes(x))out.push(a.slice(a.indexOf(x)));for(const v of a)done[v]=1}
   return out;
  }
  const exact=new Map(),layers=[],maxL=5;
  let front=[{F:T[0],w:[0]}];
  for(let L=1;L<=maxL;L++){
   const before=words;
   for(const {F,w} of front){
    words++;
    const cs=getCycles(F);
    for(const c of cs){
     if(c.length<=1)continue;cycles++;
     let winding=0;
     for(const x of c){let y=x;for(const b of w){const z=dir(y,b);winding+=z;y=(y+K+z)%K}check(y===F[x],"direct cycle replay")}
     check(winding%K===0&&winding!==0,"nonzero orbit winding");
     check(gcd(c.length,Math.abs(winding/K))===1,"primitive winding");
     check(Math.abs(winding)<=L*bound(c.length),"net displacement bound");boundChecks++;
     if(!exact.has(c.length))exact.set(c.length,{word:w.slice(),cycle:c,winding:winding/K});
    }
   }
   layers.push({L,words:words-before,cycleOrders:[...exact.keys()].sort((a,b)=>a-b)});
   if(L<maxL){const next=[];for(const {F,w} of front)for(let b=0;b<K;b++)next.push({F:F.map(x=>T[b][x]),w:[...w,b]});front=next}
  }
  const witnesses=[...exact].sort((a,b)=>a[0]-b[0]).map(([r,v])=>{
   const lower=Math.ceil(K/bound(r));check(v.word.length>=lower,"length lower bound");witnessChecks++;
   let x=v.cycle[0],start=x;
   for(let i=0;i<r;i++){for(const b of v.word)x+=dir((x%K+K)%K,b);if(i+1<r)check((x-start)%K!==0,"minimal cycle period")}
   check(x-start===K*v.winding,"lift witness");
   return {r,lower,minimum:v.word.length,...v}
  });
  const primeMinima=[];
  for(const p of Array.from({length:K},(_,i)=>i+2).filter(x=>x<=K-2&&primes(x).length===1&&primes(x)[0]===x)){
   const rs=Array.from({length:Math.floor((K-2)/p)},(_,i)=>p*(i+1)),lower=Math.min(...rs.map(r=>Math.ceil(K/bound(r))));
   const w=witnesses.filter(x=>x.r%p===0).sort((a,b)=>a.minimum-b.minimum||a.r-b.r)[0];
   primeMinima.push({p,lower,minimum:w?.minimum??null,witnessOrder:w?.r??null});
  }
  cases.push({K,layers,witnesses,primeMinima});
 }
 const oddFamily=[];
 for(let K=5;K<=101;K+=2){
  const mu=(K-1)/2,r=K-2,dir=(x,b)=>{const d=(b-x+K)%K;return d===0?0:2*d<K?1:-1};
  const mod=x=>(x%K+K)%K,initial=Array.from({length:K},(_,x)=>x).filter(x=>x!==0&&x!==1),word=Array.from({length:K},(_,i)=>i*mu%K);
  let F=initial.slice(),winding=0;
  for(const b of word){
   check(!F.includes(b)&&!F.includes(mod(b+1)),"two omitted points");
   const sum=F.reduce((s,x)=>s+dir(x,b),0);check(sum===1,"unit winding per letter");winding+=sum;
   F=F.map(x=>mod(x+dir(x,b)));check(new Set(F).size===r,"rank preserved");
   check(!F.includes(mod(b+mu))&&!F.includes(mod(b+mu+1)),"image holes");
   familySteps++;
  }
  check(winding===K&&F.every((x,j)=>x===initial[(j+1)%r]),"maximal cycle");
  oddFamily.push({K,order:r,minimum:K,winding:1});
 }
 return {status:"PASS_EXACT",subsets,injectiveSubsets,words,cycles,boundChecks,witnessChecks,familySteps,cases,oddFamily};
}
console.log(JSON.stringify(verify(),null,2));
