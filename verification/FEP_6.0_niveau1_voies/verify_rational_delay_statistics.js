'use strict';
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const max=1024,mu=new Int32Array(max+1),phi=new Int32Array(max+1);mu[1]=1;for(let i=1;i<=max;i++){phi[i]=i;for(let j=i+i;j<=max;j+=i)mu[j]-=mu[i]}
 for(let i=2;i<=max;i++)if(phi[i]===i)for(let j=i;j<=max;j+=i)phi[j]-=phi[j]/i;
 const divisors=Array.from({length:max+1},()=>[]);for(let d=1;d<=max;d++)if(mu[d])for(let q=d;q<=max;q+=d)divisors[q].push(d);
 let profiles=0,satJoin=0,q2=0,exceptions=0,thresholdChecks=0,totientChecks=0,maxChecks=0;
 const hist=new Int32Array(max+1),snapshots=[];
 let sumTau=0,sumH=0,sumGap2=0,sumTau2=0,maxTau=0,phiSum=0;
 for(let p=3;p<=max;p++){
  phiSum+=phi[p];
  for(let q=2;2*q<p;q++)if(gcd(p,q)===1){
   const n=Math.floor(p/q),h=Math.floor(n/2)+1,r=n+1,e=+(r===2*h-1&&2*(3*h-2)*q<=3*p);
   const tau=Math.ceil(3*n/4),sat=Math.max(tau,Math.ceil((p-h-1+2*e)/2));
   assert((tau===sat)===(q===2||(p===7&&q===3)),"join classification");
   if(q===2){q2++;assert(e===0,"q2 delay")}
   if(p===7&&q===3)exceptions++;
   satJoin+=+(tau===sat);profiles++;hist[tau]++;sumTau+=tau;sumTau2+=tau*tau;sumH+=h;sumGap2+=p-2*sat;maxTau=Math.max(maxTau,tau);
   assert(Math.abs((p-2*sat)*2*q-p)<=8*q,"saturation gap");
  }
  assert(profiles===phiSum/2-(p-2),"totient count");totientChecks++;
  if(p>=5){assert(maxTau===Math.ceil(3*Math.floor((p-1)/2)/4),"maximum");maxChecks++}
  if([16,32,64,128,256,512,1024].includes(p)){
   let count=profiles,first=profiles,second=profiles;
   for(let T=2;T<=maxTau+1;T++){
    if(T>2)count-=hist[T-1];
    const L=Math.floor(4*(T-1)/3)+1;
    let v=0;
    for(let q=2;L*q<p;q++)for(let d of divisors[q])v+=mu[d]*(Math.floor(p/d)-L*q/d);
    assert(v===count,"Mobius tail "+p+" "+T);thresholdChecks++;
    first+=v;second+=(2*T-1)*v;
   }
   assert(first===sumTau&&second===sumTau2,"tail moments");
   snapshots.push({P:p,profiles,sumTau,sumTau2,sumH,sumGap2,maxTau,satJoin});
  }
 }
 return {profiles,satJoin,q2,exceptions,thresholdChecks,totientChecks,maxChecks,snapshots};
}
console.log(JSON.stringify(verify()));
