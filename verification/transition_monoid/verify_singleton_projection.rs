// Independent native checker for RECHERCHE.md §10.
// No dependencies; exact bounded integer arithmetic. Compile with rustc --edition=2021 -O.
use std::collections::HashSet;

#[derive(Clone, Copy, Debug, Eq, PartialEq, Hash)]
struct State { a: i32, h: i32, r: i32, t: i32, s: i32 }
#[derive(Clone, Copy, Debug)]
struct Profile { b: i32, k: i32, s: i32 }
impl Profile {
    fn tau(self) -> i32 { (self.s + 3) / 4 }
    fn interference(self, x: State, b: State) -> i32 {
        let d = (b.t - x.t).rem_euclid(self.k);
        x.s * b.s * (self.k - 2 * d.min(self.k - d))
    }
    fn assembly(self, x: State, b: State) -> State {
        if b.a < 0 { return x; }
        let z = self.interference(x, b);
        let w = b.r.min(b.h);
        let e = if x.a < 0 { w } else { w * (self.k + z) / (2 * self.k) };
        if e < self.tau() { return x; }
        let mut y = x;
        if x.a < 0 {
            y.a = b.a; y.h = e; y.t = b.t; y.s = b.s;
        } else if x.a == b.a && z > 0 {
            y.h = self.s.min(x.h + (e + 3) / 4);
        } else if e > x.h {
            y.a = b.a; y.h = e;
        } else { return x; }
        if x.a >= 0 && z > 0 {
            let d = (b.t - x.t).rem_euclid(self.k);
            let step = if d == 0 { 0 } else { (self.k - 2 * d).signum() };
            y.t = (x.t + step).rem_euclid(self.k);
        }
        y.r = (x.r + e - self.s / 2).clamp(0, self.s);
        y
    }
    fn erase(self, x: State, b: State) -> State {
        if x.a < 0 || x.a != b.a { return x; }
        let z = self.interference(x, b);
        if z >= 0 { return x; }
        let loss = x.h.min(b.r.min(b.h) * (-z) / self.k);
        let h = x.h - loss;
        State { a: if h == 0 { -1 } else { x.a }, h,
            r: (x.r - loss).max(0), ..x }
    }
    fn wipe(self, mut x: State, c: State, n: i32) -> State {
        let u = State { h: 1, r: 1, s: -c.s, ..c };
        for _ in 0..n { x = self.erase(x, u); }
        x
    }
    fn init(self, x: State, c: State) -> State {
        self.assembly(x, State { r: self.tau(), ..c })
    }
    fn block(self, x: State, c: State) -> State {
        let mut y = self.init(x, c);
        y = self.init(self.wipe(y, c, self.s), c);
        let q = (self.s - 1 + self.tau() - 1) / self.tau();
        for _ in 0..q { y = self.init(self.wipe(y, c, self.tau()), c); }
        y
    }
    fn fusion(self, x: State, a: State, b: State) -> State {
        let y = self.wipe(x, a, self.tau());
        self.init(self.wipe(y, b, self.tau()), b)
    }
    fn codes(self) -> Vec<State> {
        let mut v = Vec::new();
        for a in 0..self.b { for t in 0..self.k { for s in [-1,1] {
            v.push(State { a, h: self.tau(), r: (self.tau() - self.s/2).max(0), t, s });
        }}}
        v
    }
    fn states(self) -> Vec<State> {
        let mut v = Vec::new();
        for a in -1..self.b {
            let (lo,hi) = if a < 0 {(0,0)} else {(1,self.s)};
            for h in lo..=hi { for r in 0..=self.s { for t in 0..self.k { for s in [-1,1] {
                v.push(State { a,h,r,t,s });
            }}}}
        }
        v
    }
    fn project(self, x: State, c: &[State]) -> State {
        c.iter().fold(x, |y, &i| self.block(y,i))
    }
}
fn main() {
    let (mut profiles, mut states, mut blocks, mut projections, mut fusions, mut local) =
        (0u64,0u64,0u64,0u64,0u64,0u64);
    for b in [2,3] { for k in [2,3,4,5,7,9] { for s in [1,2,3,4,5,8,17] {
        let p = Profile {b,k,s};
        let c = p.codes(); let all = p.states();
        let cs: HashSet<State> = c.iter().copied().collect();
        let mut image = HashSet::new();
        let n = c.len()-1;
        let omega = c[n]; let dest = c[0];
        let e = |x| p.fusion(p.project(x,&c),omega,dest);
        for &x in &all {
            for &i in &c {
                let y = p.block(x,i);
                assert!(y==x || y==i, "block {:?} {:?} {:?}",p,x,i);
                if cs.contains(&x) { assert_eq!(y,x); }
                blocks+=1;
            }
            let y = p.project(x,&c);
            assert!(cs.contains(&y));
            assert_eq!(p.project(y,&c),y);
            if cs.contains(&x) { assert_eq!(x,y); }
            image.insert(y); projections+=1;
            let z=e(x); let w=p.fusion(z,c[0],c[1]);
            assert_eq!(e(z),z); assert_eq!(e(w),w); local+=1;
        }
        assert_eq!(image.len(),c.len());
        for i in 0..n { for j in 0..n { if i!=j { for l in 0..n {
            assert_eq!(p.fusion(c[l],c[i],c[j]),c[if l==i {j} else {l}]);
            fusions+=1;
        }}}}
        profiles+=1; states+=all.len() as u64;
    }}}
    assert_eq!((profiles,states,blocks,projections,fusions,local),
        (84,140040,4459424,140040,2282588,140040));
    println!(r#"{{"status":"PASS_EXACT","profiles":{},"states":{},"blockChecks":{},"projectionChecks":{},"localFusionChecks":{},"localProductChecks":{}}}"#,
        profiles,states,blocks,projections,fusions,local);
}
