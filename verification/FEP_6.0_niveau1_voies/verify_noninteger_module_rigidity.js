'use strict';
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const u=(p,q,d)=>{const t=mod(q*d,p);return t===0||2*t===p?0:2*t<p?1:-1};
 const op=(p,q,a,b)=>mod(a+u(p,q,b-a),p);
 const recover=(p,q,N)=>{
   const sign=u(p,q,1);
   if(p<=2)return [0,0];
   let previous=0,count=0;
   for(let k=0;k<=N;k++){
     let z=u(p,q,k);
     z=z===0?(k%p===0?1:-1):sign*z;
     if(k&&previous!==z)count++;
     previous=z;
   }
   return [sign,count];
 };
 let profiles=0,prefixes=0,aliasPairs=0,aliasScalar=0,surjectiveMaps=0,nonconstantOnto=0,allSmallMaps=0;
 for(let p=3;p<=64;p++)for(let q=1;q<p;q++)if(gcd(p,q)===1){
   profiles++;
   const r=Math.min(q,p-q);
   for(let N=1;N<=2*p;N++){
     const [sign,c]=recover(p,q,N);
     assert(sign===(2*q<p?1:-1)&&c===Math.floor(2*N*r/p),"crossings");prefixes++;
   }
   for(let j=1;j<=3;j++)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
     assert(op(p,q,a,b)===op(p,q+j*p,a,b),"alias table");aliasPairs++;
   }
 }
 // Independently evaluate normalized distance from integer indices and
 // from physical residues in units 1/q; include positive/negative polarity.
 function scalars(p,q,a,b,s,v,R,N,C,S){
   const x=mod(a*q,p),y=mod(b*q,p),D=Math.abs(x-y),rho=Math.min(D,p-D),z=s*(p-2*rho);
   return [Math.floor(v*(p+z)/(2*p)),Math.floor(v*Math.max(0,-z)/p),Math.min(S,Math.floor(R*(2*p*N+(8*p+z)*C)/(10*S*p*N)))];
 }
 for(let p=3;p<=32;p++)for(let q=1;q<p;q++)if(gcd(p,q)===1){
   for(let d=0;d<p;d++)for(const s of [-1,1])for(const v of [1,249,250,499,500,999,1000]){
     const a=-d,b=d+1,R=v*997,N=7,C=5,S=1000;
     const x=mod((b-a)*q,p),g=s*(p-2*Math.min(x,p-x));
     const expected=[Math.floor(v*(p+g)/(2*p)),Math.floor(v*Math.max(0,-g)/p),Math.min(S,Math.floor(R*(2*p*N+(8*p+g)*C)/(10*S*p*N)))];
     for(const q2 of [q,q+3*p]){
       assert(scalars(p,q2,a,b,s,v,R,N,C,S).every((x,i)=>x===expected[i]),"scalar alias");aliasScalar++;
     }
   }
 }
 // Exhaustive surjective maps between all small cyclic phase laws.
 const models=p=>Array.from({length:p},(_,q)=>q).filter(q=>gcd(p,q)===1);
 for(let p=1;p<=6;p++)for(let t=1;t<=p;t++)for(const q of models(p))for(const r of models(t)){
   const a=Array(p).fill(0);
   function check(k){
     if(k<p){for(let x=0;x<t;x++){a[k]=x;check(k+1)}return}
     allSmallMaps++;
     if(new Set(a).size!==t)return;
     let ok=true;outer:for(let i=0;i<p;i++)for(let j=0;j<p;j++)if(a[op(p,q,i,j)]!==op(t,r,a[i],a[j])){ok=false;break outer}
     if(ok)surjectiveMaps++;
     if(t===1){assert(ok,"constant");return}
     const expected=p===t&&q===r&&[1,-1].some(e=>a.every((x,i)=>x===mod(a[0]+e*i,t)));
     assert(ok===expected,`onto ${p}/${q} -> ${t}/${r} ${a}`);
     if(ok)nonconstantOnto++;
   }
   check(0);
 }
 // Larger finite cyclic covering candidates.
 let covers=0;
 for(let p=3;p<=32;p++)for(let t=3;t<=p;t++)if(p%t===0)for(const q of models(p))for(const r of models(t)){
   let ok=true;
   for(let d=0;d<p;d++)if(mod(u(p,q,d),t)!==mod(u(t,r,d),t)){ok=false;break}
   assert(ok===(p===t&&q===r),"affine covering");covers++;
 }
 // Exact pi interval via Machin enclosure, no floating-point pi.
 const frac=(a,b)=>{if(b<0n){a=-a;b=-b}let x=a<0n?-a:a,y=b;while(y){let t=x%y;x=y;y=t}return [a/x,b/x]};
 const add=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
 const mul=(a,k)=>frac(a[0]*BigInt(k),a[1]);
 const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
 function atan(q,n){let s=[0n,1n];for(let j=0;j<n;j++)s=add(s,frac(j%2?-1n:1n,BigInt(2*j+1)*BigInt(q)**BigInt(2*j+1)));return s}
 const lo=add(mul(atan(5,16),16),mul(atan(239,7),-4));
 const hi=add(mul(atan(5,17),16),mul(atan(239,8),-4));
 assert(lt(lo,hi)&&lt([3n,1n],lo)&&lt(hi,[4n,1n]),"pi enclosure");
 let changes=0,prev=1,piPrefixes=0;
 const certificates={};
 for(let k=1;k<=10000;k++){
   const a=2n*BigInt(k)*hi[1]/hi[0],b=2n*BigInt(k)*lo[1]/lo[0];
   assert(a===b,"pi precision");
   const z=a%2n===0n?1:-1;if(z!==prev)changes++;prev=z;
   assert(BigInt(changes)===a,"pi calibration");piPrefixes++;
   if([10,100,1000,10000].includes(k))certificates[k]=changes;
 }
 // Test the rational breakpoint bound in small profiles. Use two
 // rational interior points in each consecutive Farey cell of order Q.
 let cells=0,cellScalars=0;
 for(const S of [1,2,3])for(const L of [1,2])for(const D of [1,2]){
   const Q=4*S*S*L*D, cuts=[];
   for(let b=1;b<=Q;b++)for(let a=0;a<=b;a++)if(gcd(a,b)===1)cuts.push([a,b]);
   cuts.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
   for(let i=1;i<cuts.length;i++){
     const [a,b]=cuts[i-1],[c,d]=cuts[i];
     const x=[2*a+c,2*b+d],y=[a+2*c,b+2*d];
     cells++;
     for(let k=1;k<=D;k++)for(const s of [-1,1])for(let v=1;v<=S;v++)
       for(let R=1;R<=S*S;R++)for(let N=1;N<=2*L;N++)for(let C=0;C<=N;C++){
         const value=([a,b])=>{
           const t=mod(k*a,b),z=s*(b-2*Math.min(t,b-t));
           return [u(b,a,k),Math.sign(z),Math.floor(v*(b+z)/(2*b)),
             Math.floor(v*Math.max(0,-z)/b),
             Math.min(S,Math.floor(R*(2*b*N+(8*b+z)*C)/(10*S*b*N)))];
         };
         assert(value(x).every((z,i)=>z===value(y)[i]),"Farey cell");
         cellScalars++;
       }
   }
 }
 return {profiles,prefixes,aliasPairs,aliasScalar,allSmallMaps,surjectiveMaps,nonconstantOnto,covers,piPrefixes,certificates,cells,cellScalars};
}
console.log(JSON.stringify(verify()));
