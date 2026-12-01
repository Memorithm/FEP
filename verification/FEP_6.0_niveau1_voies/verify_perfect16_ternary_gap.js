/* FEP: close the ternary rank gap at order sixteen. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(x,p)=>(x%p+p)%p;
 const W=[
 [15,[1,1,3,3,4,4,5,5,6,6,9,9,10,10,11,11],[3,2,5,2,6,2,9,2,10,2,11,1,13,1]],
 [15,[1,1,2,2,6,6,9,9,11,11,12,12,13,13,14,14],[2,2,3,1,4,2,5,1,6,2,7,2,8,2,10,2,11,2,12,1,13,1]],
 [16,[3,3,5,5,7,7,8,8,9,9,12,12,13,13,14,14],[0,1,1,2,2,1,3,1,4,1,6,1,7,1,8,1,9,1,10,2,11,2,13,1,14,2,15,1]],
 [16,[0,0,2,2,3,3,4,4,7,7,9,9,12,12,15,15],[0,2,1,2,2,2,4,2,5,2,6,1,10,2,11,2,12,1,13,1,14,1]],
 [17,[0,0,1,1,3,3,5,5,10,10,12,12,13,13,15,15],[2,2,3,1,11,1,12,2]],
 [18,[0,0,1,1,6,6,7,7,13,13,14,14,15,15,17,17],[0,1,8,2,9,1,14,1,15,1]],
 [18,[1,1,2,2,3,3,4,4,7,7,11,11,14,14,15,15],[2,2,3,2,4,1,6,1,14,2,15,1]],
 [19,[1,1,2,2,4,4,9,9,10,10,11,11,13,13,14,14],[0,2,1,2,2,1,4,1,11,1,13,2]],
 [20,[2,2,4,4,5,5,6,6,9,9,15,15,17,17,18,18],[4,1,5,2,6,1,8,2,13,1,14,2,15,2,16,2,17,1,18,1]],
 [20,[0,0,4,4,7,7,8,8,9,9,11,11,15,15,18,18],[0,2,1,1,5,1,6,2,7,1,11,2,15,2,17,1,18,1,19,2]],
 [21,[2,2,6,6,10,10,12,12,13,13,17,17,19,19,20,20],[0,1,10,2,12,1,20,2]],
 [22,[6,6,7,7,8,9,13,13,16,16,18,18,20,20,21,21],[5,2,6,2,7,2,8,1,9,2,16,1,17,1,19,1]],
 [23,[1,1,6,6,8,8,10,10,18,18,19,19,20,20,22,22],[19,2,20,2,21,2]],
 [24,[1,1,5,5,10,10,12,12,13,13,14,14,17,17,21,21],[0,2,1,2,3,1,10,1,12,2,14,1,16,2,23,1]],
 [25,[2,2,5,5,10,10,13,13,15,15,16,16,17,17,19,19],[14,1,15,1,16,1]],
 [26,[0,0,10,10,11,11,12,12,14,14,15,15,17,17,25,25],[0,1,1,2,2,1,11,1,12,1,14,1,25,2]],
 [26,[0,0,6,6,7,7,11,11,19,19,21,21,22,22,24,24],[7,2,8,2,9,2,20,1,23,2]],
 [27,[2,4,4,5,5,7,9,9,11,14,20,20,21,21,22,23],[6,1,7,2,19,2,20,1]],
 [28,[4,4,5,5,15,15,16,16,17,18,18,20,20,22,22,27],[5,2,6,1,19,1,20,2]],
 [28,[6,6,7,7,11,11,12,12,14,14,20,20,23,23,26,26],[8,1,9,1,10,1,22,1,23,1,24,1]],
 [29,[2,4,4,5,5,7,9,9,11,14,21,21,22,22,23,24],[6,1,7,2,20,2,21,1]],
 [30,[2,4,4,5,5,7,9,9,11,14,22,22,23,23,24,25],[6,2,7,1,21,2,23,1]]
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
  for(let s=(mask-1)&mask;s;s=(s-1)&mask)if((s&lo)&&pop[s]===n/2){let A=F[s],B=F[mask^s];for(let i=0;i<A.length;i+=2)for(let j=0;j<B.length;j+=2){let x=A[i],y=B[j],c=A[i+1]*B[j+1];v[T[x][y]]+=c;v[T[y][x]]+=c;products+=2;}}
  let w=[];for(let i=0;i<k;i++)if(v[i]%3)w.push(i,v[i]%3);F[mask]=w;
 }return F[N-1];
 }
 function gcd(a,b){const trim=x=>{while(x.length&&!x.at(-1))x.pop();return x};a=trim(a.map(x=>mod(x,3)));b=trim(b.map(x=>mod(x,3)));while(b.length){let c=b.at(-1);while(a.length>=b.length){let d=a.length-b.length,h=a.at(-1)*c;for(let i=0;i<b.length;i++)a[d+i]=mod(a[d+i]-h*b[i],3);trim(a);}let t=a;a=b;b=t;}if(a.length)a=a.map(v=>v*a.at(-1)%3);return a;}
 let lines=[];
 for(let k=15;k<=30;k++){
 let g=Array(k+1).fill(0);g[0]=2;g[k]=1;
 for(let [kk,a,w] of W.filter(t=>t[0]===k)){assert(a.length===16&&a.every(x=>x>=0&&x<k),"input");let c=col(a,k);assert(c.join()===w.join(),"independent column K="+k);let p=Array(k).fill(0);for(let i=0;i<c.length;i+=2)p[c[i]]=c[i+1];assert(p.reduce((s,x)=>s+x,0)%3===0,"mass");if(k%3===0)assert(p.reduce((s,x,i)=>s+i*x,0)%3===0,"moment");g=gcd(g,p);lines.push(`K=${kk} inputs=${a.join(",")} column=${c.join(",")}`);}
 assert(g.join()===(k%3===0?"1,1,1":"2,1"),"maximal rank");lines.push(`K=${k}: gcd=${g.join(",")}, rank=${k-g.length+1}`);
 }
 lines.push(`${W.length} independent labelled-subset replays; ${states} states; ${products} modular product contributions; 16 exact cyclic ranks`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
