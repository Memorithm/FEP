/* FEP: exhaustive check of consolidation schedules. */
function verify(E,L){
 const {assert}=E,eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);let scalarChecks=0,periodicChecks=0,fullChecks=0,unsaturatedChecks=0,reference=[];
 // Verify arbitrary scalar schedules against explicit viability for every initial r.
 for(let S=1;S<=8;S++){let tau=Math.ceil(S/4);
 for(let a=-S;a<=S;a++)for(let d=0;d<=S;d++)for(let x=0;x<=S;x++){let v=Math.max(0,Math.min(S,Math.max(0,x+a))-d);assert(v===E.scalar(x,a,d,S),"scalar");scalarChecks++;}
 for(let a=-S;a<=S;a++)for(let b=-S;b<=S;b++)for(let d=0;d<=S;d++)for(let f=0;f<=S;f++){
  let sch=[{a,d},{a:b,d:f}],z=E.coordinate(sch,S,tau);
  for(let x=tau;x<=S;x++){let y=x,ok=true;for(let j=0;j<=S+1&&ok;j++){let old=y;for(let v of sch){y=E.scalar(y,v.a,v.d,S);if(y<tau){ok=false;break;}}if(y===old)break;}
   let predicted=z.viable&&x>=z.R;assert(ok===predicted,"viability "+JSON.stringify({S,sch,x,z,ok}));
   let v=x;let first=true;for(let s of sch){v=E.scalar(v,s.a,s.d,S);if(v<tau)first=false;}
   let fixed=first&&v===x;assert(fixed===(z.viable&&x>=z.fixed[0]&&x<=z.fixed[1]),"fixed");periodicChecks++;
   let u=E.unsaturated(sch,S,tau),w=x,strict=x<S;
   for(let s of sch){if(w+s.a>=S)strict=false;w=E.scalar(w,s.a,s.d,S);if(w<tau)strict=false;}
   strict=strict&&w===x;assert(strict===!!(u&&x>=u.R&&x<=u.U),"unsaturated interval");unsaturatedChecks++;
  }
 }}
 for(let S=1;S<=8;S++)for(let n=1;n<=3;n++){let p={B:2,L:3,K:4,S},tau=Math.ceil(S/4);
 for(let e=tau;e<=S;e++)for(let d=0;d<=S;d++)for(let h=1;h<=S;h++)for(let r=0;r<=S;r++){
  let w="0".repeat(n),a=[w,r,0,1,Array(n).fill(h)],b=[w,S,0,1,Array(n).fill(e)],k=E.parameters(p,b[4],d),out=L.ops.assemble(a,b,p),v=out[4].map(x=>x-d),y=[[...out[0]].filter((_,j)=>v[j]>0).join(""),Math.max(0,out[1]-d),0,1,v.filter(x=>x>0)],hh=E.scalar(h,k.c[0],d,S);
  assert(eq(y,[hh?w:"",E.scalar(r,k.a,d,S),0,1,hh?Array(n).fill(hh):[]]),"full law");fullChecks++;
 }}
 let p={B:36,L:6,K:8,S:1000};
 for(let n=1;n<=6;n++){let solutions=[];for(let d=0;d<=750;d++){let phi=Math.floor(1000*n/12),g=phi+d;if(g>=250&&g<=1000&&Math.ceil(g/4)===d)solutions.push({d,e:g});}reference.push({n,solutions});}
 const events=[80,80,80,90,90].map(d=>({d,e:[334,334,334]})),bounds=E.periodic(p,events),a=["012",500,0,1,[500,500,500]],b=["012",334,0,1,[334,334,334]];let x=a,trace=[500],peak=0;
 for(let {d} of events){let y=L.ops.assemble(x,b,p);peak=Math.max(peak,y[1],...y[4]);x=[y[0],y[1]-d,y[2],y[3],y[4].map(h=>h-d)];trace.push(x[1]);assert(x[4].every(h=>h===x[1]),"balance");}
 assert(eq(x,a)&&peak<1000&&bounds.every(z=>z.viable&&z.P===0),"non-saturated cycle");
 return {status:"PASS",scalarChecks,periodicChecks,fullChecks,unsaturatedChecks,reference,cycle:{events,trace,peak,bounds,strictInterval:E.unsaturated(events.map(x=>({a:84,d:x.d})),1000,250)}};
}
process.stdout.write(JSON.stringify(verify(require('./consolidation_core.cjs'),require('./full_state_core.cjs')),null,2)+'\n');
