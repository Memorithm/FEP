'use strict';
function verify(){
 const gcd=(a,b)=>{while(b){let r=a%b;a=b;b=r}return a},assert=(v,m)=>{if(!v)throw Error(m)};
 const P=192,mods=Array.from({length:30},(_,i)=>i+3),mu=Array(P+1).fill(0),div=Array.from({length:P+1},()=>[]);
 mu[1]=1;for(let i=1;i<=P;i++)for(let j=2*i;j<=P;j+=i)mu[j]-=mu[i];
 for(let d=1;d<=P;d++)for(let j=d;j<=P;j+=d)div[j].push(d);
 const mod=(a,m)=>(a%m+m)%m,unit=m=>Array.from({length:m},(_,i)=>i).filter(i=>gcd(i,m)===1);
 const cyclo=new Map();
 function cycl(n){if(cyclo.has(n))return cyclo.get(n);let a=Array(n+1).fill(0);a[0]=-1;a[n]=1;for(let d=1;d<n;d++)if(n%d===0){const b=cycl(d),c=Array(a.length-b.length+1).fill(0);for(let i=c.length-1;i>=0;i--){c[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=c[i]*b[j]}assert(a.every(x=>x===0),"cyclotomic division");a=c}cyclo.set(n,a);return a}
 let characters=0,primitiveEven=0,primitiveOdd=0,noncyclic=0,profileVisits=0,weightedCounts=0,reflections=0,projections=0,primitiveProjections=0,oddZeros=0,recovered=0,groupChecks=0,sectorChecks=0;const summaries=[];
 for(const m of mods){
  const U=unit(m),h=U.length,poly=cycl(h);
  const reduce=a=>{a=a.slice();while(a.length<poly.length-1)a.push(0);for(let i=a.length-1;i>=poly.length-1;i--){const c=a[i];for(let j=0;j<poly.length;j++)a[i-poly.length+1+j]-=c*poly[j]}return a.slice(0,poly.length-1)};
  const equal=(a,b)=>reduce(a.map((x,i)=>x-(b[i]||0))).every(x=>x===0);
  const zero=()=>Array(h).fill(0),add=(a,b,c=1)=>{for(let i=0;i<h;i++)a[i]+=c*b[i];return a},shift=(a,k)=>{let b=zero();for(let i=0;i<h;i++)b[mod(i+k,h)]+=a[i];return b};
  let H=[1],chars=[new Map([[1,0]])],cyclic=false;
  for(const g of U){let z=1,k=0;do{z=mod(z*g,m);k++}while(z!==1);if(k===h)cyclic=true}
  if(!cyclic)noncyclic++;
  for(const g of U)if(!H.includes(g)){
   let z=g,k=1;while(!H.includes(z)){z=mod(z*g,m);k++}
   const newChars=[];
   for(const c of chars)for(let t=0;t<h;t++)if(mod(k*t,h)===c.get(z)){
    const cc=new Map();let w=1;for(let l=0;l<k;l++){for(const a of H)cc.set(mod(w*a,m),mod(c.get(a)+l*t,h));w=mod(w*g,m)}newChars.push(cc)
   }
   chars=newChars;H=[...chars[0].keys()];
  }
  assert(chars.length===h&&new Set(chars.map(c=>U.map(j=>c.get(j)).join(","))).size===h,"characters");
  const Q=Array.from({length:P+1},()=>Array(m).fill(0)),K=v=>{const r=mod(v,m);return r*(r-m)};
  for(let p=1;p<=P;p++){
   const ph=div[p].reduce((s,d)=>s+mu[d]*(p/d),0);
   for(const j of U)if(2*j<m){
    let a=0,b=0;for(let q=1;m*q<j*p;q++){profileVisits++;if(gcd(p,q)===1){a++;b+=q}}
    const val=2*m*m*b-2*m*j*p*a+j*j*p*ph-m*j*Number(p===1);
    const ref=div[p].reduce((s,d)=>s+mu[d]*d*K(j*(p/d)),0);
    assert(val===ref,"weighted count "+m+"/"+j+"/"+p);weightedCounts++;
    Q[p][j]=val;Q[p][m-j]=val;
    let aa=0,bb=0;for(let q=1;m*q<(m-j)*p;q++){profileVisits++;if(gcd(p,q)===1){aa++;bb+=q}}
    const j2=m-j;
    assert(2*m*m*bb-2*m*j2*p*aa+j2*j2*p*ph-m*j2*Number(p===1)===val,"reflection");reflections++;
   }
  }
  let pe=0,po=0,ev=0,od=0;
  for(const c of chars){
   for(const j of U)for(const l of U){assert(c.get(mod(j*l,m))===mod(c.get(j)+c.get(l),h),"homomorphism");groupChecks++}
   const odd=c.get(m-1)!==0,primitive=div[m].filter(d=>d<m).every(d=>U.some(j=>mod(j,d)===mod(1,d)&&c.get(j)!==0));
   if(odd)od++;else ev++;characters++;
   const F=Array.from({length:m},(_,v)=>{let a=zero();for(const j of U)a[mod(-c.get(j),h)]+=K(j*v);return a});
   const coeff=F[1];if(primitive){if(odd){po++;primitiveOdd++;assert(reduce(coeff).every(x=>x===0),"odd coefficient")}else{pe++;primitiveEven++;assert(reduce(coeff).some(x=>x!==0),"even coefficient")}}
   const S=Array.from({length:P+1},()=>zero());
   for(let p=1;p<=P;p++){
    let actual=zero(),conv=zero(),sector=zero(),target=zero();for(const j of U)actual[mod(-c.get(j),h)]+=Q[p][j];
    for(const d of div[p]){
     const v=p/d,g=gcd(v,m),k=m/g;
     add(conv,F[mod(v,m)],mu[d]*d);
     if(g===1)target[c.get(mod(v,m))]+=mu[d]*d;
     const ker=U.filter(j=>mod(j,k)===mod(1,k));if(ker.some(j=>c.get(j)!==0))continue;
     let B=zero();for(const j of unit(k)){const lift=U.find(a=>mod(a,k)===j),r=mod(j,k);B[mod(-c.get(lift),h)]+=r*(r-k)*g*g*ker.length}
     const lift=U.find(a=>mod(a,k)===mod(v/g,k));add(sector,shift(B,c.get(lift)),mu[d]*d);sectorChecks++;
    }
    assert(equal(actual,conv)&&equal(actual,sector),"quadratic sector");projections++;
    if(odd){assert(reduce(actual).every(x=>x===0),"odd zero");oddZeros++}
    if(primitive){let pred=zero();for(let i=0;i<h;i++)if(target[i])add(pred,shift(coeff,i),target[i]);assert(equal(actual,pred),"primitive quadratic");primitiveProjections++}
    S[p]=actual;
    if(primitive&&!odd){let t=zero(),expected=zero();for(const d of div[p]){const ph=div[d].reduce((s,e)=>s+mu[e]*(d/e),0);add(t,S[p/d],ph);const v=p/d;if(gcd(v,m)===1)add(expected,shift(coeff,c.get(mod(v,m))),mu[d])}assert(equal(t,expected),"recovered original signature");recovered++}
   }
  }
  summaries.push({m,characters:h,cyclic,even:ev,odd:od,primitiveEven:pe,primitiveOdd:po});
 }
 return {P,mods,characters,primitiveEven,primitiveOdd,noncyclic,profileVisits,weightedCounts,reflections,projections,primitiveProjections,oddZeros,recovered,groupChecks,sectorChecks,summaries};
}
console.log(JSON.stringify(verify()));
