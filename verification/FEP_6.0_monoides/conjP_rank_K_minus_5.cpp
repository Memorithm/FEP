// Build: g++ -O2 -std=c++17 -o conjP conjP_rank_K_minus_5.cpp ; run: ./conjP K 5   (stderr: progress)
// Test of conjecture P at rank r = K - s (s>=5) for even K.
// Elements of rank >= r+1 enumerated by BFS (rank never increases); seeds of rank r = one generator applied.
// Within rank r, (image, t) evolves by injective edges independently of the kernel.
// P holds at rank r iff every admissible kernel occurs and its seeds hit every source SCC of the (I,t)-graph,
// and the set of attained images equals the set of images of nodes (automatic).
#include <bits/stdc++.h>
using namespace std;
int K,S,R; int G[32][32];
typedef array<uint8_t,32> T;
int main(int argc,char**argv){K=atoi(argv[1]);S=atoi(argv[2]);R=K-S;
 for(int b=0;b<K;b++)for(int a=0;a<K;a++){int d=((b-a)%K+K)%K;int u=(d==0||2*d==K)?0:(2*d<K?1:-1);G[b][a]=((a+u)%K+K)%K;}
 auto rk=[&](const T&a){unsigned m=0;for(int i=0;i<K;i++)m|=1u<<a[i];return __builtin_popcount(m);};
 auto key=[&](const T&a){string s((char*)a.data(),K);return s;};
 unordered_set<string> seen; vector<T> q; T id{}; for(int i=0;i<K;i++)id[i]=i; seen.insert(key(id)); q.push_back(id);
 // seeds: map kernel -> vector of (imagemask, t)
 unordered_map<uint32_t, vector<pair<uint32_t,int>>> seeds; size_t nseedraw=0;
 for(size_t h=0;h<q.size();h++){T a=q[h];
  for(int g=0;g<K;g++){T b; for(int i=0;i<K;i++)b[i]=G[g][a[i]]; int r=rk(b);
   if(r>R){ if(seen.insert(key(b)).second) q.push_back(b);} 
   else if(r==R){ uint32_t cut=0,im=0; for(int i=0;i<K;i++){ if(b[i]!=b[(i+1)%K]) cut|=1u<<i; im|=1u<<b[i]; }
     int t=__builtin_popcount(im & ((1u<<b[0])-1)); seeds[cut].push_back({im,t}); nseedraw++; }
  }}
 fprintf(stderr,"K=%d higher-rank elements %zu, seeds %zu, kernels with seeds %zu\n",K,q.size(),nseedraw,seeds.size());
 // build (I,t) graph from all images reachable from seeds
 unordered_map<uint64_t,int> idx; vector<uint64_t> nodes; vector<vector<int>> adj;
 auto nid=[&](uint32_t im,int t){uint64_t k=((uint64_t)im<<8)|t; auto it=idx.find(k); if(it!=idx.end())return it->second; int i=nodes.size(); idx[k]=i; nodes.push_back(k); adj.push_back({}); return i;};
 for(auto&kv:seeds)for(auto&p:kv.second)nid(p.first,p.second);
 for(size_t i=0;i<nodes.size();i++){uint32_t im=nodes[i]>>8;int t=nodes[i]&255;
  vector<int> pts; for(int x=0;x<K;x++)if(im>>x&1)pts.push_back(x); int p0=pts[t];
  for(int g=0;g<K;g++){uint32_t m=0; for(int x:pts)m|=1u<<G[g][x]; if(__builtin_popcount(m)!=R)continue;
    int y=G[g][p0]; int t2=__builtin_popcount(m&((1u<<y)-1)); int j=nid(m,t2); adj[i].push_back(j);} }
 int N=nodes.size();
 // Tarjan iterative
 vector<int> index(N,-1),low(N),comp(N,-1); vector<char> on(N,0); vector<int> st; int cnt=0,C=0;
 for(int s=0;s<N;s++){ if(index[s]!=-1)continue; vector<pair<int,int>> cs; cs.push_back({s,0}); index[s]=low[s]=cnt++; st.push_back(s); on[s]=1;
  while(!cs.empty()){ auto &[v,pi]=cs.back(); if(pi<(int)adj[v].size()){int w=adj[v][pi++]; if(index[w]==-1){index[w]=low[w]=cnt++;st.push_back(w);on[w]=1;cs.push_back({w,0});} else if(on[w]) low[v]=min(low[v],index[w]);}
   else { int vv=v; cs.pop_back(); if(!cs.empty()) low[cs.back().first]=min(low[cs.back().first],low[vv]); if(low[vv]==index[vv]){ while(true){int w=st.back();st.pop_back();on[w]=0;comp[w]=C; if(w==vv)break;} C++; } } } }
 vector<char> hasIn(C,0); for(int i=0;i<N;i++)for(int j:adj[i]) if(comp[i]!=comp[j]) hasIn[comp[j]]=1;
 vector<int> srcs; for(int c=0;c<C;c++) if(!hasIn[c]) srcs.push_back(c);
 set<uint32_t> imgs; for(auto k:nodes) imgs.insert(k>>8);
 // admissible kernels: complement of cut set (positions i with no cut) contains two consecutive i,i+1
 set<string> missingForms; long adm=0, admPresent=0, nonadmPresent=0, full=0; vector<uint32_t> bad;
 for(uint32_t cut=0; cut<(1u<<K); cut++){ if(__builtin_popcount(cut)!=R) continue; uint32_t nc=~cut & ((1u<<K)-1);
   bool a=false; for(int i=0;i<K;i++) if((nc>>i&1)&&(nc>>((i+1)%K)&1)) a=true;
   auto it=seeds.find(cut); bool pres = it!=seeds.end();
   if(a && !pres){ // canonical form of missing kernel: min rotation of no-cut string
     string w; for(int i=0;i<K;i++) w+= (cut>>i&1)?'|':'.'; string best=w; for(int k=0;k<K;k++){string x=w.substr(k)+w.substr(0,k); if(x<best)best=x;}
     string rw(w.rbegin(),w.rend()); for(int k=0;k<K;k++){string x=rw.substr(k)+rw.substr(0,k); if(x<best)best=x;} missingForms.insert(best);}  if(a)adm++; if(a&&pres)admPresent++; if(!a&&pres)nonadmPresent++;
   if(pres){ set<int> hit; for(auto&p:it->second) hit.insert(comp[idx[((uint64_t)p.first<<8)|p.second]]);
     bool ok=true; for(int c:srcs) if(!hit.count(c)) {ok=false;break;} if(ok) full++; else if(bad.size()<5) bad.push_back(cut);} }
 printf("K=%d r=%d: noeuds (I,t)=%d images=%zu SCC=%d sources=%zu | noyaux admissibles=%ld presents=%ld non-admissibles presents=%ld | noyaux a rectangle plein=%ld\n",
   K,R,N,imgs.size(),C,srcs.size(),adm,admPresent,nonadmPresent,full);
 // exact count of rank-R elements: sum over present kernels of reach size
 long long total=0; long long Pcount=(long long)R*adm*imgs.size();
 vector<int> mark(N,0); int stamp=0; long long missingAdm=0;
 for(auto&kv:seeds){ stamp++; vector<int> st2; long long c=0;
   for(auto&p:kv.second){int i=idx[((uint64_t)p.first<<8)|p.second]; if(mark[i]!=stamp){mark[i]=stamp;st2.push_back(i);c++;}}
   while(!st2.empty()){int v=st2.back();st2.pop_back(); for(int w:adj[v]) if(mark[w]!=stamp){mark[w]=stamp;st2.push_back(w);c++;}}
   total+=c; }
 printf("  formes de noyaux manquants (rotation/reflexion): %zu\n", missingForms.size()); for(auto&m:missingForms) printf("    %s\n", m.c_str());
 printf("  N(K,r) exact=%lld ; prediction P (r*A*J)=%lld ; ecart=%lld\n", total, Pcount, Pcount-total);
 for(auto c:bad){printf("  noyau incomplet: ");for(int i=0;i<K;i++)putchar(c>>i&1?'|':'.');printf("\n");}
}
