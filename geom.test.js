const load=require('./load');
process.env.EXPORTS='G,fmt';
const ctx=load(['core','geom']); const {G}=ctx.__X;
let fails=0; const ok=(c,m)=>{ if(!c){fails++;console.log('FAIL',m)} else console.log('ok  ',m) };
const near=(a,b,e=1e-6)=>Math.abs(a-b)<e;
// convex square
let c=G.classify([[0,0],[10,0],[10,10],[0,10]]); ok(c.kind==='convex'&&c.angles.every(a=>near(a,90)),'square convex 90s');
ok(G.shapeName([[0,0],[10,0],[10,10],[0,10]])==='Square','square name');
// dart: A(0,0) B(10,0)... order with reflex at D
let dart=[[0,0],[10,2],[0,10],[3,4]]; // D' reflex? check
c=G.classify([[0,0],[4,3],[0,10],[10,5]]); console.log('dart?',c.kind,c.angles.map(a=>a.toFixed(1)));
let dart2=[[0,0],[10,0],[4,3],[0,10]]; c=G.classify(dart2); ok(c.kind==='nonconvex'&&c.reflex===2&&c.angles[2]>180&&near(G.d([0,0],[0,0]),0),'dart nonconvex reflex at index 2: '+c.angles.map(a=>a.toFixed(1)));
ok(near(c.angles.reduce((a,b)=>a+b,0),360,1e-6),'dart angle sum 360');
ok(c.diagInt===false,'dart diagonals do not intersect');
// bow tie
c=G.classify([[0,0],[10,10],[10,0],[0,10]]); ok(c.kind==='selfint','bowtie selfint');
c=G.classify([[0,0],[5,0],[10,0],[3,8]]); ok(c.kind==='degenerate','collinear degenerate');
// sum of raw angles self-intersecting < 360
c=G.classify([[0,0],[10,10],[10,0],[0,10]]); ok(c.angles.reduce((a,b)=>a+b,0)<360,'selfint raw angle sum <360: '+c.angles.reduce((a,b)=>a+b,0));
// parallelogram conditions
let A=[0,0],B=[7,1],D=[2,5],C=[B[0]+D[0]-A[0],B[1]+D[1]-A[1]];
let k=G.conditions([A,B,C,D]); ok(k.isPar&&k.oppSides&&k.oppAngles&&k.diagBisect&&k.eqPar,'parallelogram all conditions');
ok(G.shapeName([A,B,C,D])==='Parallelogram','parallelogram name');
// isosceles trapezium: diag equal, not parallelogram
k=G.conditions([[0,0],[10,0],[8,5],[2,5]]); ok(!k.isPar&&k.diagEq&&k.parOne&&k.onePairSides,'iso trapezium props');
ok(G.shapeName([[0,0],[10,0],[8,5],[2,5]])==='Isosceles trapezium','iso trapezium name');
// kite: diagonals perpendicular, not par
k=G.conditions([[0,0],[4,3],[0,10],[-4,3]]); ok(k.diagPerp&&!k.isPar,'kite diag perp'); ok(G.shapeName([[0,0],[4,3],[0,10],[-4,3]])==='Kite','kite name');
// antiparallelogram: opposite sides equal but self-intersecting
(function(){ const A=[0,0],B=[8,0],D=[2,5]; const C1=[B[0]+D[0]-A[0],B[1]+D[1]-A[1]];
  // reflect C1 across BD
  const bd=G.sub(D,B), t=G.dot(G.sub(C1,B),bd)/G.dot(bd,bd); const foot=[B[0]+bd[0]*t,B[1]+bd[1]*t]; const C2=[2*foot[0]-C1[0],2*foot[1]-C1[1]];
  const kk=G.conditions([A,B,C2,D]); ok(kk.kind==='selfint'&&kk.oppSides,'anti-parallelogram: selfint with equal opposite sides ('+kk.kind+')'); })();
// Midpoint theorem
(function(){ const r=Math.random; for(let i=0;i<50;i++){ const A=[r()*10,r()*10],B=[r()*10,r()*10],C=[r()*10,r()*10]; const P=G.mid(A,B),Q=G.mid(A,C);
  if(!(near(G.d(P,Q),G.d(B,C)/2)&&G.parDiff(G.sub(Q,P),G.sub(C,B))<1e-6)){ ok(false,'midpoint thm'); return;} } ok(true,'midpoint theorem numerically (50 random)'); })();
// centroid 2:1 and concurrency
(function(){ const A=[0,0],B=[9,1],C=[3,7]; const D=G.mid(B,C),E=G.mid(C,A),F=G.mid(A,B); const g=G.lineInter(A,D,B,E); const g3=G.cen(A,B,C);
  ok(near(g[0],g3[0])&&near(g[1],g3[1]),'medians meet at centroid'); ok(near(G.d(A,g)/G.d(g,D),2),'AG:GD=2'); ok(near(G.orient(C,F,g),0,1e-9),'G on third median'); })();
// Varignon area half, parallelogram, rhombus when diagonals equal
(function(){ const r=Math.random; for(let i=0;i<40;i++){ const P=[[r()*10,r()*10],[r()*10+10,r()*10],[r()*10+10,r()*10+10],[r()*10,r()*10+10]]; const V=G.varignon(P);
  if(G.classify(P).kind==='convex'){ if(!(near(G.area(V),G.area(P)/2,1e-6)&&G.conditions(V).parBoth)){ok(false,'varignon');return;} } } ok(true,'Varignon: half area + parallelogram (convex samples)'); })();
(function(){ const P=[[0,0],[6,0],[6,6],[0,6]]; ok(G.shapeName(G.varignon(P))==='Square','Varignon of square is square (diagonals equal and perpendicular)'); })();
// Exercise 24: fraction shaded
(function(){ const TL=[0,1],TR=[1,1],BL=[0,0],BR=[1,0]; const tm=[.5,1],bm=[.5,0],lm=[0,.5],rm=[1,.5];
  const p1=G.lineInter(TL,bm,tm,BR), p2=G.lineInter(TL,bm,lm,TR), p3=G.lineInter(BL,rm,tm,BR), p4=G.lineInter(BL,rm,lm,TR);
  const sq=[p2,p1,p3,p4]; const poly=[G.lineInter(TL,bm,lm,TR),G.lineInter(lm,TR,tm,BR),G.lineInter(tm,BR,BL,rm),G.lineInter(BL,rm,TL,bm)];
  ok(near(G.area(poly),0.2,1e-9),'Ex 24 shaded fraction = 1/5 ('+G.area(poly)+')'); })();
// tilings
function covers(Q,m,label,expectZero){ const t=G.tiling(Q,m,4); const cx=G.cen(...Q); const win=[cx[0]-1, cx[1]-1, cx[0]+1, cx[1]+1]; const w=win.map((v,i)=>v); 
  const span=Math.max(...Q.map(p=>Math.abs(p[0]-cx[0])+Math.abs(p[1]-cx[1]))); const W=[cx[0]-span/2,cx[1]-span/2,cx[0]+span/2,cx[1]+span/2];
  const cv=G.coverage(t.tiles,W,70,70); console.log('   ',label,m,'gap%',cv.gap.toFixed(2),'over%',cv.over.toFixed(2));
  if(expectZero) ok(cv.gap<0.5&&cv.over<0.5,label+' '+m+' tiles with no gaps/overlaps'); else ok(cv.gap>1||cv.over>1,label+' '+m+' shows gaps/overlaps'); }
covers([[0,0],[9,1],[10,8],[2,7]],'rot','irregular convex',true);
covers([[0,0],[10,0],[4,3],[0,10]],'rot','dart',true);
covers([[0,0],[9,1],[10,8],[2,7]],'naive','irregular convex',false);
(function(){ const A=[0,0],B=[7,1],D=[2,5],C=[9,6]; covers([A,B,C,D],'naive','true parallelogram',true); })();
covers([[0,0],[9,1],[3,8]],'tri','triangle',true);
// self-intersecting quad: tiling not valid? just print
// Ex 19(ii): sides 2,5,11,x
const poss=x=>{ const s=[2,5,11,x].sort((a,b)=>a-b); return s[3]<s[0]+s[1]+s[2]; };
ok(!poss(100)&&poss(10)&&!poss(1)&&poss(4.01)&&!poss(4)&&poss(17.9)&&!poss(18),'Ex 19 range 4<x<18');
// Ex 9 trapezium area ratio
(function(){ const a=3,b=5,m=(a+b)/2; const r=((a+m)/2*0.5)/((m+b)/2*0.5); ok(near(r,7/9),'Ex 9 ratio 7:9'); })();
console.log(fails?('FAILED '+fails):'ALL GEOM TESTS PASSED'); process.exit(fails?1:0);
