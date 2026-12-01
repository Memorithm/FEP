/* FEP: complete small-module octary Smith classification and recursive multiset evaluator. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const fact=[1,1,2,6,24,120,720,5040,40320];
 let total=0,pairsTotal=0,directCount=0,memberChecks=0,smithCount=0,criteria=0,lines=[];
 const P=[];function perms(a,b=[]){if(!a.length)P.push(b);else a.forEach((v,i)=>perms(a.filter((_,j)=>i!==j),[...b,v]));}perms([0,1,2,3,4,5,6,7]);
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const expected=[[5040,5040,5040,40320],[4,4,4,20,40320],[8,8,8,8,48,40320],[2,2,2,2,2,14,40320],[2,2,2,4,4,8,16,40320],[1,1,1,1,1,1,1,9,40320],[1,1,1,1,2,2,2,2,20,40320],[1,1,1,1,1,1,1,1,1,1,40320],[1,1,1,1,1,1,1,1,1,2,12,40320],[1,1,1,1,1,1,1,1,1,1,1,1,40320],[1,1,1,1,1,1,1,1,1,1,1,1,14,40320]];
 for(let K=4;K<=14;K++){
  const pow=Array.from({length:K},(_,i)=>9**i),f=(a,b)=>{let d=(b-a+K)%K;return (a+ +(d>0&&2*d<K)- +(2*d>K)+K)%K};
  const t=Array.from({length:K},(_,a)=>Array.from({length:K},(_,b)=>f(a,b)));
  function multi(n){let out=[];function rec(a,i,left,code){if(!left){let counts=Array(K).fill(0);for(let x of a)counts[x]++;out.push({a:a.slice(),counts,code});return;}for(let j=i;j<K;j++){a.push(j);rec(a,j,left-1,code+pow[j]);a.pop();}}rec([],0,n,0);return out;}
  function direct4(a){let v=Array(K).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(j!==i)for(let l=0;l<4;l++)if(l!==i&&l!==j){let h=6-i-j-l;v[t[t[a[i]][a[j]]][t[a[l]][a[h]]]]++;}return v;}
  let S=multi(4),B=multi(8),index=new Map(B.map((b,i)=>[b.code,i])),A=new Uint32Array(B.length*K);
  for(let s of S)s.v=direct4(s.a).map((c,i)=>[i,c]).filter(([i,c])=>c);
  let pairs=0;for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++){
   let a=S[i],b=S[j],m=1;for(let l=0;l<K;l++)m*=fact[a.counts[l]+b.counts[l]]/(fact[a.counts[l]]*fact[b.counts[l]]);
   let at=index.get(a.code+b.code)*K;for(let [x,c] of a.v)for(let [y,d] of b.v){A[at+t[x][y]]+=m*c*d;if(i!==j)A[at+t[y][x]]+=m*c*d;}pairs++;
  }
  let oddMassWitness=false;
  for(let i=0;i<B.length;i++){let s=0,mu=0,o=0;for(let j=0;j<K;j++){let v=A[i*K+j];s+=v;mu+=j*v;if(j%2)o+=v;}assert(s===40320,"column sum");assert((mu-5040*B[i].a.reduce((s,x)=>s+x,0))%K===0,"moment");if(o%4===2)oddMassWitness=true;}
  // independent direct permutation replay on spread-out and fixed-seed columns
  let seed=K*12345;let chosen=new Set([0,B.length-1,Math.floor(B.length/2)]);
  for(let i=0;i<12;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;chosen.add(seed%B.length);}
  for(let j of chosen){let a=B[j].a,v=Array(K).fill(0);for(let p of P){let b=p.map(i=>a[i]);v[t[t[t[b[0]][b[1]]][t[b[2]][b[3]]]][t[t[b[4]][b[5]]][t[b[6]][b[7]]]]]++;}assert(v.every((x,i)=>x===A[j*K+i]),"direct replay");directCount++;}
  function primary(p,a){
   let q=p**a,n=K-1,bs=Array(n).fill(null),selected=0,witnesses=[];
   const mod=x=>(x%q+q)%q;function val(x){if(!x)return a;let v=0;while(x%p===0){x/=p;v++;}return v;}
   function insert(v,start=0){for(let i=start;i<n;i++){let x=v[i];if(!x)continue;let d=p**val(x);if(!bs[i]||d<bs[i][i]){let old=bs[i],u=x/d,iv=1;while(mod(u*iv)!==1)iv++;let b=v.map(x=>mod(x*iv));bs[i]=b;selected++;let tors=b.map(x=>mod(x*(q/d)));insert(tors,i+1);if(!old)return;v=old;x=v[i];}let c=x/bs[i][i];assert(Number.isInteger(c),"pivot");for(let j=i;j<n;j++)v[j]=mod(v[j]-c*bs[i][j]);}}
   function col(i){return Array.from(A.subarray(i*K+1,(i+1)*K),x=>x%q);}
   for(let i=0;i<B.length;i++){let s=selected,v=col(i);insert(v.slice());if(s!==selected)witnesses.push(v);}
   const idx=bs.reduce((s,b,i)=>s+(b?val(b[i]):a),0);
   // Every original column must reduce to zero in the final basis.
   for(let i=0;i<B.length;i++){let v=col(i);for(let j=0;j<n;j++){if(!v[j])continue;assert(bs[j]&&v[j]%bs[j][j]===0,"membership");let c=v[j]/bs[j][j];for(let l=j;l<n;l++)v[l]=mod(v[l]-c*bs[j][l]);}assert(v.every(x=>x===0),"membership residual");memberChecks++;}
   // Independent direct Smith reduction on the selected ORIGINAL columns,
   // not the streamed basis. The witness submodule has the same index.
   let M=witnesses.map(v=>v.slice()),out=[];
   for(let h=0;h<n;h++){let best=a,i0=-1,j0=-1;for(let i=h;i<M.length;i++)for(let j=h;j<n;j++){let v=val(M[i][j]);if(v<best){best=v;i0=i;j0=j;}}if(best===a){while(out.length<n)out.push(a);break;}[M[h],M[i0]]=[M[i0],M[h]];for(let i=0;i<M.length;i++)[M[i][h],M[i][j0]]=[M[i][j0],M[i][h]];let d=p**best,u=M[h][h]/d,inv=1;while(mod(inv*u)!==1)inv++;for(let j=h;j<n;j++)M[h][j]=mod(M[h][j]*inv);for(let i=h+1;i<M.length;i++){let c=M[i][h]/d;assert(Number.isInteger(c),"smith pivot");for(let j=h;j<n;j++)M[i][j]=mod(M[i][j]-c*M[h][j]);}out.push(best);}
   assert(out.reduce((s,x)=>s+x,0)===idx,"independent index mismatch");smithCount++;
   const rank=out.filter(x=>x===0).length;
   if(rank===K-1- +(K%p===0)&&!(p===2&&K%4===2&&a>=2&&!oddMassWitness)){
    let d=gcd(K,q),want=Array(K-1).fill(0);want[K-2]=val(d%q);
    assert(out.join()===want.join(),"general rank criterion");criteria++;
   }
   return {vals:out,witnesses:witnesses.length};
  }
  let ps=[[2,4],[3,2],[5,1],[7,1]],vs=ps.map(([p,a])=>primary(p,a));let sf=Array.from({length:K-1},(_,i)=>ps.reduce((s,[p],j)=>s*p**vs[j].vals[i],1));sf.push(40320);
  assert(sf.join()===expected[K-4].join(),"Smith K="+K);
  total+=B.length;pairsTotal+=pairs;
  lines.push(`K=${K}: multisets=${B.length}; unordered pairs=${pairs}; valuations=${JSON.stringify(vs.map(v=>v.vals))}; witnesses=${vs.map(v=>v.witnesses).join("/")}; odd-mass-2-mod-4=${oddMassWitness}; Smith=${sf.join(",")}`);
 }
 lines.push(`${total} complete multiset columns, ${pairsTotal} unordered pairs of size-four multisets; ${directCount} direct columns, ${directCount*40320} labelled permutation evaluations`);
 lines.push(`${memberChecks} exact membership checks; ${smithCount} independent witness Smith reductions; ${criteria} applicable general primary rank criteria`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
