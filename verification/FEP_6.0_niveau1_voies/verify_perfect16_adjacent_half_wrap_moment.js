/* FEP: exact moment and half-wrap relation of adjacent witness. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const input=[[0,0],[0,1],[0,1],[0,1],[0,8],[1,-2],[1,-2],[1,-2],[1,0],[1,1],[1,2],[1,3],[1,4],[2,-3],[2,-2],[2,-1]];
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
 for(let i=0;i<c.length;i+=2){let [u,v]=a.keys[c[i]],x=c[i+1];assert(Number.isSafeInteger(x)&&x%4===0,"exact divisible column");got.push([u,v,x]);if(x%8)support.push([u,v,x%8]);A+=u*x;B+=v*x;total+=x;}
 support.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 assert(JSON.stringify(support)===JSON.stringify([[0,0,4],[0,1,4],[1,0,4],[1,1,4]]),"affine mod8 support");
 assert(total===20922789888000&&A===20074431336192&&B===11769069312000,"integer affine moment");
 assert(A%16===0&&B%16===0,"normalized moment mod4");
 lines.push("Exact adjacent affine column: "+JSON.stringify(got));
 lines.push(`K=2m, m>=24: modulo8 support ${JSON.stringify(support)}; layer sizes ${a.layers}; ${tableEntries} table entries; ${comparisons} affine comparisons; sum ${total}; moment ${A}*m+${B}`);
 function numeric(k,phases){const T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));return evalSubset(phases,k,(_,x,y)=>T[x][y]);}
 let count=0;let moments=[];
 for(let k of [...Array.from({length:12},(_,i)=>24+2*i),48,64,100]){let m=k/2,phases=input.map(([a,b])=>a*m+b);assert(phases.length===16&&phases.every(x=>x>=0&&x<k),"phase range");let v=numeric(k,phases),s=[],mu=0,mass=0,w=Array(k).fill(0);for(let i=0;i<v.length;i+=2){assert(Number.isSafeInteger(v[i+1])&&v[i+1]%4===0,"numeric exact divisibility");if(v[i+1]%8)s.push(v[i],v[i+1]%8);mu+=v[i]*v[i+1];mass+=v[i+1];w[v[i]]=v[i+1]/4;}
 assert(mass===total&&s.join()===`0,4,1,4,${m},4,${m+1},4`,"numeric support "+k+" "+s);assert(mu%16===0,"numeric normalized moment mod4 "+k);
 if(m>=24){let u=Array(k).fill(0);for(let [aa,b,x] of got)u[aa*m+b]+=x;assert(v.length===2*u.filter(Boolean).length&&v.every((x,i)=>i%2===0||x===u[v[i-1]]),"full affine replay");}
 w[0]-=total/4;
 let y=Array(k).fill(0);for(let j=0;j<m;j++)for(let i=0;i<k;i++)y[(i+j)%k]+=w[i];
 assert(y.every(x=>x%2===0)&&y.reduce((a,b)=>a+b,0)===0,"even rotation sum");
 let muy=y.reduce((s,x,i)=>s+i*(x/2),0);
 assert(mod(muy,k)===m,"half-wrap moment");
 count++;moments.push([k,mu/4,mod(muy,k)]);}
 lines.push(`${count} exact numeric replays; [K, normalized moment, half-wrap moment mod K] ${JSON.stringify(moments)}`);
 lines.push(`${states} subset states; ${products} integer products`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}


process.stdout.write(verify());
