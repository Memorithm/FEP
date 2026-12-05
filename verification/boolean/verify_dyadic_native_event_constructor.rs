//! DYAD-25: bounded, dependency-free native event constructor.
//! No historical oracle in the correction loop. Exact u128 counts.
//! Width <= 48; the eleven reference cases have width <= 36.
const MAX: usize = 48;
const RUNS: usize = 11;
type Prefix = [i32; MAX + 1];

fn bit(i: i32) -> u64 { assert!((0..MAX as i32).contains(&i)); 1u64 << i }
fn prefix(n: i32, mask: u64) -> Prefix {
    let mut p = [0; MAX + 1];
    for i in 0..n as usize { p[i+1] = p[i] + ((mask >> i) & 1) as i32; }
    p
}
fn has(mask: u64, f: i32) -> bool { f >= 0 && mask & bit(f) != 0 }
fn insert(s: &mut Vec<u64>, m: u64) {
    if !s.contains(&m) { s.push(m); }
}
#[derive(Clone, Copy, Default)]
struct Run { l: i32, r: i32, z: i32 }
#[derive(Clone, Copy)]
struct Candidate { f: i32, beta: i32, len: usize, runs: [Run; RUNS] }
impl Candidate {
    fn value(&self, i: i32) -> i32 {
        self.runs[..self.len].iter().find(|r| r.l <= i && i < r.r)
            .expect("uncovered coordinate").z
    }
    fn level(&self, i: i32, q: i32) -> usize {
        assert_ne!(i, self.f);
        let z = self.value(i) - self.beta;
        assert!(z >= 0 && z <= 2*q && z%q == 0);
        (z/q) as usize
    }
    fn score(&self, p: &Prefix) -> i32 {
        // A face profile must omit f.
        assert!(self.f < 0 || p[self.f as usize+1] == p[self.f as usize]);
        self.runs[..self.len].iter().map(|r| r.z*(p[r.r as usize]-p[r.l as usize])).sum()
    }
    fn trivial(&self, q: i32) -> bool {
        let mut ones = 0;
        for r in &self.runs[..self.len] {
            let count = r.r-r.l-((r.l <= self.f && self.f < r.r) as i32);
            if count == 0 { continue; }
            if r.z == q { ones += count; } else if r.z != 0 { return false; }
        }
        ones <= 1
    }
    fn histogram(&self, q: i32) -> [i32;3] {
        let mut m = [0;3];
        for r in &self.runs[..self.len] {
            let d = r.z-self.beta;
            assert!(d >= 0 && d <= 2*q && d%q == 0);
            m[(d/q) as usize] += r.r-r.l-((r.l <= self.f && self.f < r.r) as i32);
        }
        assert!(m.iter().all(|&x| x>=0));
        assert!(m.iter().any(|&x| x==0) || m[0].min(m[2])==1);
        m
    }
}
// Fixed-capacity cut sets: no per-configuration heap allocation.
struct Cuts { data: [i32;32], len: usize }
impl Cuts {
    fn new() -> Self { Self {data:[0;32],len:0} }
    fn add(&mut self, x: i32) {
        if self.data[..self.len].contains(&x) { return; }
        assert!(self.len < self.data.len());
        self.data[self.len] = x; self.len+=1;
    }
    fn sorted(&mut self) -> &[i32] { self.data[..self.len].sort_unstable(); &self.data[..self.len] }
    fn values(&self) -> &[i32] { &self.data[..self.len] }
}
fn encode(q:i32,c:i32,f:i32,base_i:i32,a:i32,b:i32,x:i32,y:i32,b0:i32)->Candidate {
    let n=2*q+c; let period=2*q; let base_j=q-base_i; let sign=1-2*b0;
    let hole=if f>=base_j && f<base_j+q {(2*(f-base_j)-1).rem_euclid(period)}else{-1};
    let start=if hole<0{0}else{(hole+1).rem_euclid(period)};
    let events=[(if a<0{-1}else{2*a},-sign),(if b<0{-1}else{2*b+1},sign)];
    let core=|p:i32|->i32{
        let d=(p-start).rem_euclid(period);
        events.iter().filter(|&&(t,_)|t>=0).map(|&(t,v)|{
            let e=(t-start).rem_euclid(period);if e>0&&e<=d{v}else{0}
        }).sum()
    };
    let il=|k:i32|core(2*k);
    let special=if x>=0 && x==y {x}else{-1};
    let mut ic=Cuts::new();let mut jc=Cuts::new();let mut ec=Cuts::new();
    for t in [0,q] {ic.add(t);}
    for t in [0,1,q] {jc.add(t);}
    for t in [0,c] {ec.add(t);}
    for t in [0,period,start,events[0].0,events[1].0] {
        if t<0{continue;}
        let u=(t+1)/2;let v=(t+2)/2;
        if u<=q{ic.add(u);}
        if v>=1&&v<=q{jc.add(v);}
    }
    for &t in ic.values(){for k in [t,t-1]{if k>=0&&k<=c{ec.add(k);}}}
    if special>=0{ec.add(special);ec.add(special+1);}
    let mut cuts=Cuts::new();cuts.add(0);cuts.add(n);
    for &t in ic.values(){cuts.add(base_i+t);}
    for &t in jc.values(){cuts.add(base_j+t);}
    for &t in ec.values(){cuts.add(2*q+t);}
    if f>=0{cuts.add(f);cuts.add(f+1);}
    let relative=|i:i32|->i32{
        if i>=base_i&&i<base_i+q {il(i-base_i)}
        else if i<2*q {core((2*(i-base_j)-1).rem_euclid(period))}
        else{let k=i-2*q;let u=il(k);let v=il((k+1)%q);
            (if sign>0{u.max(v)}else{u.min(v)})+if k==special{sign}else{0}}
    };
    let sum_i:i32=ic.sorted().windows(2).map(|p|(p[1]-p[0])*il(p[0])).sum();
    let mut out=Candidate{f,beta:i32::MAX,len:0,runs:[Run::default();RUNS]};
    for p in cuts.sorted().windows(2) {
        let l=p[0];let r=p[1];let i=if l==f{if f==0{1}else{f-1}}else{l};
        let z=b0-sum_i+q*relative(i);
        out.beta=out.beta.min(z);
        if out.len>0 && out.runs[out.len-1].z==z{out.runs[out.len-1].r=r;}
        else{assert!(out.len<RUNS);out.runs[out.len]=Run{l,r,z};out.len+=1;}
    }
    out
}
// Exact DYAD-24 plan. A and B label the two circular difference events;
// the omitted core target supplies the missing event for a path.
fn plan(q:i32,c:i32,h:i32,extra_hole:i32,a:i32,b:i32)->Option<(i32,i32)> {
    if h<0 && ((a>=0)!=(b>=0)){return None;}
    if h<0 && a<0{return Some((-1,-1));}
    let g=(h-1).rem_euclid(q);
    let aa=if a<0{g}else{(a-1).rem_euclid(q)};
    let bb=if b<0{g}else{b};
    if aa==bb{return Some((-1,-1));}
    let allowed=|k:i32|k<c && k!=extra_hole;
    Some((if allowed(bb){bb}else{-1},if allowed(aa){aa}else{-1}))
}
fn domain_count(q:i32,m:i32,eps:i32)->usize {
    (2*(q*q+eps+m*(m+(q-m)*(q-m)+eps))) as usize
}
fn enumerate(q:i32,c:i32,s:&[u64])->(Vec<Candidate>,usize){
    let n=2*q+c;
    let rows:Vec<_>=s.iter().map(|&m|prefix(n,m)).collect();
    let mut pending=Vec::new();let mut total=0usize;
    for f in -1..n {
        let base_i=if f>=0&&f<q{q}else{0};let base_j=q-base_i;
        let h=if f>=base_j&&f<base_j+q{f-base_j}else{-1};
        let extra_hole=if f>=2*q{f-2*q}else{-1};
        let mut count=0usize;
        for a in -1..q {
            if h>=0&&a==h{continue;}
            for b in -1..q {
                if h>=0&&b==(h-1).rem_euclid(q){continue;}
                let Some((x,y))=plan(q,c,h,extra_hole,a,b) else{continue};
                let mut emit=|x:i32,y:i32|{
                    for b0 in 0..=1 {
                        let cand=encode(q,c,f,base_i,a,b,x,y,b0);count+=1;
                        if cand.trivial(q){continue;}
                        if rows.iter().all(|p|{
                            if f>=0&&p[f as usize+1]!=p[f as usize]{true}
                            else{let z=cand.score(p);z==0||z==q}
                        }){pending.push(cand);}
                    }
                };
                emit(x,y);
                if x<0&&y<0{for k in 0..c{if k!=extra_hole{emit(k,k);}}}
            }
        }
        assert_eq!(count,domain_count(q,c-((extra_hole>=0) as i32),((h<0) as i32)));
        total+=count;
    }
    (pending,total)
}
fn seed(q:i32,c:i32)->Vec<u64>{
    let n=2*q+c;let mut s=vec![0];
    for base_i in [0,q] {
        let base_j=q-base_i;
        let base=((1u64<<q)-1)<<base_i;
        insert(&mut s,base);
        for m in 0..4 {
            let count=if m<2{q}else{c};
            let edge=|k:i32|->u64{
                let (i,j)=match m{0=>(base_i+k,base_j+k),
                    1=>(base_i+k,base_j+(k+1)%q),
                    2=>(base_i+k,2*q+k),
                    _=>(base_i+(k+1)%q,2*q+k)};
                bit(i)^bit(j)
            };
            let mut sw=base;
            for k in 0..count{let e=edge(k);insert(&mut s,base^e);sw^=e;}
            insert(&mut s,sw);
            for k in 0..count{insert(&mut s,sw^edge(k));}
        }
    }
    assert!(s.iter().all(|m|*m==0||m.count_ones()==q as u32));
    assert!(n<=MAX as i32);
    s
}
fn cover(q:i32,c:i32,s:&mut Vec<u64>){
    let n=2*q+c;let gsize=c/2;let g=(n+gsize-1)/gsize;
    let all=(1u64<<n)-1;
    for a in 0..g{for b in a+1..g{
        let mut omit=0u64;
        for i in a*gsize..((a+1)*gsize).min(n){omit|=bit(i);}
        for i in b*gsize..((b+1)*gsize).min(n){omit|=bit(i);}
        for i in 0..n{if omit.count_ones()<c as u32{omit|=bit(i);}}
        assert_eq!(omit.count_ones(),c as u32);
        insert(s,all^omit);
    }}
    for i in 0..n{for j in i+1..n{assert!(s.iter().any(|m|m.count_ones()==2*q as u32 && (*m)&(bit(i)|bit(j))==0));}}
}
struct Bin { t:[[u128;MAX+1];MAX+1] }
impl Bin{
    fn new(n:i32)->Self{
        let mut t=[[0u128;MAX+1];MAX+1];t[0][0]=1;
        for i in 1..=n as usize{t[i][0]=1;for j in 1..=i{t[i][j]=t[i-1][j-1]+t[i-1][j];}}
        Self{t}
    }
    fn get(&self,n:i32,k:i32)->u128{
        if n<0||k<0||k>n||n>MAX as i32{0}else{self.t[n as usize][k as usize]}
    }
    fn hist(&self,mut m:[i32;3],k:i32,mut s:i32)->u128{
        let n:i32=m.iter().sum();
        if k<0||k>n||s<0||s>2*k{return 0;}
        let mut active=[0usize;3];let mut len=0;
        for i in 0..3{if m[i]>0{active[len]=i;len+=1;}}
        match len{
            0=>((k==0&&s==0) as u128),
            1=>if s==active[0] as i32*k{self.get(n,k)}else{0},
            2=>{
                let i=active[0];let j=active[1];let d=s-i as i32*k;let gap=(j-i) as i32;
                if d%gap!=0{0}else{let v=d/gap;self.get(m[j],v)*self.get(m[i],k-v)}
            },
            _=>{
                if m[0]<m[2]{m.swap(0,2);s=2*k-s;}
                assert_eq!(m[2],1,"singleton extreme");
                self.get(m[1],s)*self.get(m[0],k-s)
                    +self.get(m[1],s-2)*self.get(m[0],k-s+1)
            }
        }
    }
}
struct State<'a>{x:&'a Candidate,m:[i32;3],sum:i32,alive:bool}
impl State<'_>{
    fn bad(&self,bin:&Bin,k:i32,p:i32)->u128{
        let count:i32=self.m.iter().sum();
        let good=bin.hist(self.m,k,-self.x.beta-p)+bin.hist(self.m,k,1-self.x.beta-p);
        bin.get(count,k).checked_sub(good).expect("invalid boolean count")
    }
}
fn correction(q:i32,n:i32,pending:&[Candidate],bin:&Bin)->(u64,u128){
    let mut t:Vec<_>=pending.iter().map(|x|State{x,m:x.histogram(q),sum:0,alive:true}).collect();
    let mut num:u128=t.iter().map(|x|x.bad(bin,q,0)).sum();
    let mut den=bin.get(n,q);
    assert!(120*num>=pending.len() as u128*den);
    let mut k=0;let mut mask=0u64;
    for i in 0..n{
        for x in &mut t{if x.alive&&i!=x.x.f{
            let e=x.x.level(i,q);assert!(x.m[e]>0);x.m[e]-=1;
        }}
        let d0=bin.get(n-i-1,q-k);let d1=bin.get(n-i-1,q-k-1);
        let calc=|inc:bool|->u128{
            t.iter().filter(|x|x.alive&&(!inc||i!=x.x.f)).map(|x|{
                let p=x.sum+if inc{x.x.level(i,q) as i32}else{0};
                x.bad(bin,q-k-(inc as i32),p)
            }).sum()
        };
        let a0=if d0>0{calc(false)}else{0};let a1=if d1>0{calc(true)}else{0};
        assert_eq!(a0+a1,num);assert_eq!(d0+d1,den);
        let inc=d1>0&&(d0==0||a1*d0>a0*d1);
        let (nn,dd)=if inc{(a1,d1)}else{(a0,d0)};
        assert!(dd>0&&nn*den>=num*dd);
        num=nn;den=dd;
        if inc{
            mask|=bit(i);k+=1;
            for x in &mut t{if x.alive{if i==x.x.f{x.alive=false;}else{x.sum+=x.x.level(i,q) as i32;}}}
        }
    }
    assert_eq!(k,q);assert_eq!(den,1);(mask,num)
}
fn case(q:i32,c:i32)->(String,usize,usize,usize,usize){
    let n=2*q+c;assert!(q>=2&&c>=2&&c<=q&&n<=MAX as i32);
    let mut s=seed(q,c);let seed_count=s.len();cover(q,c,&mut s);let cover_added=s.len()-seed_count;
    let (mut pending,choices)=enumerate(q,c,&s);
    let initial=pending.len();
    let three=pending.iter().filter(|x|x.histogram(q).iter().all(|&v|v>0)).count();
    let bin=Bin::new(n);let mut added=0;
    while !pending.is_empty(){
        let (m,killed)=correction(q,n,&pending,&bin);
        let p=prefix(n,m);let before=pending.len();
        pending.retain(|x|{if has(m,x.f){true}else{let v=x.score(&p);v==0||v==q}});
        assert_eq!((before-pending.len()) as u128,killed);
        assert!(120*(before-pending.len())>=before&&!s.contains(&m));
        s.push(m);added+=1;
    }
    let (final_pending,final_choices)=enumerate(q,c,&s);
    assert!(final_pending.is_empty());assert_eq!(choices,final_choices);
    let profiles=s.iter().map(|m|format!("\"{}\"",m)).collect::<Vec<_>>().join(",");
    let json=format!("{{\"q\":{},\"c\":{},\"n\":{},\"seed\":{},\"coverAdded\":{},\"initialCandidates\":{},\"threeLevelInitial\":{},\"added\":{},\"cardinality\":{},\"newChoices\":{},\"newFinalChoices\":{},\"profiles\":[{}]}}",
        q,c,n,seed_count,cover_added,initial,three,added,s.len(),choices,final_choices,profiles);
    (json,s.len(),choices,added,added*n as usize)
}
fn main(){
    let mut cases=Vec::new();let(mut profiles,mut choices,mut added,mut decisions)=(0,0,0,0);
    for(q,c)in[(2,2),(3,2),(3,3),(4,2),(4,4),(5,4),(6,3),(8,4),(12,4),(16,4),(8,6)]{
        let(j,p,k,a,d)=case(q,c);cases.push(j);profiles+=p;choices+=k;added+=a;decisions+=d;
    }
    println!("{{\"status\":\"PASS_EXACT\",\"cases\":[{}],\"profiles\":{},\"choices\":{},\"finalChoices\":{},\"greedySteps\":{},\"conditionalChecks\":{}}}",
        cases.join(","),profiles,choices,choices,added,decisions);
}
