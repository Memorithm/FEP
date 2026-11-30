/* FEP K=4: exact nonadaptive separation and linear adaptive reconstruction. Node.js, no dependencies. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const memo=new Map();
 function trees(a,b){const key=a+":"+b;if(memo.has(key))return memo.get(key);let v=[];if(a===b)v=[a];else for(let j=a;j<b;j++)for(const l of trees(a,j))for(const r of trees(j+1,b))v.push([l,r]);memo.set(key,v);return v;}
 const last=t=>Array.isArray(t)?last(t[1]):t;
 function parents(t,p){if(!Array.isArray(t))return;const l=last(t[0]),r=last(t[1]);p[l]=r;parents(t[0],p);parents(t[1],p);}
 function ancestor(p,i,j){for(let x=p[i];x!==undefined;x=p[x])if(x===j)return true;return false;}
 function eval4(t,a){if(!Array.isArray(t))return a[t];const x=eval4(t[0],a),y=eval4(t[1],a),d=(y-x+4)%4;return (x+(d===1?1:d===3?-1:0)+4)%4;}
 function probe(n,i,j){return Array.from({length:n},(_,k)=>(k===i?2:0)+(k>=i&&k!==j?1:0));}
 function query(t,n,i,j){return eval4(t,probe(n,i,j))>=2;}
 function adaptive(t,n){let stack=[0],calls=0;
  for(let j=1;j<n;j++){let children=[];while(stack.length){let i=last(stack[stack.length-1]);if(j!==n-1){calls++;if(query(t,n,i,j))break;}children.push(stack.pop());}let v=j;for(const c of children)v=[c,v];stack.push(v);}
  assert(stack.length===1,"stack");return [stack[0],calls];}
 function pair(n,i,j){let b=j;for(let x=j-1;x>i;x--)b=[x,b];let t=[[i,b],j+1],u=[i,[b,j+1]];for(let x=j+2;x<n;x++){t=[t,x];u=[u,x];}for(let x=i-1;x>=0;x--){t=[x,t];u=[x,u];}return [t,u];}
 function selector(t,low){if(!Array.isArray(t))return t;const l=t[0],r=t[1];return selector(low[last(l)]===low[last(r)]?l:r,low);}
 let count=0,queries=0,critical=0,patterns=0,lines=[];
 for(let n=2;n<=10;n++){
  let max=0,ts=trees(0,n-1),probes=[];for(let i=0;i<n-2;i++)for(let j=i+1;j<n-1;j++)probes.push([i,j]);
  const sigs=new Set();
  for(const t of ts){let p=[];parents(t,p);let sig="";
   for(const [i,j] of probes){let v=query(t,n,i,j);assert(v===!ancestor(p,i,j),`ancestry ${n},${i},${j}`);sig+=+v;queries++;}
   assert(!sigs.has(sig),"signature collision");sigs.add(sig);
   const [got,calls]=adaptive(t,n);assert(JSON.stringify(got)===JSON.stringify(t),`recovery ${JSON.stringify(t)} ${JSON.stringify(got)}`);assert(calls<=Math.max(0,2*n-5),"bound");max=Math.max(max,calls);count++;
  }
  for(const [i,j] of probes){const [t,u]=pair(n,i,j);critical++;
   for(let mask=0;mask<2**(n-1);mask++){let low=Array.from({length:n},(_,k)=>(mask>>k)&1);
    let s=selector(t,low),z=selector(u,low);let first=low.indexOf(0),lastOne=low.lastIndexOf(1);
    assert((s!==z)===(first===i&&lastOne===j),`critical ${n},${i},${j},${mask}`);
    if(s!==z)assert(s===j+1&&z===i,"selected leaves");
    const a=low.map((v,k)=>v+2*(k===s));assert(eval4(t,a)>=2,"selector T");assert((eval4(u,a)>=2)===(s===z),"selector U");
    patterns++;
   }
  }
  lines.push(`n=${n}: trees=${ts.length}; fixed probes=${probes.length}; maximum adaptive queries=${max}`);
 }
 return [...lines,`${count} exhaustive tree reconstructions; ${queries} ancestry probe checks`,`${critical} critical pairs; ${patterns} low-bit pattern checks with modular evaluation`,"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
