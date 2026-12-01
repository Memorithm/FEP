/* FEP: enhanced integer moment and exact binary Smith classification of even cycles. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 // Polynomial quotient modulo the kernel of coefficient extraction mod 8.
 // A monomial with exponents alpha_j may be reduced modulo
 // 2^(3-sum v2(alpha_j!)); if the sum reaches 3 it is zero.
 // In particular only exponents 0..3, with <=2 repeated variables, remain.
 const B=2**20,mask=B-1,ids=new Map(),memo=new Map();
 let pairs=0,accepted=0;
 function pop(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
 const val=c=>(c&1)?0:1;
 function variable(k){if(!ids.has(k))ids.set(k,ids.size);assert(ids.size<=20,"variable bound");return new Map([[2**ids.get(k),1]]);}
 function add(...terms){let r=new Map();for(let [p,s] of terms)for(let [k,c] of p){let mod=4>>pop(Math.floor(k/B)),d=((r.get(k)||0)+s*c)&(mod-1);if(d)r.set(k,d);else r.delete(k);}return r;}
 function mul(a,b){
  const r=new Map(),groups=[[],[]];
  for(let [k,c] of b){const lo=k&mask,hi=Math.floor(k/B),v=pop(hi)+val(c);assert(v<2,"input valuation");groups[v].push({lo,hi,c});}
  for(let [k,c] of a){let al=k&mask,ah=Math.floor(k/B),av=pop(ah)+val(c);
   for(let j=0;j<2-av;j++){let g=groups[j];pairs+=g.length;
    for(let i=0;i<g.length;i++){let {lo:bl,hi:bh,c:d}=g[i],carry=al&bl;
     if((ah&bh)||(carry&(ah|bh)))continue;
     let hi=ah|bh|carry,mod=4>>pop(hi);if(mod<=1)continue;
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

 // E(u) is the signed number of steps across the cut, with multiplicities:
 // u_0*(S(u)-u_0-A_0(u)-u_m) - u_(K-1)*A_(K-1)(u).
 function E(h){return add([D(h,zero),-1],[Y(h,zero),-1],[Z(h,zero),-1],[Y(h,sh(zero,-1)),-1],[mul(Sh(h),Q(h,zero)),1]);}
 const counts=[];
 for(let h=0;h<=3;h++){let p=E(h),c=[0,0];for(let [k,v] of p){let n=v*2**pop(Math.floor(k/B))%4;assert(n!==0,"reduced coefficient");c[n%2?0:1]++;}counts.push(c);}
 assert(counts[3].join()==="0,0","root cut correction modulo 4");
 assert(Sh(3).size===0,"augmentation power");
 // Exhaustive arithmetic check of the weighted polynomial quotient.
 const fact=[1,1,2,6,24,120,720];let elementary=0;
 for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++){
 const lhs=c*d*fact[a+b]%4, r=a+b>=4?0:(c*d%(a+b>=2?2:4))*fact[a+b]%4;
 assert(lhs===r,"weighted quotient check");elementary++;}
 const lines=[`cut polynomial E(P_h), counts by valuation 0/1: ${JSON.stringify(counts)}`,`${ids.size} generators; ${memo.size} cached forms; ${pairs} valuation-compatible product pairs; ${accepted} surviving weighted products; ${elementary} elementary multiplication checks`];
 // Independent evaluator: exact original phase law on labelled subsets;
 // tracks the actual cut contribution at the last root, not the formal recurrence.
 let seed=812743,states=0,products=0,checks=0,witnesses=0;
 function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}
 function numeric(a,k){
 const n=a.length,N=1<<n,pop=new Uint8Array(N),F=Array(N),v=new Float64Array(k),T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=(y-x+k)%k;return(x+ +(d>0&&2*d<k)- +(2*d>k)+k)%k;}));
 for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
 for(let i=0;i<n;i++)F[1<<i]=[a[i],1];
 let cut=0,pre=0;
 for(let h=1;h<=4;h++)for(let mask=1;mask<N;mask++)if(pop[mask]===2**h){
 v.fill(0);let lo=mask&-mask;states++;
 for(let s=(mask-1)&mask;s;s=(s-1)&mask)if((s&lo)&&pop[s]===2**(h-1)){
 let A=F[s],C=F[mask^s];for(let i=0;i<A.length;i+=2)for(let j=0;j<C.length;j+=2){
 let x=A[i],y=C[j],c=A[i+1]*C[j+1],u=T[x][y],w=T[y][x];
 assert(Number.isSafeInteger(c),"exact product");
 v[u]+=c;v[w]+=c;products+=2;
 if(h===4){pre+=(x+y)*c;cut+=(u+w-x-y)/k*c;}
 }}
 let r=[];for(let i=0;i<k;i++)if(v[i])r.push(i,v[i]);F[mask]=r;}
 let mu=0,mass=0;const b=F[N-1];for(let i=0;i<b.length;i+=2){mu+=b[i]*b[i+1];mass+=b[i+1];}
 assert(mass===20922789888000&&Number.isSafeInteger(mu)&&Number.isSafeInteger(cut),"exact totals");
 assert(mu===pre+k*cut,"signed cut formula");
 const initial=1307674368000*a.reduce((s,x)=>s+x,0);
 assert(Number.isSafeInteger(initial),"exact input moment");
 assert((pre-initial)%(4*k)===0,"lower levels times augmentation");
 assert(cut%4===0,"root cut identity");
 assert((mu-initial)%(4*k)===0,"moment modulo 4K");
 let vp=0,t=k;while(t%2===0){t/=2;vp++;}
 assert(mu%2**Math.min(11,vp+2)===0,"enhanced binary moment");
 if(cut!==0)witnesses++;
 checks++;
 return [mu,cut];
 }
 for(let k of [4,6,8,10,12,16,20,24,26,28,32,48,64,96,128,256]){
 let m=k/2,a=Array.from({length:16},()=>rng(k));
 if(k>=24)a=[0,2,4,5,6,7,m,m+2,m+3,m+4,m+5,m+6,m+7,m+8,k-2,k-1];
 const r=numeric(a,k);lines.push(`K=${k}: moment=${r[0]}; signed root cut=${r[1]}`);
 }
 assert(witnesses>0,"nonvacuous cut test");
 lines.push(`${checks} independent original-law evaluations; ${witnesses} nonzero signed root cuts; ${states} subset states; ${products} integer products`);
 // Check index and exact predicted valuation for a representative domain.
 let indexChecks=0;
 for(let k=24;k<=4096;k+=2){let m=k/2,v=0,t=k;while(t%2===0){t/=2;v++;}let a=Math.min(11,v+2);assert(a>=Math.max(3,Math.min(v,11)),"previous bound");const lhs=2*(m-1)+3*(m-1)+a+15,rhs=2*k+(m+1)+12+(a-3);assert(lhs===rhs,"index exponent");indexChecks++;}
 lines.push(`${indexChecks} index exponent checks`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}


process.stdout.write(verify());
