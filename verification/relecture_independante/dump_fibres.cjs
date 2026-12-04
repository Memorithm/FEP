// Exporte les comptages inverses des fibres (#54, #58, #59) pour comparaison avec un comptage direct.
const path=require('path');const R=f=>require(path.resolve(__dirname,'../../research/full_state/'+f));
const I=R('information_fibres_core.cjs'),Ech=R('echo_fibres_core.cjs'),As=R('assembly_fibres_core.cjs');
const [B,Lc,K,S]=process.argv.slice(2).map(Number);const p={B,L:Lc,K,S};
const st=[];function rec(m,h){for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(const s of [-1,1])st.push([m,r,t,s,h]);if(m.length<Lc)for(let c=0;c<B;c++)for(let f=1;f<=S;f++)rec(m+c,h.concat(f));}
rec("",[]);const N=st.length;const out={states:st,erase:[],echo:[],assemble:[],forget:[]};
for(let j=0;j<N;j++){const b=st[j];const E=[],C=[],A=[];for(let i=0;i<N;i++){const y=st[i];E.push(Number(I.eraseCount(y,b,p)));C.push(Number(Ech.count(y,b,p)));A.push(Number(As.count(y,b,p)));}out.erase.push(E);out.echo.push(C);out.assemble.push(A);}
for(let d=0;d<=S+1;d++)out.forget.push(st.map(y=>Number(I.forgetCount(y,d,p))));
process.stdout.write(JSON.stringify(out));
