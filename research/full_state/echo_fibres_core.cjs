/* FEP: exact echo fibres via occurrence and LCS dynamic programming. */
function echoFibres(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 const ceil=(n,d)=>(n+d-1n)/d;
 function scalarCount(r,n,d,S){
  assert(Number.isSafeInteger(r)&&r>=0&&r<=S&&n>=0n&&d>0n,"scalar input");
  if(n===0n)return r===0?BigInt(S)+1n:0n;
  let lo=ceil(BigInt(r)*d,n),hi=r===S?BigInt(S):ceil(BigInt(r+1)*d,n)-1n;
  if(hi>BigInt(S))hi=BigInt(S);
  return hi<lo?0n:hi-lo+1n;
 }
 // Only the distinct symbols of v can affect the LCS and matching.
 // Others are represented by a single weighted class. Matched force
 // multiplicities are factored out; unmatched occurrences have S choices.
 function histogram(v,m,p){
  const q=v.length,c=m.length;
  const alphabet=[...new Set(v)],counts=new Map(alphabet.map(s=>[s,[...v].filter(x=>x===s).length]));
  if(c>p.L||c>q||[...new Set(m)].some(s=>!counts.has(s)||[...m].filter(x=>x===s).length>counts.get(s)))return [];
  const prefixes=[new Map()];
  for(let s of m){let x=new Map(prefixes.at(-1));x.set(s,(x.get(s)||0)+1);prefixes.push(x);}
  const symbols=alphabet.map(s=>({s,mult:1}));if(p.B>alphabet.length)symbols.push({s:null,mult:p.B-alphabet.length});
  const result=[];let layer=new Map([["0|"+Array(q+1).fill(0).join(","),{k:0,row:Array(q+1).fill(0),w:1n}]]);
  for(let l=0;l<=p.L;l++){
   let H=new Map();
   for(let {k,row,w} of layer.values())if(k===c){let ell=row[q];H.set(ell,(H.get(ell)||0n)+w);}
   for(let [ell,w] of H)result.push({l,ell,w});
   if(l===p.L)break;
   let next=new Map();
   for(let {k,row,w} of layer.values())for(let {s,mult} of symbols){
    let matched=s!==null&&(prefixes[k].get(s)||0)<counts.get(s);
    if(matched&&(k===c||m[k]!==s))continue;
    let j=k+Number(matched);if(c-j>p.L-l-1)continue;
    let nr=[0];for(let i=0;i<q;i++)nr.push(s===v[i]?row[i]+1:Math.max(nr[i],row[i+1]));
    let key=j+"|"+nr.join(","),weight=w*(matched?1n:BigInt(mult)*BigInt(p.S));
    if(next.has(key))next.get(key).w+=weight;else next.set(key,{k:j,row:nr,w:weight});
   }
   layer=next;
  }
  return result;
 }
 function prepare(v,m,p){const H=histogram(v,m,p);return {v,m,B:p.B,L:p.L,S:p.S,H};}
 function count(y,b,p,prepared=null){
  let [m,r,t,s,h]=y,[v,rb,tb,sb,hb]=b;
  assert(m.length<=p.L&&v.length<=p.L&&h.length===m.length&&hb.length===v.length,"dimensions");
  assert(r>=0&&r<=p.S&&rb>=0&&rb<=p.S&&h.every(x=>Number.isSafeInteger(x)&&x>=1&&x<=p.S)&&hb.every(x=>Number.isSafeInteger(x)&&x>=1&&x<=p.S),"strength/resilience");
  // For fixed output, phase and polarity of the resident are unique.
  let ta=mod(t-tb,p.K),sa=s*sb,delta=mod(ta-tb,p.K),z=sa*sb*(p.K-2*Math.min(delta,p.K-delta));
  let used=new Map(),W=1n;
  for(let i=0;i<m.length;i++){
   let c=m[i],n=used.get(c)||0,ix=-1;
   for(let j=0;j<v.length;j++)if(v[j]===c&&n--===0){ix=j;break;}
   if(ix<0||h[i]>hb[ix])return 0n;
   if(h[i]===hb[ix])W*=BigInt(p.S-hb[ix]+1);
   used.set(c,(used.get(c)||0)+1);
  }
  let P=prepared||prepare(v,m,p);
  assert(P.v===v&&P.m===m&&P.B===p.B&&P.L===p.L&&P.S===p.S,"prepared mismatch");
  let sum=0n;
  for(let {l,ell,w} of P.H){
   let N=l+v.length,c=m.length;
   let num=N?2*p.K*N+(8*p.K+z)*(c+ell):1,den=N?10*p.K*N:5;
   sum+=w*scalarCount(r,BigInt(rb)*BigInt(num),BigInt(p.S)*BigInt(den),p.S);
  }
  return W*sum;
 }
 return {scalarCount,histogram,prepare,count,assert};
}
module.exports=echoFibres();
