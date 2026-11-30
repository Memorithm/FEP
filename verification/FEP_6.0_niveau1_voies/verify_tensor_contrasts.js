/* FEP: contrast generation by tensor evaluation differences. The rotated edge rank is valid over any field. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const memo=new Map();function trees(a,b){const key=a+":"+b;if(memo.has(key))return memo.get(key);let v=[];if(a===b)v=[a];else for(let j=a;j<b;j++)for(const l of trees(a,j))for(const r of trees(j+1,b))v.push([l,r]);memo.set(key,v);return v;}
 function evalPhase(t,a,k){if(!Array.isArray(t))return a[t];const x=evalPhase(t[0],a,k),y=evalPhase(t[1],a,k);const d=(y-x+k)%k;return (x+(0<2*d&&2*d<k?1:2*d>k?-1:0)+k)%k;}
 const rankFromEdges=(k,x,y)=>{const p=Array.from({length:k},(_,j)=>j);function root(i){while(p[i]!==i)i=p[i];return i;}let r=0;for(let j=0;j<k;j++){const a=root((x+j)%k),b=root((y+j)%k);if(a!==b){p[a]=b;r++;}}return r;};
 let pairs=0,columns=0,rows=[];
 for(const k of [4,5,6,9,11,17,31])for(let n=3;n<=6;n++){
  const ts=trees(0,n-1),N=3**n,table=ts.map(()=>new Uint8Array(N));
  for(let m=0;m<N;m++){let a=[],v=m;for(let i=0;i<n;i++){a.push(v%3);v=Math.floor(v/3);}
   for(let j=0;j<ts.length;j++)table[j][m]=evalPhase(ts[j],a,k);
  }
  let count=0;
  for(let i=0;i<ts.length;i++)for(let j=i+1;j<ts.length;j++){
   let found=false;
   for(let m=0;m<N;m++){
    const x=table[i][m],y=table[j][m];columns++;if(x===y)continue;
    assert(Math.abs(x-y)===(k===4?2:1),`distance ${k},${n},${m}`);
    assert(rankFromEdges(k,x,y)===(k===4?2:k-1),"rotated witness rank");found=true;
   }
   assert(found,`distinct ${k},${n},${i},${j}`);count++;pairs++;
  }
  rows.push(`K=${k}, n=${n}: ${count} pairs; each has a rank-generating ternary witness`);
 }
 // Symmetrized associator on the repeated-index tensor (e0,e0,e2).
 let sym=0;
 for(let k=5;k<=128;k++){
  const v=Array(k).fill(0);for(const a of [[0,0,2],[0,2,0],[2,0,0]]){v[evalPhase([[0,1],2],a,k)]+=2;v[evalPhase([0,[1,2]],a,k)]-=2;}
  assert(v.every((x,j)=>x===(j===0?4:j===1?-4:0)),`sym witness ${k}`);sym++;
 }
 return [...rows,`${pairs} distinct tree pairs; ${columns} ternary evaluation differences checked`,`${sym} symmetrized associator witnesses K=5..128`,"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
