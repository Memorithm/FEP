/* FEP: characteristic-two Jacobian ranks, principal congruences and tensor norms. Independent exact modular law. Node.js. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>((a%k)+k)%k;
 const f=(a,b,k)=>{if(k===0)return a+Math.sign(b-a);const d=mod(b-a,k);return mod(a+ +(0<2*d&&2*d<k)- +(2*d>k),k);};
 const permutations=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]];
 function J(a,b,c,k){const v=[a,b,c],z=new Map();const add=(x,s)=>z.set(x,(z.get(x)||0)+s);for(const [i,j,l,s] of permutations){add(f(f(v[i],v[j],k),v[l],k),s);add(f(v[i],f(v[j],v[l],k),k),-s);}return z;}
 function direct(a,b,c,k){const z=new Map(),add=(i,v)=>z.set(i,(z.get(i)||0)+v);for(const [x,y,w] of [[a,b,c],[b,c,a],[c,a,b]]){const u=f(x,y,k),v=f(y,x,k);add(f(u,w,k),1);add(f(w,u,k),-1);add(f(v,w,k),-1);add(f(w,v,k),1);}return z;}
 function norm(z,p){return [...z].filter(([i,x])=>mod(x,p)!==0).map(([i,x])=>[i,mod(x,p)]).sort((a,b)=>a[0]-b[0]);}
 let triples=0,parityChecks=0,rankChecks=0,lines=[];
 for(let k=1;k<=64;k++){
  const primes=[2,3,5],piv=primes.map(()=>new Map()),want=primes.map(p=>k<=3||k===4&&p===2?0:k%2===0&&(p===2||k%4===0||k===6)?k-2:k-1);
  function insert(row,p,base){for(let j=0;j<k;j++){if(!row[j])continue;if(base.has(j)){const old=base.get(j),q=row[j];for(let l=j;l<k;l++)row[l]=mod(row[l]-q*old[l],p);}else{let q=1;while(row[j]*q%p!==1)q++;for(let l=j;l<k;l++)row[l]=row[l]*q%p;base.set(j,row);return;}}}
  for(let b=1;b<k;b++)for(let c=b+1;c<k;c++){
   const z=J(0,b,c,k),v=direct(0,b,c,k);
   assert([...new Set([...z.keys(),...v.keys()])].every(i=>(z.get(i)||0)===(v.get(i)||0)),`expansion ${k} ${b} ${c}`);
   triples++;
   assert([...z.values()].reduce((s,x)=>s+x,0)===0,"augmentation");
   for(let j=0;j<primes.length;j++){let p=primes[j];
    if(k<=3||k===4&&p===2)assert(norm(z,p).length===0,"zero");
    if(k%2===0&&(p===2||k%4===0||k===6))assert(mod([...z].filter(([i])=>i%2===0).reduce((s,[i,x])=>s+x,0),p)===0,"parity");
    if(piv[j].size<want[j])for(let s=0;s<k;s++){const row=Array(k).fill(0);for(const [i,x] of z)row[(i+s)%k]=mod(x,p);insert(row,p,piv[j]);}
   }
  }
  for(let j=0;j<primes.length;j++){assert(piv[j].size===want[j],`rank ${k} char ${primes[j]}`);rankChecks++;}
  if(k%2===0)for(let a=0;a<k;a++)for(let b=0;b<k;b++){
   let x=f(a,b,k)%2,y=f(b,a,k)%2;assert((x^y)===((a%2)^(b%2)),`parity bracket ${k} ${a} ${b}`);parityChecks++;
  }
  if(k<=4)for(let a=0;a<k;a++)for(let b=0;b<k;b++)assert(((1<<f(a,b,k))^(1<<f(b,a,k)))===((1<<a)^(1<<b)),`small Lie bracket ${k}`);
  lines.push(`K=${k}: ranks F2/F3/F5=${want.join("/")}`);
 }
 let lineTriples=0;
 for(let b=-32;b<=32;b++)for(let c=-32;c<=32;c++){const z=J(0,b,c,0);assert([...z].filter(([i])=>mod(i,2)===0).reduce((s,[i,x])=>s+x,0)===0,"line parity");lineTriples++;}
 let congr=0;
 function closure(k,d){const p=Array.from({length:k},(_,i)=>i),q=[[0,d]];let head=0,classes=k;
  function root(x){while(p[x]!==x){p[x]=p[p[x]];x=p[x];}return x;}
  while(head<q.length&&classes>1){let [a,b]=q[head++];let x=root(a),y=root(b);if(x===y)continue;p[x]=y;classes--;for(let i=0;i<k;i++){let u=f(a,i,k),v=f(b,i,k);if(root(u)!==root(v))q.push([u,v]);u=f(i,a,k);v=f(i,b,k);if(root(u)!==root(v))q.push([u,v]);}}
  return classes;
 }
 for(const k of [...Array.from({length:63},(_,i)=>i+2),101,128,127,251,256]){
  for(let d=1;d<=Math.floor(k/2);d++){const want=k<=3||k===4&&d===2?k-1:1;assert(closure(k,d)===want,`congruence K=${k} d=${d}`);congr++;}
 }
 let partitionChecks=0;
 for(let k=1;k<=8;k++){let nCong=0;
  function partitions(a,max){if(a.length===k){let ok=true;for(let i=0;i<k&&ok;i++)for(let j=i+1;j<k&&ok;j++)if(a[i]===a[j])for(let x=0;x<k;x++)if(a[f(i,x,k)]!==a[f(j,x,k)]||a[f(x,i,k)]!==a[f(x,j,k)]){ok=false;break;}if(ok)nCong++;partitionChecks++;return;}
   for(let x=0;x<=max+1;x++)partitions([...a,x],Math.max(max,x));
  }
  partitions([0],0);assert(nCong===(k===1?1:k===3||k===4?5:2),`all partitions K=${k} got ${nCong}`);
 }
 let homChecks=0;
 for(let k=4;k<=128;k++)for(let d=2;d<k;d++)if(k%d===0){let a=0,b=d===2?1:k===2*d?d-1:d;assert(f(a,b,k)%d!==f(a%d,b%d,d),`reduction ${k} to ${d}`);homChecks++;}
 function perms(a){if(a.length===0)return [[]];let p=[];for(let i=0;i<a.length;i++)for(const r of perms(a.slice(0,i).concat(a.slice(i+1))))p.push([a[i],...r]);return p;}
 const memo=new Map();function trees(a,b){const key=a+":"+b;if(memo.has(key))return memo.get(key);let v=[];if(a===b)v=[a];else for(let j=a;j<b;j++)for(const l of trees(a,j))for(const r of trees(j+1,b))v.push([l,r]);memo.set(key,v);return v;}
 function evalPhase(t,a,k){return Array.isArray(t)?f(evalPhase(t[0],a,k),evalPhase(t[1],a,k),k):a[t];}
 const choose=(k,n)=>{let r=1;if(n>k)return 0;for(let i=1;i<=n;i++)r=r*(k-i+1)/i;return r;};
 let orbits=0,normEvals=0,rankNorm=0;
 for(let k=1;k<=6;k++)for(let n=1;n<=5;n++){
  let rank=0;
  function visit(a,min){if(a.length<n){for(let i=min;i<k;i++)visit([...a,i],i);return;}
   const odd=new Map();for(const p of perms(a)){const key=p.join(",");if(odd.has(key))odd.delete(key);else odd.set(key,p);}
   const distinct=new Set(a).size===n;
   assert(odd.size===(distinct?perms(a).length:0),`norm orbit ${k} ${n} ${a}`);
   if(odd.size)rank++;orbits++;
   if(k===4&&n>=2){for(const t of trees(0,n-1)){let v=0;for(const p of odd.values()){v^=1<<evalPhase(t,p,k);normEvals++;}let expected=n===2&&distinct?(1<<a[0])^(1<<a[1]):0;assert(v===expected,"K4 norm evaluation");}}
  }
  visit([],0);assert(rank===choose(k,n),"norm rank");rankNorm++;
 }
 lines.push(`${triples} normalized triples; exact Jacobi expansions; ${rankChecks} modular rank checks`);
 lines.push(`${parityChecks} even-module bracket parity checks; ${lineTriples} integer-line triples`);
 lines.push(`${congr} principal congruences checked; ${partitionChecks} exhaustive equivalence partitions; ${homChecks} nontrivial divisor reductions refuted`);
 lines.push(`${orbits} tensor multisets; ${rankNorm} norm ranks; ${normEvals} K4 evaluation terms`);
 lines.push("All assertions passed.");
 return lines.join("\n")+"\n";
}
process.stdout.write(verify());
