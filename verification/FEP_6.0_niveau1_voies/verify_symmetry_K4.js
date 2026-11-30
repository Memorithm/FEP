/* FEP K=4: exhaustive full symmetrization check with integer counts. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const memo=new Map();function trees(a,b){const key=a+":"+b;if(memo.has(key))return memo.get(key);let v=[];if(a===b)v=[a];else for(let j=a;j<b;j++)for(const l of trees(a,j))for(const r of trees(j+1,b))v.push([l,r]);memo.set(key,v);return v;}
 function eval4(t,a){if(!Array.isArray(t))return a[t];const x=eval4(t[0],a),y=eval4(t[1],a),d=(y-x+4)%4;return(x+(d===1?1:d===3?-1:0)+4)%4;}
 let evaluations=0,checks=0,treeCount=0,lines=[];
 for(let n=1;n<=7;n++){
  const ts=trees(0,n-1),groups=new Map(),assignments=[];
  for(let m=0;m<4**n;m++){let a=[],v=m,c=[0,0,0,0];for(let i=0;i<n;i++){let x=v%4;a.push(x);c[x]++;v=Math.floor(v/4);}let key=c.join(",");if(!groups.has(key))groups.set(key,{c,size:0,index:groups.size});let g=groups.get(key);g.size++;assignments.push([a,g.index]);}
  const gs=[...groups.values()];for(const t of ts){let counts=new Int32Array(4*gs.length);for(const [a,i] of assignments){counts[4*i+eval4(t,a)]++;evaluations++;}for(const g of gs)for(let j=0;j<4;j++){assert(n*counts[4*g.index+j]===g.size*g.c[j],`sym n=${n}, group=${g.c}, phase=${j}`);checks++;}treeCount++;}
  lines.push(`n=${n}: ${ts.length} trees; ${gs.length} multisets; exact symmetrization identity holds`);
 }
 return [...lines,`${treeCount} tree/arity instances; ${evaluations} modular evaluations; ${checks} exact integer equalities`,"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
