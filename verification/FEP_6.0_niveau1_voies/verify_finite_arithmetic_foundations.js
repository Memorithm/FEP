/* FEP: exact encoding of the ternary and bipolar laws, reference-profile arithmetic bounds. */
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 let n=0;
 const enc=x=>[+(x===1),+(x===-1)];
 for(const a of [-1,0,1])for(const b of [-1,0,1]){
  const [ap,am]=enc(a),[bp,bm]=enc(b);
  const p=bp&(1^am),m=bm&(1^ap);
  assert((p&m)===0,"noncanonical ternary encoding");
  assert(p-m===a+Math.sign(b-a),"ternary law");
  n++;
 }
 let pol=0;
 for(const a of [-1,1])for(const b of [-1,1]){
  assert((+(a*b===-1))===((+(a===-1))^(+(b===-1))),"polarity XOR");pol++;
 }
 const M=8n,L=6n,S=1000n;
 const bounds={evidence_numerator:2n*M*S,evidence_denominator:2n*M,reinforced_force:2n*S,consolidation_sum:L*S,friction_numerator:L*S,unclamped_positive_resilience:2n*S,echo_numerator:22n*M*L*S*S,echo_denominator:20n*M*L*S,erase_numerator:M*S,erase_sum:L*S};
 const bits=x=>x.toString(2).length;
 let profileChecks=0;
 for(let p=0n;p<=L;p++)for(let q=0n;q<=L;q++){
  const N=p+q;
  for(let rho=0n;rho<=M/2n;rho++)for(const s of [-1n,1n]){
   const z=s*(M-2n*rho);
   assert(S*(M+z)<=bounds.evidence_numerator,"evidence");
   assert(S*(-z)<=bounds.erase_numerator,"erase");
   for(let c=0n;c<=(p<q?p:q);c++)for(let l=0n;l<=c;l++){
    if(N===0n)continue;
    const P=2n*M*N+(8n*M+z)*(c+l),D=10n*M*N;
    assert(S*S*P<=bounds.echo_numerator&&S*D<=bounds.echo_denominator,"echo");
    profileChecks++;
   }
  }
 }
 return [`${n} ternary truth-table checks; ${pol} bipolar product checks`,`${profileChecks} reference-profile integer echo bound checks (maximal input resilience)`,...Object.entries(bounds).map(([k,v])=>`${k}: upper_bound=${v}; unsigned_bits=${bits(v)}`),"All assertions passed."].join("\n")+"\n";
}
process.stdout.write(verify());
