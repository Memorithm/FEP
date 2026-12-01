/* FEP: exhaustive inverse assembly checks. */
function verify(F,L){
 const {assert}=F;function states(p){let out=[];function go(m,h){for(let r=0;r<=p.S;r++)for(let t=0;t<p.K;t++)for(let s of [-1,1])out.push([m,r,t,s,h]);if(m.length<p.L)for(let c=0;c<p.B;c++)for(let f=1;f<=p.S;f++)go(m+c,h.concat(f));}go("",[]);return out;}
 let checks=0,scalarChecks=0,massChecks=0,rows=[];
 for(let S=1;S<=12;S++)for(let g=-S;g<=S;g++)for(let r=0;r<=S;r++){let n=0;for(let x=0;x<=S;x++)n+=+(Math.min(S,Math.max(0,x+g))===r);assert(F.scalar(r,g,S)===BigInt(n),"scalar");scalarChecks++;}
 for(let p of L.profiles.slice(0,4)){let all=states(p),N=all.length,zero=0,single=0,max=0n;
  for(let b of all){let hist=new Map();for(let a of all){let k=JSON.stringify(L.ops.assemble(a,b,p));hist.set(k,(hist.get(k)||0)+1);}
   let mass=0n;for(let y of all){let f=F.count(y,b,p),n=hist.get(JSON.stringify(y))||0;assert(f===BigInt(n),"fibre "+JSON.stringify({p,b,y,n,f:String(f)}));mass+=f;checks++;if(!f)zero++;if(f===1n)single++;if(f>max)max=f;}assert(mass===BigInt(N),"mass");massChecks++;
  }rows.push({p,N,zero,single,max:String(max)});
 }
 const p={B:36,L:6,K:8,S:1000},b=["666666",1000,0,1,Array(6).fill(1000)],examples=[];
 for(let y of [["666666",1000,0,1,Array(6).fill(1000)],["066666",1000,0,1,Array(6).fill(1000)],["012345",1000,0,1,Array(6).fill(1000)],["",0,0,1,[]]])examples.push({b,y,count:String(F.count(y,b,p))});
 return {status:"PASS",checks,scalarChecks,massChecks,rows,examples};
}
process.stdout.write(JSON.stringify(verify(require('./assembly_fibres_core.cjs'),require('./full_state_core.cjs')),null,2)+'\n');
