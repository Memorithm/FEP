/* FEP: exact ideal generation, common left kernels and multiplication in an adapted basis. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const phase=(a,b,k)=>{let d=mod(b-a,k);return mod(a+ +(0<2*d&&2*d<k)- +(2*d>k),k)};
 function basis(k,p){
  let rows=Array(k).fill(null),q=[];
  function add(v){v=v.map(x=>mod(x,p));for(let i=0;i<k;i++){if(!v[i])continue;if(rows[i]){let c=v[i];for(let j=i;j<k;j++)v[j]=mod(v[j]-c*rows[i][j],p);}else{let c=1;while(c*v[i]%p!==1)c++;for(let j=i;j<k;j++)v[j]=v[j]*c%p;rows[i]=v;q.push(v);return true;}}return false;}
  return {add,q};
 }
 let principal=0,idealChecks=0,lines=[];
 for(const p of [2,3,5])for(let k=1;k<=(p===2?12:p===3?7:5);k++){
  const table=Array.from({length:k},(_,a)=>Array.from({length:k},(_,b)=>phase(a,b,k)));
  let counts={};
  for(let code=1;code<p**k;code++){
   let x=[],v=code;for(let i=0;i<k;i++){x.push(v%p);v=Math.floor(v/p);}
   const eps=mod(x.reduce((s,v)=>s+v,0),p);
   const B=basis(k,p);B.add(x);
   for(let h=0;h<B.q.length&&B.q.length<k;h++){
    let z=B.q[h];
    for(let i=0;i<k;i++){let l=Array(k).fill(0),r=l.slice();for(let j=0;j<k;j++){l[table[i][j]]+=z[j];r[table[j][i]]+=z[j];}B.add(l);B.add(r);}
   }
   let want=eps?k:k<=3?1:k>=5?k-1:mod(x[1]+x[3],p)!==0?3:+(x[2]!==0)+ +(x[3]!==0);
   assert(B.q.length===want,`principal K=${k} p=${p} x=${x} got=${B.q.length} want=${want}`);
   counts[want]=(counts[want]||0)+1;principal++;
  }
  lines.push(`F_${p}, K=${k}: principal ideal dimensions ${JSON.stringify(counts)}`);
 }
 let leftKernels=0,squareChecks=0,transitionChecks=0;
 for(const p of [2,3,5,7,11])for(let k=5;k<=96;k++){
  const table=Array.from({length:k},(_,a)=>Array.from({length:k},(_,b)=>phase(a,b,k)));
  const B=basis(k,p);
  B.add(Array(k).fill(1));
  for(let a=0;a<k;a++)for(const target of [mod(a-1,k),mod(a+1,k)])B.add(table[a].map(v=>+(v===target)));
  assert(B.q.length===k-(k%4===2?1:0),`left kernel K=${k},p=${p}`);leftKernels++;
  if(k%4===2){
   let x=Array.from({length:k},(_,i)=>i%2?p-1:1),v=Array(k).fill(0);
   for(let i=0;i<k;i++)v[table[i][0]]=mod(v[table[i][0]]+x[i],p);
   assert(v.some(y=>y!==0)&&v.some(y=>y===0),"alternating vector escapes left kernel");
  }
  // Witness in W*W; extract adjacent differences from local 3-point contrasts.
  let w=Array(k).fill(0);for(const [a,b,c] of [[0,1,1],[0,2,-1],[1,1,-1],[1,2,1]])w[table[a][b]]=mod(w[table[a][b]]+c,p);
  assert(w.every((x,i)=>x===(i===1?p-1:i===2?1:0)),`W square witness ${k},${p}`);squareChecks++;
  for(const a of [0,1,k-1])for(const b of [mod(a+1,k),mod(a-1,k)]){
   let outside=mod(2*a-b,k);
   assert(table[a][b]===b&&table[b][b]===b&&table[outside][b]===a,`local contrast extraction ${k},${a},${b}`);transitionChecks++;
  }
 }
 // Integer multiplication table K4 in basis (t,w,u,v)
 const bs=[[1,0,0,0],[-1,1,0,0],[-1,0,1,0],[0,-1,0,1]];
 const expected=[[[1,0,0,0],[0,1,0,0],[0,0,0,0],[0,0,0,1]],[[0,0,0,0],[0,0,0,0],[0,0,1,0],[0,0,0,-1]],[[0,0,1,0],[0,0,-1,0],[0,0,0,0],[0,0,0,0]],[[0,0,0,0],[0,0,0,1],[0,0,0,0],[0,0,0,0]]];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){let z=[0,0,0,0];for(let a=0;a<4;a++)for(let b=0;b<4;b++)z[phase(a,b,4)]+=bs[i][a]*bs[j][b];let coords=[z.reduce((a,b)=>a+b,0),z[1]+z[3],z[2],z[3]];assert(coords.join()===expected[i][j].join(),"K4 table");idealChecks++;}
 lines.push(`${principal} nonzero vectors and independently generated principal two-sided ideals`);
 lines.push(`${leftKernels} common-left-kernel ranks; ${squareChecks} W*W witnesses; ${transitionChecks} local extraction checks; ${idealChecks} integral K4 multiplication entries`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
