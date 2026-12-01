'use strict';
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,p)=>(a%p+p)%p;
 const direction=(p,q,d)=>{let t=mod(d*q,p);return t===0||2*t===p?0:2*t<p?1:-1};
 const op=(p,q,a,b)=>mod(a+direction(p,q,b-a),p);
 let profiles=0,principal=0,translationChecks=0,propagations=0,exceptional=0,subsets=0,partitions=0;
 for(let p=3;p<=64;p++)for(let q=1;q<p;q++)if(gcd(p,q)===1){
   profiles++;
   const f=(a,b)=>op(p,q,a,b);
   for(let d=1;d<=p/2;d++){
     let par=Array.from({length:p},(_,i)=>i),queue=[],find=a=>par[a]===a?a:par[a]=find(par[a]);
     const join=(a,b)=>{let x=find(a),y=find(b);if(x===y)return;par[x]=y;queue.push([a,b])};
     join(0,d);for(let i=0;i<queue.length;i++){let [a,b]=queue[i];for(let z=0;z<p;z++){join(f(a,z),f(b,z));join(f(z,a),f(z,b));translationChecks+=2}}
     const classes=new Set(par.map((_,i)=>find(i))).size;principal++;
     const expected=p===3&&q===1?2:p===4&&d===2?3:1;
     assert(classes===expected,`principal ${p}/${q} d=${d}`);
   }
   if(p>=5&&2*q<p){
     const u=d=>direction(p,q,d);
     let b=Array.from({length:p},(_,i)=>i).find(i=>u(i)===1&&u(i-1)===1);
     if(b!==undefined){assert(f(0,b)===1&&f(1,b)===2,"adjacent shift");propagations++}
     else {
       assert(q===Math.ceil(p/2)-1&&u(2)===-1&&u(3)===1,"exceptional arithmetic");
       assert(f(0,-1)===p-1&&f(1,-1)===2&&f(p-1,2)===0,"exceptional propagation");exceptional++;
     }
   }
   if(p<=14&&2*q>p){
     for(let mask=1;mask<2**p;mask++){
       const A=Array.from({length:p},(_,i)=>i).filter(i=>mask>>i&1);
       const closed=A.every(a=>A.every(b=>mask>>f(a,b)&1));
       const expected=A.length===1||A.length===p||(A.length===2&&2*(A[1]-A[0])===p);
       assert(closed===expected,"repulsive submagma");subsets++;
     }
   }
   if(p<=8){
     let a=Array(p).fill(0),accepted=0;
     function rec(k,m){
       if(k<p){for(let j=0;j<=m+1;j++){a[k]=j;rec(k+1,Math.max(m,j))}return}
       partitions++;
       const seen=new Map();
       for(let i=0;i<p;i++)for(let j=0;j<p;j++){
         const key=a[i]*p+a[j],v=a[f(i,j)];
         if(seen.has(key)&&seen.get(key)!==v)return;
         seen.set(key,v);
       }
       accepted++;
     }
     rec(1,0);
     assert(accepted===(p===4||p===3&&q===1?5:2),"partition count");
   }
 }
 // quotient after collapsing either antipodal pair, both orientations
 for(const q of [1,3]){
   const c=[0,1,0,2],f=(a,b)=>op(4,q,a,b);
   const expected=q===1?[[0,1,2],[0,1,1],[0,2,2]]:[[0,2,1],[0,1,1],[0,2,2]];
   for(let a=0;a<4;a++)for(let b=0;b<4;b++)assert(c[f(a,b)]===expected[c[a]][c[b]],"quotient");
 }
 return {profiles,principal,translationChecks,propagations,exceptional,subsets,partitions};
}
console.log(JSON.stringify(verify()));
