/* FEP: universal antipodal symmetry and half-cycle augmentation mod 8. */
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
 const p=Q(4,zero),pm=Q(4,m),dif=add([p,1],[pm,-1]),wm=W(4,zero),half=add([wm,1],[pm,1]);
 assert(dif.size===0,"antipodal equality");assert(half.size===0,"half-cycle augmentation");
 assert(JSON.stringify(count(pm))==="[0,0,2784]"&&JSON.stringify(count(wm))==="[0,0,2784]","window counts");
 const byS={},byA={};let degree=0;
 for(let [k,c] of p){let lo=k&mask,hi=Math.floor(k/B);degree=pop(lo)+2*pop(hi);assert(degree===16,"homogeneity");
  let s=((lo>>>ids.get("S"))&1)+2*((hi>>>ids.get("S"))&1),a=((lo>>>ids.get("A"))&1)+2*((hi>>>ids.get("A"))&1);
  assert(s===3,"three augmentations");byS[s]=(byS[s]||0)+1;byA[a]=(byA[a]||0)+1;
 }
 assert(JSON.stringify(byA)===JSON.stringify({0:416,1:2048,2:64,3:256}),"window powers");
 assert(pairs===712472965,"pair count");
 // Validate all products of surviving single-generator exponents:
 // conversion to divided powers must commute with multiplication mod 8.
 const fact=[1,1,2,6,24,120,720];let checks=0;
 for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<8;c++)for(let d=0;d<8;d++){
  const lhs=(c*d*fact[a+b])%8;
  const r=a+b>=4?0:((c*d)%(a+b>=2?4:8))*fact[a+b]%8;
  assert(lhs===r,"weighted quotient check");checks++;
 }
 const report=[
 `even-cycle coordinate forms, counts by valuation 0/1/2: ${JSON.stringify(counts)}`,
 `q4(0): ${p.size}; q4(m): ${pm.size}; difference: ${dif.size}; A0(q4): ${wm.size}; A0(q4)+q4(m): ${half.size}`,
 `S exponents: ${JSON.stringify(byS)}; A exponents: ${JSON.stringify(byA)}`,
 `${ids.size} generators; ${memo.size} cached forms; ${pairs} valuation-compatible product pairs; ${accepted} surviving weighted products; ${checks} elementary multiplication checks`,
 "All assertions passed."
 ];
 return report.join("\n")+"\n";
}
process.stdout.write(verify());
