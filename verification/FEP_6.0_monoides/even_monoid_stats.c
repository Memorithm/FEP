// FEP 6.0: exhaustive enumeration of M_K with kernel/image statistics per rank (Claude, 30/11/2026).
// Build: gcc -O2 -o even_monoid_stats even_monoid_stats.c ; run: ./even_monoid_stats K log2_slots
// K<=15. log2_slots 26 for K<=12, 29 for K=14 (about 6.5 GB of memory, a few minutes).
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
int K; uint8_t G[32][32];
static uint64_t pack(const uint8_t*a){uint64_t v=0;for(int i=0;i<K;i++)v|=(uint64_t)a[i]<<(4*i);return v;}
static void unpack(uint64_t v,uint8_t*a){for(int i=0;i<K;i++)a[i]=(v>>(4*i))&15;}
uint64_t *H; uint64_t HM;
static int ins(uint64_t v){uint64_t k=v+1; uint64_t h=(k*0x9E3779B97F4A7C15ULL)>>20; for(;;h++){h&=HM; if(H[h]==0){H[h]=k;return 1;} if(H[h]==k)return 0;}}
static int adm(unsigned m){for(int i=0;i<K;i++) if(!((m>>i)&1) && !((m>>((i+1)%K))&1)) return 1; return 0;}
int main(int c,char**v){K=atoi(v[1]); int lg=atoi(v[2]); unsigned N=1u<<K;
 for(int b=0;b<K;b++)for(int a=0;a<K;a++){int d=((b-a)%K+K)%K; int u=(d==0||2*d==K)?0:(2*d<K?1:-1); G[b][a]=((a+u)%K+K)%K;}
 HM=(1ULL<<lg)-1; H=calloc(HM+1,8); uint64_t cap=(HM+1)/2; uint64_t *Q=malloc(cap*8); uint64_t qh=0,qt=0;
 uint8_t *P=calloc((size_t)N*N,1); uint8_t *kr=calloc(N,1),*ir=calloc(N,1);
 uint8_t a[32],b[32]; for(int i=0;i<K;i++)a[i]=i; uint64_t id=pack(a); ins(id); Q[qt++]=id;
 while(qh<qt){uint64_t f=Q[qh++]; unpack(f,a); unsigned I=0,D=0; for(int i=0;i<K;i++){I|=1u<<a[i]; if(a[i]!=a[(i+1)%K]) D|=1u<<i;}
  int r=__builtin_popcount(I); if(r>1&&r<K){P[(size_t)D*N+I]++; kr[D]=r; ir[I]=r;}
  for(int g=0;g<K;g++){for(int i=0;i<K;i++)b[i]=G[g][a[i]]; uint64_t h=pack(b); if(ins(h)) Q[qt++]=h;}}
 printf("K=%d total=%lu\n",K,(unsigned long)qt);
 for(int r=2;r<K;r++){long nk=0,ni=0,na=0,np=0,mh[33]={0},tot=0; int kadm=1;
  for(unsigned m=0;m<N;m++){ if(__builtin_popcount(m)!=r) continue; if(adm(m)) na++; if(kr[m]==r){nk++; if(!adm(m)) kadm=0;} if(ir[m]==r) ni++;}
  if(!nk) continue;
  for(unsigned D=0;D<N;D++) if(kr[D]==r) for(unsigned I=0;I<N;I++){int x=P[(size_t)D*N+I]; if(x){np++; mh[x]++; tot+=x;}}
  printf(" r=%d elements=%ld kernels=%ld(adm=%ld, all kernels adm:%d) images=%ld pairs=%ld product=%d mult:",r,tot,nk,na,kadm,ni,np,np==nk*ni);
  for(int x=1;x<=32;x++) if(mh[x]) printf(" %dx%ld",x,mh[x]); printf("\n");}
}
