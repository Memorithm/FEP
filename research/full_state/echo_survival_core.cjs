/* FEP: exact alternating interference and survival thresholds. */
function engine(){
 const mod=(a,k)=>(a%k+k)%k,gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
 function orbit(K,t,x,s){const q=K/gcd(K,t),d=q%2?2*q:q;return Array.from({length:d},(_,j)=>-s*(j%2?-1:1)*(K-2*Math.min(mod(x+j*t,K),mod(-x-j*t,K))));}
 function expected(K,t,x,s){let g=gcd(K,t),q=K/g;if(q%2||q%4===0)return 0;let a=mod(x,g),l=(mod(x,K)-a)/g;return -s*(l%2?-1:1)*(2*g-4*a);}
 function gains(K,t,x,s,S,rb,c,N){return orbit(K,t,x,s).map(z=>[BigInt(rb)*BigInt(N?2*K*N+(8*K+z)*c:1),BigInt(S)*BigInt(N?10*K*N:5)]);}
 function forward(r,gs,S){for(let [n,d] of gs)r=Math.min(S,Number(BigInt(r)*n/d));return r;}
 function inverse(y,gs,S){for(let j=gs.length-1;j>=0;j--){let [n,d]=gs[j];if(y>S||n===0n)return S+1;y=Number((BigInt(y)*d+n-1n)/n);if(y>S)return S+1;}return y;}
 function survival(gs,S){let y=1,it=0;while(y<=S){let z=inverse(y,gs,S);if(z<y)throw Error("monotonic");if(z===y)return {threshold:y,iterations:it};y=z;it++;}return {threshold:S+1,iterations:it};}
 function critical(K,t,x,s,S,c,N){let lo=0,hi=S+1;while(lo<hi){let m=Math.floor((lo+hi)/2);if(m<=S&&survival(gains(K,t,x,s,S,m,c,N),S).threshold<=S)hi=m;else lo=m+1;}return lo;}
 return {orbit,expected,gains,forward,inverse,survival,critical,gcd};
}
module.exports=engine();
