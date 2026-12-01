/* FEP: exact right-assembly observational quotient and forgetting protection. */
function utility(){
 const mod=(a,k)=>(a%k+k)%k;
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const tau=p=>Math.ceil(p.S/4);
 function signature(b,p){let m="",h=[];for(let j=0;j<b[0].length;j++){let e=Math.min(b[1],b[4][j]);if(e>=tau(p)){m+=b[0][j];h.push(e);}}return m.length?[m,b[2],b[3],h]:null;}
 function restore(y,d,p){assert(Number.isSafeInteger(d)&&d>=0&&d<tau(p),"outside safe horizon");return signature([y[0],y[1]===0?0:y[1]+d,y[2],y[3],y[4].map(h=>h+d)],p);}
 function forget(x,d){let h=x[4].map(v=>v-d);return [[...x[0]].filter((_,j)=>h[j]>0).join(""),Math.max(0,x[1]-d),x[2],x[3],h.filter(v=>v>0)];}
 function classes(p,d=0){let a=BigInt(p.B)*BigInt(Math.max(0,p.S-tau(p)+1-d)),s=0n;for(let j=1;j<=p.L;j++)s+=a**BigInt(j);return 1n+2n*BigInt(p.K)*s;}
 function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;}
 function entropy(p,d){d=Math.min(d,p.S);let {B,L,K,S}=p;let N=2n*BigInt(K)*BigInt(S+1)*Array.from({length:L+1},(_,j)=>BigInt(B*S)**BigInt(j)).reduce((a,b)=>a+b,0n);
 let loss=0,mass=0n,single=0n;for(let l=0;l<=L;l++){let w=BigInt(B*(S-d))**BigInt(l),f=0n;for(let j=0;j<=L-l;j++)f+=choose(l+j,j)*BigInt(B*d)**BigInt(j);
 for(let [cnt,r] of [[1n,BigInt(d+1)],[BigInt(S-d),1n]]){let fibre=f*r,n=2n*BigInt(K)*w*cnt,m=n*fibre;mass+=m;loss+=Number(m)/Number(N)*Math.log2(Number(fibre));if(fibre===1n)single+=m;}}
 assert(mass===N,"mass");return {d,lossBits:loss,uniqueProbability:Number(single)/Number(N)};}
 return {tau,signature,restore,forget,classes,entropy,assert};
}
module.exports=utility();
