/* FEP: compare exact fibre formulae with full-state enumeration. */
function verify(F,L){
 const {assert}=F;function states(p){let out=[];function go(m,h){for(let r=0;r<=p.S;r++)for(let t=0;t<p.K;t++)for(let s of [-1,1])out.push([m,r,t,s,h]);if(m.length<p.L)for(let c=0;c<p.B;c++)for(let f=1;f<=p.S;f++)go(m+c,h.concat(f));}go("",[]);return out;}
 function hist(all,f){let h=new Map();for(let x of all){let k=JSON.stringify(f(x));h.set(k,(h.get(k)||0)+1);}return h;}
 let checks=0,eraseChecks=0,forward=0,totals=0,zeroFibres=0,multipleFibres=0,profiles=[];
 for(let p of L.profiles){let all=states(p),N=all.length;assert(BigInt(N)===F.size(p),"state size");
 for(let d=0;d<=p.S+1;d++){let h=hist(all,a=>F.forget(a,d)),mass=0n;for(let y of all){let f=F.forgetCount(y,d,p);assert(f===BigInt(h.get(JSON.stringify(y))||0),"forget fibre");mass+=f;checks++;}assert(mass===BigInt(N)&&BigInt(h.size)===F.size(p,d),"forget image/mass");totals++;}
 let max=0n;
 for(let b of all){let h=hist(all,a=>L.ops.erase(a,b,p)),mass=0n;forward+=N;
 for(let y of all){let f=F.eraseCount(y,b,p);assert(f===BigInt(h.get(JSON.stringify(y))||0),"erase fibre "+JSON.stringify({p,b,y}));mass+=f;eraseChecks++;if(!f)zeroFibres++;if(f>1n)multipleFibres++;if(f>max)max=f;}
 assert(mass===BigInt(N),"erase mass");totals++;}
 profiles.push({p,N,maxEraseFibre:max.toString()});}
 // The reference alphabet has 36 symbols; no enumeration needed.
 const p={B:36,L:6,K:8,S:1000},ref=[];
 for(let d of [0,10,100,500,990,1000]){let y=["",0,0,1,[]],n=F.size(p,d),f=F.forgetCount(y,d,p);ref.push({d,image:n.toString(),emptyZeroFibre:f.toString(),capacityBits:Math.log2(Number(n))});}
 // Reference example with repeated prefix symbols; exact counts across all output lengths.
 const b=["aaa",1000,0,-1,[1000,500,250]],p2={B:36,L:6,K:8,S:1000};
 let example=F.eraseCount(["",0,0,1,[]],b,p2);assert(example>1n,"reference erasure");
 return {status:"PASS",forgetFibreChecks:checks,eraseFibreChecks:eraseChecks,forwardEraseEvaluations:forward,massImageChecks:totals,zeroFibres,multipleFibres,profiles,reference:ref,referenceEraseEmptyFibre:example.toString()};
}
process.stdout.write(JSON.stringify(verify(require('./information_fibres_core.cjs'),require('./full_state_core.cjs')),null,2)+'\n');
