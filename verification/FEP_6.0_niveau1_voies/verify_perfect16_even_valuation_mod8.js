/* FEP: exact valuation at order 16 on even cycles K>=24. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const input=[[0,0],[0,2],[0,4],[1,-5],[1,-4],[1,-3],[1,-1],[1,0],[1,1],[1,2],[1,5],[1,6],[2,-4],[2,-3],[2,-2],[2,-1]];
 let states=0,products=0,comparisons=0,tableEntries=0;
 function affine(){
  const m0=24,K=[2,0],plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  function sign(a){comparisons++;let s=Math.sign(m0*a[0]+a[1]);assert(a[0]===0||s===Math.sign(a[0]),`ambiguous affine ${a}`);return s;}
  function canon(a){if(sign(a)<0)a=plus(a,K);if(sign(sub(a,K))>=0)a=sub(a,K);assert(sign(a)>=0&&sign(sub(a,K))<0,"canonical");return a;}
  const keys=[],ids=new Map();
  function intern(a){let s=a.join(",");if(!ids.has(s)){ids.set(s,keys.length);keys.push(a);}return ids.get(s);}
  const a=input.map(x=>intern(canon(x)));assert(new Set(a).size===16,"distinct phases");
  const layers=[new Set(a)],tables=[];
  function f(x,y){let d=sub(y,x);if(sign(d)<0)d=plus(d,K);assert(sign(d)>=0&&sign(sub(d,K))<0,"difference");let s=sign(d),c=sign(sub(plus(d,d),K));return canon(plus(x,[0,s===0?0:c<0?1:c>0?-1:0]));}
  for(let h=1;h<=4;h++){let prev=[...layers[h-1]],next=new Set(),T=new Map();for(let x of prev)for(let y of prev){let z=intern(f(keys[x],keys[y]));T.set(x*256+y,z);next.add(z);tableEntries++;}layers.push(next);tables.push(T);}
  assert(keys.length<256,"table code");
  return {a,keys,tables,layers:layers.map(s=>s.size)};
 }
 function evalSubset(a,size,lookup){
  let N=1<<a.length,F=Array(N),pop=new Uint8Array(N),v=new Uint8Array(size);
  for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
  for(let i=0;i<a.length;i++)F[1<<i]=[a[i],1];
  for(let h=1;h<=4;h++)for(let mask=1;mask<N;mask++)if(pop[mask]===2**h){v.fill(0);let lo=mask&-mask;states++;for(let sub=(mask-1)&mask;sub;sub=(sub-1)&mask)if((sub&lo)&&pop[sub]===2**(h-1)){
   let A=F[sub],B=F[mask^sub];for(let i=0;i<A.length;i+=2)for(let j=0;j<B.length;j+=2){let x=A[i],y=B[j],c=A[i+1]*B[j+1];let xy=lookup(h,x,y),yx=lookup(h,y,x);assert(xy!==undefined&&yx!==undefined,"table coverage");v[xy]=(v[xy]+c)&7;v[yx]=(v[yx]+c)&7;products+=2;}
  }let r=[];for(let j=0;j<size;j++)if(v[j])r.push(j,v[j]);F[mask]=r;}
  return F[N-1];
 }
 let lines=[];const a=affine(),c=evalSubset(a.a,a.keys.length,(h,x,y)=>a.tables[h-1].get(x*256+y));
 let got=[];for(let i=0;i<c.length;i+=2)got.push([a.keys[c[i]].join(","),c[i+1]]);got.sort((a,b)=>a[0].localeCompare(b[0]));
 assert(JSON.stringify(got)===JSON.stringify([["1,-1",4],["1,-3",4],["2,-1",4],["2,-3",4]]),"universal support "+JSON.stringify(got));
 lines.push(`K=2m, m>=24: affine support ${JSON.stringify(got)}; layer sizes ${a.layers}; ${tableEntries} phase-table entries; ${comparisons} exact affine comparisons`);
 function numeric(k,phases){const T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));return evalSubset(phases,k,(_,x,y)=>T[x][y]);}
 let count=0;
 for(let k of [...Array.from({length:11},(_,i)=>26+2*i),48,64,100,102]){let m=k/2,phases=input.map(([a,b])=>a*m+b);assert(new Set(phases).size===16&&phases.every(x=>x>=0&&x<k),"phase range");let v=numeric(k,phases);assert(v.join()===`${m-3},4,${m-1},4,${k-3},4,${k-1},4`,"finite support "+k);count++;}
 assert(numeric(24,[1,2,3,4,5,6,7,9,10,13,15,17,18,19,20,23]).join()==="4,4,6,4,16,4,18,4","K=24 extra witness");
 lines.push(`${count} numerical family replays (K=26..48,64,100,102); extra witness K=24`);
 function gcd(a,b){while(b){let d=a;while(d&&d.toString(2).length>=b.toString(2).length)d^=b<<BigInt(d.toString(2).length-b.toString(2).length);a=b;b=d;}return a;}
 let ranks=0;for(let k=26;k<=256;k+=2){let m=k/2,p=(1n<<BigInt(m+2))^(1n<<BigInt(m))^5n,g=gcd((1n<<BigInt(k))|1n,p);assert(k-(g.toString(2).length-1)===m-(m%2?1:2),"witness rank");ranks++;}
 lines.push(`${ranks} polynomial rank checks; ${states} labelled-subset states; ${products} modular product contributions`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
