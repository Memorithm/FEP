/* FEP: second binary layer of order sixteen on even cycles. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const input=[[0,0],[0,2],[0,4],[0,5],[0,6],[0,7],[1,0],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[2,-2],[2,-1]];
 let states=0,products=0,comparisons=0,tableEntries=0;
 function affine(){
  const m0=24,K=[2,0],plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  function sign(a){comparisons++;let s=Math.sign(m0*a[0]+a[1]);assert(a[0]===0||s===Math.sign(a[0]),`ambiguous affine ${a}`);return s;}
  function canon(a){if(sign(a)<0)a=plus(a,K);if(sign(sub(a,K))>=0)a=sub(a,K);assert(sign(a)>=0&&sign(sub(a,K))<0,"canonical");return a;}
  const keys=[],ids=new Map();
  function intern(a){let s=a.join(",");if(!ids.has(s)){ids.set(s,keys.length);keys.push(a);}return ids.get(s);}
  const a=input.map(x=>intern(canon(x)));
  const layers=[new Set(a)],tables=[];
  function f(x,y){let d=sub(y,x);if(sign(d)<0)d=plus(d,K);assert(sign(d)>=0&&sign(sub(d,K))<0,"difference");let s=sign(d),c=sign(sub(plus(d,d),K));return canon(plus(x,[0,s===0?0:c<0?1:c>0?-1:0]));}
  for(let h=1;h<=4;h++){let prev=[...layers[h-1]],next=new Set(),T=new Map();for(let x of prev)for(let y of prev){let z=intern(f(keys[x],keys[y]));T.set(x*256+y,z);next.add(z);tableEntries++;}layers.push(next);tables.push(T);}
  assert(keys.length<256,"table code");
  return {a,keys,tables,layers:layers.map(s=>s.size)};
 }
 function evalSubset(a,size,lookup){
  let N=1<<a.length,F=Array(N),pop=new Uint8Array(N),v=new Float64Array(size);
  for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
  for(let i=0;i<a.length;i++)F[1<<i]=[a[i],1];
  for(let h=1;h<=4;h++)for(let mask=1;mask<N;mask++)if(pop[mask]===2**h){v.fill(0);let lo=mask&-mask;states++;for(let sub=(mask-1)&mask;sub;sub=(sub-1)&mask)if((sub&lo)&&pop[sub]===2**(h-1)){
   let A=F[sub],B=F[mask^sub];for(let i=0;i<A.length;i+=2)for(let j=0;j<B.length;j+=2){let x=A[i],y=B[j],c=A[i+1]*B[j+1];let xy=lookup(h,x,y),yx=lookup(h,y,x);assert(xy!==undefined&&yx!==undefined,"table coverage");v[xy]=v[xy]+c;v[yx]=v[yx]+c;products+=2;}
  }let r=[];for(let j=0;j<size;j++)if(v[j])r.push(j,v[j]);F[mask]=r;}
  return F[N-1];
 }

 let lines=[];const a=affine(),c=evalSubset(a.a,a.keys.length,(h,x,y)=>a.tables[h-1].get(x*256+y));
 let got=[],support=[],A=0,B=0,total=0;
 for(let i=0;i<c.length;i+=2){let [u,v]=a.keys[c[i]],x=c[i+1];assert(Number.isSafeInteger(x)&&x%8===0,"exact divisible column");got.push([u,v,x]);if(x%16)support.push([u,v,x%16]);A+=u*x;B+=v*x;total+=x;}
 support.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 assert(JSON.stringify(support)===JSON.stringify([[0,2,8],[0,6,8],[1,2,8],[1,4,8]]),"affine mod16 support");
 assert(total===20922789888000&&A===16908048357120&&B===73229764608000,"integer affine moment");
 assert(A%32===0&&B%32===0,"normalized moment mod4");
 lines.push("Exact affine column: "+JSON.stringify(got));
 lines.push(`K=2m, m>=24: modulo16 support ${JSON.stringify(support)}; layer sizes ${a.layers}; ${tableEntries} table entries; ${comparisons} affine comparisons; sum ${total}; moment ${A}*m+${B}`);
 function numeric(k,phases){const T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));return evalSubset(phases,k,(_,x,y)=>T[x][y]);}
 let count=0;let moments=[];
 for(let k of [...Array.from({length:12},(_,i)=>24+2*i),48,64,100]){let m=k/2,phases=input.map(([a,b])=>a*m+b);assert(new Set(phases).size===16&&phases.every(x=>x>=0&&x<k),"phase range");let v=numeric(k,phases),s=[],mu=0,mass=0;for(let i=0;i<v.length;i+=2){assert(Number.isSafeInteger(v[i+1])&&v[i+1]%8===0,"numeric exact divisibility");if(v[i+1]%16)s.push(v[i],v[i+1]%16);mu+=v[i]*v[i+1];mass+=v[i+1];}
 assert(mass===total&&s.join()===`2,8,6,8,${m+2},8,${m+4},8`,"numeric support "+k);assert(mu%32===0,"numeric normalized moment mod4 "+k);
 if(m>=24){let w=Array(k).fill(0);for(let [u,b,x] of got)w[u*m+b]+=x;assert(v.length===2*w.filter(Boolean).length&&v.every((x,i)=>i%2===0||x===w[v[i-1]]),"full affine replay");}
 count++;moments.push([k,mu/8]);}
 lines.push(`${count} exact numeric replays; normalized moments ${JSON.stringify(moments)}`);
 function gcd(a,b){while(b){let d=a;while(d&&d.toString(2).length>=b.toString(2).length)d^=b<<BigInt(d.toString(2).length-b.toString(2).length);a=b;b=d;}return a;}
 let ranks=0,finiteChecks=0;
 for(let k=24;k<=512;k+=2){let m=k/2,J=((1n<<BigInt(m))|1n)*3n,P=(1n<<2n)^(1n<<6n)^(1n<<BigInt(m+2))^(1n<<BigInt(m+4)),cycle=(1n<<BigInt(k))|1n;assert(gcd(gcd(cycle,J),P)===5n,"combined gcd");ranks++;}
 // For a cyclic 8G of order 2^N, N<=8, lambda odd and lambda^2=1;
 // if mu(z)/8 is divisible by 4 and H'_z(1) odd, the root
 // forces lambda=1 mod4 for N>=2. Its geometric sum has valuation v2(K).
 // Check the geometric sum claim for all N<=8 and even K<=512.
 for(let N=1;N<=8;N++){let q=2**N;for(let lambda=1;lambda<q;lambda+=2){if(lambda*lambda%q!==1||N>=2&&lambda%4!==1)continue;for(let k=24;k<=512;k+=2){let s=0,p=1;for(let i=0;i<k;i++){s=(s+p)%q;p=p*lambda%q;}assert((s===0)===(k%q===0),"geometric sum");finiteChecks++;}}}
 lines.push(`${ranks} combined cyclic-rank checks; ${finiteChecks} geometric-sum checks; ${states} subset states; ${products} integer products`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}


process.stdout.write(verify());
