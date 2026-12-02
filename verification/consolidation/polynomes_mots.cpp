// Independent audit oracle: ordinary polynomial multiplication, count distinct words,
// multiply by the stabilizer only after coefficient extraction. No labelled bipartition weights.
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <map>
#include <unordered_map>
#include <vector>
using U=uint64_t; using V=std::vector<std::pair<int,U>>;
int K;std::vector<int> phases; std::unordered_map<U,V> memo; U splits_count=0;
int op(int a,int b){int cw=(b-a+K)%K,ccw=(a-b+K)%K;return (a+(cw<ccw)-(cw>ccw)+K)%K;}
U fact(int n){U p=1;for(int i=2;i<=n;++i)p*=i;return p;}
const V& eval(U key,int n){auto it=memo.find(key);if(it!=memo.end())return it->second;
 V ans;
 if(n==1){for(size_t i=0;i<phases.size();++i)if((key>>(4*i))&15){ans.push_back({phases[i],1});break;}}
 else{std::vector<U> z(K,0);std::vector<int> counts(phases.size()),tail(phases.size()+1);for(int i=(int)phases.size()-1;i>=0;--i){counts[i]=(key>>(4*i))&15;tail[i]=tail[i+1]+counts[i];}
 auto visit=[&](auto&& self,int i,int left,U a)->void{if(i==(int)phases.size()){if(left)return;const V& x=eval(a,n/2);const V& y=eval(key-a,n/2);++splits_count;for(auto [j,u]:x)for(auto [l,v]:y)z[op(j,l)]+=u*v;return;}for(int c=std::max(0,left-tail[i+1]);c<=std::min(counts[i],left);++c)self(self,i+1,left-c,a+(U(c)<<(4*i)));};visit(visit,0,n/2,0);for(int i=0;i<K;++i)if(z[i])ans.push_back({i,z[i]});}
 return memo.emplace(key,std::move(ans)).first->second;
}
int main(int argc,char**argv){if(argc<3)return 1;K=std::stoi(argv[1]);int n=std::stoi(argv[2]);if(n!=8&&n!=16)return 2;
 auto column=[&](U key){U scale=1;for(size_t i=0;i<phases.size();++i)scale*=fact((key>>(4*i))&15);std::vector<U> v(K);for(auto [i,c]:eval(key,n))v[i]=c*scale;U s=0;for(U x:v)s+=x;if(s!=fact(n))throw std::runtime_error("augmentation");for(int i=0;i<K;i++)std::cout<<(i?",":"")<<v[i];std::cout<<'\n';};
 if(argc==3){if(K>15||n!=8)return 3;for(int i=0;i<K;i++)phases.push_back(i);auto visit=[&](auto&& self,int i,int left,U a)->void{if(i==K){if(!left)column(a);return;}for(int c=0;c<=left;++c)self(self,i+1,left-c,a+(U(c)<<(4*i)));};visit(visit,0,n,0);}
 else{if(argc!=n+3)return 4;std::map<int,int> c;for(int i=3;i<argc;++i)++c[std::stoi(argv[i])];U key=0;for(auto [v,k]:c){if(v<0||v>=K||k>15)return 5;key|=U(k)<<(4*phases.size());phases.push_back(v);}column(key);}
 std::cerr<<"splits="<<splits_count<<"\n";
}
