/* FEP: complete quaternary Smith classification; exact affine certificates for large K. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const T=[[[[0,1],2],3],[[0,[1,2]],3],[[0,1],[2,3]],[0,[[1,2],3]],[0,[1,[2,3]]]];
 const P=[];function perms(a,b=[]){if(!a.length)P.push(b);else a.forEach((v,i)=>perms(a.filter((_,j)=>i!==j),[...b,v]));}perms([0,1,2,3]);
 function f(a,b,k){let d=mod(b-a,k);return mod(a+ +(d>0&&2*d<k)- +(2*d>k),k);}
 function ev(t,a,k){return Array.isArray(t)?f(ev(t[0],a,k),ev(t[1],a,k),k):a[t]}
 function col(t,a,k){let v=Array(k).fill(0);for(let p of P)v[ev(t,p.map(i=>a[i]),k)]++;return v;}
 function ranker(k,p){const rows=Array(k).fill(null);let n=0;return{add(v){if(n===k-1)return;v=v.map(x=>mod(x,p));for(let i=0;i<k;i++){let c=v[i];if(!c)continue;if(rows[i]){for(let j=i;j<k;j++)v[j]=mod(v[j]-c*rows[i][j],p);}else{let c1=1;while(c*c1%p!==1)c1++;for(let j=i;j<k;j++)v[j]=mod(v[j]*c1,p);rows[i]=v;n++;break;}}},rank(){return n;}}}
 let columns=0,ranks=0,lines=[];
 for(let k=4;k<=23;k++){
  const R=T.map(()=>[ranker(k,2),ranker(k,3)]);
  for(let b=0;b<k;b++)for(let c=b;c<k;c++)for(let d=c;d<k;d++){
   for(let i=0;i<5;i++){
    let v=col(T[i],[0,b,c,d],k);columns++;
    for(let p=0;p<2;p++){if(R[i][p].rank()===k-1)continue;for(let s=0;s<k;s++)R[i][p].add(v.slice(k-s).concat(v.slice(0,k-s)));}
   }
  }
  let got=R.map(z=>z.map(r=>r.rank()));
  let want=k===4?T.map(()=>[0,0]):k===6?[[2,5],[2,5],[0,4],[4,5],[4,5]]:k===8?[[6,7],[6,7],[5,7],[6,7],[6,7]]:T.map((_,i)=>i===2&&k>=9?[k-1- +(k%2===0),k-1- +(k%3===0)]:[k-1,k-1]);
  assert(JSON.stringify(got)===JSON.stringify(want),`K=${k}: ${JSON.stringify(got)}`);
  ranks+=10;lines.push(`K=${k}: ranks (F2,F3) ${JSON.stringify(got)}`);
 }
 // Exact symbolic certificate for all m>=12. A phase is affine a*m+b,
 // with canonical representative in [0,2m+e). A sign is decided by
 // its value at m=12 and the slope; ambiguous comparisons are rejected.
 const A=(a,b)=>[a,b],C=b=>A(0,b),add=(x,y)=>A(x[0]+y[0],x[1]+y[1]),neg=x=>A(-x[0],-x[1]),sub=(x,y)=>add(x,neg(y)),twice=x=>add(x,x);
 let signs=0,symbolic=0,checks=0;
 function sign(x){signs++;let s=Math.sign(12*x[0]+x[1]);assert(x[0]===0||s===Math.sign(x[0]),`ambiguous affine comparison ${x}`);return s;}
 function symF(a,b,e){let k=A(2,e),d=sub(b,a);if(sign(d)<0)d=add(d,k);assert(sign(d)>=0&&sign(sub(d,k))<0,"difference bounds");let cmp=sign(sub(twice(d),k));let y=add(a,C(sign(d)===0?0:cmp<0?1:cmp>0?-1:0));if(sign(y)<0)y=add(y,k);else if(sign(sub(y,k))>=0)y=sub(y,k);assert(sign(y)>=0&&sign(sub(y,k))<0,"phase bounds");return y;}
 function symEv(t,a,e){return Array.isArray(t)?symF(symEv(t[0],a,e),symEv(t[1],a,e),e):a[t];}
 function cert(i,e,a,expect){let got=new Map();for(let p of P){let v=symEv(T[i],p.map(j=>a[j]),e),key=v.join(",");got.set(key,(got.get(key)||0)+1);}
   let want=new Map(expect.map(([x,v])=>[x.join(","),v]));assert(got.size===want.size&&[...got].every(([k,v])=>want.get(k)===v),`symbolic column ${i},${e},${JSON.stringify(a)} got ${JSON.stringify([...got])}`);symbolic++;
   for(let m of [12,13,16,31,64,127]){let v=col(T[i],a.map(x=>x[0]*m+x[1]),2*m+e),w=Array(2*m+e).fill(0);for(let [x,c] of expect)w[x[0]*m+x[1]]+=c;assert(v.every((x,j)=>x===w[j]),"numeric replay");checks++;}
   lines.push(`certificate tree=${i+1}, K=2m+${e}, input=${JSON.stringify(a)}, column=${JSON.stringify(expect)}`);
 }
 for(let e of [0,1]){
  const local=(i,a,v)=>cert(i,e,a.map(C),v.map(([x,c])=>[C(x),c]));
  local(0,[0,0,1,4],[[0,6],[1,16],[2,2]]);
  local(1,[0,0,1,2],[[0,12],[1,10],[2,2]]);
  local(3,[0,0,1,3],[[0,2],[1,16],[2,6]]);
  local(4,[0,0,1,3],[[1,16],[2,8]]);
  local(0,[0,1,2,4],[[1,12],[2,11],[3,1]]);
  local(3,[0,1,2,4],[[1,9],[2,9],[3,6]]);
  if(e){
   cert(1,e,[C(0),C(1),C(2),A(1,1)],[[C(1),8],[C(2),10],[A(1,-1),5],[A(1,1),1]]);
   cert(4,e,[C(0),C(1),C(2),A(1,1)],[[C(1),13],[C(2),3],[C(3),2],[A(1,0),6]]);
  }else{
   cert(1,e,[C(0),C(1),C(2),A(1,0)],[[C(1),7],[C(2),11],[A(1,-2),5],[A(1,-1),1]]);
   cert(1,e,[C(0),C(2),C(3),A(1,1)],[[C(1),5],[C(2),7],[C(3),6],[A(1,-1),1],[A(1,0),5]]);
   cert(1,e,[C(0),C(1),C(3),A(1,1)],[[C(0),1],[C(1),11],[C(2),1],[C(3),5],[A(1,-1),1],[A(1,0),3],[A(1,1),2]]);
   cert(4,e,[C(0),C(1),C(4),A(1,2)],[[C(0),2],[C(1),6],[C(2),2],[C(3),4],[C(5),2],[A(1,1),2],[A(1,2),1],[A(1,3),3],[A(2,-1),2]]);
  }
 }
 lines.push(`${columns} normalized columns; ${ranks} exact modular ranks; ${symbolic} universal affine certificates, ${signs} sign decisions; ${checks} numeric certificate replays.`);
 lines.push("All assertions passed.");return lines.join("\n")+"\n";
}
process.stdout.write(verify());
