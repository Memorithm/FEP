"use strict";

function verify(){
 const Q=10n**16n,A=3183098861837906n,B=A+1n,S=10n**30n;
 const check=(v,m)=>{if(!v)throw Error(m)};
 const atan=x=>{let l=0n,h=0n;for(let j=0;j<20;j++){const den=BigInt(2*j+1)*x**BigInt(2*j+1),f=S/den;if(j%2===0){l+=f;h+=f+1n}else{l-=f+1n;h-=f}}h+=S/(41n*x**41n)+1n;return[l,h]};
 const [l5,h5]=atan(5n),[l239,h239]=atan(239n),lo=16n*l5-4n*h239,hi=16n*h5-4n*l239;
 check(hi*A<Q*S&&lo*B>Q*S,"Machin bounds");
 const prime=n=>n>=2&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d!==0);
 const mod=(a,b)=>(a%b+b)%b, a=A+B,D=2n*Q;
 let modules=0,primes=0,composites=0,delayChecks=0,transitions=0,decimationChecks=0,divisorChecks=0;
 const examples=[];
 for(let m=1;m<=64;m++){
  const M=BigInt(m),den=M*D,den2=M*Q;
  const u=x=>{if(x===0)return 0;const k=BigInt(Math.abs(x));check(2n*k*A/den2===2n*k*B/den2,"unstable sign");const s=(2n*k*A/den2)%2n===0n?1:-1;return x>0?s:-s};
  const H=Number(M*Q/(2n*A));check(M*Q/(2n*A)===M*Q/(2n*B),"unstable maximum");
  const T=x=>x-u(x);
  for(let x=-128;x<=128;x++){
   const r=mod(BigInt(x)*a,den),dist=r<den-r?r:den-r;
   const predicted=Number(dist/a);
   let y=x,t=0;
   while(true){const z=T(y);transitions++;if(z===y)break;const w=T(z);transitions++;if(w===y)break;y=z;t++;check(t<=H,"bound")}
   check(t===predicted,`delay ${m},${x}: ${t} != ${predicted}`);delayChecks++;
  }
  const divisors=[];
  for(let d=1;d<=m;d++)if(m%d===0){
   divisors.push(d);const n=m/d;
   for(let x=-64;x<=64;x++){
    const r=mod(BigInt(x)*a,BigInt(n)*D);const s=r===0n?0:2n*r<BigInt(n)*D?1:-1;
    check(u(d*x)===s,"divisor decimation");decimationChecks++;
   }
  }
  if(m>=2){check((divisors.length===2)===prime(m),"prime divisor lattice");divisorChecks++;if(prime(m))primes++;else composites++}
  if([2,3,5,7,11,13,17,19,23,29,31].includes(m))examples.push({p:m,maxDelay:H});
  modules++;
 }
 return {status:"PASS_EXACT",modules,primes,composites,delayChecks,transitions,decimationChecks,divisorChecks,examples};
}
console.log(JSON.stringify(verify()));
