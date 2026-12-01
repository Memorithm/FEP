/* FEP: compare inverse echo fibres with complete direct evaluation. */
function verify(F,L){
 const {assert}=F;
 function states(p){let out=[];function go(m,h){for(let r=0;r<=p.S;r++)for(let t=0;t<p.K;t++)for(let s of [-1,1])out.push([m,r,t,s,h]);if(m.length<p.L)for(let c=0;c<p.B;c++)for(let f=1;f<=p.S;f++)go(m+c,h.concat(f));}go("",[]);return out;}
 let scalarChecks=0,checks=0,forward=0,massChecks=0,zero=0,single=0,rows=[];
 for(let S=1;S<=12;S++)for(let n=0;n<=20;n++)for(let d=1;d<=20;d++){
  let h=Array(S+1).fill(0);for(let r=0;r<=S;r++)h[Math.min(S,Math.floor(r*n/d))]++;
  for(let r=0;r<=S;r++){assert(F.scalarCount(r,BigInt(n),BigInt(d),S)===BigInt(h[r]),"scalar");scalarChecks++;}
 }
 for(let p of L.profiles){
  let all=states(p),N=all.length,cache=new Map(),max=0n,localZero=0,localSingle=0;
  for(let b of all){
   let h=new Map();for(let x of all){let k=JSON.stringify(L.ops.echo(x,b,p));h.set(k,(h.get(k)||0)+1);forward++;}
   let mass=0n;
   for(let y of all){
    let k=b[0]+"|"+y[0];if(!cache.has(k))cache.set(k,F.prepare(b[0],y[0],p));
    let f=F.count(y,b,p,cache.get(k)),expected=BigInt(h.get(JSON.stringify(y))||0);
    assert(f===expected,"fibre mismatch "+JSON.stringify({p,b,y,expected:String(expected),f:String(f)}));
    mass+=f;checks++;if(!f)localZero++;if(f===1n)localSingle++;if(f>max)max=f;
   }
   assert(mass===BigInt(N),"mass");massChecks++;
  }
  zero+=localZero;single+=localSingle;rows.push({p,N,checks:N*N,zero:localZero,single:localSingle,max:max.toString(),compressedHistograms:cache.size});
 }
 let p={B:36,L:6,K:8,S:1000},b=["012345",1000,0,1,[1000,1000,1000,1000,1000,1000]];
 let examples=[];
 for(let y of [["",0,0,1,[]],["0",0,0,1,[1000]],["012345",1000,0,1,[1000,1000,1000,1000,1000,1000]],["012345",999,0,1,[1000,1000,1000,1000,1000,1000]]]){
  examples.push({b,y,fibre:F.count(y,b,p).toString()});
 }
 let empty=["",0,0,1,[]],n=(BigInt(p.S)+1n)*Array.from({length:p.L+1},(_,j)=>(BigInt(p.B)*BigInt(p.S))**BigInt(j)).reduce((a,b)=>a+b,0n);
 assert(F.count(empty,empty,p)===n,"empty entry exact maximum");
 examples.push({b:empty,y:empty,fibre:n.toString()});
 // Full-capacity output implies u=m, hence a product of scalar and force preimages.
 const repeated=["000111",1000,0,1,[10,20,30,40,50,60]],y=["000111",1000,0,1,[10,20,30,40,50,60]];
 const W=repeated[4].reduce((a,h)=>a*BigInt(p.S-h+1),1n),r=F.scalarCount(1000,11n,10n,1000);
 assert(F.count(y,repeated,p)===W*r,"full-capacity repeated closed form");
 examples.push({b:repeated,y,fibre:(W*r).toString()});
 return {status:"PASS",scalarChecks,checks,forward,massChecks,zero,single,rows,examples};
}
process.stdout.write(JSON.stringify(verify(require('./echo_fibres_core.cjs'),require('./full_state_core.cjs')),null,2)+'\n');
