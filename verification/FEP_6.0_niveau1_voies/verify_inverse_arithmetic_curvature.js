'use strict';
function verify(){
 const N=512, assert=(v,m)=>{if(!v)throw Error(m)};
 const mu=Array(N+2).fill(0),phi=Array.from({length:N+2},(_,i)=>i);
 mu[1]=1;for(let i=1;i<=N+1;i++)for(let j=2*i;j<=N+1;j+=i)mu[j]-=mu[i];
 for(let i=2;i<=N+1;i++)if(phi[i]===i)for(let j=i;j<=N+1;j+=i)phi[j]-=phi[j]/i;
 const divisors=Array.from({length:N+2},()=>[]);
 for(let d=1;d<=N+1;d++)if(mu[d])for(let q=d;q<=N+1;q+=d)divisors[q].push(d);
 const E=Array(N+2).fill(0);
 for(let n=2;n<=N+1;n++)E[n]=E[n-1]+divisors[n].length-1;
 const count=(P,L)=>{let c=0n;for(let q=2;L*q<P;q++)for(let d of divisors[q])c+=BigInt(mu[d])*BigInt(Math.floor(P/d)-L*q/d);return c};
 let finiteRecon=0,finiteBound=0,primeChecks=0,mobiusChecks=0,secondDifferences=0,curvatureChecks=0,directProfiles=0,directCounts=0;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 let D=1n;for(let n=1;n<=N+1;n++){let a=D,b=BigInt(n);while(b)[a,b]=[b,a%b];D=D/a*BigInt(n)}
 let A=Array(N+2).fill(0n);
 for(let t=1;t<=N+1;t++)for(let q=2;q<t;q++)A[t]+=D/BigInt(q)*BigInt(phi[q])*BigInt(t-q);
 const recMu=[0,1],sample=[];
 for(let n=2;n<=N;n++){
  const curv=A[n+1]-2n*A[n]+A[n-1];
  assert(BigInt(n)*curv===D*BigInt(phi[n]),"curvature "+n);curvatureChecks++;
  const rec=Number(BigInt(n)*curv/D);
  assert((rec===n-1)===Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).every(d=>n%d!==0),"prime");primeChecks++;
  let m=rec;for(let d=1;d<n;d++)if(n%d===0)m-=recMu[d]*(n/d);
  recMu[n]=m;assert(m===mu[n],"mobius "+n);mobiusChecks++;
  let L=4*Math.floor(2*n*E[n]/4)+1;
  assert(L>2*n*E[n] && L%4===1,"L");
  const T=3*((L-1)/4)+1;
  assert(Math.floor(4*(T-1)/3)+1===L,"threshold");
  const C0=count((n-1)*L,L),C1=count(n*L,L),C2=count((n+1)*L,L);
  const delta=C2-2n*C1+C0;
  const numer=BigInt(n)*delta,den=BigInt(L),target=BigInt(phi[n])*den;
  const error=numer-target;
  assert((error<0n?-error:error)<=BigInt(n*E[n]),"finite error "+n);finiteBound++;
  const rounded=(2n*numer+den)/(2n*den);
  assert(rounded===BigInt(phi[n]),"finite recovery "+n);finiteRecon++;
  for(const l of [2,3,5,6,7,9,13,17,33]){
   const v=count((n+1)*l,l)-2n*count(n*l,l)+count((n-1)*l,l);
   let err=BigInt(n)*v-BigInt(l*phi[n]);if(err<0n)err=-err;
   assert(err<=BigInt(n*E[n]),"all L "+n);secondDifferences++;
  }
  if([2,3,5,10,16,32,64,128,256,512].includes(n))sample.push({n,phi:rec,mu:m,L,Pmax:(n+1)*L,delta:String(delta),E:E[n]});
 }
 for(let L=2;L<=17;L++)if(L%4!==0)for(let P=5;P<=96;P++){
  let b=0;
  for(let p=5;p<=P;p++)for(let q=2;2*q<p;q++)if(gcd(p,q)===1){directProfiles++;if(p>L*q)b++}
  assert(count(P,L)===BigInt(b),"direct");directCounts++;
 }
 return {N,curvatureChecks,primeChecks,mobiusChecks,finiteRecon,finiteBound,secondDifferences,directCounts,directProfiles,sample};
}
function verifyIndependent(){
 const N=512, mu=Array(N+2).fill(0),phi=Array.from({length:N+2},(_,i)=>i);
 mu[1]=1;for(let i=1;i<=N+1;i++)for(let j=2*i;j<=N+1;j+=i)mu[j]-=mu[i];
 for(let i=2;i<=N+1;i++)if(phi[i]===i)for(let j=i;j<=N+1;j+=i)phi[j]-=phi[j]/i;
 const divisors=Array.from({length:N+2},()=>[]);
 for(let d=1;d<=N+1;d++)if(mu[d])for(let q=d;q<=N+1;q+=d)divisors[q].push(d);
 const count=(P,L)=>{let c=0n;for(let q=2;L*q<P;q++)for(let d of divisors[q])c+=BigInt(mu[d])*BigInt(Math.floor(P/d)-L*q/d);return c};
 let independentRecon=0,maxCutoff=0;
 for(let n=2;n<=N;n++){
  let E0=0;for(let d=2;d<=n;d++)E0+=Math.floor(n/d);
  const L=4*Math.ceil(2*n*E0/4)+1,P=(n+1)*L;
  if(!Number.isSafeInteger(P)||L<=2*n*E0||Math.floor(4*(3*((L-1)/4))/3)+1!==L)throw Error("schedule "+n);
  const delta=count(P,L)-2n*count(n*L,L)+count((n-1)*L,L);
  const v=BigInt(n)*delta,b=BigInt(L),err=v-b*BigInt(phi[n]);
  if((err<0n?-err:err)>BigInt(n*E0)||(2n*v+b)/(2n*b)!==BigInt(phi[n]))throw Error("independent reconstruction "+n);
  independentRecon++;maxCutoff=Math.max(maxCutoff,P);
 }
 return {independentRecon,maxCutoff};
}
console.log(JSON.stringify({...verify(),...verifyIndependent()}));
