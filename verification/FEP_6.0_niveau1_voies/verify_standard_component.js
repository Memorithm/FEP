/* FEP: standard-isotypic witnesses by subtracting two marked positions. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const memo=new Map();function trees(a,b){const key=a+":"+b;if(memo.has(key))return memo.get(key);let v=[];if(a===b)v=[a];else for(let j=a;j<b;j++)for(const l of trees(a,j))for(const r of trees(j+1,b))v.push([l,r]);memo.set(key,v);return v;}
 function evalPhase(t,a,k){if(!Array.isArray(t))return a[t];const x=evalPhase(t[0],a,k),y=evalPhase(t[1],a,k);const z=(y-x+k)%k;return (x+(0<2*z&&2*z<k?1:2*z>k?-1:0)+k)%k;}
 let evals=0,pairs=0,evenFull=0,evenReduced=0,lines=[];
 for(const k of [5,6,11,17])for(let n=3;n<=7;n++){
  let ts=trees(0,n-1),sigs=new Set(),paritySigs=[];
  for(const t of ts){
   let D=[];
   for(let i=0;i<n;i++){let c=Array.from({length:n},()=>[0,0,0]);for(let m=0;m<3**(n-1);m++){let a=Array(n).fill(1),v=m,d=0;for(let j=0;j<n;j++)if(j!==i){a[j]=v%3;v=Math.floor(v/3);if(a[j]!==1)d++;}a[i]=0;let y=evalPhase(t,a,k);a[i]=1;let z=evalPhase(t,a,k);c[d][y]++;c[d][z]--;evals+=2;}D.push(c);}
   assert(D[n-1].every(c=>c[2]===0),"root marker support");
   assert(D[n-2].every(c=>c[0]===0),"child marker support");
   let sig=[],ps=[];for(let i=0;i<n-1;i++)for(let d=0;d<n;d++){const c=D[i][d].map((x,j)=>x-D[n-1][d][j]);sig.push(...c);ps.push(c[1]);}
   let key=sig.join(",");assert(!sigs.has(key),`standard collision K=${k} n=${n}`);sigs.add(key);paritySigs.push(ps.join(","));
  }
  let f=0,r=0;for(let i=0;i<ts.length;i++)for(let j=i+1;j<ts.length;j++){pairs++;if(k%2===0){if(paritySigs[i]!==paritySigs[j]){f++;evenFull++;}else{r++;evenReduced++;}}}
  lines.push(`K=${k}, n=${n}: ${ts.length} distinct standard signatures`+(k%2===0?`; parity distinguishing pairs=${f}, other pairs=${r}`:""));
 }
 return [...lines,`${evals} modular evaluations; ${pairs} tree pairs`,`${evenFull} even-module pairs with a rank-maximal witness in this standard probe family; ${evenReduced} not certified by the parity test`,"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
