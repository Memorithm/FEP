'use strict';
function verify(){
 const assert=(v,m)=>{if(!v)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a;
 const P=256, mods=[3,4,5,7,9,11,13,17,19,23,25,27,29,31];
 const mu=Array(P+1).fill(0);mu[1]=1;for(let i=1;i<=P;i++)for(let j=2*i;j<=P;j+=i)mu[j]-=mu[i];
 const div=Array.from({length:P+1},()=>[]);for(let d=1;d<=P;d++)for(let j=d;j<=P;j+=d)div[j].push(d);
 const units=m=>Array.from({length:m},(_,i)=>i).filter(i=>gcd(i,m)===1);
 const mod=(a,m)=>(a%m+m)%m, residue=(p,m)=>1+mod(p-1,m);
 const cyclo=new Map();
 function cycl(n){
  if(cyclo.has(n))return cyclo.get(n);
  let a=Array(n+1).fill(0);a[0]=-1;a[n]=1;
  for(let d=1;d<n;d++)if(n%d===0){
   const b=cycl(d),c=Array(a.length-b.length+1).fill(0);
   for(let i=c.length-1;i>=0;i--){c[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=c[i]*b[j]}
   assert(a.every(x=>x===0),"division");a=c;
  }cyclo.set(n,a);return a;
 }
 let cutChecks=0,directionVisits=0,threshold4=0,fourierChecks=0,primitiveChecks=0,evenChecks=0,convolutionChecks=0,shiftChecks=0,factorChecks=0;
 const summaries=[];
 for(const m of mods){
  const U=units(m),h=U.length,poly=cycl(h);
  const reduce=a=>{a=a.slice();while(a.length<poly.length-1)a.push(0);for(let i=a.length-1;i>=poly.length-1;i--){const c=a[i];for(let j=0;j<poly.length;j++)a[i-poly.length+1+j]-=c*poly[j]}return a.slice(0,poly.length-1)};
  const equal=(a,b)=>reduce(a.map((x,i)=>x-(b[i]||0))).every(x=>x===0);
  const zero=()=>Array(h).fill(0),add=(a,b,c=1)=>{for(let i=0;i<h;i++)a[i]+=c*b[i];return a};
  const shift=(a,k)=>{let b=zero();for(let i=0;i<h;i++)b[mod(i+k,h)]+=a[i];return b};
  let logs;
  for(const g of U){let a=1,t=new Map();while(!t.has(a)){t.set(a,t.size);a=mod(a*g,m)}if(t.size===h){logs=t;break}}
  assert(logs,"cyclic "+m);
  const aRows=Array.from({length:P+1},()=>Array(m).fill(0));
  for(let p=1;p<=P;p++){
   for(let q=1;2*q<p;q++)if(gcd(p,q)===1){
    let prev=1,C=0;
    for(let i=1;i<=m;i++){
     let r=mod(i*q,p),w=(2*r<p)?1:-1; if(w!==prev)C++;prev=w;directionVisits++;
    }
    assert(C===Math.floor(2*m*q/p),"direction"); 
    for(const j of U)if(2*j<m){assert((C<2*j)===(m*q<j*p),"cut");if(m*q<j*p)aRows[p][j]++;cutChecks++}
    if(m===4){assert((Math.floor(p/(2*q))+1>=3)===(4*q<p||4*q===p),"h cutoff");threshold4++}
   }
   for(const j of U)if(2*j<m){
    let a=0;for(let q=1;m*q<j*p;q++)if(gcd(p,q)===1)a++;
    assert(a===aRows[p][j],"cut count");
   }
  }
  let primOdd=0,even=0,nonzero=0;
  for(let k=1;k<h;k++){
   const odd=mod(k*logs.get(m-1),h)!==0;
   const primitive=div[m].filter(d=>d<m).every(d=>U.some(j=>mod(j,d)===mod(1,d)&&mod(k*logs.get(j),h)!==0));
   const F=Array.from({length:m},(_,r)=>{let a=zero();for(const j of U)a[mod(-k*logs.get(j),h)]+=residue(j*r,m);return a});
   const coeff=F[1];if(odd&&primitive){primOdd++;if(reduce(coeff).some(x=>x!==0))nonzero++}
   if(!odd)even++;
   for(let p=1;p<=P;p++){
    let f=zero(),chi=zero(),observed=zero(),fact=zero();fact[0]=1;
    let ph=0;for(const d of div[p])ph+=mu[d]*(p/d);
    for(const j of U){
     const R=2*j<m?j*ph-m*aRows[p][j]:m*(Number(p===1)+Number(p===m))-((m-j)*ph-m*aRows[p][m-j]);
     observed[mod(-k*logs.get(j),h)]+=R;
    }
    for(const d of div[p]){add(f,F[mod(p/d,m)],mu[d]);if(gcd(p/d,m)===1)chi[mod(k*logs.get(mod(p/d,m)),h)]+=mu[d]}
    assert(equal(observed,f),"observed projection "+m+"/"+k+"/"+p);fourierChecks++;
    if(!odd){assert(reduce(f).every(x=>x===0),"even");evenChecks++}
    if(primitive){
     let target=zero();for(let i=0;i<h;i++)if(chi[i])add(target,shift(coeff,i),chi[i]);
     assert(equal(f,target),"primitive convolution");primitiveChecks++;
    }
    let general=zero();
    for(const d of div[p]){
     const v=p/d,g=gcd(v,m),m0=m/g,V=units(m0);
     const kernel=U.filter(j=>mod(j,m0)===mod(1,m0));
     if(kernel.some(j=>mod(k*logs.get(j),h)!==0))continue;
     let B=zero();for(const j of V){
      const lift=U.find(a=>mod(a,m0)===j);
      B[mod(-k*logs.get(lift),h)]+=residue(j,m0)*g*kernel.length;
     }
     const vLift=U.find(j=>mod(j,m0)===mod(v/g,m0));
     add(general,shift(B,mod(k*logs.get(vLift),h)),mu[d]);shiftChecks++;
    }
    assert(equal(f,general),"gcd sector decomposition");convolutionChecks++;
    if(primitive&&odd){
     let n=p;
     for(let l=2;l<=n;l++)if(n%l===0){
      let e=0;while(n%l===0){n/=l;e++}
      if(gcd(l,m)!==1){fact=e===1?fact.map(x=>-x):zero()}
      else {let z=mod(k*logs.get(mod(l,m)),h);fact=add(shift(fact,z*e),shift(fact,z*(e-1)),-1)}
     }
     assert(equal(fact,chi),"prime power");factorChecks++;
    }
   }
  }
  assert(primOdd===nonzero,"primitive odd coefficient");
  summaries.push({m,characters:h-1,primitiveOdd:primOdd,nonzero,even});
 }
 return {P,mods,cutChecks,directionVisits,threshold4,fourierChecks,primitiveChecks,evenChecks,convolutionChecks,shiftChecks,factorChecks,summaries};
}
console.log(JSON.stringify(verify()));
