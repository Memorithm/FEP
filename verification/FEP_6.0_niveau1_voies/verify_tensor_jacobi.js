/* FEP: tensor linearization and rank of the alternating associator over Q. Node.js, no dependencies. Modular elimination gives rational rank lower bounds. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>((a%k)+k)%k;
 const f=(a,b,k)=>{if(k===0)return a+Math.sign(b-a);const d=mod(b-a,k);return mod(a+ +(0<2*d&&2*d<k)- +(2*d>k),k)};
 const perms=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]];
 function J(a,b,c,k){const v=[a,b,c],z=new Map();const add=(x,s)=>z.set(x,(z.get(x)||0)+s);for(const [i,j,l,s] of perms){const [x,y,w]=[v[i],v[j],v[l]];add(f(f(x,y,k),w,k),s);add(f(x,f(y,w,k),k),-s);}return new Map([...z].filter(([_,s])=>s));}
 function direct(a,b,c,k){const z=new Map(),add=(i,v)=>z.set(i,(z.get(i)||0)+v);for(const [x,y,w] of [[a,b,c],[b,c,a],[c,a,b]]){const u=f(x,y,k),v=f(y,x,k);add(f(u,w,k),1);add(f(w,u,k),-1);add(f(v,w,k),-1);add(f(w,v,k),1);}return new Map([...z].filter(([_,s])=>s));}
 const equal=(a,b)=>a.size===b.size&&[...a].every(([x,y])=>b.get(x)===y);
 const P=1009;function inv(a){let x=1,b=a,n=P-2;while(n){if(n%2)x=x*b%P;b=b*b%P;n=Math.floor(n/2);}return x;}
 let count=0,linecount=0,rows=[];
 for(let k=1;k<=64;k++){
  const want=k<=3?0:k===6||k%4===0?k-2:k-1;
  const piv=new Map();
  function add(row){for(let j=0;j<k;j++){if(!row[j])continue;if(piv.has(j)){const q=row[j],p=piv.get(j);for(let l=j;l<k;l++)row[l]=mod(row[l]-q*p[l],P);}else{let q=inv(row[j]);for(let l=j;l<k;l++)row[l]=row[l]*q%P;piv.set(j,row);return;}}}
  for(let b=1;b<k;b++)for(let c=b+1;c<k;c++){
    const z=J(0,b,c,k);count++;
    assert(equal(z,direct(0,b,c,k)),`Jacobi expansion ${k},${b},${c}`);
    assert([...z.values()].reduce((s,x)=>s+x,0)===0,"augmentation");
    if(k===6||k%4===0){assert([...z].filter(([i])=>i%2===0).reduce((s,[_,x])=>s+x,0)===0,`even parity ${k}`);}
    if(piv.size<want)for(let s=0;s<k;s++){const row=Array(k).fill(0);for(const [i,v] of z)row[(i+s)%k]=mod(v,P);add(row);}
  }
  assert(piv.size===want,`rank K=${k} got=${piv.size} expected=${want}`);
  if(k>=4)assert(equal(J(0,1,2,k),new Map([[0,k===4?-2:-1],[2,k===4?2:1]])),`neighbor witness ${k}`);
  if(k>=10&&k%4===2){const m=k/2,z=new Map();for(const [i,v] of [[2,1],[3,-1],[m-1,1],[m-2,-1]])z.set(i,(z.get(i)||0)+v);assert(equal(J(0,2,m,k),z),`antipode witness ${k}`);}
  rows.push(`K=${k}: rank modulo ${P}=${piv.size}; expected rational rank=${want}`);
 }
 for(let b=-32;b<=32;b++)for(let c=-32;c<=32;c++){const z=J(0,b,c,0);assert(equal(z,direct(0,b,c,0)),"integer Jacobi");for(let p=0;p<2;p++)assert([...z].filter(([i])=>mod(i,2)===p).reduce((s,[_,x])=>s+x,0)===0,"integer parity");linecount++;}
 assert(equal(J(0,1,2,0),new Map([[0,-1],[2,1]])),"integer witness");
 return [...rows,`${count} normalized finite triples; exact Jacobi expansions and upper-bound tests`,`${linecount} integer-line triples; parity and Jacobi expansion checked`,"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
