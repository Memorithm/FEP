#include <algorithm>
#include <array>
#include <cassert>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;
using S=string;
int K;
vector<S> T;
S rotate_map(const S& f,int b){S g(K,0);for(int x=0;x<K;++x)g[(x+b)%K]=(f[x]+b)%K;return g;}
vector<int> holes(const S& f){vector<bool> used(K);for(unsigned char x:f)used[x]=true;vector<int> out;for(int x=0;x<K;++x)if(!used[x])out.push_back(x);return out;}
vector<int> cuts(const S& f){vector<int> out;for(int x=0;x<K;++x)if(f[x]==f[(x+1)%K])out.push_back(x);return out;}
S canon(const S& f){S g=f;for(int b:cuts(f))if(f[(b+1)%K]==f[(b+2)%K])g=min(g,rotate_map(f,(K-b-1)%K)); // f starts at T0 but canonical over possible initial triple centers only; initial f allowed
return g;}
S pairkey(const S& f){S best;auto c=cuts(f);auto h=holes(f);for(int b:c){if(f[(b+1)%K]!=f[(b+2)%K])continue;S u,v;for(int x:c)u.push_back((x-b-1+K)%K);for(int x:h)v.push_back((x-b-1+K)%K);sort(u.begin(),u.end());sort(v.begin(),v.end());u+=v;if(best.empty()||u<best)best=u;}assert(best.size()==8);return best;}
int pairperiod(const S& key){for(int b=1;b<K;++b){S u,v;for(int i=0;i<4;i++){u.push_back((key[i]+b)%K);v.push_back((key[i+4]+b)%K);}sort(u.begin(),u.end());sort(v.begin(),v.end());if(u+v==key)return b;}return K;}
bool transversal(const S& f){vector<bool> used(K);for(unsigned char x:f)used[x]=true;vector<bool> second(K);for(int i=0;i<K;++i)if(used[i]){if(second[(unsigned char)f[i]])return false;second[(unsigned char)f[i]]=true;}return true;}
S canon_holes(const vector<int>& h){S best;for(int b:h){S s;for(int x:h)s.push_back((x-b+K)%K);sort(s.begin(),s.end());if(best.empty()||s<best)best=s;}return best;}
int orbit_size(const S& f){for(int b=1;b<K;++b)if(rotate_map(f,b)==f)return b;return K;}
int hole_orbit(const S& h){for(int b=1;b<K;++b){S s;for(unsigned char x:h)s.push_back((x+b)%K);sort(s.begin(),s.end());if(s==h)return b;}return K;}
void run(int k){K=k;T.assign(K,S(K,0));for(int b=0;b<K;++b)for(int a=0;a<K;++a){int d=(b-a+K)%K;T[b][a]=(a+(0<2*d&&2*d<K)-(2*d>K)+K)%K;}
 unordered_set<S> seen;vector<S> todo;seen.insert(T[0]);todo.push_back(T[0]);
 for(size_t i=0;i<todo.size();++i){S f=todo[i];auto h=holes(f);vector<int> cand;if(h.size()==2){for(int b=0;b<K;++b)cand.push_back(b);}else{for(int y:h)for(int d=-1;d<=1;++d)cand.push_back((y+d+K)%K);sort(cand.begin(),cand.end());cand.erase(unique(cand.begin(),cand.end()),cand.end());}
 for(int b:cand){int p=0;for(int d=-1;d<=1;++d)p+=find(h.begin(),h.end(),(b+d+K)%K)==h.end();if(h.size()+max(0,p-1)>4)continue;S g(K,0);for(int x=0;x<K;++x)g[x]=T[b][f[x]];if(seen.insert(g).second)todo.push_back(g);}}
 unordered_set<S> maps,imgs;size_t normalized=0;for(auto&f:todo){auto h=holes(f);if(h.size()!=4)continue;++normalized;maps.insert(canon(f));imgs.insert(canon_holes(h));}
 uint64_t n=0,j=0;map<int,uint64_t> orbit_hist;unordered_map<S,pair<uint64_t,bool>> pairs;for(auto& f:maps){int p=orbit_size(f);n+=p;++orbit_hist[p];auto key=pairkey(f);auto &v=pairs[key];v.first+=p;v.second=transversal(f);}for(auto& h:imgs)j+=hole_orbit(h);
 cout<<"K="<<K<<" normalized="<<normalized<<" N="<<n<<" J="<<j<<" map_orbits="<<maps.size()<<" image_orbits="<<imgs.size()<<" periods=";for(auto [p,c]:orbit_hist)cout<<p<<":"<<c<<",";cout<<" H=";map<int,uint64_t> hist,groups;for(auto& [key,v]:pairs){int p=pairperiod(key);assert(v.first%p==0);int sz=v.first/p;assert(sz<=K-4);hist[sz]+=p;if(v.second){assert((K-4)%sz==0);groups[sz]+=p;}}for(auto [sz,c]:hist)cout<<sz<<":"<<c<<",";cout<<" groups=";for(auto [sz,c]:groups)cout<<sz<<":"<<c<<",";cout<<endl;
}
int main(int argc,char**argv){if(argc!=3)return 2;for(int k=atoi(argv[1]);k<=atoi(argv[2]);k+=2){if(k<8||k>126||k%2)return 2;run(k);}}
