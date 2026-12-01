/* FEP: balanced quaternary Smith factors and perfect-tree moment. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const f=(a,b,k)=>{let d=mod(b-a,k);return mod(a+ +(d>0&&2*d<k)- +(2*d>k),k)};
 function perms(a){if(a.length===0)return [[]];return a.flatMap((v,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(r=>[v,...r]));}
 const P=perms([0,1,2,3]), T=[[0,1],[2,3]];
 function ev(t,a,k){return Array.isArray(t)?f(ev(t[0],a,k),ev(t[1],a,k),k):a[t];}
 function column(a,k,t=T){let v=Array(k).fill(0);for(const p of P)v[ev(t,p.map(i=>a[i]),k)]++;return v;}
 function ranker(k,p){const rows=Array(k).fill(null);let n=0;return{add(v){if(n===k-1)return;v=v.map(x=>mod(x,p));for(let i=0;i<k;i++){let c=v[i];if(!c)continue;if(rows[i]){for(let j=i;j<k;j++)v[j]=mod(v[j]-c*rows[i][j],p);}else{let c1=1;while(c*c1%p!==1)c1++;for(let j=i;j<k;j++)v[j]=mod(v[j]*c1,p);rows[i]=v;n++;break;}}},rank(){return n;}}}
 let columns=0,ranks=0,moments=0,local=0,lines=[];
 for(let k=4;k<=40;k++){
  const R=[ranker(k,2),ranker(k,3)];
  // Each multiset has a rotation with an entry equal to zero; then use all translates.
  for(let b=0;b<k;b++)for(let c=b;c<k;c++)for(let d=c;d<k;d++){
   const a=[0,b,c,d],v=column(a,k);
   assert(v.reduce((s,x)=>s+x,0)===24,"augmentation");
   assert(mod(v.reduce((s,x,i)=>s+x*i,0)-6*(b+c+d),k)===0,"moment");moments++;columns++;
   for(let p=0;p<2;p++){const upper=k>=9?k-1- +(k%(p+2)===0):k-1;if(R[p].rank()===upper)continue;for(let s=0;s<k;s++)R[p].add(v.slice(k-s).concat(v.slice(0,k-s)));}
  }
  const want=k===4?[0,0]:k===5?[4,4]:k===6?[0,4]:k===7?[6,6]:k===8?[5,7]:[k-1- +(k%2===0),k-1- +(k%3===0)];
  assert(R.every((r,i)=>r.rank()===want[i]),`ranks K=${k} got ${R.map(r=>r.rank())}`);
  ranks+=2;
  if(k>=9){const v=column([0,1,2,4],k);assert(v.every((x,i)=>x===(i===1?7:i===2?16:i===3?1:0)),"local witness");local++;}
  let f2=k-1-want[0],f3=k-1-want[1],sf=Array.from({length:k-1},(_,i)=>(i>=k-1-f2?2:1)*(i>=k-1-f3?3:1));sf.push(24);
  lines.push(`K=${k}: ranks F2/F3=${want.join("/")}; Smith=${sf.join(",")}`);
 }
 function perfect(n,start=0){return n===1?start:[perfect(n/2,start),perfect(n/2,start+n/2)];}
 let perfectChecks=0,evals=0,seed=71913;
 function rng(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%k;}
 for(const n of [2,4,8]){
  const ps=perms(Array.from({length:n},(_,i)=>i)),t=perfect(n),fac=ps.length/n;
  for(let k=4;k<=21;k++)for(let j=0;j<(n===8?4:20);j++){
   const a=Array.from({length:n},()=>rng(k));let s=0;
   for(const p of ps)s+=ev(t,p.map(i=>a[i]),k);
   assert(mod(s-fac*a.reduce((z,x)=>z+x,0),k)===0,`perfect moment n=${n},K=${k}`);perfectChecks++;evals+=ps.length;
  }
 }
 lines.push(`${columns} normalized multiset columns and ${moments} moment checks; ${ranks} modular ranks; ${local} local witnesses`);
 lines.push(`${perfectChecks} perfect-tree moment tests; ${evals} direct permutation evaluations`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
