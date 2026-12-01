/* FEP 6.0 full-state finite laboratory; see reference manual chapters 1–4. */
function laboratory(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),sum=a=>a.reduce((s,x)=>s+x,0);
 const profiles=[{B:2,L:1,K:3,S:2},{B:2,L:1,K:4,S:4},{B:2,L:2,K:4,S:2},{B:2,L:2,K:5,S:2},{B:2,L:2,K:4,S:3}];
 function profile(p){assert(Number.isInteger(p.B)&&p.B>=2&&p.B<=10&&Number.isInteger(p.L)&&p.L>=1&&p.L<=6&&Number.isInteger(p.K)&&p.K>=2&&p.K<=100&&Number.isInteger(p.S)&&p.S>=1&&p.S<=1000,"unsupported profile");return p;}
 function valid(x,p){return Array.isArray(x)&&x.length===5&&typeof x[0]==="string"&&x[0].length<=p.L&&[...x[0]].every(c=>/^[0-9]$/.test(c)&&Number(c)<p.B)&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<=p.S&&Number.isInteger(x[2])&&x[2]>=0&&x[2]<p.K&&[-1,1].includes(x[3])&&Array.isArray(x[4])&&x[4].length===x[0].length&&x[4].every(h=>Number.isInteger(h)&&h>=1&&h<=p.S);}
 function z(a,b,p){let d=mod(a[2]-b[2],p.K);return a[3]*b[3]*(p.K-2*Math.min(d,p.K-d));}
 function step(d,k){d=mod(d,k);return d===0||2*d===k?0:2*d<k?1:-1;}
 const clamp=(r,p)=>Math.min(p.S,Math.max(0,r));
 function assemble(a,b,p){
  let [u,r,t,s,h]=a,[v,rb,tb,sb,hb]=b,Z=z(a,b,p),used=new Set(),confirmed=[],pool=h.map((f,i)=>({f,i,side:0,c:u[i]}));
  for(let j=0;j<v.length;j++){let e=Math.min(rb,hb[j]);if(u.length)e=Math.floor(e*(p.K+Z)/(2*p.K));if(e<Math.ceil(p.S/4))continue;
   let i=Z>0?[...u].findIndex((c,i)=>c===v[j]&&!used.has(i)):-1;
   if(i>=0){used.add(i);pool[i].f=Math.min(p.S,pool[i].f+Math.ceil(e/4));confirmed.push(e);}else pool.push({f:e,i:j,side:1,c:v[j]});
  }
  let keep=pool.sort((a,b)=>b.f-a.f||a.side-b.side||a.i-b.i).slice(0,p.L).sort((a,b)=>a.side-b.side||a.i-b.i);
  let V=confirmed.concat(keep.filter(x=>x.side===1).map(x=>x.f));if(!V.length)return a;
  return [keep.map(x=>x.c).join(""),clamp(r+Math.floor(sum(V)/V.length)-Math.floor(p.S*V.length/(2*p.L)),p),u.length?mod(t+(Z>0?step(tb-t,p.K):0),p.K):tb,u.length?s:sb,keep.map(x=>x.f)];
 }
 function lcs(a,b){let v=Array(b.length+1).fill(0);for(let c of a){let d=[0];for(let j=0;j<b.length;j++)d.push(c===b[j]?v[j]+1:Math.max(d[j],v[j+1]));v=d;}return v.at(-1);}
 function echo(a,b,p){let used=new Set(),m="",h=[];for(let i=0;i<a[0].length;i++){let j=[...b[0]].findIndex((c,j)=>c===a[0][i]&&!used.has(j));if(j>=0){used.add(j);m+=a[0][i];h.push(Math.min(a[4][i],b[4][j]));}}
  let N=a[0].length+b[0].length,PA=N?2*p.K*N+(8*p.K+z(a,b,p))*(m.length+lcs(a[0],b[0])):1,DA=N?10*p.K*N:5;
  return [m,clamp(Math.floor(a[1]*b[1]*PA/(p.S*DA)),p),mod(a[2]+b[2],p.K),a[3]*b[3],h];
 }
 function erase(a,b,p){let q=b[0].length,Z=z(a,b,p);if(!q||!a[0].startsWith(b[0])||Z>=0)return a;
  let h=a[4].slice(),d=0;for(let j=0;j<q;j++){let x=Math.min(h[j],Math.floor(Math.min(b[1],b[4][j])*(-Z)/p.K));h[j]-=x;d+=x;}
  return [[...a[0]].filter((_,i)=>h[i]>0).join(""),Math.max(0,a[1]-Math.floor(d/q)),a[2],a[3],h.filter(x=>x>0)];
 }
 function forget(a,d,p){assert(Number.isSafeInteger(d)&&d>=0,"forget step");let h=a[4].map(x=>x-d);return [[...a[0]].filter((_,i)=>h[i]>0).join(""),Math.max(0,a[1]-d),a[2],a[3],h.filter(x=>x>0)];}
 const ops={assemble,echo,erase};
 function states(p){profile(p);let N=2*p.K*(p.S+1)*sum(Array.from({length:p.L+1},(_,j)=>(p.B*p.S)**j));assert(N<=2000,"finite profile exceeds admission cap");let out=[];
  function rec(m,h){for(let r=0;r<=p.S;r++)for(let t=0;t<p.K;t++)for(let s of [-1,1])out.push([m,r,t,s,h]);if(m.length<p.L)for(let c=0;c<p.B;c++)for(let f=1;f<=p.S;f++)rec(m+c,h.concat(f));}
  rec("",[]);assert(out.length===N,"state cardinal");return out;
 }
 function graph(next){let n=next.length,depth=Array(n).fill(-1),period=Array(n).fill(0),cycles=0;
  for(let i=0;i<n;i++){if(depth[i]>=0)continue;let stack=[],pos=new Map(),j=i;while(depth[j]<0&&!pos.has(j)){pos.set(j,stack.length);stack.push(j);j=next[j];}
   if(depth[j]<0){let s=pos.get(j),len=stack.length-s;cycles++;for(let k=s;k<stack.length;k++){depth[stack[k]]=0;period[stack[k]]=len;}stack.length=s;}
   while(stack.length){let k=stack.pop();depth[k]=depth[next[k]]+1;period[k]=period[next[k]];}
  }return {depth,period,cycles};
 }
 function run(p,op){let all=states(p),N=all.length,ids=new Map(all.map((x,i)=>[JSON.stringify(x),i])),f=ops[op];assert(f,"operation");
  let hist={},maxDepth=-1,maxPeriod=0,maxFibre=0,minImage=N,fixed=0,cycles=0,collisions=0,depthWitness=null,periodWitness=null,collision=null,fixtures=[];
  for(let j=0;j<N;j++){let b=all[j],next=[],counts=new Uint32Array(N),first=new Int32Array(N).fill(-1);
   for(let i=0;i<N;i++){let a=all[i],v=f(a,b,p);assert(valid(v,p),"closure");let k=ids.get(JSON.stringify(v));assert(k!==undefined,"enumeration incomplete");next.push(k);counts[k]++;
    if(k===i)fixed++;
    if(first[k]<0)first[k]=i;else{collisions++;if(!collision)collision={a:all[first[k]],other:a,b,out:v};}
    if(op==="assemble"){assert(sum(v[4])>=sum(a[4]),"assembly mass monotonicity");const dist=x=>Math.min(mod(x[2]-b[2],p.K),mod(b[2]-x[2],p.K));assert(dist(v)<=dist(a),"assembly distance monotonicity");if(!eq([a[0],a[2],a[3],a[4]],[v[0],v[2],v[3],v[4]]))assert(sum(v[4])>sum(a[4])||dist(v)<dist(a),"assembly structural potential");}
    if(op==="erase"){assert(v[1]<=a[1]&&sum(v[4])<=sum(a[4]),"erase monotonicity");if(!eq(a,v))assert(sum(v[4])<sum(a[4]),"erase strict potential");}
    if((i*37+j*101)%997===0&&fixtures.length<32)fixtures.push({op,p,a,b,out:v});
   }
   let g=graph(next),image=0;cycles+=g.cycles;
   for(let i=0;i<N;i++){if(counts[i])image++;maxFibre=Math.max(maxFibre,counts[i]);hist[g.period[i]]=(hist[g.period[i]]||0)+1;
    if(g.depth[i]>maxDepth){maxDepth=g.depth[i];depthWitness={a:all[i],b,depth:maxDepth};}
    if(g.period[i]>maxPeriod){maxPeriod=g.period[i];periodWitness={a:all[i],b,period:maxPeriod};}
   }minImage=Math.min(minImage,image);
  }
  if(op==="assemble")assert(maxPeriod===1&&maxDepth<=p.L*p.S+Math.floor(p.K/2)+p.S,"assembly convergence");
  if(op==="erase")assert(maxPeriod===1&&maxDepth<=p.L*p.S,"erasure convergence");
  return {status:"V",p,op,N,pairs:N*N,cycleCount:cycles,fixedPairs:fixed,periodHistogram:hist,maxDepth,maxPeriod,minImage,maxFibre,collisions,depthWitness,periodWitness,collision,fixtures};
 }
 function selftest(){
  const p={B:10,L:6,K:8,S:1000},a=["0",100,0,1,[100]],b=["0",800,0,1,[800]];
  assert(eq(assemble(assemble(a,b,p),b,p),["0",1000,0,1,[500]]),"manual assembly");
  assert(eq(assemble(a,assemble(b,b,p),p),["0",1000,0,1,[350]]),"manual nonassociativity");
  let c=["0",1000,0,1,[1000]],d=["0",500,0,1,[500]];
  assert(echo(echo(c,c,p),d,p)[1]===550&&echo(c,echo(c,d,p),p)[1]===605,"manual echo");
  let e=["01",800,0,1,[100,200]],g=["0",100,0,-1,[100]];
  assert(eq(erase(e,g,p),["1",700,0,1,[200]]),"erase prefix");
  for(let x of states(profiles[0]))for(let i=0;i<=3;i++)for(let j=0;j<=3;j++)assert(eq(forget(forget(x,i,profiles[0]),j,profiles[0]),forget(x,i+j,profiles[0])),"forget action");
  assert(eq(graph([1,2,1,2]).depth,[1,0,0,1]),"graph depth");assert(eq(graph([1,2,1,2]).period,[2,2,2,2]),"graph period");
  return {status:"PASS",manualExamples:5,forgetCases:states(profiles[0]).length*16};
 }
 return {profiles,ops,run,selftest};
}
module.exports=laboratory();
