'use strict';
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const assert=(c,m)=>{if(!c)throw Error(m)};
 let profiles=0,rounds=0,products=0,thresholds=0,early=0,delay=0,tailGrid=0,tailChecks=0,cellChecks=0;
 for(let p=5;p<=128;p++)for(let q=2;2*q<p;q++)if(gcd(p,q)===1){
  const n=Math.floor(p/q),h=Math.floor(p/(2*q))+1,r=n+1,k=r-h;
  const e=+(r===2*h-1&&2*(3*h-2)*q<=3*p);
  const tau=k+Math.floor(h/2),sat=Math.max(tau,Math.ceil((p-h-1+2*e)/2));
  assert(tau===Math.ceil(3*n/4),"tau");
  assert(4*q*tau>=3*p-3*q&&4*q*tau<3*p+4*q,"bounds");
  const mod=x=>(x%p+p)%p;
  const u=d=>{const z=mod(d*q);return z===0||2*z===p?0:2*z<p?1:-1};
  let S=new Set([0,h]),first=-1;
  for(let t=0;t<=sat;t++){
   const a=-t+(t>k?e:0),b=Math.max(0,t-k);
   const length=b-a+1,D=h-a-b;
   const predicted=t<tau?Math.min(p,2*length-Math.max(0,length-(p-D))):Math.min(p,h-2*a+1);
   assert(S.size===predicted,`card p=${p} q=${q} t=${t}`);
   if(t<tau){assert(S.size<p,"premature saturation");thresholds++;}
   if(S.size===p){first=t;break}
   const T=new Set(S);
   for(const x of S)for(const y of S){T.add(mod(x+u(y-x)));products++}
   S=T;rounds++;
  }
  assert(first===sat,`sat p=${p} q=${q} actual=${first} expected=${sat}`);
  profiles++;early+=sat===tau;delay+=e;
 }
 for(const Q of [101,257,1009,4093]){
  const freq=Array(65).fill(0);
  for(let j=0;2*j+1<Q;j++){
   const a=2*j+1,b=2*Q;
   if(b%a===0)continue;
   const n=Math.floor(b/a),tau=Math.ceil(3*n/4);
   for(let T=2;T<=64;T++){
    const L=Math.floor(4*(T-1)/3)+1;
    assert((tau>=T)===(a*L<b),"tail threshold");
    if(tau>=T)freq[T]++;
    tailChecks++;
   }tailGrid++;
  }
  for(let T=2;T<=64;T++){
   let c=0,L=Math.floor(4*(T-1)/3)+1;
   for(let j=0;2*j+1<Q;j++){const a=2*j+1;if(2*Q%a!==0&&a*L<2*Q)c++}
   assert(c===freq[T],"tail counts");
  }
 }
 for(let N=1;N<=64;N++)for(let L=3;L<=64;L++){
  const num=N+1,den=N*L+1;
  assert(num*L>=den&&num*L*N<=(N+1)*den,"cell bound");cellChecks++;
 }
 return {profiles,rounds,products,thresholds,saturationAtJoin:early,delay,tailGrid,tailChecks,cellChecks};
}
console.log(JSON.stringify(verify()));
