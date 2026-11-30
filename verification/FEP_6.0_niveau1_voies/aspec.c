// s_n(f_K): partition-refinement of the C_{n-1} parenthesizations by random inputs
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
int K,n;
static inline int f(int a,int b){int d=((b-a)%K+K)%K;int s=(2*d>0&&2*d<K)?1:(2*d>K?-1:0);return ((a+s)%K+K)%K;}
int cnt[10][10]; int *L[10][10],*Rr[10][10],*Kc[10][10]; int *V[10][10];
void build(){for(int len=1;len<=n;len++)for(int i=0;i+len-1<n;i++){int j=i+len-1;
  if(i==j){cnt[i][j]=1;continue;}
  int c=0;for(int k=i;k<j;k++)c+=cnt[i][k]*cnt[k+1][j];cnt[i][j]=c;}
 for(int len=1;len<=n;len++)for(int i=0;i+len-1<n;i++){int j=i+len-1;
  V[i][j]=malloc(sizeof(int)*cnt[i][j]);if(i==j)continue;
  L[i][j]=malloc(sizeof(int)*cnt[i][j]);Rr[i][j]=malloc(sizeof(int)*cnt[i][j]);Kc[i][j]=malloc(sizeof(int)*cnt[i][j]);
  int t=0;for(int k=i;k<j;k++)for(int x=0;x<cnt[i][k];x++)for(int y=0;y<cnt[k+1][j];y++){L[i][j][t]=x;Rr[i][j][t]=y;Kc[i][j][t]=k;t++;}}}
void eval(int*a){for(int len=1;len<=n;len++)for(int i=0;i+len-1<n;i++){int j=i+len-1;
 if(i==j){V[i][i][0]=a[i];continue;}
 for(int t=0;t<cnt[i][j];t++){int k=Kc[i][j][t];V[i][j][t]=f(V[i][k][L[i][j][t]],V[k+1][j][Rr[i][j][t]]);}}}
uint64_t rng=88172645463325252ULL;uint64_t xr(){rng^=rng<<13;rng^=rng>>7;rng^=rng<<17;return rng;}
int main(int argc,char**argv){n=atoi(argv[1]);int K0=atoi(argv[2]),K1=atoi(argv[3]);long maxit=atol(argv[4]);build();
 int C=cnt[0][n-1];uint64_t*cls=malloc(8*C);int a[10];
 for(K=K0;K<=K1;K++){for(int t=0;t<C;t++)cls[t]=0;int ncls=1;long it;
  for(it=0;it<maxit&&ncls<C;it++){a[0]=0;for(int i=1;i<n;i++){int r=xr()%10;int off=(int)(xr()%(2*n+1))-n;int base=(r<4)?K/2:((r<7)?0:(int)(xr()%K));a[i]=((base+off)%K+K)%K;}eval(a);
   for(int t=0;t<C;t++)cls[t]=cls[t]*1000003ULL+V[0][n-1][t]+1;
   // count distinct
   ncls=0;for(int t=0;t<C;t++){int dup=0;for(int u=0;u<t;u++)if(cls[u]==cls[t]){dup=1;break;}if(!dup)ncls++;}}
  printf("n=%d K=%d s=%d C=%d inputs=%ld\n",n,K,ncls,C,it);fflush(stdout);}
}
