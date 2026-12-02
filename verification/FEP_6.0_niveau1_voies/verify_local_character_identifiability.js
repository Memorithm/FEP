'use strict';
function verify(){
 const P=256,M=48,gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,m)=>(a%m+m)%m,assert=(c,s)=>{if(!c)throw Error(s)};
 const factors=n=>{const f=[];for(let l=2;l<=n;l++)if(n%l===0){let e=0;while(n%l===0){n/=l;e++}f.push([l,e])}return f};
 const pf=Array.from({length:P+1},(_,p)=>factors(p)),cache=new Map();
 function cycl(n){if(cache.has(n))return cache.get(n);let a=Array(n+1).fill(0n);a[0]=-1n;a[n]=1n;for(let d=1;d<n;d++)if(n%d===0){const b=cycl(d),c=Array(a.length-b.length+1).fill(0n);for(let i=c.length-1;i>=0;i--){c[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=c[i]*b[j]}assert(a.every(x=>x===0n),"division");a=c}cache.set(n,a);return a}
 let charsTotal=0,primitiveTotal=0,registers=0,blocked=0,comparisons=0,localClasses=0,firstCollisions=0,secondCollisions=0,fullChecks=0,highChecks=0,maxD=0,maxNeeded=0,noncyclic=0,coefficientChecks=0,inverseChecks=0,distinguishable=0,maxHigh=0;
 const examples=[],stats=[];
 for(let m=3;m<=M;m++){
  const U=Array.from({length:m},(_,j)=>j).filter(j=>gcd(j,m)===1),h=U.length,cp=cycl(h);
  const reduce=a=>{a=a.slice();for(let i=a.length-1;i>=cp.length-1;i--){const c=a[i];for(let j=0;j<cp.length;j++)a[i-cp.length+1+j]-=c*cp[j]}return a.slice(0,cp.length-1)};
  const Z=()=>Array(h).fill(0n),key=a=>reduce(a).join(",");
  let H=[1],chars=[new Map([[1,0]])];if(!U.some(g=>{let v=1,k=0;do{v=mod(v*g,m);k++}while(v!==1);return k===h}))noncyclic++;
  for(const g of U)if(!H.includes(g)){let v=g,k=1;while(!H.includes(v)){v=mod(v*g,m);k++}const next=[];for(const c of chars)for(let t=0;t<h;t++)if(mod(k*t,h)===c.get(v)){const cc=new Map();let w=1;for(let l=0;l<k;l++){for(const a of H)cc.set(mod(w*a,m),mod(c.get(a)+l*t,h));w=mod(w*g,m)}next.push(cc)}chars=next;H=[...chars[0].keys()]}
  assert(chars.length===h,"characters");charsTotal+=h;
  const prim=chars.filter(c=>{for(let k=1;k<m;k++)if(m%k===0&&!U.some(j=>mod(j,k)===mod(1,k)&&c.get(j)!==0))return false;return true});primitiveTotal+=prim.length;
  for(let p=1;p<=P;p++){
   const ram=pf[p].filter(([l])=>m%l===0),un=pf[p].filter(([l])=>m%l!==0);
   const bad=ram.some(([,e])=>e>=2),g=ram.reduce((s,[l])=>s*l,1),D=2**un.length;maxD=Math.max(maxD,D);
   let ds=[[g,(-1)**ram.length]];
   for(const [l] of un)ds=ds.concat(ds.map(([d,s])=>[d*l,-s]));
   ds.sort((a,b)=>a[0]-b[0]);const R=ds.at(-1)[0];
   const inverse=ds.map(([d],i)=>{let poly=[1n],den=1n;ds.forEach(([e],j)=>{if(i===j)return;const x=BigInt(e)**2n,next=Array(poly.length+1).fill(0n);poly.forEach((v,k)=>{next[k]-=v*x;next[k+1]+=v});poly=next;den*=BigInt(d)**2n-x});return {poly,den}});
   for(const parity of [0,1]){
    const C=prim.filter(c=>Number(c.get(m-1)!==0)===parity);if(!C.length)continue;
    registers++;if(bad)blocked++;
    const r0=parity?2:1,rs=Array.from({length:D},(_,k)=>r0+2*k);
    let log=0,v=1;while(v<h*D){v*=2;log++}
    let high=Math.max(r0,R*log);if(high%2!==r0%2)high++;maxHigh=Math.max(maxHigh,high);
    const powers=ds.map(([d])=>rs.map(r=>BigInt(d)**BigInt(r))),hp=ds.map(([d])=>BigInt(d)**BigInt(high));
    const rows=C.map(c=>{
      const local=bad?"blocked":un.map(([l])=>c.get(l%m)).join(",");
      const coeff=ds.map(([d,s])=>{const a=Z();if(!bad)a[c.get((p/d)%m)]=BigInt(s);return a});
      const raw=rs.map((r,k)=>{const a=Z();coeff.forEach((v,i)=>{for(let j=0;j<h;j++)a[j]+=v[j]*powers[i][k]});return a});
      const vec=raw.map(key);
      // Actual inverse on cyclotomic representations, using the Lagrange polynomial.
      for(let i=0;i<D;i++){const {poly,den}=inverse[i],a=Z();for(let k=0;k<D;k++)for(let j=0;j<h;j++)a[j]+=poly[k]*raw[k][j];const target=coeff[i].map(v=>v*den*powers[i][0]);assert(key(a)===key(target),"inverse");inverseChecks++}
      const a=Z();coeff.forEach((v,i)=>{for(let j=0;j<h;j++)a[j]+=v[j]*hp[i]});
      let prod=Z();prod[0]=1n;
      for(const [l,e] of pf[p]){const next=Z();if(m%l===0){if(e===1)for(let j=0;j<h;j++)next[j]=-prod[j]*BigInt(l)**BigInt(r0)}
      else {const t=c.get(l%m);for(let j=0;j<h;j++){next[mod(j+t*e,h)]+=prod[j];next[mod(j+t*(e-1),h)]-=prod[j]*BigInt(l)**BigInt(r0)}}prod=next}
      assert(key(prod)===vec[0],"prime-power");coefficientChecks++;
      return {local,vec,high:key(a),exp:un.map(([l])=>c.get(l%m))};
    });
    localClasses+=new Set(rows.map(r=>r.local)).size;
    for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++){
     const a=rows[i],b=rows[j],same=a.local===b.local;comparisons++;
     const first=a.vec.findIndex((v,k)=>v!==b.vec[k]);
     assert((first===-1)===same,"full local equivalence");fullChecks++;
     assert((a.high===b.high)===same,"high separation");highChecks++;
     if(!same){distinguishable++;maxNeeded=Math.max(maxNeeded,first+1);if(first>=1){firstCollisions++;if(examples.length<8)examples.push({m,p,parity,primes:un.map(([l])=>l),exponentsA:a.exp,exponentsB:b.exp,rootOrder:h,firstDifferentOrder:rs[first]})}if(first>=2)secondCollisions++}
    }
   }
  }
  stats.push({m,characters:h,primitive:prim.length});
 }
 return {P,M,charsTotal,primitiveTotal,noncyclic,registers,blocked,localClasses,comparisons,distinguishable,fullChecks,highChecks,coefficientChecks,inverseChecks,maxD,maxNeeded,maxHigh,firstCollisions,secondCollisions,examples,stats};
}
console.log(JSON.stringify(verify()));
