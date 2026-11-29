#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
int K;
static inline int u(int d){d%=K;if(d<0)d+=K;if(2*d>0&&2*d<K)return 1;if(2*d>K)return -1;return 0;}
static inline int f(int a,int b){int r=(a+u(b-a))%K;return r<0?r+K:r;}
typedef unsigned __int128 m128;
m128 A[8][8];
int seq[8];
int popc(m128 x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
int spec(int n){
 for(int i=0;i<n;i++)A[i][i]=((m128)1)<<seq[i];
 for(int len=2;len<=n;len++)for(int i=0;i+len-1<n;i++){int j=i+len-1;m128 r=0;
  for(int k=i;k<j;k++){m128 X=A[i][k],Y=A[k+1][j];
   int xs[16],ys[16],nx=0,ny=0;
   for(m128 t=X;t;t&=t-1){uint64_t lo=(uint64_t)t;xs[nx++]=lo?__builtin_ctzll(lo):64+__builtin_ctzll((uint64_t)(t>>64));}
   for(m128 t=Y;t;t&=t-1){uint64_t lo=(uint64_t)t;ys[ny++]=lo?__builtin_ctzll(lo):64+__builtin_ctzll((uint64_t)(t>>64));}
   for(int p=0;p<nx;p++)for(int q=0;q<ny;q++)r|=((m128)1)<<f(xs[p],ys[q]);}
  A[i][j]=r;}
 return popc(A[0][n-1]);}
int main(int argc,char**argv){int n=atoi(argv[1]);int K0=atoi(argv[2]),K1=atoi(argv[3]);
 for(K=K0;K<=K1;K++){int best=0;long cnt=0;int wit[8];
  long tot=1;for(int i=1;i<n;i++)tot*=K;
  for(long t=0;t<tot;t++){long x=t;seq[0]=0;for(int i=1;i<n;i++){seq[i]=x%K;x/=K;}
   int s=spec(n);if(s>best){best=s;cnt=0;for(int i=0;i<n;i++)wit[i]=seq[i];}if(s==best)cnt++;}
  printf("n=%d K=%d max=%d count(a=0)=%ld wit=",n,K,best,cnt);for(int i=0;i<n;i++)printf("%d ",wit[i]);printf("\n");fflush(stdout);}
}
