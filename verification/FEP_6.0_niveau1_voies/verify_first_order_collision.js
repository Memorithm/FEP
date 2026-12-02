'use strict';
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),assert=(x,s)=>{if(!x)throw Error(s)};
 const primes=[173,197],exps=[[129,147],[129,49]],m=173*197,p=30,h=8428;
 const logs=primes.map(l=>{const t=new Map();let x=1;while(!t.has(x)){t.set(x,t.size);x=x*2%l}assert(t.size===l-1&&x===1,"primitive root");assert(Array.from({length:Math.floor(Math.sqrt(l))-1},(_,i)=>i+2).every(d=>l%d!==0),"prime");return t});
 const character=(c,n)=>{if(gcd(n,m)!==1)return null;return exps[c].reduce((s,k,i)=>s+k*logs[i].get((n%primes[i]+primes[i])%primes[i])*(h/(primes[i]-1)),0)%h};
 const vals=exps.map((_,c)=>[2,3,5].map(l=>{const a=character(c,l);assert(a===0||a===h/2,"real restriction");return a===0?1:-1}));
 assert(JSON.stringify(vals)==="[[-1,1,1],[1,-1,-1]]","values");assert(exps.every((e,c)=>e.every((k,i)=>k>0&&k<primes[i]-1)&&character(c,-1)===0),"primitive even");
 const sig=(c,r)=>[2,3,5].reduce((v,l,i)=>v*(BigInt(vals[c][i])-BigInt(l)**BigInt(r)),1n);
 const table=[];for(let r=1;r<=31;r++){const a=sig(0,r),b=sig(1,r);assert(a-b===2n*(6n**BigInt(r)+10n**BigInt(r)-15n**BigInt(r)-1n),"difference");assert((a===b)===(r===1),"separation");if(r<=7&&r%2)table.push({r,a:String(a),b:String(b)})}
 for(let c=0;c<2;c++)for(let r=1;r<=31;r++){
  let s=0n;for(let d=1;d<=p;d++)if(p%d===0){const e=character(c,p/d);assert(e===0||e===h/2,"divisor value");const mu=(-1)**[2,3,5].filter(l=>d%l===0).length;s+=BigInt(mu*(e===0?1:-1))*BigInt(d)**BigInt(r)}
  assert(s===sig(c,r),"divisor signature");
 }
 const smallPrimes=Array.from({length:98},(_,i)=>i+2).filter(l=>Array.from({length:Math.max(0,Math.floor(Math.sqrt(l))-1)},(_,i)=>i+2).every(d=>l%d!==0));
 let pairs=0,patterns=0,triples=0,tripleCollisions=0;const witnesses=[];
 for(const a of smallPrimes)for(const b of smallPrimes.filter(l=>l>a))for(let r=1;r<=5;r++){
  const z=new Set();for(const x of [-1,1])for(const y of [-1,1]){z.add(String((BigInt(a)**BigInt(r)-BigInt(x))*(BigInt(b)**BigInt(r)-BigInt(y))));patterns++}assert(z.size===4,"two prime magnitudes");pairs++;
 }
 for(const a of smallPrimes)for(const b of smallPrimes.filter(l=>l>a))for(const c of smallPrimes.filter(l=>l>b)){
  const z=new Map();for(let i=0;i<8;i++){const s=[a,b,c].map((l,k)=>i&(1<<k)?1:-1),v=[a,b,c].reduce((v,l,k)=>v*(l-s[k]),1);if(z.has(v)){tripleCollisions++;if(witnesses.length<15)witnesses.push({primes:[a,b,c],value:v,signs:[z.get(v),s]})}else z.set(v,s);patterns++}triples++;
 }
 return {m,p,primes,exps,rootOrder:h,logs:logs.map(t=>[2,3,5].map(l=>t.get(l))),vals,table,differenceChecks:31,divisorChecks:62,pairs,triples,patterns,tripleCollisions,witnesses};
}
console.log(JSON.stringify(verify()));
