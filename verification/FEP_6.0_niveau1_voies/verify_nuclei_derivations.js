/* FEP: exact modular nucleus and derivation constraint ranks. */
function verify(){
 const mod=(a,p)=>(a%p+p)%p;
 const f=(a,b,k)=>{let d=mod(b-a,k);return mod(a+ +(0<2*d&&2*d<k)- +(2*d>k),k)};
 const assert=(p,m)=>{if(!p)throw Error(m)};
 function ranker(n,p){let piv=Array(n).fill(null),r=0;return {add(v){if(r===n)return;for(let i=0;i<n;i++){let c=mod(v[i],p);if(!c)continue;if(piv[i]){for(let j=i;j<n;j++)v[j]=mod(v[j]-c*piv[i][j],p);}else{let a=1;while(a*c%p!==1)a++;for(let j=i;j<n;j++)v[j]=mod(v[j]*a,p);piv[i]=v;r++;return;}}},rank(){return r}}}
 let nuclei=0,derivations=0,triples=0,linearRows=0,fullRows=0,units=0,lines=[];
 for(let k=5;k<=64;k++){
  const t=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>f(i,j,k)));
  for(const p of [2,3,5,7,11]){
   const R=[0,1,2].map(()=>ranker(k,p));
   for(let a=0;a<k;a++)for(let b=0;b<k;b++){
    const vals=Array.from({length:3},()=>Array.from({length:k},()=>Array(k).fill(0)));
    for(let i=0;i<k;i++){
     let l=[t[t[i][a]][b],t[t[a][i]][b],t[t[a][b]][i]],r=[t[i][t[a][b]],t[a][t[i][b]],t[a][t[b][i]]];
     for(let j=0;j<3;j++){vals[j][l[j]][i]++;vals[j][r[j]][i]--;}
    }
    for(let j=0;j<3;j++)for(const row of vals[j])R[j].add(row);
   }
   const m=Math.floor(k/2);
   const want=k%2?+(m%p===0):m%2===0?+((m-1)%p===0):1+ +(((m-1)/2)%p===0);
   const got=R.map(r=>k-r.rank());
   assert(got.join()===`0,0,${want}`,`nucleus ${k},${p}: ${got} != 0,0,${want}`);nuclei+=3;
   const candidates=[];
   if(k%2===0&&m%2===1){candidates.push(Array.from({length:k},(_,i)=>i%2?p-1:1));if(((m-1)/2)%p===0)candidates.push(Array.from({length:k},(_,i)=>+(i%2===0)));}
   else if(want)candidates.push(Array(k).fill(1));
   for(const x of candidates){let eps=mod(x.reduce((s,v)=>s+v,0),p);for(let a=0;a<k;a++){let v=Array(k).fill(0);for(let i=0;i<k;i++)v[t[a][i]]=mod(v[t[a][i]]+x[i],p);assert(v.every((z,i)=>z===(i===a?eps:0)),"right scalar");units++;}}
   if(k<=20){
    const R=ranker(k*k,p);
    function add(a,b){const rows=Array.from({length:k},()=>Array(k*k).fill(0));for(let i=0;i<k;i++){rows[i][t[a][b]*k+i]++;rows[t[i][b]][a*k+i]--;rows[t[a][i]][b*k+i]--;}for(const v of rows){R.add(v);linearRows++;}}
    for(let a=0;a<k;a++){add(a,a);add(a,(a+1)%k);add((a+1)%k,a);}
    assert(R.rank()===k*k,`deriv local ${k},${p} ${R.rank()}`);derivations++;
    if(k<=10){const B=ranker(k*k,p);for(let a=0;a<k;a++)for(let b=0;b<k;b++){const rows=Array.from({length:k},()=>Array(k*k).fill(0));for(let i=0;i<k;i++){rows[i][t[a][b]*k+i]++;rows[t[i][b]][a*k+i]--;rows[t[a][i]][b*k+i]--;}for(const v of rows){B.add(v);fullRows++;}}assert(B.rank()===k*k,"full deriv rank");}
   }
   if(k<=10)lines.push(`K=${k}, F_${p}: nuclei ${got.join("/")}; derivation dimension 0`);
  }
 }
 return [...lines,`${nuclei} nucleus ranks on F2,F3,F5,F7,F11, K=5..64`,`${derivations} full-column-rank local derivation systems, K=5..20; ${linearRows} rows; ${fullRows} full Leibniz rows for K=5..10`,`${units} direct right-scalar action checks`, "All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
