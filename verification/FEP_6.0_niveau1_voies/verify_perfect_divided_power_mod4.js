/* FEP: modulo-four divided-power certificate and exact odd-cycle valuation. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,q)=>(a%q+q)%q;
 let report=[],symbolicProducts=0;
 function certificate(e,line=false){
  const q=4,ids=new Map(),memo=new Map(),bin=Array.from({length:17},()=>Array(17).fill(0));
  for(let n=0;n<=16;n++){bin[n][0]=bin[n][n]=1;for(let i=1;i<n;i++)bin[n][i]=(bin[n-1][i-1]+bin[n-1][i])%q;}
  let pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
  for(let i=0;i<=16;i++)for(let j=0;i+j<=16;j++){if(i&j)assert(bin[i+j][i]%2===0,"overlap even");if(pop(i&j)>=2)assert(bin[i+j][i]===0,"two overlaps");}
  let products=0,max=0;
  function variable(k){if(!ids.has(k))ids.set(k,ids.size);return new Map([[1n<<BigInt(5*ids.get(k)),1]])}
  function add(...terms){let r=new Map();for(let [p,s] of terms)for(let [k,c] of p){let d=mod((r.get(k)||0)+s*c,q);if(d)r.set(k,d);else r.delete(k);}return r;}
  function mul(a,b){let r=new Map();for(let [x,c] of a)for(let [y,d] of b){products++;let t=c*d%q;if(!t)continue;let overlap=x&y;if(overlap&&(t%2===0||(overlap&(overlap-1n))!==0n))continue;let u=x,v=y;while(u&&v&&t){let i=Number(u&31n),j=Number(v&31n);if(i&&j)t=t*bin[i+j][i]%q;u>>=5n;v>>=5n;}if(!t)continue;let k=x+y,z=((r.get(k)||0)+t)%q;if(z)r.set(k,z);else r.delete(k);}max=Math.max(max,r.size);return r;}
  const norm=([a,b])=>{if(line){assert(a===0,"line index");return[a,b];}let k=Math.floor(a/2);return [a-2*k,b-k*e]};
  const plus=(i,j)=>norm([i[0]+j[0],i[1]+j[1]]),sh=(i,b)=>plus(i,[0,b]),zero=[0,0],m=[1,0],l=[1,e-1];
  const X=i=>variable("x"+norm(i)),S=variable("S"),A=variable("A");
  const Am=line?null:add([S,1],[A,-1],[X(zero),-1],...(e?[]:[[X(m),-1]]));
  function A0(i){let [a,b]=norm(i),v=a?Am:A;for(let j=Math.min(0,b);j<Math.max(0,b);j++){let t=[a,j],sg=b>0?1:-1;v=add([v,1],[X(sh(t,1)),-sg],...(line?[]:[[X(sh(plus(t,l),1)),sg]]));}return v;}
  function cache(k,h,i,f){let key=k+h+":"+norm(i);if(!memo.has(key))memo.set(key,f());return memo.get(key);}
  function Sh(h){if(!h)return S;return cache("S",h,zero,()=>mul(Sh(h-1),Sh(h-1)));}
  const Y=(h,i)=>cache("y",h,i,()=>mul(Q(h,i),W(h,i))),Z=(h,i)=>cache("z",h,i,()=>mul(Q(h,i),Q(h,plus(i,m)))),D=(h,i)=>cache("d",h,i,()=>mul(Q(h,i),Q(h,i)));
  function Q(h,i){if(!h)return X(i);return cache("q",h,i,()=>{let t=h-1;return add([D(t,i),1],[D(t,sh(i,1)),-1],[Y(t,sh(i,-1)),1],[Y(t,sh(i,1)),-1],[mul(Sh(t),Q(t,sh(i,1))),1],...(!line&&!e?[[Z(t,i),1],[Z(t,sh(i,1)),-1]]:[]));});}
  function W(h,i){if(!h)return A0(i);return cache("w",h,i,()=>{let t=h-1,terms=[[D(t,sh(i,1)),1],[Y(t,i),1],[Y(t,sh(i,1)),1],[mul(Sh(t),W(t,sh(i,1))),1]];if(!line)terms.push([D(t,sh(plus(i,l),1)),-1],[Y(t,plus(i,l)),-1],[Y(t,sh(plus(i,l),1)),-1]);if(!line&&!e)terms.push([Z(t,sh(i,1)),1],[Z(t,sh(plus(i,l),1)),-1]);return add(...terms);});}
  let counts=[],forms=[];
  for(let h=1;h<=4;h++){let p=Q(h,zero),odd=0,two=0;for(let v of p.values()){if(v%2)odd++;if(v===2)two++;}counts.push([p.size,odd,two]);forms.push(p);}
  const want=line?[[5,4,1],[36,8,28],[22,0,22],[0,0,0]]:e?[[7,6,1],[126,37,89],[3183,180,3003],[128,0,128]]:[[9,8,1],[211,66,145],[6111,260,5851],[0,0,0]];
  assert(JSON.stringify(counts)===JSON.stringify(want),"normal forms");
  const decode=k=>[...ids].map(([s,i])=>[s,Number((k>>BigInt(5*i))&31n)]).filter(x=>x[1]);
  // Explicit witness coefficient, independent of insertion order.
  const oddWitness=[["S",1],["A",1],["x0,0",1],["x0,1",3],["x0,-1",1],["x1,1",1],["x0,2",1],["x1,2",1],["x0,-2",1],["x1,-1",1],["x0,-3",1],["x1,-2",1],["x0,-4",1],["x1,-3",1]];
  const lineWitness=[["S",1],["A",1],["x0,0",1],["x0,1",1],["x0,-1",1],["x0,-2",3]];
  const witness=line?lineWitness:oddWitness;
  if(line||e){let k=0n;for(let [s,d] of witness){assert(ids.has(s),"generator");k+=BigInt(d)<<BigInt(5*ids.get(s));}assert(forms[line?2:3].get(k)===2,"witness coefficient");}
  let sFree=0,aFree=0;
  for(let [k,c] of forms[3]){let t=decode(k);if(!t.some(([s])=>s==="S"))sFree++;if(!t.some(([s])=>s==="A"))aFree++;assert(c===2,"final coeff");}
  if(e&&!line)assert(sFree===0,"augmentation restriction");
  for(let s of ids.keys())if(s!=="S"&&s!=="A"){let [a,b]=s.slice(1).split(",").map(Number);assert(Math.abs(b)<=4&&(a===0||a===1),"formal ranges");}
  report.push(`${line?"Z":`K=2m+${e}`}: counts [nonzero,odd,2] ${JSON.stringify(counts)}; ${ids.size} generators; ${products} product pairs; max intermediate ${max}; final S-free=${sFree}, A-free=${aFree}`);
  if(line||e)report.push(`witness ${JSON.stringify(witness)} coefficient 2 mod4`);
  symbolicProducts+=products;
  return {witness};
 }
 const even=certificate(0),odd=certificate(1),line=certificate(1,true);
 // Independent evaluator: every bipartition of labelled leaves counted in both orders.
 let states=0,products=0;
 function col(a,k){
  const q=4,n=a.length,N=1<<n, F=Array(N),pop=new Uint8Array(N);
  const lo=k?0:Math.min(...a.flatMap(v=>v.map(([x])=>x))),hi=k?k-1:Math.max(...a.flatMap(v=>v.map(([x])=>x))),size=hi-lo+1;
  const T=Array.from({length:size},(_,i)=>Array.from({length:size},(_,j)=>{let x=i+lo,y=j+lo;if(!k)return x+Math.sign(y-x)-lo;let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k);}));
  for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
  let v=new Uint8Array(size);
  for(let i=0;i<n;i++){v.fill(0);for(let [x,c] of a[i])v[(k?mod(x,k):x-lo)]=mod(v[k?mod(x,k):x-lo]+c,q);F[1<<i]=[];for(let j=0;j<size;j++)if(v[j])F[1<<i].push(j,v[j]);}
  for(let l=2;l<=n;l*=2)for(let mask=1;mask<N;mask++)if(pop[mask]===l){
   v.fill(0);let first=mask&-mask;states++;
   for(let s=(mask-1)&mask;s;s=(s-1)&mask)if((s&first)&&pop[s]===l/2){let A=F[s],B=F[mask^s];for(let i=0;i<A.length;i+=2)for(let j=0;j<B.length;j+=2){let x=A[i],y=B[j],c=A[i+1]*B[j+1];v[T[x][y]]=(v[T[x][y]]+c)&3;v[T[y][x]]=(v[T[y][x]]+c)&3;products+=2;}}
   let w=[];for(let i=0;i<size;i++)if(v[i])w.push(i,v[i]);F[mask]=w;
  }const out=new Map();for(let i=0;i<F[N-1].length;i+=2)out.set(F[N-1][i]+lo,F[N-1][i+1]);return out;
 }
 function lift(witness,k){
  let m=k>>1,auxIn=5,auxOut=k?k-5:-5;
  let vs=[];
  for(let [s,d] of witness){let v;if(s==="S")v=[[auxOut,1]];else if(s==="A")v=[[auxIn,1],[auxOut,-1]];else{let [a,b]=s.slice(1).split(",").map(Number);let x=k?mod(a*m+b,k):b;let inside=k?x>0&&x<=m:x>0;v=[[x,1],[inside?auxIn:auxOut,-1]];}for(let j=0;j<d;j++)vs.push(v);}
  return vs;
 }
 for(let k of [21,31,51]){let v=lift(odd.witness,k),c=col(v,k);assert(c.get(0)===2,"odd lifted witness");report.push(`K=${k}, lifted witness coordinate 0 = ${c.get(0)} mod4; ${c.size} nonzero coordinates`);}
 let c=col(lift(line.witness,0),0);assert(c.get(0)===2,"line witness");report.push(`Z lifted witness coordinate 0 = ${c.get(0)} mod4`);
 let seed=8123;function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%k;}
 for(let k of [4,8,16,22,32,64]){let a=Array.from({length:16},()=>[[rng(k),1]]);assert(col(a,k).size===0,"even mod4 replay");}
 for(let k of [21,31,51]){let a=Array.from({length:16},()=>[[rng(k),1],[rng(k),-1]]);assert(col(a,k).size===0,"odd contrasts mod4");}
 report.push(`${symbolicProducts} formal product pairs; ${states} independent subset states; ${products} original-law modular products; 13 independent replays`);
 report.push("All assertions passed.");return report.join("\n")+"\n";
}
process.stdout.write(verify());
