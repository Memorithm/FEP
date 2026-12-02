'use strict';
function verify(){
 const P=64,mods=Array.from({length:22},(_,i)=>i+3),degrees=[2,3,4,5,6,7,8],gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,m)=>(a%m+m)%m,assert=(x,s)=>{if(!x)throw Error(s)};
 const poly={2:[1,-6,6],3:[0,1,-3,2],4:[-1,0,30,-60,30],5:[0,-1,0,10,-15,6],6:[1,0,-21,0,105,-126,42],7:[0,1,0,-7,0,21,-21,6],8:[-1,0,20,0,-70,0,140,-120,30]};
 const scale={2:6,3:2,4:30,5:6,6:42,7:6,8:30};
 const mu=Array(P+1).fill(0),div=Array.from({length:P+1},()=>[]);mu[1]=1;for(let i=1;i<=P;i++)for(let j=i+i;j<=P;j+=i)mu[j]-=mu[i];
 for(let d=1;d<=P;d++)for(let j=d;j<=P;j+=d)div[j].push(d);
 const pow=(x,r)=>BigInt(x)**BigInt(r),binom=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n+1-i)/BigInt(i);return b};
 const evalP=(n,m,v)=>poly[n].reduce((s,c,k)=>s+BigInt(c)*pow(m,n-k)*pow(v,k),0n);
 const cy=new Map();
 function cycl(n){if(cy.has(n))return cy.get(n);let a=Array(n+1).fill(0n);a[0]=-1n;a[n]=1n;for(let d=1;d<n;d++)if(n%d===0){const b=cycl(d),c=Array(a.length-b.length+1).fill(0n);for(let i=c.length-1;i>=0;i--){c[i]=a[i+b.length-1];for(let j=0;j<b.length;j++)a[i+j]-=c[i]*b[j]}assert(a.every(x=>x===0n),"division");a=c}cy.set(n,a);return a}
 let characterCount=0,coefficients=0,nonzero=0,zero=0,momentChecks=0,visits=0,reflection=0,projection=0,primitive=0,signature=0,primePower=0,shiftChecks=0,noncyclic=0;const byDegree=degrees.map(n=>({n,nonzero:0,zero:0,primitive:0}));
 for(const m of mods){
  const U=Array.from({length:m},(_,i)=>i).filter(i=>gcd(i,m)===1),h=U.length,cp=cycl(h);
  const reduce=a=>{a=a.slice();for(let i=a.length-1;i>=cp.length-1;i--){const c=a[i];for(let j=0;j<cp.length;j++)a[i-cp.length+1+j]-=c*cp[j]}return a.slice(0,cp.length-1)};
  const Z=()=>Array(h).fill(0n),eq=(a,b)=>reduce(a.map((x,i)=>x-b[i])).every(x=>x===0n),add=(a,b,k)=>{for(let i=0;i<h;i++)a[i]+=k*b[i];return a},shift=(a,k)=>{const b=Z();for(let i=0;i<h;i++)b[mod(i+k,h)]+=a[i];return b};
  let H=[1],chars=[new Map([[1,0]])];if(!U.some(g=>{let v=1,k=0;do{v=mod(v*g,m);k++}while(v!==1);return k===h}))noncyclic++;
  for(const g of U)if(!H.includes(g)){let v=g,k=1;while(!H.includes(v)){v=mod(v*g,m);k++}const next=[];for(const c of chars)for(let t=0;t<h;t++)if(mod(k*t,h)===c.get(v)){const cc=new Map();let w=1;for(let l=0;l<k;l++){for(const a of H)cc.set(mod(w*a,m),mod(c.get(a)+l*t,h));w=mod(w*g,m)}next.push(cc)}chars=next;H=[...chars[0].keys()]}
  assert(chars.length===h,"characters");characterCount+=h;
  const moments=Array.from({length:P+1},()=>Array(m));
  for(let p=1;p<=P;p++)for(const j of U){const A=Array(8).fill(0n);for(let q=1;m*q<j*p;q++){visits++;if(gcd(p,q)===1)for(let l=0;l<8;l++)A[l]+=pow(q,l)}moments[p][j]=A}
  for(const n of degrees){const r=n-1,stat=byDegree[n-2],Q=Array.from({length:P+1},()=>Array(m).fill(0n));
   for(let p=1;p<=P;p++)for(const j of U){
    let a=div[p].reduce((s,d)=>s+BigInt(mu[d])*pow(d,r)*evalP(n,m,j*(p/d)),0n);
    for(let l=0;l<=r;l++)a-=BigInt(scale[n]*n*m)*binom(r,l)*pow(j*p,r-l)*pow(-m,l)*moments[p][j][l];
    const b=div[p].reduce((s,d)=>s+BigInt(mu[d])*pow(d,r)*evalP(n,m,mod(j*(p/d),m)),0n);
    assert(a===b,"moment "+[m,n,p,j]);Q[p][j]=a;momentChecks++;
   }
   for(let p=1;p<=P;p++)for(const j of U){assert(Q[p][m-j]===BigInt((-1)**n)*Q[p][j],"reflection");reflection++}
   for(const c of chars){
    const prim=div[m].filter(d=>d<m).every(d=>U.some(j=>mod(j,d)===mod(1,d)&&c.get(j)!==0)),odd=c.get(m-1)!==0,match=odd===(n%2===1);
    const F=Array.from({length:m},(_,v)=>{const a=Z();for(const j of U)a[mod(-c.get(j),h)]+=evalP(n,m,mod(j*v,m));return a}),D=F[1];
    if(prim){coefficients++;stat.primitive++;if(match){assert(!eq(D,Z()),"nonzero");nonzero++;stat.nonzero++}else{assert(eq(D,Z()),"zero");zero++;stat.zero++}}
    const V=Array.from({length:P+1},()=>Z());
    for(let p=1;p<=P;p++){
     const a=Z(),b=Z(),s=Z(),sector=Z();for(const j of U)a[mod(-c.get(j),h)]+=Q[p][j];
     for(const d of div[p]){
      const v=p/d,g=gcd(v,m),k=m/g,weight=BigInt(mu[d])*pow(d,r);
      add(b,F[mod(v,m)],weight);if(g===1)s[c.get(mod(v,m))]+=weight;
      const ker=U.filter(j=>mod(j,k)===mod(1,k));if(ker.some(j=>c.get(j)!==0))continue;
      const u=U.find(j=>mod(j,k)===mod(v/g,k)),B=Z();
      for(const j of U)B[mod(-c.get(j),h)]+=pow(g,n)*evalP(n,k,mod(j,k));
      add(sector,shift(B,c.get(u)),weight);shiftChecks++;
     }
     assert(eq(a,b)&&eq(a,sector),"projection sector");projection++;V[p]=a;
     if(!match)assert(eq(a,Z()),"parity");
     if(prim){const z=Z();for(let i=0;i<h;i++)if(s[i])add(z,shift(D,i),s[i]);assert(eq(a,z),"primitive");primitive++;
      if(match){
       const restored=Z(),target=Z();for(const d of div[p]){const J=div[d].reduce((s,e)=>s+BigInt(mu[e])*pow(d/e,r),0n);add(restored,V[p/d],J);if(gcd(p/d,m)===1)add(target,shift(D,c.get(mod(p/d,m))),BigInt(mu[d]))}
       assert(eq(restored,target),"restore");signature++;
       let f=Z();f[0]=1n;let v=p;
       for(let l=2;l<=v;l++)if(v%l===0){let e=0;while(v%l===0){e++;v/=l}if(gcd(l,m)!==1)f=e===1?f.map(x=>-x*pow(l,r)):Z();else{const k=c.get(mod(l,m));f=add(shift(f,k*e),shift(f,k*(e-1)),-pow(l,r))}}
       assert(eq(f,s),"prime powers");primePower++;
      }
     }
    }
   }
  }
 }
 return {P,mods,degrees,characterCount,noncyclic,coefficients,nonzero,zero,momentChecks,visits,reflection,projection,primitive,signature,primePower,shiftChecks,byDegree};
}
console.log(JSON.stringify(verify()));
