const load=require('./load'); process.env.EXPORTS='G'; const {G}=load(['core','geom']).__X;
const A=[0,0],B=[10,0],C=[4,8];
const res={};
for(let x=-40;x<=50;x+=1.37)for(let y=-40;y<=50;y+=1.13){
  const D=[x,y]; if([[A,B],[B,C],[C,A]].some(([p,q])=>Math.abs(G.orient(p,q,D))<1e-6*1+0.5))continue;
  // region signature by sign of orient wrt 3 lines
  const sig=[G.orient(A,B,D),G.orient(B,C,D),G.orient(C,A,D)].map(v=>v>0?'+':'-').join('');
  const k=G.classify([A,B,C,D]).kind; res[sig]=res[sig]||new Set(); res[sig].add(k);
}
for(const k in res)console.log(k,[...res[k]].join(','));
// 4-point counts
function cnt(pts){const orders=[[0,1,2,3],[0,1,3,2],[0,2,1,3]];return orders.map(o=>G.classify(o.map(i=>pts[i])).kind);}
console.log('convex position',cnt([[0,0],[10,0],[10,10],[0,10]]));
console.log('one inside',cnt([[0,0],[10,0],[5,10],[5,3]]));
// Ex3 checks: AB=CD nonconvex example
console.log(G.classify([[0,0],[10,0],[6,2],[0,10]]).kind, G.d([0,0],[10,0]),G.d([6,2],[0,10]));
// Ex 13(ii): varignon degenerate when AC||BD
const V=G.varignon([[0,0],[10,10],[10,0],[0,10]]); console.log('bowtie varignon',V.map(p=>p.join(',')), G.area(V));
// Ex 3 self-intersecting angle sum can be near 2 degrees? raw sum for selfint: 
console.log(G.classify([[0,0],[100,1],[100,0],[0,1]]).angles.reduce((a,b)=>a+b,0));
