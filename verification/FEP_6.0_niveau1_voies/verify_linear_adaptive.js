/* FEP: linear adaptive recovery by alternating active prefixes; Node.js. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const memo=new Map();
 function trees(a,b){const key=a+":"+b;if(memo.has(key))return memo.get(key);let v=[];if(a===b)v=[a];else for(let j=a;j<b;j++)for(const l of trees(a,j))for(const r of trees(j+1,b))v.push([l,r]);memo.set(key,v);return v;}
 function evalPhase(t,a,k){if(!Array.isArray(t))return a[t];const x=evalPhase(t[0],a,k),y=evalPhase(t[1],a,k);if(k===0)return x+Math.sign(y-x);const m=Math.abs(k),d=(y-x+m)%m;return (x+(0<2*d&&2*d<m?1:2*d>m?-1:0)+m)%m;}
 const last=t=>Array.isArray(t)?last(t[1]):t;
 function parents(t,p){if(!Array.isArray(t))return;p[last(t[0])]=last(t[1]);parents(t[0],p);parents(t[1],p);}
 function rebuild(p){let c=Array.from({length:p.length},()=>[]);for(let i=0;i<p.length-1;i++)c[p[i]].push(i);function visit(j){let v=j;for(let i=c[j].length-1;i>=0;i--)v=[visit(c[j][i]),v];return v;}return visit(p.length-1);}
 function recover(n,oracle,expected=null){
  let path=[n-1],p=Array(n).fill(-1),calls=0,pops=0;
  for(let i=n-2;i>=0;i--){
   let d=path.length-1;
   function test(t){
    const a=Array(n).fill(1);a[i]=0;for(let j=0;j<=t;j++)a[path[j]]=(t-j)%2?0:2;
    const y=oracle(a),baseline=t%2?1:2;
    assert(y===1||y===a[n-1],"oracle output");
    const bit=y!==baseline;
    if(expected){const h=path.indexOf(expected[i]);assert(h>=0,"actual parent not on path");assert(bit===(h<=t&&(t-h)%2===0),`prefix query i=${i} t=${t} h=${h}`);}
    calls++;return bit;
   }
   let h=0;
   if(d>0){
    // First determines the parity. Then descend only through candidates of that parity.
    h=test(d-1)?d-1:d;
    while(h>=2&&test(h-2))h-=2;
   }
   p[i]=path[h];pops+=d-h;path.length=h+1;path.push(i);
  }
  assert(calls<=2*Math.max(0,n-2)+Math.floor(Math.max(0,n-2)/2),"global bound");
  assert(pops===n-path.length,"pop identity");
  return {tree:rebuild(p),calls,pops};
 }
 let total=0,checks=0,rows=[];
 for(let n=2;n<=11;n++){
  let max=0,ts=trees(0,n-1);
  for(const t of ts){let p=Array(n).fill(-1);parents(t,p);let r=recover(n,a=>evalPhase(t,a,5),p);assert(JSON.stringify(r.tree)===JSON.stringify(t),`reconstruct n=${n}`);max=Math.max(max,r.calls);checks+=r.calls;total++;}
  rows.push(`K=5 n=${n}: trees=${ts.length}; max queries=${max}; bound=${2*(n-2)+Math.floor((n-2)/2)}`);
 }
 let seed=20261130;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
 function randomTree(a,b){if(a===b)return a;let j=a+rnd(b-a);return [randomTree(a,j),randomTree(j+1,b)];}
 let larger=0,largerQueries=0;
 for(const k of [0,5,6,7,9,11,13,17,31,59,127,-17,-24])for(const n of [16,32,64,128])for(let s=0;s<25;s++){
  const t=randomTree(0,n-1),p=Array(n).fill(-1);parents(t,p);
  const r=recover(n,a=>evalPhase(t,a,k),p);assert(JSON.stringify(r.tree)===JSON.stringify(t),`random K=${k} n=${n}`);larger++;largerQueries+=r.calls;
 }
 return [...rows,`${total} exhaustive tree reconstructions; ${checks} exact prefix oracle checks`,`${larger} seeded reconstructions across 13 signed/zero/prime/composite modules; ${largerQueries} exact prefix oracle checks`,"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
