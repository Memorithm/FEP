// Exporte les tables d'opérations du noyau JS du laboratoire (research/full_state) pour comparaison.
const path=require('path');
const L=require(path.resolve(__dirname,'../../research/full_state/full_state_core.cjs'));
// réplique de l'énumération pour obtenir les états : on passe par run? non : on reconstruit.
const [B,Lc,K,S]=process.argv.slice(2).map(Number);const p={B,L:Lc,K,S};
const st=[];function rec(m,h){for(let r=0;r<=S;r++)for(let t=0;t<K;t++)for(const s of [-1,1])st.push([m,r,t,s,h]);if(m.length<Lc)for(let c=0;c<B;c++)for(let f=1;f<=S;f++)rec(m+c,h.concat(f));}
rec("",[]);const id=new Map(st.map((x,i)=>[JSON.stringify(x),i]));
const out={states:st};for(const op of ['assemble','echo','erase']){const f=L.ops[op];const T=new Int32Array(st.length*st.length);
 for(let j=0;j<st.length;j++)for(let i=0;i<st.length;i++)T[j*st.length+i]=id.get(JSON.stringify(f(st[i],st[j],p)));
 out[op]=Buffer.from(T.buffer).toString('base64');}
process.stdout.write(JSON.stringify(out));
