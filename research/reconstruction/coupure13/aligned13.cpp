#include <array>
#include <vector>
#include <iostream>
#include <algorithm>
using Counts=std::array<int,3>;
int main(){
 int power[14]={1}; for(int i=1;i<=13;i++)power[i]=3*power[i-1];
 std::vector<Counts> tab[13]; tab[1]={{1,0,0},{0,1,0},{0,0,1}};
 int feasible=0,balanced=0,minimum=1000000,example=-1;
 for(int n=2;n<=13;n++){
  if(n<13)tab[n].resize(power[n]);
  for(int w=n==13?2:0;w<power[n];w+=n==13?3:1){
   Counts sum{},reserve{},aligned{};
   for(int k=1;k<n;k++){
    const auto &l=tab[k][w/power[n-k]], &r=tab[n-k][w%power[n-k]];
    Counts block{};
    for(int a=0;a<3;a++)for(int b=0;b<3;b++)block[a+(b>a)-(b<a)]+=l[a]*r[b];
    for(int b=0;b<3;b++){
     sum[b]+=block[b];
     if(n==13 && block[b]){int cap=1;while(cap<block[b])cap*=2;reserve[b]+=cap;aligned[b]=(aligned[b]+cap-1)/cap*cap+cap;}
    }
   }
   if(n<13)tab[n][w]=sum;
   else{
    if(sum[1]+sum[2]!=208012)return 1;
    balanced+=std::max(sum[1],sum[2])<=131072;
    int m=std::max(aligned[1],aligned[2]); feasible+=m<=131072;
    if(m<minimum){minimum=m;example=w;}
   }
  }
 }
 std::cout<<balanced<<" "<<feasible<<" "<<minimum<<" "<<example<<"\n";
}
