'use strict';
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const finite=(p,q)=>(a,b)=>{const t=mod((b-a)*q,p);return mod(a+(t===0||2*t===p?0:2*t<p?1:-1),p)};
 // Machin identity pi=16 atan(1/5)-4 atan(1/239), alternating series.
 const frac=(a,b)=>{if(b<0n){a=-a;b=-b}let x=a<0n?-a:a,y=b;while(y){const t=x%y;x=y;y=t}return [a/x,b/x]};
 const add=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
 const mul=(a,k)=>frac(a[0]*BigInt(k),a[1]);
 const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
 function atan(q,n){let s=[0n,1n];for(let j=0;j<n;j++)s=add(s,frac(j%2?-1n:1n,BigInt(2*j+1)*BigInt(q)**BigInt(2*j+1)));return s}
 const lower=add(mul(atan(5,8),16),mul(atan(239,3),-4));
 const upper=add(mul(atan(5,9),16),mul(atan(239,4),-4));
 assert(lt([333n,106n],lower)&&lt(upper,[355n,113n]),"Machin enclosure");
 // Exact sign using rational enclosure of pi; fail if it is too coarse.
 const pi=(a,b)=>{const d=b-a;if(!d)return a;
 const f=Math.floor(2*Math.abs(d)*113/355),g=Math.floor(2*Math.abs(d)*106/333);
 assert(f===g,"pi interval too coarse");return a+Math.sign(d)*(f%2?-1:1)};
 const trees=[[],[1]];
 const size=t=>typeof t==="number"?1:t.n;
 for(let n=2;n<=12;n++){const a=[];for(let i=1;i<n;i++)for(const l of trees[i])for(const r of trees[n-i])a.push({l,r,n});trees.push(a)}
 const ev=(t,w,f,i=0)=>typeof t==="number"?w[i]:f(ev(t.l,w,f,i),ev(t.r,w,f,i+size(t.l)));
 const spine=t=>typeof t==="number"?[]:[...spine(t.l),t.r];
 const ends=t=>{let i=1;return spine(t).map(r=>i+=size(r))};
 const counts=(t,i)=>ends(t).filter(e=>e>i).length;
 function separate(T,U,f,canon){
   const n=size(T),eT=ends(T),eU=ends(U);
   const blocks=spine(T),others=spine(U);
   const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
   if(!same(eT,eU)){
     let i=1;while(counts(T,i)===counts(U,i))i++;
     if(counts(T,i)<counts(U,i))return separate(U,T,f,canon);
     const w=Array(n).fill(0);let offset=1,v=0;
     for(const R of blocks){
       const end=offset+size(R);
       if(end>i){
         if(offset<i){
           let ok=false;
           for(const b of [canon(1),canon(-1)]){w[end-1]=b;if(f(0,ev(R,w,f,offset))===canon(1)){ok=true;break}}
           assert(ok,"mixed block");v=canon(1);
         }else{
           const b=[canon(v+1),canon(v-1)].find(b=>f(v,b)===canon(v+1));
           assert(b!==undefined,"increment");w.fill(b,offset,end);v=canon(v+1);
         }
       }
       offset=end;
     }
     assert(ev(T,w,f)===canon(counts(T,i)),"maximum witness");return w;
   }
   let i=0;while(blocks[i]===others[i])i++;
   const w0=separate(blocks[i],others[i],f,canon);
   let x=ev(blocks[i],w0,f),y=ev(others[i],w0,f);
   let a=[x,canon(x+1),canon(x-1)].find(a=>f(a,x)!==f(a,y));
   assert(a!==undefined,"right separation");
   const w=Array(n).fill(a);let offset=i?eT[i-1]:1;
   w.splice(offset,w0.length,...w0);x=f(a,x);y=f(a,y);
   for(let j=i+1;j<blocks.length;j++){
     let b=[x,y,canon(x+1),canon(x-1)].find(b=>f(x,b)!==f(y,b));
     assert(b!==undefined,"left separation");w.fill(b,eT[j-1],eT[j]);x=f(x,b);y=f(y,b);
   }
   return w;
 }
 let profiles=0,pairs=0,piPairs=0,prefixChecks=0,words=0,parityTrees=0;
 for(let p=5;p<=24;p++)for(let q=1;q<p;q++){
   if(gcd(p,q)!==1)continue;profiles++;const f=finite(p,q);
   for(let n=2;n<=Math.min(7,Math.floor((p+1)/2));n++){
     const a=trees[n];for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){
       const w=separate(a[i],a[j],f,x=>mod(x,p));assert(ev(a[i],w,f)!==ev(a[j],w,f),`rational ${p}/${q}, n=${n}`);pairs++;
     }
   }
 }
 for(let n=2;n<=8;n++){
   const a=trees[n];for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){
     const w=separate(a[i],a[j],pi,x=>x);assert(ev(a[i],w,pi)!==ev(a[j],w,pi),`pi n=${n}`);piPairs++;
   }
 }
 for(let p=5;p<=11;p++)for(let q=1;q<p;q++){
   if(gcd(p,q)!==1)continue;const f=finite(p,q);
   for(let n=2;n<=Math.min(4,Math.floor((p+1)/2));n++)for(const t of trees[n])for(let i=1;i<=n;i++){
     const vals=new Set(),w=Array(n).fill(0);
     function rec(k){if(k===n){vals.add(ev(t,w,f));words++;return}for(let a=0;a<p;a++){w[k]=a;rec(k+1)}}
     rec(i);const c=counts(t,i);const expected=new Set();for(let j=-c;j<=c;j++)expected.add(mod(j,p));
     assert(vals.size===expected.size&&[...vals].every(v=>expected.has(v)),"prefix image");prefixChecks++;
   }
 }
 const parity=(t,d=0)=>typeof t==="number"?(d%2?"-":"+"):(parity(t.l,d+1)+parity(t.r,d+1));
 const spectrum=[];
 for(let n=1;n<=12;n++){
   const actual=new Set(trees[n].map(t=>parity(t)));parityTrees+=trees[n].length;
   const expected=new Set();
   for(let mask=0;mask<2**n;mask++){
     const a=Array.from({length:n},(_,i)=>(mask>>i)&1?"+":"-");const sum=a.reduce((s,x)=>s+(x==="+"?1:-1),0);
     if(mod(sum,3)===1&&(n===1||a.some((x,i)=>i>0&&x===a[i-1])))expected.add(a.join(""));
   }
   assert(actual.size===expected.size&&[...actual].every(w=>expected.has(w)),"parity classification");
   if(n>=2)assert(actual.size===Math.floor(2**n/3),"ternary spectrum");spectrum.push(actual.size);
 }
 let fourTrees=0,fourInputs=0;
 const choose=(t,mask,i=0)=>{if(typeof t==="number")return i;const l=choose(t.l,mask,i),r=choose(t.r,mask,i+size(t.l));return ((mask>>l)&1)===((mask>>r)&1)?l:r};
 for(let n=2;n<=10;n++){
   const signatures=new Set();
   for(const t of trees[n]){
     const sig=[];for(let mask=0;mask<2**n;mask++)sig.push(String.fromCharCode(65+choose(t,mask)));
     signatures.add(sig.join(""));fourTrees++;fourInputs+=2**n;
   }
   assert(signatures.size===trees[n].length,"K4 selectors");
 }
 return {profiles,pairs,piPairs,prefixChecks,words,parityTrees,spectrum,fourTrees,fourInputs};
}
console.log(JSON.stringify(verify()));
