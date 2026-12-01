/* FEP: complete octary Smith factors K>=15, certified affine antipodal columns. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const fixed=[[0,2,6,7,9,10,11,14],[0,4,5,6,10,11,14,15],[0,3,4,5,6,13,14,15],[1,6,8,9,10,11,12,16],[0,1,3,7,8,12,16,18],[0,3,4,6,11,12,13,18],[1,2,3,4,6,11,15,20],[1,4,5,6,7,12,14,17],[1,8,9,11,12,13,16,21]];
 const families=[[[0,1],[0,3],[1,-6],[1,0],[1,2],[1,3],[1,4],[2,-5]],[[0,2],[0,6],[1,-1],[1,0],[1,1],[1,2],[2,-3],[2,-1]]];
 // affine a*m+b, m>=24. For odd K=2m+1, the last two inputs are K-4,K-2.
 const expected=[
 [[0,0,2550],[0,1,662],[0,2,2612],[0,3,952],[0,4,1560],[0,5,280],[0,6,504],[1,-9,144],[1,-7,1392],[1,-5,2544],[1,-3,1104],[1,-1,1512],[1,0,182],[1,1,4555],[1,2,2850],[1,3,6609],[1,4,2052],[1,5,1992],[1,6,120],[1,7,144],[2,-8,960],[2,-6,2544],[2,-4,1392],[2,-2,1104]],
 [[0,0,2],[0,1,875],[0,3,2820],[0,4,96],[0,5,3120],[0,7,2592],[0,9,576],[1,-3,88],[1,-2,948],[1,-1,2458],[1,0,6586],[1,1,6586],[1,2,2462],[1,3,948],[1,4,84],[2,-6,576],[2,-4,3648],[2,-3,672],[2,-2,4160],[2,-1,96],[2,0,927]]
 ];
 const pop=Array.from({length:256},(_,i)=>i.toString(2).replaceAll("0","").length);
 let signs=0,symProducts=0;
 function add(x,y){return [x[0]+y[0],x[1]+y[1]]}
 function sub(x,y){return [x[0]-y[0],x[1]-y[1]]}
 function sign(x){signs++;let s=Math.sign(24*x[0]+x[1]);assert(x[0]===0||s===Math.sign(x[0]),`ambiguous affine comparison ${x}`);return s;}
 function symF(a,b,e){let k=[2,e],d=sub(b,a);if(sign(d)<0)d=add(d,k);assert(sign(d)>=0&&sign(sub(d,k))<0,"difference bounds");let cmp=sign(sub(add(d,d),k));let y=add(a,[0,sign(d)===0?0:cmp<0?1:cmp>0?-1:0]);if(sign(y)<0)y=add(y,k);else if(sign(sub(y,k))>=0)y=sub(y,k);assert(sign(y)>=0&&sign(sub(y,k))<0,"phase bounds");return y;}
 function symColumn(a,e){const F=Array(256);for(let i=0;i<8;i++){assert(sign(a[i])>=0&&sign(sub(a[i],[2,e]))<0,"input bounds");F[1<<i]=new Map([[a[i].join(","),1]]);}
  for(let s of [2,4,8])for(let mask=1;mask<256;mask++)if(pop[mask]===s){
   let v=new Map();
   // ordered partitions into equally sized labelled subsets
   for(let left=(mask-1)&mask;left;left=(left-1)&mask)if(pop[left]===s/2){
    for(let [xs,c] of F[left])for(let [ys,d] of F[mask^left]){
     let x=xs.split(",").map(Number),y=ys.split(",").map(Number),key=symF(x,y,e).join(",");symProducts++;
     v.set(key,(v.get(key)||0)+c*d);
    }
   }F[mask]=v;assert([...v.values()].reduce((a,b)=>a+b,0)===(s===2?2:s===4?24:40320),"subset mass");
  }return F[255];
 }
 const lines=[];
 for(let e of [0,1]){
  const got=symColumn(families[e],e),want=new Map(expected[e].map(([a,b,c])=>[`${a},${b}`,c]));
  assert(got.size===want.size&&[...got].every(([x,c])=>want.get(x)===c),`affine column e=${e} ${JSON.stringify([...got])}`);
  let odd=[...got].filter(([_,c])=>c%2).map(([x])=>x);
  assert(odd.length===2&&odd.includes(e?"0,1":"1,1")&&odd.includes(e?"2,0":"1,3"),"affine parity");
  if(e===0)for(let parity of [0,1])assert(expected[e].reduce((s,[a,b,c])=>s+(mod(a*parity+b,2)?c:0),0)%4===2,"affine odd mass");
  lines.push(`K=2m+${e}, m>=24: certified column ${JSON.stringify(expected[e])}`);
 }
 const P=[];function perms(a,b=[]){if(!a.length)P.push(b);else a.forEach((v,i)=>perms(a.filter((_,j)=>i!==j),[...b,v]));}perms([0,1,2,3,4,5,6,7]);
 function direct(a,k){const v=Array(k).fill(0),T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{const d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));for(const p of P){const b=p.map(i=>a[i]);v[T[T[T[b[0]][b[1]]][T[b[2]][b[3]]]][T[T[b[4]][b[5]]][T[b[6]][b[7]]]]]++;}return v;}
 const local=[[0,0,5234,14926,14926,5234,0,0],[32,20128,20128,32,0,0,0,0],[0,1848,16658,16580,5234,0,0,0]];
 function valuations(A,a){const q=2**a,M=A.map(r=>r.map(x=>mod(x,q))),n=M.length,m=M[0].length;function vp(x){if(!x)return a;let v=0;while(x%2===0){x/=2;v++;}return v;}
  let out=[];for(let h=0;h<n;h++){let best=a,i0=-1,j0=-1;for(let i=h;i<n&&best>0;i++)for(let j=h;j<m;j++){let v=vp(M[i][j]);if(v<best){best=v;i0=i;j0=j;if(!v)break;}}if(best===a){while(out.length<n)out.push(a);break;}[M[h],M[i0]]=[M[i0],M[h]];for(let i=0;i<n;i++)[M[i][h],M[i][j0]]=[M[i][j0],M[i][h]];let d=2**best,u=M[h][h]/d,inv=1;while(mod(inv*u,q)!==1)inv++;for(let j=h;j<m;j++)M[h][j]=mod(M[h][j]*inv,q);for(let i=h+1;i<n;i++){assert(M[i][h]%d===0,"pivot valuation");let c=M[i][h]/d;for(let j=h;j<m;j++)M[i][j]=mod(M[i][j]-c*M[h][j],q);}out.push(best);}return out;
 }
 let numeric=0,smith=0,carry=0;
 for(const k of [...Array.from({length:50},(_,i)=>i+15),100,101,127,128,255,256]){
  const m=Math.floor(k/2),e=k%2,a=k<24?fixed[k-15]:families[e].map(([u,v])=>u*m+v);
  assert(new Set(a).size===8&&a.every(x=>x>=0&&x<k),"distinct inputs");
  const v=direct(a,k);numeric++;assert(v.reduce((s,x)=>s+x,0)===40320,"column mass");
  const odd=v.map((x,i)=>x%2?i:-1).filter(x=>x>=0);
  assert(odd.length===2&&[2,k-2].includes(odd[1]-odd[0]),`contrast K=${k} ${odd}`);
  const om=v.reduce((s,x,i)=>s+(i%2?x:0),0);
  if(m>=24){let w=Array(k).fill(0);for(let [a,b,c] of expected[e])w[a*m+b]+=c;assert(v.every((x,i)=>x===w[i]),"affine replay");}
  if(!e){
   assert(om%4===2,`odd mass K=${k}`);
   // sum all even rotations then subtract the augmentation at phase zero
   let y=Array.from({length:k},(_,i)=>i%2?om:40320-om);y[0]-=40320*m;
   assert(y.every(x=>x%2===0)&&y.reduce((s,x)=>s+x,0)===0,"even rotation sum");
   let q=gcd(2*k,16),moment=mod(y.reduce((s,x,i)=>s+i*x,0),q);
   assert(moment===mod(k,q),`carry K=${k}`);carry++;
  }
  if(k<=64){
   let cols=[];for(let w of [...local,v])for(let s=0;s<k;s++){let c=Array(k).fill(0);for(let i=0;i<w.length;i++)c[(i+s)%k]+=w[i];c[0]-=40320;cols.push(c.slice(1));}
   let A=cols[0].map((_,i)=>cols.map(c=>c[i])),want=Array(k-1).fill(0),d=gcd(k,16);want[k-2]=Math.log2(d);
   assert(valuations(A,4).join()===want.join(),`Smith K=${k}`);smith++;
  }
  lines.push(`K=${k}: input ${a.join(",")}; binary support ${odd.join(",")}; odd-phase mass mod 4=${om%4}; gcd(K,5040)=${gcd(k,5040)}`);
 }
 lines.push(`2 universal affine certificates for m>=24; ${signs} certified comparisons; ${symProducts} symbolic weighted products`);
 lines.push(`${numeric} direct columns, ${numeric*40320} labelled permutation evaluations; ${carry} even rotation-sum tests; ${smith} Smith reductions modulo 16 on four witness families`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
