/* FEP: partial symmetrization and depth signatures. Independent evaluation of the modular law. Node.js. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const memo=new Map();function trees(a,b){const key=a+":"+b;if(memo.has(key))return memo.get(key);let v=[];if(a===b)v=[a];else for(let j=a;j<b;j++)for(const l of trees(a,j))for(const r of trees(j+1,b))v.push([l,r]);memo.set(key,v);return v;}
 const last=t=>Array.isArray(t)?last(t[1]):t;
 function parents(t,p){if(!Array.isArray(t))return;p[last(t[0])]=last(t[1]);parents(t[0],p);parents(t[1],p);}
 function data(t,n){let p=Array(n).fill(-1);parents(t,p);let c=Array.from({length:n},()=>[]);for(let i=0;i<n-1;i++)c[p[i]].push(i);let d=Array(n).fill(0),b=c.map(x=>x.length);for(let i=0;i<n;i++){let x=i;while(p[x]>=0){const y=p[x];d[i]++;b[i]+=c[y].indexOf(x);x=y;}}return {p,d,b};}
 function fromDepth(d){let p=Array(d.length).fill(-1),s=[];for(let i=d.length-1;i>=0;i--){if(i<d.length-1){assert(d[i]>0&&d[i]<=s.length,"invalid depth");p[i]=s[d[i]-1];}s.length=d[i];s.push(i);}return p;}
 const evalK=(t,a,k)=>{if(!Array.isArray(t))return a[t];const x=evalK(t[0],a,k),y=evalK(t[1],a,k);const z=(y-x+k)%k;return (x+(0<2*z&&2*z<k?1:2*z>k?-1:0)+k)%k;};
 function choose(n,r){if(r<0||r>n)return 0;let x=1;for(let j=1;j<=r;j++)x=x*(n-j+1)/j;return x;}
 let count4=0,eval4=0,coef4=0,rank4=0,lines=[];
 for(let n=2;n<=9;n++){
  let sig=new Set(),ts=trees(0,n-1);
  for(const t of ts){const {p,d,b}=data(t,n);let recovered=[];
   for(let i=0;i<n;i++){
    const c=Array(n).fill(0),out=Array.from({length:n},()=>Array(4).fill(0));
    for(let mask=0;mask<2**(n-1);mask++){let a=Array(n).fill(0),m=0,j=0;a[i]=2;for(let k=0;k<n;k++)if(k!==i){a[k]=(mask>>j++)&1;m+=a[k];}let y=evalK(t,a,4);out[m][y]++;if(y===2)c[m]++;eval4++;}
    for(let m=0;m<n;m++){assert(c[m]===choose(n-1-d[i]-b[i],m-b[i]),`K4 n=${n},i=${i},m=${m}`);assert(out[m][0]+out[m][2]===(i===n-1?choose(n-1,m):choose(n-2,m)),"low parity");coef4++;}
    let depth=n-1-c.findLastIndex(x=>x>0);assert(depth===d[i],"depth K4");recovered.push(depth);
   }
   assert(JSON.stringify(fromDepth(recovered))===JSON.stringify(p),"K4 recovered tree");let key=recovered.join(",");assert(!sig.has(key),"K4 signature");sig.add(key);count4++;
  }
  lines.push(`K=4 n=${n}: ${ts.length} trees, depth recovered from partially symmetric coefficients`);
 }
 let countL=0,evalL=0,coefL=0;
 for(const k of [5,6,11,17])for(let n=2;n<=7;n++){
  const ts=trees(0,n-1),sig=new Set();
  for(const t of ts){const {p,d}=data(t,n),recovered=[];
   for(let i=0;i<n;i++){
    let coeff=Array.from({length:n},()=>Array(k).fill(0));
    for(let mask=0;mask<3**(n-1);mask++){let a=Array(n).fill(1),m=0,v=mask;for(let j=0;j<n;j++)if(j!==i){a[j]=v%3;v=Math.floor(v/3);if(a[j]!==1)m++;}
     a[i]=0;let y=evalK(t,a,k);a[i]=1;let z=evalK(t,a,k);coeff[m][y]++;coeff[m][z]--;evalL+=2;
    }
    const depth=coeff.findIndex(row=>row.some(x=>x!==0));assert(depth===d[i],`L depth K=${k} n=${n} i=${i}`);
    const want=Array(k).fill(0);if(depth%2){want[1]=1;want[2]=-1;}else{want[0]=1;want[1]=-1;}
    assert(coeff[depth].every((v,j)=>v===want[j]),`L leading K=${k},n=${n},i=${i},d=${depth}, got=${coeff[depth]}`);
    recovered.push(depth);coefL++;
   }
   assert(JSON.stringify(fromDepth(recovered))===JSON.stringify(p),"L recovered tree");const key=recovered.join(",");assert(!sig.has(key),"L signature");sig.add(key);countL++;
  }
  lines.push(`K=${k} n=${n}: ${ts.length} trees, depth recovered from leading polynomial coefficient`);
 }
 return [...lines,`${count4} K4 trees; ${eval4} K4 modular evaluations; ${coef4} coefficient and low-parity checks`,`${countL} ternary trees; ${evalL} ternary modular evaluations; ${coefL} leading coefficient checks`,"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
