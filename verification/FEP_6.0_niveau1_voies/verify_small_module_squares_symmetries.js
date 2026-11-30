/* FEP: characteristic-two squares and K4 linear symmetries. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const f=(a,b,k)=>{let d=mod(b-a,k);return mod(a+ +(0<2*d&&2*d<k)- +(2*d>k),k)};
 let count=0,auto=0,deriv=0,lines=[];
 for(const [q,poly] of [[2,3],[4,7],[8,11],[16,19]]){
  const mul=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&q)a^=poly;}return c};
  const mt=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>mul(a,b)));
  for(let k=4;k<=6;k++){
   if(q===16&&k>4)continue;
   let nil=0,idem=0;
   const ft=Array.from({length:k},(_,a)=>Array.from({length:k},(_,b)=>f(a,b,k)));
   for(let z=0;z<q**k;z++){
    let x=[],y=z;for(let i=0;i<k;i++){x.push(y%q);y=Math.floor(y/q);}
    let s=Array(k).fill(0);
    for(let i=0;i<k;i++)for(let j=0;j<k;j++)s[ft[i][j]]^=mt[x[i]][x[j]];
    let expected;
    if(k===4){let eps=x.reduce((a,b)=>a^b,0);expected=x.map(a=>mt[a][eps]);}
    else expected=x.map((a,i)=>mt[a][a^x[mod(i-1,k)]^x[mod(i+1,k)]^(k===6?x[(i+3)%k]:0)]);
    assert(s.every((v,i)=>v===expected[i]),"square formula");
    if(s.every(v=>v===0))nil++;
    if(s.every((v,i)=>v===x[i]))idem++;
    count++;
   }
   const n=k===4?q**3:k===5?1+5*(q-1):1+16*(q-1);
   const i=k===4?1+q**3:k===5?10*q-8:16*q-8;
   assert(nil===n&&idem===i,`count q=${q},K=${k}, got ${nil},${idem}`);
   lines.push(`F_${q}, K=${k}: square-zero=${nil}, idempotents=${idem}`);
  }
 }
 for(const p of [2,3]){
  const prod=(x,y)=>{let z=Array(4).fill(0);for(let a=0;a<4;a++)for(let b=0;b<4;b++)z[f(a,b,4)]=mod(z[f(a,b,4)]+x[a]*y[b],p);return z};
  const eq=(x,y)=>x.every((v,i)=>v===y[i]);
  const unit=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
  let automorphisms=new Set(),derivations=new Set();
  function encode(cols){return cols.flat().join(",");}
  function checkDer(cols){for(let i=0;i<4;i++)for(let j=0;j<4;j++){let a=prod(cols[i],unit[j]),b=prod(unit[i],cols[j]);if(!eq(cols[f(i,j,4)],a.map((v,k)=>mod(v+b[k],p))))return false;}return true;}
  function checkAut(cols){for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(!eq(prod(cols[i],cols[j]),cols[f(i,j,4)]))return false;let s=new Set();for(let x=0;x<p**4;x++){let v=x,y=Array(4).fill(0);for(let j=0;j<4;j++){let c=v%p;v=Math.floor(v/p);for(let k=0;k<4;k++)y[k]=mod(y[k]+c*cols[j][k],p);}s.add(y.join(","));}return s.size===p**4;}
  for(let c=0;c<p;c++)for(let d=0;d<p;d++)for(let a=1;a<p;a++)for(let b=1;b<p;b++)for(let swap=0;swap<2;swap++){
   let cols=[c,d,c+a,d+b].map((x,i)=>{let parity=(i+swap)%2,y=Array(4).fill(0);y[parity]=mod(1-x,p);y[parity+2]=mod(x,p);return y});
   assert(checkAut(cols),"auto predicted");automorphisms.add(encode(cols));
  }
  for(let c=0;c<p;c++)for(let d=0;d<p;d++)for(let a=0;a<p;a++)for(let b=0;b<p;b++){
   let cols=[c,d,c+a,d+b].map((x,i)=>{let y=Array(4).fill(0);y[i%2]=mod(-x,p);y[i%2+2]=mod(x,p);return y;});
   assert(checkDer(cols),"der predicted");derivations.add(encode(cols));
  }
  let all=0;
  if(p===2){
   let vecs=Array.from({length:16},(_,n)=>Array.from({length:4},(_,i)=>(n>>i)&1));
   for(let kind of ["aut","der"]){
    let vs=vecs.filter(v=>mod(v.reduce((a,b)=>a+b,0),p)===(kind==="aut"?1:0));
    let accepted=0;
    for(let a of vs)for(let b of vs)for(let c of vs)for(let d of vs){
     let cols=[a,b,c,d];all++;
     if(kind==="aut"?checkAut(cols):checkDer(cols)){
      assert((kind==="aut"?automorphisms:derivations).has(encode(cols)),"unexpected map");accepted++;
     }
    }
    assert(accepted===(kind==="aut"?2*p*p*(p-1)**2:p**4),"map count");
   }
  }
  auto+=automorphisms.size;deriv+=derivations.size;
  lines.push(`F_${p}, K=4: ${automorphisms.size} automorphisms; ${derivations.size} derivations; ${all} exhaustive augmentation-compatible candidates`);
 }
 return [...lines,`${count} square evaluations; ${auto} automorphisms and ${deriv} derivations checked`, "All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
