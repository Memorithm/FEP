/* FEP: exact fibres of temporal forgetting and targeted erasure. */
function fibres(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const mod=(a,k)=>(a%k+k)%k;
 function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;}
 function geometric(a,L){let v=1n,s=1n;for(let j=1;j<=L;j++){v*=a;s+=v;}return s;}
 function valid(y,p){return y[0].length<=p.L&&y[4].length===y[0].length&&y[4].every(h=>Number.isInteger(h)&&h>=1&&h<=p.S)&&Number.isInteger(y[1])&&y[1]>=0&&y[1]<=p.S;}
 function scalar(r,d,S){return r===0?BigInt(Math.min(d,S)+1):r+d<=S?1n:0n;}
 function forgetCount(y,d,p){assert(valid(y,p)&&Number.isSafeInteger(d)&&d>=0,"admission");d=Math.min(d,p.S);let l=y[0].length;if(y[4].some(h=>h>p.S-d))return 0n;
 let f=scalar(y[1],d,p.S);if(!f)return 0n;let a=BigInt(p.B)*BigInt(d),v=1n,c=0n;for(let j=0;j<=p.L-l;j++){c+=choose(l+j,j)*v;v*=a;}return f*c;}
 function size(p,d=0){d=Math.min(d,p.S);let s=p.S-d;return 2n*BigInt(p.K)*BigInt(s+1)*geometric(BigInt(p.B)*BigInt(s),p.L);}
 function forget(a,d){let h=a[4].map(v=>v-d);return [[...a[0]].filter((_,i)=>h[i]>0).join(""),Math.max(0,a[1]-d),a[2],a[3],h.filter(v=>v>0)];}
 function eraseCount(y,b,p){
  assert(valid(y,p)&&valid(b,p),"admission");let q=b[0].length,l=y[0].length,dd=mod(y[2]-b[2],p.K),z=y[3]*b[3]*(p.K-2*Math.min(dd,p.K-dd));
  if(!q||z>=0)return 1n;
  let c=b[4].map(h=>Math.floor(Math.min(h,b[1])*(-z)/p.K));if(c.every(x=>x===0))return 1n;
  let D=c.reduce((a,b)=>a+b,0),dp=Array.from({length:Math.min(q,l)+1},()=>Array(D+1).fill(0n));dp[0][0]=1n;
  // dp[k][s] counts ordered original prefix strengths with k survivors and total loss s.
  let cap=dp.length-1,oldMax=0;
  for(let j=0;j<q;j++){
   let nd=Array.from({length:cap+1},()=>Array(D+1).fill(0n)),cj=c[j],newMax=oldMax+cj;
   for(let k=0;k<=Math.min(j,cap);k++){
    // Deleted strength h=1..cj: convolution by a block of ones.
    if(cj){let w=0n;for(let s=0;s<=newMax;s++){if(s>=1&&s-1<=oldMax)w+=dp[k][s-1];if(s-cj-1>=0&&s-cj-1<=oldMax)w-=dp[k][s-cj-1];nd[k][s]+=w;}}
    // Surviving strength uniquely reconstructed from the next output symbol.
    if(k<cap&&b[0][j]===y[0][k]&&y[4][k]+cj<=p.S)
     for(let s=0;s<=oldMax;s++)nd[k+1][s+cj]+=dp[k][s];
   }
   dp=nd;oldMax=newMax;
  }
  let out=y[0].startsWith(b[0])?0n:1n;
  for(let k=0;k<=cap;k++)if(q+l-k<=p.L)
   for(let s=0;s<=D;s++)if(dp[k][s])out+=dp[k][s]*scalar(y[1],Math.floor(s/q),p.S);
  return out;
 }
 return {forgetCount,eraseCount,size,forget,assert};
}
module.exports=fibres();
