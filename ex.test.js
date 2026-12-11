const load=require('./load'); process.env.EXPORTS='G'; const {G}=load(['core','geom']).__X;
const r=x=>x.map(v=>+v.toFixed(2));
// Q3: dart with angle A = angle C, reflex at B
let q=[[-5,0],[0,-3],[5,0],[0,-8]]; let c=G.classify(q); console.log('Q3 dart',c.kind,r(c.angles),'reflex idx',c.reflex);
// AB=CD nonconvex
q=[[0,0],[10,0],[6,2],[0,10]]; c=G.classify(q); console.log('AB=CD',c.kind,G.d(q[0],q[1]),G.d(q[2],q[3]));
// Ex3 selfint angle sum 2 degrees: E origin
const a=179*Math.PI/180; const th=1*Math.PI/180; const D=[10*Math.cos(th),10*Math.sin(th)], C=[-D[0],-D[1]], A=[-10,0], B=[10,0];
c=G.classify([A,B,C,D]); console.log('Ex3 kind',c.kind,'sum',c.angles.reduce((x,y)=>x+y,0).toFixed(3));
// Ex12(i) trisect
(function(){const A=[0,0],B=[7,1],Dd=[2,5],C=G.addv(B,G.sub(Dd,A)); const M=G.mid(A,B),N=G.mid(C,Dd);
 const X=G.lineInter(Dd,M,A,C), Y=G.lineInter(B,N,A,C); const t=(P)=>G.d(A,P)/G.d(A,C); console.log('Ex12 trisect',t(X).toFixed(4),t(Y).toFixed(4));})();
// Ex14 square with equal fractions
(function(){const S=[[0,0],[10,0],[10,10],[0,10]],t=.3; const P=G.lerp(S[0],S[1],t),Q=G.lerp(S[1],S[2],t),R=G.lerp(S[2],S[3],t),T=G.lerp(S[3],S[0],t);
 const k=G.conditions([P,Q,R,T]); console.log('Ex14 PQRT parallelogram?',k.isPar,G.shapeName([P,Q,R,T]));})();
// Ex22(iii): circle centre P radius BC/2 meets AC twice?
(function(){const A=[0,0],B=[8,0],C=[3,6],P=G.mid(A,B),Q0=G.mid(A,C),rad=G.d(B,C)/2; 
 // param Q=A+s(C-A), |Q-P|=rad
 const u=G.sub(C,A),w=G.sub(A,P); const aa=G.dot(u,u),bb=2*G.dot(u,w),cc=G.dot(w,w)-rad*rad; const disc=bb*bb-4*aa*cc; const s1=(-bb+Math.sqrt(disc))/2/aa,s2=(-bb-Math.sqrt(disc))/2/aa; console.log('Ex22 roots s',s1.toFixed(3),s2.toFixed(3));})();
// Ex 6 median triangle: area ratio 3/4 and median-triangle sides (2/3)m
(function(){const A=[0,0],B=[9,1],C=[3,7]; const ma=G.d(A,G.mid(B,C)),mb=G.d(B,G.mid(A,C)),mc=G.d(C,G.mid(A,B)); const s=(ma+mb+mc)/2; const ar=Math.sqrt(s*(s-ma)*(s-mb)*(s-mc)); console.log('median-triangle area / area',(ar/G.area([A,B,C])).toFixed(4));})();
// regions for Q4 done earlier. Ex 11
console.log('Ex11',5*2/1,5*(1/3)/1,5*(2/3)/1);
