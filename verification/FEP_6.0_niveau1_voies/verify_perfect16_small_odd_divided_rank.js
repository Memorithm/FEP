/* FEP: complete odd-cycle divided binary ranks for K=5..19. The universal modulo-four certificate is reproduced from PR43. */
function verify(){const assert=(p,m)=>{if(!p)throw Error(m)};const mod=(a,q)=>(a%q+q)%q;let report=[],symbolicProducts=0; function certificate(e,line=false){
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
  return {terms:[...forms[3]].map(([k])=>decode(k)),vars:[...ids.keys()]};
 }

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

function finite(terms,col){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 function gcd(a,b){while(b){let d=a;while(d&&d.toString(2).length>=b.toString(2).length)d^=b<<BigInt(d.toString(2).length-b.toString(2).length);a=b;b=d;}return a;}
 let lines=[],replays=0,totalMonomials=0,totalOrbits=0,totalAttempts=0;
 for(let k=5;k<=19;k+=2){
  let m=k>>1,shift=5n*BigInt(k),mask=(1n<<shift)-1n;
  const rot=x=>((x<<5n)&mask)|(x>>(shift-5n));
  let pol=new Set(),attempts=0;
  function toggle(x){if(pol.has(x))pol.delete(x);else pol.add(x);}
  function multisets(d,a){let out=[];function rec(rem,start,x){if(!rem){out.push(x);return;}for(let j=start;j<a.length;j++)rec(rem-1,j,x+(1n<<BigInt(5*a[j])));}rec(d,0,0n);return out;}
  let fs=new Map();for(let d of [0,1,3]){fs.set("S"+d,multisets(d,Array.from({length:k},(_,i)=>i)));fs.set("A"+d,multisets(d,Array.from({length:m},(_,i)=>i+1)));}
  for(let t of terms){let x=0n,sd=0,ad=0,valid=true;assert(t.reduce((s,[_,d])=>s+d,0)===16,"degree");for(let [s,d] of t){if(s==="S")sd=d;else if(s==="A")ad=d;else{let [a,b]=s.slice(1).split(",").map(Number),i=mod(a*m+b,k),y=BigInt(d)<<BigInt(5*i);if(x&y){valid=false;break;}x+=y;}}
   if(!valid)continue;assert(fs.has("S"+sd)&&fs.has("A"+ad),"auxiliary exponents");for(let y of fs.get("S"+sd)){if(x&y)continue;for(let z of fs.get("A"+ad)){attempts++;if((x+y)&z)continue;toggle(x+y+z);}}
  }
  let reps=new Set();for(let x of pol){let v=x,b=x;for(let i=1;i<k;i++){v=rot(v);if(v<b)b=v;}reps.add(b);}
  function support(x){let b=0n,v=x;for(let i=0;i<k;i++){if(pol.has(v))b|=1n<<BigInt(mod(-i,k));v=rot(v);}return b;}
  function decode(x){let a=[];for(let j=0;j<k;j++){let d=Number((x>>BigInt(j*5))&31n);for(let t=0;t<d;t++)a.push(j);}return a;}
  function replay(a){let x=a.reduce((s,v)=>s+(1n<<BigInt(5*v)),0n),want=support(x),c=col(a.map(v=>[[v,1]]),k);let actual=0n;for(let [i,v] of c){assert(v===2,"even original column");actual|=1n<<BigInt(i);}assert(actual===want,"independent specialization "+k);replays++;}
  let g=(1n<<BigInt(k))|1n,w=[];
  for(let x of reps){let b=support(x),h=gcd(g,b);if(h!==g){g=h;let a=decode(x);w.push({a,support:Array.from({length:k},(_,i)=>i).filter(i=>b&(1n<<BigInt(i))),g:g.toString(2)});replay(a);}}
  let rank=k-(g.toString(2).length-1);assert(rank===(k>=15?k-1:0),"rank K="+k);
  // Replays with repeated coordinates, including inputs whose multiplicities
  // have binary carries and inputs spread over the entire cycle.
  replay(Array.from({length:16},(_,i)=>i%k));
  replay(Array.from({length:16},(_,i)=>(i*i+2*i+1)%k));
  totalMonomials+=pol.size;totalOrbits+=reps.size;totalAttempts+=attempts;
  lines.push(`K=${k}: nonzero monomials=${pol.size}; cyclic multiset orbits=${reps.size}; specialization product attempts=${attempts}; rank=${rank}; gcd=${g.toString(2)}; witnesses=${JSON.stringify(w)}`);
 }
 lines.push(`${totalMonomials} specialized monomials; ${totalOrbits} nonzero cyclic multiset orbits; ${totalAttempts} specialization product attempts; ${replays} independent column replays`);
 return lines;
}
const r=certificate(1);report.push(...finite(r.terms,col));report.push(`${symbolicProducts} formal product pairs; ${states} independent subset states; ${products} modular product contributions`);report.push("All assertions passed.");return report.join("\n")+"\n";}

process.stdout.write(verify());
