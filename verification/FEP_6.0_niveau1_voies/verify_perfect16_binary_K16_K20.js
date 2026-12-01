/* FEP: exact binary Smith witnesses at K=16 and K=20. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(x,k)=>(x%k+k)%k;
 const witnesses=[
 [16,[0,1,2,4,5,6,6,7,8,8,8,9,11,12,14,15],[414,127,35,484,460,110,332,260,446,187,77,162,8,462,136,396]],
 [16,[0,3,3,4,5,6,7,7,8,9,9,9,11,12,14,15],[90,488,322,242,470,22,118,54,480,388,230,26,470,420,172,104]],
 [16,[0,0,0,3,6,7,7,7,8,9,10,11,12,14,14,15],[224,326,166,328,348,24,298,450,68,304,230,34,500,64,50,170]],
 [20,[0,1,2,3,5,6,6,9,10,13,13,13,14,16,18,19],[99,1,34,436,470,126,34,372,140,428,499,243,6,396,272,82,62,500,16,392]],
 [20,[0,2,2,2,4,5,5,7,8,9,12,14,14,15,18,18],[248,152,412,64,304,288,28,332,184,308,456,240,300,296,56,448,260,308,8,428]],
 [20,[1,1,1,2,3,5,5,6,8,11,12,14,15,16,17,18],[314,278,322,260,458,54,42,256,2,158,226,430,336,158,322,4,44,320,498,126]]
 ];
 let states=0,products=0;
 function col(a,k){
 const N=1<<a.length,F=Array(N),pop=new Uint8Array(N);
 const T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));
 for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
 for(let i=0;i<a.length;i++)F[1<<i]=[a[i],1];
 let v=new Uint32Array(k);
 for(let n=2;n<=a.length;n*=2)for(let mask=1;mask<N;mask++)if(pop[mask]===n){
  v.fill(0);let lo=mask&-mask;states++;
  for(let s=(mask-1)&mask;s;s=(s-1)&mask)if((s&lo)&&pop[s]===n/2){let A=F[s],B=F[mask^s];for(let i=0;i<A.length;i+=2)for(let j=0;j<B.length;j+=2){let x=A[i],y=B[j],c=A[i+1]*B[j+1];v[T[x][y]]=(v[T[x][y]]+c)&2047;v[T[y][x]]=(v[T[y][x]]+c)&2047;products+=2;}}
  let w=[];for(let i=0;i<k;i++)if(v[i])w.push(i,v[i]);F[mask]=w;
 }let w=Array(k).fill(0);for(let i=0;i<F[N-1].length;i+=2){let [x,c]=F[N-1].slice(i,i+2);assert(c%4===0,"div4");w[x]=c/4;}return w;
 }
 const val=x=>x===0?9:31-Math.clz32(x&-x);
 // Exact Smith reduction over Z/512: a unit times the least-valuation
 // pivot, followed by elementary row and column additions.
 function smith(M,n){
  M=M.map(v=>v.slice());let out=[];
  for(let h=0;h<n;h++){
   let best=9,i0=-1,j0=-1;
   for(let i=h;i<M.length;i++)for(let j=h;j<n;j++){let v=val(M[i][j]);if(v<best){best=v;i0=i;j0=j;}}
   if(best===9){while(out.length<n)out.push(9);break;}
   [M[h],M[i0]]=[M[i0],M[h]];
   for(let i=0;i<M.length;i++)[M[i][h],M[i][j0]]=[M[i][j0],M[i][h]];
   let d=2**best,u=M[h][h]/d,inv=1;while((inv*u&511)!==1)inv+=2;
   for(let j=h;j<n;j++)M[h][j]=M[h][j]*inv&511;
   assert(M[h][h]===d,"pivot normalization");
   for(let i=h+1;i<M.length;i++){assert(M[i][h]%d===0,"row multiple");let c=M[i][h]/d;for(let j=h;j<n;j++)M[i][j]=(M[i][j]-c*M[h][j])&511;}
   for(let j=h+1;j<n;j++){assert(M[h][j]%d===0,"column multiple");let c=M[h][j]/d;for(let i=h;i<M.length;i++)M[i][j]=(M[i][j]-c*M[i][h])&511;}
   out.push(best);
  }return out;
 }
 let lines=[];
 for(let k of [16,20]){
  const m=k/2,n=k-1,a=Math.min(11,val(k)+2),M=[];
  for(let [kk,input,w] of witnesses.filter(t=>t[0]===k)){
   let v=col(input,k);assert(v.join()===w.join(),"independent modulo 2048 column");
   assert(v.reduce((s,x)=>s+x,0)%512===0,"mass");
   assert(v.every((x,i)=>x%2===v[(i+m)%k]%2),"antipodal");
   assert(v.slice(0,m).reduce((s,x)=>s+x,0)%2===0,"half mass");
   assert(v.reduce((s,x,i)=>s+i*x,0)%2**(a-2)===0,"enhanced moment");
   for(let r=0;r<k;r++)M.push(Array.from({length:n},(_,i)=>v[mod(i+1-r,k)]));
   lines.push(`K=${k}; inputs=${input.join(",")}; B/4 mod512=${v.join(",")}`);
  }
  let vals=smith(M,n),target=[...Array(m-1).fill(0),...Array(m-1).fill(1),a-2];
  assert(vals.join()===target.join(),"normalized Smith");
  const exponent=vals.reduce((s,x)=>s+x,0);
  assert(exponent===m-1+a-2,"index");
  lines.push(`K=${k}; ${M.length} rotated rows; normalized valuations=${vals.join(",")}; normalized index=2^${exponent}`);
 }
 lines.push(`6 independent labelled-subset replays; ${states} states; ${products} modular product contributions; 2 exact primary Smith reductions`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
