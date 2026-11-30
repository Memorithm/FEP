// FEP 6.0: elements of M_K of rank >= K-d, by BFS restricted to those ranks (rank never increases along a word).
// Build: gcc -O2 -o even_high_ranks even_high_ranks.c ; run: ./even_high_ranks K d log2_slots  (K<=25)
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
typedef unsigned __int128 u128;
int K,Dd; uint8_t G[32][32];
static u128 pack(const uint8_t*a){u128 v=0;for(int i=0;i<K;i++)v|=(u128)a[i]<<(5*i);return v;}
static void unpack(u128 v,uint8_t*a){for(int i=0;i<K;i++)a[i]=(v>>(5*i))&31;}
u128 *H; uint64_t HM;
static int ins(u128 v){u128 k=v+1; uint64_t h=((uint64_t)k ^ (uint64_t)(k>>64)*31)*0x9E3779B97F4A7C15ULL>>17; for(;;h++){h&=HM; if(H[h]==0){H[h]=k;return 1;} if(H[h]==k)return 0;}}
static int rk(const uint8_t*a){unsigned m=0;for(int i=0;i<K;i++)m|=1u<<a[i];return __builtin_popcount(m);}
int main(int c,char**v){K=atoi(v[1]);Dd=atoi(v[2]);int lg=atoi(v[3]);
 for(int b=0;b<K;b++)for(int a=0;a<K;a++){int d=((b-a)%K+K)%K;int u=(d==0||2*d==K)?0:(2*d<K?1:-1);G[b][a]=((a+u)%K+K)%K;}
 HM=(1ULL<<lg)-1;H=calloc(HM+1,16);u128*Q=malloc((HM+1)/2*16);uint64_t qh=0,qt=0;long cnt[33]={0};
 uint8_t a[32],b[32];for(int i=0;i<K;i++)a[i]=i;u128 id=pack(a);ins(id);Q[qt++]=id;
 while(qh<qt){unpack(Q[qh++],a);cnt[rk(a)]++;
  for(int g=0;g<K;g++){for(int i=0;i<K;i++)b[i]=G[g][a[i]];if(rk(b)<K-Dd)continue;u128 h=pack(b);if(ins(h))Q[qt++]=h;}}
 printf("K=%d",K);for(int r=K-Dd;r<=K;r++)printf(" %d:%ld",r,cnt[r]);printf("\n");}
