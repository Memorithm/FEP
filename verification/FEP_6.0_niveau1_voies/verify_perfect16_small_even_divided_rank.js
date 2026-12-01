/* FEP: exhaustive specialization of the divided mod-eight form at small even modules. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 // Polynomial quotient modulo the kernel of coefficient extraction mod 8.
 // A monomial with exponents alpha_j may be reduced modulo
 // 2^(3-sum v2(alpha_j!)); if the sum reaches 3 it is zero.
 // In particular only exponents 0..3, with <=2 repeated variables, remain.
 const B=2**20,mask=B-1,ids=new Map(),memo=new Map();
 let pairs=0,accepted=0;
 function pop(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
 const val=c=>(c&1)?0:(c&2)?1:2;
 function variable(k){if(!ids.has(k))ids.set(k,ids.size);assert(ids.size<=20,"variable bound");return new Map([[2**ids.get(k),1]]);}
 function add(...terms){let r=new Map();for(let [p,s] of terms)for(let [k,c] of p){let mod=8>>pop(Math.floor(k/B)),d=((r.get(k)||0)+s*c)&(mod-1);if(d)r.set(k,d);else r.delete(k);}return r;}
 function mul(a,b){
  const r=new Map(),groups=[[],[],[]];
  for(let [k,c] of b){const lo=k&mask,hi=Math.floor(k/B),v=pop(hi)+val(c);assert(v<3,"input valuation");groups[v].push({lo,hi,c});}
  for(let [k,c] of a){let al=k&mask,ah=Math.floor(k/B),av=pop(ah)+val(c);
   for(let j=0;j<3-av;j++){let g=groups[j];pairs+=g.length;
    for(let i=0;i<g.length;i++){let {lo:bl,hi:bh,c:d}=g[i],carry=al&bl;
     if((ah&bh)||(carry&(ah|bh)))continue;
     let hi=ah|bh|carry,mod=8>>pop(hi);if(mod<=1)continue;
     let v=(c*d)&(mod-1);if(!v)continue;
     accepted++;let key=(al^bl)+B*hi,z=((r.get(key)||0)+v)&(mod-1);
     if(z)r.set(key,z);else r.delete(key);
    }
   }
  }return r;
 }
 const norm=([a,b])=>[a-2*Math.floor(a/2),b],plus=(i,j)=>norm([i[0]+j[0],i[1]+j[1]]),sh=(i,b)=>plus(i,[0,b]),zero=[0,0],m=[1,0],l=[1,-1];
 const X=i=>variable("x"+norm(i)),S=variable("S"),A=variable("A"),Am=add([S,1],[A,-1],[X(zero),-1],[X(m),-1]);
 function A0(i){let [a,b]=norm(i),v=a?Am:A;for(let j=Math.min(0,b);j<Math.max(0,b);j++){let t=[a,j],sg=b>0?1:-1;v=add([v,1],[X(sh(t,1)),-sg],[X(sh(plus(t,l),1)),sg]);}return v;}
 function cache(k,h,i,f){let key=k+h+":"+norm(i);if(!memo.has(key))memo.set(key,f());return memo.get(key);}
 function Sh(h){if(!h)return S;return cache("S",h,zero,()=>mul(Sh(h-1),Sh(h-1)));}
 const Y=(h,i)=>cache("y",h,i,()=>mul(Q(h,i),W(h,i))),Z=(h,i)=>cache("z",h,i,()=>mul(Q(h,i),Q(h,plus(i,m)))),D=(h,i)=>cache("d",h,i,()=>mul(Q(h,i),Q(h,i)));
 function Q(h,i){if(!h)return X(i);return cache("q",h,i,()=>{let t=h-1;return add([D(t,i),1],[D(t,sh(i,1)),-1],[Y(t,sh(i,-1)),1],[Y(t,sh(i,1)),-1],[mul(Sh(t),Q(t,sh(i,1))),1],[Z(t,i),1],[Z(t,sh(i,1)),-1]);});}
 function W(h,i){if(!h)return A0(i);return cache("w",h,i,()=>{let t=h-1;return add([D(t,sh(i,1)),1],[Y(t,i),1],[Y(t,sh(i,1)),1],[mul(Sh(t),W(t,sh(i,1))),1],[D(t,sh(plus(i,l),1)),-1],[Y(t,plus(i,l)),-1],[Y(t,sh(plus(i,l),1)),-1],[Z(t,sh(i,1)),1],[Z(t,sh(plus(i,l),1)),-1]);});}
 function count(p){let c=[0,0,0];for(let [k,v] of p){let z=(v*2**pop(Math.floor(k/B)))%8;assert(z!==0,"reduced coefficient");c[z%2?0:z%4?1:2]++;}return c;}
 let counts=[];for(let h=1;h<=4;h++)counts.push(count(Q(h,zero)));
 assert(JSON.stringify(counts)===JSON.stringify([[8,1,0],[66,145,44],[260,5851,19217],[0,0,2784]]),"forms modulo 8");

const p=Q(4,zero),terms=[];
for(let [k,c] of p){const lo=k&mask,hi=Math.floor(k/B);assert(c*2**pop(hi)%8===4,"coefficient");terms.push([...ids].map(([s,i])=>[s,((lo>>>i)&1)+2*((hi>>>i)&1)]).filter(x=>x[1]));}
assert(terms.length===2784,"normal form");
function specialize(terms,k){
 const m=k/2,B=2**k,mask=B-1,mod=x=>(x%k+k)%k;
 const toggle=(s,x)=>{if(s.has(x))s.delete(x);else s.add(x)};
 let attempts=0;
 function mul(a,b){let out=new Set();for(let x of a){let lo=x&mask,hi=Math.floor(x/B);for(let y of b){attempts++;if((lo&(y&mask))||(hi&Math.floor(y/B)))continue;toggle(out,x+y);}}return out;}
 function powers(d,indices){let a=[];function rec(n,start,x){if(!n){a.push(x);return;}for(let j=start;j<indices.length;j++){let i=indices[j],l=2**i,e=+(!!(x&l))+2*+(!!(Math.floor(x/B)&l));if(e===3)continue;let y=x+(e===1?(B-1)*l:l);rec(n-1,j,y);}}rec(d,0,0);return a;}
 let groups=Array.from({length:4},()=>new Set());
 for(let t of terms){let lo=0,hi=0,d=0,ok=true;for(let [s,e] of t){if(s==="S"){if(e!==3)throw Error("S");continue;}if(s==="A"){d=e;continue;}let [a,b]=s.slice(1).split(",").map(Number),bit=2**mod(a*m+b);if((e&1)&&(lo&bit)||(e&2)&&(hi&bit)){ok=false;break;}if(e&1)lo|=bit;if(e&2)hi|=bit;}if(ok)toggle(groups[d],lo+B*hi);}
 let pre=new Set();for(let d=0;d<4;d++)for(let x of mul(groups[d],powers(d,Array.from({length:m-1},(_,i)=>i+1))))toggle(pre,x);
 let pol=mul(pre,powers(3,Array.from({length:k},(_,i)=>i)));
 function rot(x){let lo=x&mask,hi=Math.floor(x/B);return (((lo<<1)&mask)|(lo>>>(k-1)))+B*(((hi<<1)&mask)|(hi>>>(k-1)));}
 let reps=new Set();for(let x of pol){let b=x,v=x;for(let j=1;j<k;j++){v=rot(v);if(v<b)b=v;}reps.add(b);}
 function gcd(a,b){while(b){let d=a;while(d&&32-Math.clz32(d)>=32-Math.clz32(b))d^=b<<(Math.clz32(b)-Math.clz32(d));a=b;b=d;}return a;}
 let g=B+1,w=[];for(let x of reps){let v=x,p=0;for(let j=0;j<k;j++){if(pol.has(v))p|=2**mod(-j);v=rot(v);}let h=gcd(g,p);if(h!==g){g=h;let a=[];for(let j=0;j<k;j++){let d=+!!(x&2**j)+2*+!!(Math.floor(x/B)&2**j);for(let i=0;i<d;i++)a.push(j);}w.push({a,support:Array.from({length:k},(_,i)=>i).filter(i=>p&2**i),g});}}
 return {k,groups:groups.map(g=>g.size),pre:pre.size,monomials:pol.size,orbits:reps.size,rank:k-(31-Math.clz32(g)),g,w,attempts};
}
let lines=[`Universal coordinate: ${terms.length} divided monomials, ${pairs} compatible pairs, ${accepted} surviving products`];
let checks=0;
for(let k=4;k<=22;k+=2){let r=specialize(terms,k);assert(r.rank===(k<=14?0:k/2-1),"rank");assert(k>14||r.monomials===0,"zero form");lines.push(JSON.stringify(r));checks+=r.attempts;}
lines.push(`${checks} specialization product attempts; 10 exact ranks. All assertions passed.`);return lines.join("\n")+"\n";
}

process.stdout.write(verify());
