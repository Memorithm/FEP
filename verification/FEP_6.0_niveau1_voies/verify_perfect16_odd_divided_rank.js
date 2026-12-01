/* FEP: rank of divided order-16 evaluation on odd cycles. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const witness=[["S",1],["A",1],["x0,0",1],["x0,1",3],["x0,-1",1],["x1,1",1],["x0,2",1],["x1,2",1],["x0,-2",1],["x1,-1",1],["x0,-3",1],["x1,-2",1],["x0,-4",1],["x1,-3",1]];
 let states=0,products=0,comparisons=0,tableEntries=0;
 function lift(k){let m=k>>1,vs=[];for(let [s,d] of witness){let v;if(s==="S")v=[[k-5,1]];else if(s==="A")v=[[5,1],[k-5,-1]];else{let [a,b]=s.slice(1).split(",").map(Number),x=mod(a*m+b,k);v=[[x,1],[x>0&&x<=m?5:k-5,-1]];}for(let j=0;j<d;j++)vs.push(v);}return vs;}
 // Integer-affine phase universe: phases a*m+b, K=2m+1, m>=24.
 // Every output lies within depth h of some input, since f moves first argument by at most one.
 function affine(){
  const m0=24,K=[2,1],plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
  function sign(a){comparisons++;let s=Math.sign(m0*a[0]+a[1]);assert(a[0]===0||s===Math.sign(a[0]),`ambiguous affine ${a}`);return s;}
  function canon(a){if(sign(a)<0)a=plus(a,K);if(sign(sub(a,K))>=0)a=sub(a,K);assert(sign(a)>=0&&sign(sub(a,K))<0,"canonical");return a;}
  const inside=[0,5],outside=[2,-4],vs=[];
  for(let [s,d] of witness){let v;if(s==="S")v=[[outside,1]];else if(s==="A")v=[[inside,1],[outside,-1]];else{let x=canon(s.slice(1).split(",").map(Number)),isIn=sign(x)>0&&sign(sub(x,[1,0]))<=0;v=[[x,1],[isIn?inside:outside,-1]];}for(let j=0;j<d;j++)vs.push(v);}
  let keys=[],ids=new Map();
  function intern(a){let s=a.join(",");if(!ids.has(s)){ids.set(s,keys.length);keys.push(a);}return ids.get(s);}
  const layers=[new Set(vs.flatMap(v=>v.map(([x])=>intern(x))))],tables=[];
  function f(x,y){let d=sub(y,x);if(sign(d)<0)d=plus(d,K);assert(sign(d)>=0&&sign(sub(d,K))<0,"difference");let s=sign(d),c=sign(sub(plus(d,d),K));return canon(plus(x,[0,s===0?0:c<0?1:c>0?-1:0]));}
  for(let h=1;h<=4;h++){let prev=[...layers[h-1]],next=new Set(),T=new Map();for(let x of prev)for(let y of prev){let z=intern(f(keys[x],keys[y]));T.set(x*256+y,z);next.add(z);tableEntries++;}layers.push(next);tables.push(T);}
  assert(keys.length<256,"table code");
  return {a:vs.map(v=>v.map(([x,c])=>[intern(x),c])),keys,tables,layers:layers.map(s=>s.size)};
 }
 function evalSubset(a,size,lookup){
  let N=1<<a.length,F=Array(N),pop=new Uint8Array(N),v=new Uint8Array(size);
  for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);
  for(let i=0;i<a.length;i++){v.fill(0);for(let [x,c] of a[i])v[x]=mod(v[x]+c,4);let r=[];for(let j=0;j<size;j++)if(v[j])r.push(j,v[j]);F[1<<i]=r;}
  for(let h=1;h<=4;h++)for(let mask=1;mask<N;mask++)if(pop[mask]===2**h){v.fill(0);let lo=mask&-mask;states++;for(let sub=(mask-1)&mask;sub;sub=(sub-1)&mask)if((sub&lo)&&pop[sub]===2**(h-1)){
   let A=F[sub],B=F[mask^sub];for(let i=0;i<A.length;i+=2)for(let j=0;j<B.length;j+=2){let x=A[i],y=B[j],c=A[i+1]*B[j+1];let xy=lookup(h,x,y),yx=lookup(h,y,x);assert(xy!==undefined&&yx!==undefined,"table coverage");v[xy]=(v[xy]+c)&3;v[yx]=(v[yx]+c)&3;products+=2;}
  }let r=[];for(let j=0;j<size;j++)if(v[j])r.push(j,v[j]);F[mask]=r;}
  return F[N-1];
 }
 let lines=[];const a=affine(),c=evalSubset(a.a,a.keys.length,(h,x,y)=>a.tables[h-1].get(x*256+y));
 let got=[];for(let i=0;i<c.length;i+=2)got.push([a.keys[c[i]].join(","),c[i+1]]);got.sort((a,b)=>a[0].localeCompare(b[0]));
 assert(JSON.stringify(got)===JSON.stringify([["0,0",2],["2,-1",2]]),"universal support "+JSON.stringify(got));
 lines.push(`K=2m+1, m>=24: affine support ${JSON.stringify(got)}; layer sizes ${a.layers}; ${tableEntries} phase-table entries; ${comparisons} exact affine comparisons`);
 let count=0;
 for(let k=21;k<=47;k+=2){const T=Array.from({length:k},(_,x)=>Array.from({length:k},(_,y)=>{let d=mod(y-x,k);return mod(x+ +(d>0&&2*d<k)- +(2*d>k),k)}));let v=evalSubset(lift(k),k,(_,x,y)=>T[x][y]);assert(v.join()===`0,2,${k-2},2`,"finite support "+k);count++;}
 lines.push(`${count} exact finite-domain columns K=21..47 (odd)`);
 // Verify the rotation generators span W over F2: the step-two cycle
 // traverses all phases, so differences along a spanning path give rank K-1.
 let tests=0;
 for(let k=21;k<=257;k+=2){let seen=new Set(),x=0;for(let i=0;i<k;i++){assert(!seen.has(x),"step 2 cycle");seen.add(x);x=(x+2)%k;}assert(x===0&&seen.size===k,"orbit");tests++;}
 lines.push(`${tests} step-two orbit checks; ${states} labelled-subset states; ${products} modular product contributions`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
