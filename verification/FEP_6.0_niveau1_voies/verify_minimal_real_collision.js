'use strict';
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),assert=(x,s)=>{if(!x)throw Error(s)};
 const bound=4097,phi=Array.from({length:bound+1},(_,i)=>i),mu=Array(bound+1).fill(0);mu[1]=1;
 for(let i=1;i<=bound;i++)for(let j=2*i;j<=bound;j+=i)mu[j]-=mu[i];
 for(let i=2;i<=bound;i++)if(phi[i]===i)for(let j=i;j<=bound;j+=i)phi[j]-=phi[j]/i;
 const cache=new Map();let visited=0,moduli=0,divTerms=0,compatible=0,first=null;
 function ext(m){
 if(cache.has(m))return cache.get(m);
 const states=new Int8Array(m);states.fill(-1);let Q=[1%m],mask=3;states[1%m]=0;
 const gens=[2,3,5,m-1],signs=[1,2,2,0];
 for(let i=0;i<Q.length;i++){const x=Q[i];for(let j=0;j<4;j++){let y=x*gens[j]%m,s=states[x]^signs[j];if(states[y]<0){states[y]=s;Q.push(y)}else mask&=~(states[y]^s)}}
 visited+=Q.length;assert(phi[m]%Q.length===0,"index");
 const c=[mask&1?phi[m]/Q.length:0,mask&2?phi[m]/Q.length:0];cache.set(m,c);return c;
 }
 for(let m=1;m<=bound;m++)if(gcd(m,30)===1){
 moduli++;let a=0,b=0;
 for(let d=1;d*d<=m;d++)if(m%d===0){for(const k of d*d===m?[d]:[d,m/d])if(mu[m/k]){const e=ext(k);a+=mu[m/k]*e[0];b+=mu[m/k]*e[1];divTerms++}}
 assert(a>=0&&b>=0,"primitive counts");if(a||b)compatible++;
 if(a&&b&&!first)first={m,a,b};
 }
 assert(first.m===4097&&first.a===2&&first.b===1,"minimum");
 const primes=[17,241],h=240,roots=[],logs=primes.map(l=>{assert(Array.from({length:Math.floor(Math.sqrt(l))-1},(_,i)=>i+2).every(d=>l%d!==0),"prime");for(let g=2;g<l;g++){let x=1,t=new Map();while(!t.has(x)){t.set(x,t.size);x=x*g%l}if(t.size===l-1){roots.push(g);return t}}throw Error("root")});
 const found=[[],[]];let crtChecks=0;
 for(let a=1;a<16;a++)for(let b=1;b<240;b++){
  if((a+b)%2)continue;crtChecks++;
  const v=[2,3,5].map(l=>(a*logs[0].get(l%17)*15+b*logs[1].get(l%241))%h);
  if(v.join(",")==="120,0,0")found[0].push([a,b]);
  if(v.join(",")==="0,120,120")found[1].push([a,b]);
 }
 assert(found[0].length===first.a&&found[1].length===first.b,"CRT count");
 // Cyclotomic test of the necessary equality for a non-real root at a prime power.
 const cy=new Map();
 function cycl(n){if(cy.has(n))return cy.get(n);let a=Array(n+1).fill(0);a[0]=-1;a[n]=1;for(let d=1;d<n;d++)if(n%d===0){const b=cycl(d),c=Array(a.length-b.length+1).fill(0);for(let i=c.length-1;i>=0;i--){c[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=c[i]*b[j]}assert(a.every(x=>x===0),"division");a=c}cy.set(n,a);return a}
 let complexChecks=0;
 for(let n=3;n<=64;n++){
  const cp=cycl(n),k=cp.length-1,mon=[];
  for(let t=0;t<n;t++){let a=Array(n).fill(0);a[t]=1;for(let i=n-1;i>=k;i--){let c=a[i];for(let j=0;j<=k;j++)a[i-k+j]-=c*cp[j]}mon.push(a.slice(0,k))}
  for(let e=1;e<=16;e++)for(const l of [2,3,5,7])for(let r=1;r<=3;r++){
   const L=l**r;
   // z primitive n-th root; any other primitive conjugate is covered by automorphisms.
   const a=mon[(2*e)%n],b=mon[(2*e-1)%n],c=mon[1],d=mon[0];
   assert(a.some((v,i)=>v-d[i]-L*(b[i]-c[i])!==0),"complex prime-power collision");complexChecks++;
  }
 }
 // The triple condition can hold at most at one positive integer order.
 const ps=Array.from({length:98},(_,i)=>i+2).filter(l=>Array.from({length:Math.max(0,Math.floor(Math.sqrt(l))-1)},(_,i)=>i+2).every(d=>l%d!==0));
 let tripleChecks=0,collisionsByOrder=Array(8).fill(0);
 for(const a of ps)for(const b of ps.filter(l=>l>a))for(const c of ps.filter(l=>l>b)){
  let hits=0;for(let r=1;r<=8;r++){const A=BigInt(a)**BigInt(r),B=BigInt(b)**BigInt(r),C=BigInt(c)**BigInt(r);if((B-A)*(C-A)===A*A-1n){hits++;collisionsByOrder[r-1]++}tripleChecks++}assert(hits<=1,"multiple orders");
 }
 return {bound,first,moduli,visited,divTerms,compatible,cache:cache.size,primes,roots,logs:logs.map(t=>[2,3,5].map(l=>t.get(l))),found,crtChecks,complexChecks,tripleChecks,collisionsByOrder};
}
console.log(JSON.stringify(verify()));
