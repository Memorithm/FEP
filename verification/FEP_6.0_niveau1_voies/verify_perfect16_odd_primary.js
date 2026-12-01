/* FEP: odd-primary classification of the perfect tree at order sixteen. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const fac=[1];for(let i=1;i<=16;i++)fac[i]=fac[i-1]*i;
 const bin=Array.from({length:17},(_,n)=>Array.from({length:n+1},(_,j)=>Math.round(fac[n]/fac[j]/fac[n-j])));
 const inputs=[Array.from({length:16},(_,i)=>i>>1),Array.from({length:16},(_,i)=>i>>2),[0,1,2,3,4,5,6,7,4,4,5,5,6,6,7,7]];
 const expected=[[[1,840606720],[2,1361149181184],[3,9099405156096],[4,9099405156096],[5,1361149181184],[6,840606720]],[[0,39868194816],[1,10421526749184],[2,10421526749184],[3,39868194816]],[[2,542985120],[3,1189532871648],[4,8746718331168],[5,10319977715328],[6,666017883648],[7,101088]]];
 let products=0,states=0,signs=0;
 // Mixed radix multiset recursion, using ordered splits throughout.
 function column(a,f,q=0){
  const vals=[...new Set(a)].sort(),cnt=vals.map(x=>a.filter(y=>x===y).length),base=[];let size=1;
  for(let c of cnt){base.push(size);size*=c+1}
  const memo=new Map();
  function calc(code,n){if(memo.has(code))return memo.get(code);states++;let m=cnt.map((c,i)=>Math.floor(code/base[i])%(c+1));if(n===1){let v=new Map([[vals[m.indexOf(1)],1]]);memo.set(code,v);return v;}
   let v=new Map(),suffix=Array(m.length+1).fill(0);for(let i=m.length-1;i>=0;i--)suffix[i]=suffix[i+1]+m[i];
   function split(i,left,lcode,w){if(i===m.length){if(left)return;let A=calc(lcode,n/2),B=calc(code-lcode,n/2);for(let [x,c] of A)for(let [y,d] of B){let z=f(x,y),u=(v.get(z)||0)+w*c*d;products++;assert(Number.isSafeInteger(u),"integer precision");v.set(z,q?u%q:u);}return;}
    for(let j=Math.max(0,left-suffix[i+1]);j<=Math.min(left,m[i]);j++){let z=w*bin[m[i]][j];if(q)z%=q;if(z)split(i+1,left-j,lcode+j*base[i],z);}}
   split(0,n/2,0,1);if(q)for(let [x,c] of v)if(!c)v.delete(x);
   assert([...v.values()].reduce((s,x)=>s+x,0)%(q||Number.MAX_SAFE_INTEGER)===fac[n]%(q||Number.MAX_SAFE_INTEGER)||q!==0&&mod([...v.values()].reduce((s,x)=>s+x,0),q)===fac[n]%q,"mass");
   memo.set(code,v);return v;
  }return calc(size-1,a.length);
 }
 function fK(k){return (x,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}}
 function same(v,w){return v.size===w.size&&[...v].every(([x,c])=>w.get(x)===c);}
 function pgcd(a,b,p){const trim=x=>{while(x.length&&!x.at(-1))x.pop();return x};a=trim(a.map(x=>mod(x,p)));b=trim(b.map(x=>mod(x,p)));while(b.length){let c=1;while(c*b.at(-1)%p!==1)c++;while(a.length>=b.length){let d=a.length-b.length,h=a.at(-1)*c;for(let i=0;i<b.length;i++)a[d+i]=mod(a[d+i]-h*b[i],p);trim(a);}let t=a;a=b;b=t;}if(a.length){let c=1;while(c*a.at(-1)%p!==1)c++;a=a.map(v=>v*c%p)}return a;}
 let lines=[];
 for(let i=0;i<3;i++){let c=column(inputs[i],(x,y)=>x+Math.sign(y-x));assert(same(c,new Map(expected[i])),"line column");lines.push(`local ${i+1}: ${JSON.stringify(expected[i])}`);}
 for(let p of [5,7,11,13]){
  let g=[];for(let c of expected){let v=Array(c.at(-1)[0]-c[0][0]+1).fill(0);for(let [i,x] of c)v[i-c[0][0]]=x;g=pgcd(g,v,p);}
  assert(g.join()===[1,p-2,1].join(),"local gcd");lines.push(`p=${p}: gcd=${g}`);
 }
 const A=[...([2,4,4,5,5,7,9,9,11,14].map(x=>`0,${x}`)),...([7,7,8,8,9,10].map(x=>`1,${x}`))];
 const aw=[new Map([["0,6",2],["0,7",1],["1,6",2],["1,8",1]]),new Map([["0,6",1],["0,7",2],["1,6",2],["1,7",1]])];
 function affine(e){let K=[2,e],plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  function sign(a){signs++;let s=Math.sign(32*a[0]+a[1]);assert(a[0]===0||s===Math.sign(a[0]),`ambiguous affine ${a}`);return s;}
  return (a,b)=>{a=a.split(",").map(Number);b=b.split(",").map(Number);let d=sub(b,a);if(sign(d)<0)d=plus(d,K);assert(sign(d)>=0&&sign(sub(d,K))<0,"difference bounds");let cmp=sign(sub(plus(d,d),K));let z=plus(a,[0,sign(d)===0?0:cmp<0?1:cmp>0?-1:0]);if(sign(z)<0)z=plus(z,K);else if(sign(sub(z,K))>=0)z=sub(z,K);assert(sign(z)>=0&&sign(sub(z,K))<0,"bounds");return z.join(",");};
 }
 for(let e of [0,1]){let c=column(A,affine(e),3);assert(same(c,aw[e]),"affine result");lines.push(`p=3 affine K=2m+${e}, m>=32: ${JSON.stringify([...c])}`);}
 // Independent labelled subset recursion. At most 16 labels; each unordered
 // bipartition visited once, with both root orders. Exact modular arithmetic.
 let subsetProducts=0,subsetStates=0;
 function independent(a,k,p){
  const N=1<<a.length,counts=new Uint8Array(N),F=Array(N),f=fK(k);
  for(let m=1;m<N;m++)counts[m]=counts[m>>1]+(m&1);
  for(let i=0;i<a.length;i++)F[1<<i]=new Map([[a[i],1]]);
  for(let n=2;n<=a.length;n*=2)for(let m=1;m<N;m++)if(counts[m]===n){
   let v=new Map(),lo=m&-m;subsetStates++;
   for(let s=(m-1)&m;s;s=(s-1)&m)if((s&lo)&&counts[s]===n/2){
    for(let [x,c] of F[s])for(let [y,d] of F[m^s]){for(let z of [f(x,y),f(y,x)]){v.set(z,((v.get(z)||0)+c*d)%p);subsetProducts++;}}
   }for(let [x,c] of v)if(!c)v.delete(x);F[m]=v;
  }return F[N-1];
 }
 let direct=0,rankChecks=0,small=0;
 // independent checks of the local witnesses on a cyclic module, modulo each p
 for(let p of [5,7,11,13])for(let i=0;i<3;i++){
  const c=independent(inputs[i],17,p),w=new Map(expected[i].map(([x,c])=>[x,c%p]).filter(([x,c])=>c));
  assert(same(c,w),"independent local witness");direct++;
 }
 for(let k of [31,32,63,64,65,66,100,101]){
  let m=k>>1,a=A.map(s=>{let [u,v]=s.split(",").map(Number);return u*m+v;}),e=k%2,c=independent(a,k,3),w=new Map([...aw[e]].map(([s,c])=>{let [u,v]=s.split(",").map(Number);return[u*m+v,c]}));
  assert(same(c,w),"independent affine replay");direct++;
 }
 // finite domain between K=31 and 63 covered with exact multiset recursion.
 for(let k=31;k<=63;k++){
  let m=k>>1,e=k%2,a=A.map(s=>{let [u,v]=s.split(",").map(Number);return u*m+v;});let c=column(a,fK(k),3),w=new Map([...aw[e]].map(([s,c])=>{let [u,v]=s.split(",").map(Number);return[u*m+v,c]}));assert(same(c,w),"finite interval");small++;
 }
 for(let k=31;k<=128;k++){
  for(let p of [3,5,7,11,13]){
   let z=Array(k+1).fill(0);z[0]=p-1;z[k]=1;
   let g=z;
   if(p===3){for(let [s,c] of aw[k%2]){}let v=Array(k).fill(0);for(let [s,c] of aw[k%2]){let [u,b]=s.split(",").map(Number);v[u*(k>>1)+b]=c;}g=pgcd(g,v,p);}
   else for(let c of expected){let v=Array(k).fill(0);for(let [x,y] of c)v[x]=y;g=pgcd(g,v,p);}
   assert(g.length-1===1+ +(k%p===0),`cyclic gcd K=${k} p=${p}`);rankChecks++;
  }
 }
 lines.push(`${states} multiset states; ${products} weighted products; ${signs} certified affine comparisons; ${small} finite modules K=31..63`);
 lines.push(`${direct} independent labelled-subset replays; ${subsetStates} subset states; ${subsetProducts} modular product contributions; ${rankChecks} cyclic gcd checks`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
