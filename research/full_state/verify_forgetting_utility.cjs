/* FEP: compare right-assembly signatures and forgetting fibres. */
function verify(U,L){
 const {assert}=U,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),key=JSON.stringify;
 function states(p){let out=[];function go(m,h){for(let r=0;r<=p.S;r++)for(let t=0;t<p.K;t++)for(let s of [-1,1])out.push([m,r,t,s,h]);if(m.length<p.L)for(let c=0;c<p.B;c++)for(let f=1;f<=p.S;f++)go(m+c,h.concat(f));}go("",[]);return out;}
 let pairChecks=0,probeChecks=0,forgetChecks=0,safeChecks=0,unsafeChecks=0,rows=[];
 for(let p of [...L.profiles,{B:2,L:1,K:3,S:8}]){
  let all=states(p),N=all.length,reps=new Map(),outputs=new Map(),t=U.tau(p),empty=["",0,0,1,[]];
  for(let b of all){let sig=key(U.signature(b,p)),out=key(L.ops.assemble(empty,b,p));if(!reps.has(sig))reps.set(sig,b);
   if(outputs.has(out))assert(outputs.get(out)===sig,"empty separates");else outputs.set(out,sig);
   assert(eq(L.ops.assemble(empty,b,p),L.ops.assemble(empty,reps.get(sig),p)),"empty probe");probeChecks++;
   for(let a of all){assert(eq(L.ops.assemble(a,b,p),L.ops.assemble(a,reps.get(sig),p)),"signature sufficiency");pairChecks++;}
  }
  assert(BigInt(reps.size)===U.classes(p),"quotient size");let horizons=[];
  for(let d=0;d<=p.S+1;d++){let groups=new Map(),ambiguous=0,seen=new Set();
   for(let b of all){let y=U.forget(b,d),sig=key(U.signature(b,p)),k=key(y);seen.add(key(U.signature(y,p)));
    if(!groups.has(k))groups.set(k,{y,sigs:new Set()});groups.get(k).sigs.add(sig);forgetChecks++;
    if(d<t){assert(eq(U.restore(y,d,p),U.signature(b,p)),"safe decoding");safeChecks++;}
   }
   for(let {y,sigs} of groups.values()){let expected=d<t||y[0].length===p.L&&y[1]>0;assert((sigs.size===1)===expected,"local criterion");if(sigs.size>1)ambiguous++;}
   assert(BigInt(seen.size)===U.classes(p,d),"post forget quotient");assert((ambiguous===0)===(d<t),"sharp horizon");if(d>=t)unsafeChecks++;
   horizons.push({d,outputs:groups.size,ambiguous,activeClasses:seen.size-1});
  }
  rows.push({p,N,tau:t,classes:reps.size,horizons});
 }
 const p={B:36,L:6,K:8,S:1000},a=["0",1000,0,1,[1000]],empty=["",0,0,1,[]],b=["0",1000,0,1,[250]],y=U.forget(b,1);
 assert(eq(U.restore(y,1,p),U.signature(b,p))&&U.signature(y,p)===null,"decodable but execution changes");
 assert(!eq(L.ops.assemble(empty,b,p),L.ops.assemble(empty,y,p)),"actual admission changed");
 let be=["0",0,0,1,[1]],ce=["",0,0,1,[]];assert(eq(U.forget(be,1),U.forget(ce,1))&&!eq(L.ops.echo(a,be,p),L.ops.echo(a,ce,p)),"echo unsafe");
 let br=["0",1,0,-1,[1]],cr=["",0,0,-1,[]],ar=["0",1000,0,1,[1]];
 assert(eq(U.forget(br,1),U.forget(cr,1))&&!eq(L.ops.erase(ar,br,p),L.ops.erase(ar,cr,p)),"erase unsafe");
 const reference=[0,1,10,100,249,250,500,990,1000].map(d=>({d,classes:U.classes(p,d).toString(),classCapacityBits:Math.log2(Number(U.classes(p,d))),...U.entropy(p,d)}));
 return {status:"PASS",pairChecks,probeChecks,forgetChecks,safeChecks,unsafeChecks,rows,reference,witnesses:{assembly:{b,forgotten:y,before:L.ops.assemble(empty,b,p),after:L.ops.assemble(empty,y,p)},echo:{a,be,ce,before:L.ops.echo(a,be,p),other:L.ops.echo(a,ce,p)},erase:{ar,br,cr,before:L.ops.erase(ar,br,p),other:L.ops.erase(ar,cr,p)}}};
}
process.stdout.write(JSON.stringify(verify(require('./forgetting_utility_core.cjs'),require('./full_state_core.cjs')),null,2)+'\n');
