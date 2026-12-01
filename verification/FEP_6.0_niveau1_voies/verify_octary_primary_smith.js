/* FEP: octary perfect tree, exact odd-primary quotient and binary exponent bound. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,q)=>(a%q+q)%q;
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const inputs=[[0,1,2,3,4,5,6,7],[0,0,1,1,2,2,3,3],[0,0,1,2,3,4,5,6]];
 const expected=[[0,0,5234,14926,14926,5234,0,0],[32,20128,20128,32,0,0,0,0],[0,1848,16658,16580,5234,0,0,0]];
 const P=[];function perms(a,b=[]){if(!a.length)P.push(b);else a.forEach((v,i)=>perms(a.filter((_,j)=>i!==j),[...b,v]));}perms([0,1,2,3,4,5,6,7]);
 function direct(a,k){const v=Array(k||8).fill(0);const f=k?(x,y)=>{const d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}:(x,y)=>x+Math.sign(y-x);
  for(const p of P){const b=p.map(i=>a[i]);v[f(f(f(b[0],b[1]),f(b[2],b[3])),f(f(b[4],b[5]),f(b[6],b[7]))) ]++;}return v;
 }
 let evals=0,columns=0,lines=[];
 for(let k of [0,15,16,18,21,24,27,31,32,45,63,64,105,315]){
  for(let i=0;i<3;i++){let v=direct(inputs[i],k);assert(v.every((x,j)=>x===(expected[i][j]||0)),`column K=${k},i=${i}`);assert(v.reduce((a,b)=>a+b,0)===40320,"augmentation");assert(v.reduce((s,x,j)=>s+x*j,0)===5040*inputs[i].reduce((a,b)=>a+b,0),"moment");columns++;evals+=P.length;}
 }
 // Work in the integral polynomial ring, then reduce coefficients.
 // The local columns have polynomial sum 40320 and derivative divisible by 5040.
 function trim(a){while(a.length&&!a.at(-1))a.pop();return a;}
 function divMonic(a,b){a=a.slice();trim(a);let q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){let d=a.length-b.length,h=a.at(-1);q[d]=h;for(let i=0;i<b.length;i++)a[d+i]-=h*b[i];trim(a);}return [q,a];}
 function pgcd(a,b,p){a=trim(a.map(x=>mod(x,p)));b=trim(b.map(x=>mod(x,p)));while(b.length){let c=1;while(mod(c*b.at(-1),p)!==1)c++;while(a.length>=b.length){let d=a.length-b.length,h=a.at(-1)*c;for(let i=0;i<b.length;i++)a[d+i]=mod(a[d+i]-h*b[i],p);trim(a);}let t=a;a=b;b=t;}if(a.length){let c=1;while(mod(c*a.at(-1),p)!==1)c++;a=a.map(v=>mod(v*c,p));}return a;}
 const normalized=expected.map(v=>v.slice(v.findIndex(x=>x!==0)));
 for(let p of [2,3,5,7]){
  let q=p===2?8:p===3?9:p, chosen=p===2?[normalized[0],normalized[2]]:normalized;
  let d=p===2?2:1, g=[],quot=[];
  for(const v of chosen){assert(v.every(x=>x%d===0),"division");let [h,r]=divMonic(v.map(x=>x/d),[1,-2,1]);assert(r.every(x=>x%q===0),"divisibility modulo q");quot.push(h.map(x=>mod(x,q)));g=pgcd(g,h,p);}
  assert(g.join()==="1",`quotient gcd p=${p}: ${g}`);lines.push(`p=${p}, q=${q}: monic quotient polynomials modulo q ${JSON.stringify(quot)}, gcd mod p=1`);
 }
 // Exact local Smith over Z/p^a, applied to columns in W in the
 // basis e_i-e_0 (drop coordinate 0). Include all rotations of the three witnesses.
 function valuations(A,p,a){
  const q=p**a, M=A.map(r=>r.map(x=>mod(x,q))),n=M.length,m=M[0].length;
  function vp(x){if(x===0)return a;let v=0;while(x%p===0){x/=p;v++;}return v;}
  let out=[];
  for(let h=0;h<n;h++){
   let best=a,i0=-1,j0=-1;
   for(let i=h;i<n&&best>0;i++)for(let j=h;j<m;j++){let v=vp(M[i][j]);if(v<best){best=v;i0=i;j0=j;if(!v)break;}}
   if(best===a){while(out.length<n)out.push(a);break;}
   [M[h],M[i0]]=[M[i0],M[h]];
   for(let i=0;i<n;i++)[M[i][h],M[i][j0]]=[M[i][j0],M[i][h]];
   let d=p**best,u=M[h][h]/d,inv=1;while(mod(inv*u,q)!==1)inv++;
   for(let j=h;j<m;j++)M[h][j]=mod(M[h][j]*inv,q);
   assert(M[h][h]===d,"pivot normalization");
   for(let i=h+1;i<n;i++){assert(M[i][h]%d===0,"pivot valuation");let c=M[i][h]/d;for(let j=h;j<m;j++)M[i][j]=mod(M[i][j]-c*M[h][j],q);}
   // Row h is cleared by column operations using its pivot; because
   // column h is zero below h, the trailing block does not change.
   out.push(best);
  }return out;
 }
 let smith=0,additional=0;
 for(let k=15;k<=64;k++){
  const cols=[];for(const w of expected)for(let s=0;s<k;s++){let v=Array(k).fill(0);for(let i=0;i<w.length;i++)v[(i+s)%k]=w[i];v[0]-=40320;cols.push(v.slice(1));}
  const matrix=cols[0].map((_,i)=>cols.map(c=>c[i]));
  function vp(x,p){let v=0;while(x%p===0){v++;x/=p;}return v;}
  for(const [p,a] of [[2,4],[3,2],[5,1],[7,1]]){
   const got=valuations(matrix,p,a),want=Array(k-1).fill(p===2?1:0);want[k-2]=Math.min(a,vp(k,p)+(p===2?1:0));
   assert(got.join()===want.join(),`local Smith K=${k} p=${p}: ${got} expected ${want}`);smith++;
   // Independently add the generating second differences of the proposed image
   // (twice these in characteristic 2); if inclusion holds, the cardinal stays equal.
   const extra=Array.from({length:k},(_,s)=>{let v=Array(k).fill(0),d=p===2?2:1;v[s]+=d;v[(s+1)%k]-=2*d;v[(s+2)%k]+=d;return v.slice(1);});
   const enlarged=matrix.map((row,i)=>row.concat(extra.map(c=>c[i])));
   assert(valuations(enlarged,p,a).join()===got.join(),`local image inclusion K=${k} p=${p}`);additional++;
  }
 }
 lines.push(`${columns} columns directly checked on Z and 13 cyclic modules, ${evals} labelled permutation evaluations`);
 lines.push(`${smith} local Smith computations on prime-power rings K=15..64; ${additional} inclusion checks by equal image cardinal`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
