// Build: g++ -O2 -std=c++17 -o even_rank_dp even_rank_dp.cpp ; run: ./even_rank_dp K
// Exact |M_K| by rank for even K, memory-light version of mkdp.cpp.
// Kernels whose (I,t)-set is full are stored as a flag only; seed sets are summarised by the source SCCs they hit.
#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long u64;
int K; int G[32][32];
struct Rank { int r=0; vector<uint32_t> imgs; unordered_map<uint32_t,int> iidx; int N=0;
  vector<vector<int>> adj; vector<vector<array<int,3>>> drop; vector<int> comp; vector<int> srcId; int nsrc=0; };
static inline bool tb(const vector<u64>&b,int i){return b[i>>6]>>(i&63)&1;}
static inline void sb(vector<u64>&b,int i){b[i>>6]|=1ULL<<(i&63);}
static inline bool isAll(const vector<u64>&b,int n){ for(int i=0;i<n;i++) if(!(b[i>>6]>>(i&63)&1)) return false; return true; }
static inline void orv(vector<u64>&a,const vector<u64>&b){ if(a.size()<b.size()) a.resize(b.size(),0); for(size_t i=0;i<b.size();i++) a[i]|=b[i]; }
int main(int argc,char**argv){K=atoi(argv[1]); int rmin = argc>2? atoi(argv[2]) : 1;
 for(int b=0;b<K;b++)for(int a=0;a<K;a++){int d=((b-a)%K+K)%K;int u=(d==0||2*d==K)?0:(2*d<K?1:-1);G[b][a]=((a+u)%K+K)%K;}
 uint32_t FULL=(1u<<K)-1;
 unordered_set<uint32_t> seen{FULL}; vector<uint32_t> q{FULL};
 for(size_t h=0;h<q.size();h++){uint32_t m=q[h]; for(int g=0;g<K;g++){uint32_t n=0; for(int x=0;x<K;x++) if(m>>x&1) n|=1u<<G[g][x]; if(seen.insert(n).second) q.push_back(n);}}
 vector<Rank> R(K+1);
 for(uint32_t m:seen){int r=__builtin_popcount(m); R[r].iidx[m]=R[r].imgs.size(); R[r].imgs.push_back(m);}
 auto build=[&](int r){Rank&X=R[r]; X.r=r; X.N=X.imgs.size()*r; X.adj.assign(X.N,{}); X.drop.assign(X.N,{});
   for(size_t ii=0;ii<X.imgs.size();ii++){uint32_t m=X.imgs[ii]; vector<int> pts; for(int x=0;x<K;x++) if(m>>x&1) pts.push_back(x);
     for(int t=0;t<r;t++){int node=ii*r+t;
       for(int g=0;g<K;g++){uint32_t n=0; for(int x:pts) n|=1u<<G[g][x]; int r2=__builtin_popcount(n);
         int y=G[g][pts[t]]; int t2=__builtin_popcount(n&((1u<<y)-1)); int nn=R[r2].iidx.at(n)*r2+t2;
         if(r2==r) X.adj[node].push_back(nn);
         else { int s=r-r2+1; int p=-1; for(int i=0;i<r;i++){ if(G[g][pts[i]]==G[g][pts[(i+1)%r]] && G[g][pts[(i+r-1)%r]]!=G[g][pts[i]]) {p=i;break;} }
           if(p<0) p=0; int qq=((p-t)%r+r)%r; X.drop[node].push_back({qq,s,nn}); } }}}
   int N=X.N; vector<int> index(N,-1),low(N); X.comp.assign(N,-1); vector<char> on(N,0); vector<int> st; int c0=0,C=0;
   for(int s=0;s<N;s++){ if(index[s]!=-1)continue; vector<pair<int,int>> cs{{s,0}}; index[s]=low[s]=c0++; st.push_back(s); on[s]=1;
    while(!cs.empty()){ auto &[v,pi]=cs.back(); if(pi<(int)X.adj[v].size()){int w=X.adj[v][pi++]; if(index[w]==-1){index[w]=low[w]=c0++;st.push_back(w);on[w]=1;cs.push_back({w,0});} else if(on[w]) low[v]=min(low[v],index[w]);}
     else {int vv=v; cs.pop_back(); if(!cs.empty()) low[cs.back().first]=min(low[cs.back().first],low[vv]); if(low[vv]==index[vv]){while(true){int w=st.back();st.pop_back();on[w]=0;X.comp[w]=C;if(w==vv)break;}C++;}}}}
   vector<char> hasIn(C,0); for(int i=0;i<N;i++)for(int j:X.adj[i]) if(X.comp[i]!=X.comp[j]) hasIn[X.comp[j]]=1;
   X.srcId.assign(C,-1); X.nsrc=0; for(int c=0;c<C;c++) if(!hasIn[c]) X.srcId[c]=X.nsrc++;
    };
 auto removeCuts=[&](uint32_t D,int r,int qq,int s)->uint32_t{ if(r-s+1==1) return 0u; int c[32],k=0; for(int i=0;i<K;i++) if(D>>i&1) c[k++]=i; uint32_t E=D; for(int j=0;j<s-1;j++) E&=~(1u<<c[(qq+j)%r]); return E; };
 auto W=[&](int r){return (R[r].N+63)/64;};
 // state per rank: hitmask per kernel (u64 over sources); nonfull kernels get explicit seed bitsets in pass 2
 vector<unordered_map<uint32_t,vector<u64>>> hit(K+1); vector<unordered_map<uint32_t,vector<u64>>> sets(K+1); // sets: closure bitset for NON-full kernels
 vector<long double> cnt(K+1,0);
 build(K); build(K-1); build(K-2);
 // rank K: identity, single node, treat as nonfull with explicit set
 { sets[K][FULL]=vector<u64>(W(K),0); sb(sets[K][FULL],0); }
 int rstop=max(rmin,1);
 for(int r=K;r>=rstop;r--){ Rank&X=R[r]; int N=X.N;
   // determine full / nonfull from hit (seeds from above), except rank K
   vector<uint32_t> nonfull; set<uint32_t> fullK;
   for(auto&kv:hit[r]) { if(isAll(kv.second,X.nsrc)) fullK.insert(kv.first); else nonfull.push_back(kv.first);} 
   // pass 2: explicit seeds for nonfull kernels at rank r were accumulated into sets[r] during propagation from r+1,r+2 (see below)
   // closure of nonfull
   for(uint32_t D:nonfull){ auto &bs=sets[r][D]; if(bs.empty()){fprintf(stderr,"missing seeds\n");return 1;}
     vector<int> stk; for(int i=0;i<N;i++) if(tb(bs,i)) stk.push_back(i);
     while(!stk.empty()){int v=stk.back();stk.pop_back(); for(int w:X.adj[v]) if(!tb(bs,w)){sb(bs,w);stk.push_back(w);}} }
   if(r==K){ /* identity */ }
   long double c=(long double)fullK.size()*N; for(auto&kv:sets[r]) if(!fullK.count(kv.first)){ for(auto w:kv.second) c+=__builtin_popcountll(w);} cnt[r]=c;
   long long adm=0; if(r>=2&&r<=K-2){ for(uint32_t D=0; D<=FULL; D++){ if(__builtin_popcount(D)!=r) continue; uint32_t nc=~D&FULL; bool a=false; for(int i=0;i<K;i++) if((nc>>i&1)&&(nc>>((i+1)%K)&1)) {a=true;break;} if(a)adm++;} }
   if(getenv("SHOWMISS") && r>=2 && r<=K-2 && (int)fullK.size()+(int)nonfull.size()<adm){ set<string> forms;
     for(uint32_t D=0; D<=FULL; D++){ if(__builtin_popcount(D)!=r) continue; uint32_t nc=~D&FULL; bool a=false; for(int i=0;i<K;i++) if((nc>>i&1)&&(nc>>((i+1)%K)&1)) {a=true;break;} if(!a) continue;
       if(hit[r].count(D)) continue; string w; for(int i=0;i<K;i++) w+=(D>>i&1)?'|':'.'; string best=w; string rw(w.rbegin(),w.rend());
       for(int k=0;k<K;k++){ string x=w.substr(k)+w.substr(0,k); if(x<best)best=x; x=rw.substr(k)+rw.substr(0,k); if(x<best)best=x; } forms.insert(best);} 
     printf("   noyaux admissibles absents (formes a rotation/reflexion pres) : %zu\n",forms.size()); int c=0; for(auto&f:forms){ if(c++<8) printf("     %s\n",f.c_str()); } }
   long double pred=(long double)r*adm*X.imgs.size(); size_t nk = fullK.size()+ (r==K?1:nonfull.size());
   printf("r=%d N=%.0Lf noyaux=%zu (admissibles %lld, pleins %zu) images=%zu sources=%d  P:%s\n", r, cnt[r], nk, adm, fullK.size(), X.imgs.size(), X.nsrc, (r>=2&&r<=K-2)?(cnt[r]==pred?"oui":"NON"):"-"); fflush(stdout);
   if(r==rstop) break;
   // propagate. hit masks of S_{q,s}
   map<pair<int,int>,vector<u64>> Hq; map<pair<int,int>,vector<int>> Sq;
   for(int i=0;i<N;i++) for(auto&d:X.drop[i]){ int r2=r-d[1]+1; Rank&Y=R[r2]; int sid=Y.srcId[Y.comp[d[2]]]; auto key=make_pair(d[0],d[1]); if(sid>=0){ auto&hv=Hq[key]; if(hv.empty()) hv.assign((Y.nsrc+63)/64,0); sb(hv,sid);}  Sq[key].push_back(d[2]); }
   for(auto&kv:Sq){ sort(kv.second.begin(),kv.second.end()); kv.second.erase(unique(kv.second.begin(),kv.second.end()),kv.second.end()); }
   vector<uint32_t> parentsNon; for(auto&kv:sets[r]) if(!fullK.count(kv.first)) parentsNon.push_back(kv.first);
   if(r==K) parentsNon={FULL};
   // pass 1: hits
   for(uint32_t D:fullK) for(auto&h:Hq){ int r2=r-h.first.second+1; uint32_t E=removeCuts(D,r,h.first.first,h.first.second); orv(hit[r2][E],h.second); }
   for(uint32_t D:parentsNon){ auto&bs=sets[r][D]; for(int i=0;i<N;i++) if(tb(bs,i)) for(auto&d:X.drop[i]){ int r2=r-d[1]+1; Rank&Y=R[r2]; uint32_t E=removeCuts(D,r,d[0],d[1]); int sid=Y.srcId[Y.comp[d[2]]]; auto&H=hit[r2][E]; if(H.empty()) H.assign((Y.nsrc+63)/64,0); if(sid>=0) sb(H,sid); } }
   // pass 2 needs final hit masks for targets at r-1 (complete now? targets at r-1 receive from r and r+1; r+1 already done earlier) and r-2 (also receives from r-1 later)
   // So: write explicit seeds for every target whose CURRENT hit mask is not full; may be wasted if later becomes full (then discarded).
   for(int dr=1;dr<=2;dr++){ int r2=r-dr; if(r2<1) continue; Rank&Y=R[r2]; int s=dr+1;
     auto need=[&](uint32_t E){ auto it=hit[r2].find(E); return it!=hit[r2].end() && !isAll(it->second,Y.nsrc); };
     for(uint32_t D:fullK) for(auto&kv:Sq){ if(kv.first.second!=s) continue; uint32_t E=removeCuts(D,r,kv.first.first,s); if(!need(E)) continue; auto&T=sets[r2][E]; if(T.empty()) T.assign(W(r2),0); for(int v:kv.second) sb(T,v);} 
     for(uint32_t D:parentsNon){ auto&bs=sets[r][D]; for(int i=0;i<N;i++) if(tb(bs,i)) for(auto&d:X.drop[i]){ if(d[1]!=s) continue; uint32_t E=removeCuts(D,r,d[0],s); if(!need(E)) continue; auto&T=sets[r2][E]; if(T.empty()) T.assign(W(r2),0); sb(T,d[2]);} }
   }
   // a target at r-2 written now but later receiving more seeds from r-1 is fine (union). A target at r-2 that was full-by-hits
   // only after r-1 contributions: its explicit set is discarded. A target at r-2 not needing seeds now but non-full later is impossible
   // (hit masks only grow, so if full now it stays full).
   // But: target at r-2 whose mask is non-full NOW gets seeds from r; contributions from r-1 are added in the next iteration only if still non-full: OK.
   // However a target first created (hit) by r-1 after r has passed got no seeds from r: it had no hits from r, so r gave it nothing. OK.
   if(r-3>=1) build(r-3);
   sets[r].clear(); hit[r].clear(); X.comp.clear(); X.comp.shrink_to_fit(); X.adj.clear(); X.adj.shrink_to_fit(); X.drop.clear(); X.drop.shrink_to_fit();
   // discard explicit sets of targets that became full
   for(int dr=1;dr<=2;dr++){int r2=r-dr; if(r2<1) continue; Rank&Y=R[r2]; for(auto it=sets[r2].begin(); it!=sets[r2].end();){ auto h=hit[r2].find(it->first); if(h!=hit[r2].end() && isAll(h->second,Y.nsrc)) it=sets[r2].erase(it); else ++it; } }
 }
 long double tot=0; for(int r=1;r<=K;r++) tot+=cnt[r];
 if(rstop==1) printf("K=%d |M_K| = %.0Lf\n",K,tot);
}
