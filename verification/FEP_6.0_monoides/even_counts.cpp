// Exact enumeration modulo simultaneous cyclic conjugation. No probabilistic hashes.
#include <array>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <unordered_set>
#include <algorithm>
using U=uint64_t;
int K;
U mask;
std::vector<std::vector<uint16_t>> trans;
std::vector<std::vector<int>> shifts;
U rot(U f,int s){return s? ((f>>(4*s))|(f<<(4*(K-s))))&mask:f;}
U map(U f,int b){auto &t=trans[b];return (U(t[f&65535])|(U(t[(f>>16)&65535])<<16)|(U(t[(f>>32)&65535])<<32)|(U(t[(f>>48)&65535])<<48))&mask;}
unsigned cuts(U f){U x=f^rot(f,1); x|=x>>1; x|=x>>2; x &= 0x1111111111111111ULL; // compress one bit per nibble
 unsigned m=0; for(int i=0;i<K;i++) m|=((x>>(4*i))&1)<<i; return m;}
U canon(U f){U best=~U(0);for(int s:shifts[cuts(f)]){U v=map(rot(f,s),K+s);if(v<best) best=v;}return best;}
int step(int a,int b){int d=(b-a+K)%K;return (a+(0<2*d&&2*d<K)-(2*d>K)+K)%K;}
int rank(U f){unsigned v=0;for(int i=0;i<K;i++){v|=1U<<(f&15);f>>=4;}return __builtin_popcount(v);}
// fixed-capacity linear-probing hash set, stores full keys plus 1; equality exact.
struct Set {std::vector<U> a; size_t n=0;Set(size_t cap):a(cap){} bool insert(U x){U h=x;h^=h>>30;h*=0xbf58476d1ce4e5b9ULL;h^=h>>27;h*=0x94d049bb133111ebULL;h^=h>>31;size_t i=h&(a.size()-1);while(a[i]&&a[i]!=x+1)i=(i+1)&(a.size()-1);if(a[i])return false;if(++n*10>a.size()*8){fprintf(stderr,"capacity exceeded\n");exit(2);}a[i]=x+1;return true;}};
int main(int argc,char**argv){if(argc!=2)return 2;K=atoi(argv[1]);if(K<2||K>14)return 2;mask=(U(1)<<(4*K))-1;trans.assign(2*K,std::vector<uint16_t>(65536));for(int b=0;b<2*K;b++)for(int x=0;x<65536;x++){unsigned y=0;for(int j=0;j<4;j++){int a=(x>>(4*j))&15;int v=a>=K?0:b<K?step(a,b):(a-(b-K)+K)%K;y|=v<<(4*j);}trans[b][x]=y;}
 shifts.resize(1<<K);unsigned bm=(1U<<K)-1;for(unsigned x=0;x<=bm;x++){unsigned best=bm+1;for(int s=0;s<K;s++){unsigned y=((x>>s)|(x<<(K-s)))&bm;if(y<best){best=y;shifts[x].clear();}if(y==best)shifts[x].push_back(s);}}
 size_t cap=K<=8?1<<17:K<=10?1<<20:K<=12?1<<22:1<<25;Set seen(cap);std::vector<U> todo;U id=0;for(int i=0;i<K;i++)id|=U(i)<<(4*i);id=canon(id);seen.insert(id);todo.push_back(id);std::vector<U> counts(K+1);for(size_t i=0;i<todo.size();i++){U f=todo[i];int period=K;for(int s=1;s<K;s++)if(map(rot(f,s),K+s)==f){period=s;break;}counts[rank(f)]+=period;for(int b=0;b<K;b++){U g=canon(map(f,b));if(seen.insert(g))todo.push_back(g);}}U total=0;for(int r=1;r<=K;r++){total+=counts[r];if(counts[r])printf("rank %d: %llu\n",r,(unsigned long long)counts[r]);}printf("K=%d orbits=%zu total=%llu\n",K,todo.size(),(unsigned long long)total);}
