'use strict';
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,p)=>(a%p+p)%p;
 const assert=(v,m)=>{if(!v)throw Error(m)};
 let profiles=0,subsets=0,pairs=0,rankChecks=0,intervals=0,closures=0;
 const histogram={};
 for(let p=3;p<=64;p++)for(let q=1;q<p;q++)if(gcd(p,q)===1){
  profiles++;
  const attractive=2*q<p, h=attractive?Math.floor(p/(2*q))+1:1;
  const f=(a,b)=>{const d=mod((b-a)*q,p);return mod(a+(d===0||2*d===p?0:2*d<p?1:-1),p)};
  const full=(1n<<BigInt(p))-1n;
  const bit=x=>1n<<BigInt(mod(x,p));
  const closure=(A)=>{
   let seen=0n, list=[];
   const add=x=>{if(!(seen&bit(x))){seen|=bit(x);list.push(x)}};
   for(const a of A)add(a);
   for(let i=0;i<list.length&&seen!==full;i++)for(let j=0;j<=i;j++){add(f(list[i],list[j]));add(f(list[j],list[i]));}
   return seen;
  };
  const arc=(a,len)=>{let r=0n;for(let i=0;i<len;i++)r|=bit(a+i);return r};
  const predicted=new Set([full]);
  for(let a=0;a<p;a++)for(let len=1;len<=h;len++){predicted.add(arc(a,len));intervals++}
  if(p%2===0)for(let a=0;a<p/2;a++)predicted.add(bit(a)|bit(a+p/2));
  assert(predicted.size===1+p*h+(p%2===0?p/2:0),'count '+p+'/'+q);
  let pairGen=0;
  for(let d=1;d<p;d++){
   let c=closure([0,d]),s=Math.min(d,p-d);
   const target=p%2===0&&d===p/2?(bit(0)|bit(d)):s<h?arc(d===s?0:d,s+1):full;
   assert(c===target,'pair '+p+'/'+q+' d='+d);pairs++;
   if(c===full)pairGen++;
  }
  let rank;
  if(pairGen)rank=2;
  else if(p===4){rank=4;assert(closure([0,1,2])!==full,"p4 triple")}
  else {rank=3;assert(closure([0,Math.floor(p/3),Math.floor(2*p/3)])===full,'triple '+p+'/'+q)}
  assert(rank===(!attractive||q>1?2:p===4?4:3),"rank");rankChecks++;
  histogram[rank]=(histogram[rank]||0)+1;
  if(p<=14){
   let count=0;
   for(let mask=1;mask<2**p;mask++){
    let A=Array.from({length:p},(_,i)=>i).filter(i=>mask>>i&1);
    let isClosed=A.every(a=>A.every(b=>mask>>f(a,b)&1));
    assert(isClosed===predicted.has(BigInt(mask)),'subsets '+p+'/'+q+' mask='+mask);
    if(isClosed)count++;
    subsets++;
    if(p<=10){
      let expected=full;for(let B of predicted)if((B&BigInt(mask))===BigInt(mask))expected&=B;
      assert(closure(A)===expected,"closure");closures++;
    }
   }
   assert(count===predicted.size,"counts");
  }
 }
 return {profiles,subsets,pairs,rankChecks,intervals,closures,histogram};
}
function piGrowth(){
 const assert=(c,m)=>{if(!c)throw Error(m)};
 const u=d=>{
  if(d===0)return 0;
  if(d<0)return -u(-d);
  const a=Math.floor((2*d*113)/355),b=Math.floor((2*d*106)/333);
  assert(a===b,"pi sign not separated for d="+d);
  return a%2===0?1:-1;
 };
 const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
 let S=new Set([0,2]),rounds=0,comparisons=0;
 for(let t=1;t<=32;t++){
  const T=new Set(S);
  for(const a of S)for(const b of S){T.add(a+u(b-a));comparisons++}
  S=T;
  const got=[...S].sort((a,b)=>a-b);
  const expected=t===1?[-1,0,2,3]:t===2?[-2,-1,0,2,3,4]:Array.from({length:2*t+3},(_,i)=>i-t);
  assert(same(got,expected),"pi synchronous growth t="+t);
  rounds++;
 }
 return {rounds,comparisons};
}
console.log(JSON.stringify({...verify(),piGrowth:piGrowth()}));
