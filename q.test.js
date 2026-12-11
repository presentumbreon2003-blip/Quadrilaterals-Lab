const load=require('./load'); process.env.EXPORTS='QB,GEN,genQ,getQ,orderQ,checkQ,answerText,parseNum,TOPICS,THMS,allOrderIds,TOPIC_HINTS'; 
const X=load(['core','geom','diagram','content1','content2','content3','content4','questions']).__X;
const {QB,GEN,genQ,getQ,orderQ,checkQ,answerText,parseNum,TOPICS,THMS,allOrderIds}=X;
let bad=0; const err=m=>{bad++;console.log('BAD',m)};
const ids=new Set();
QB.forEach(q=>{ if(ids.has(q.id))err('dup '+q.id); ids.add(q.id);
 if(!TOPICS[q.top])err(q.id+' topic'); if(![1,2,3,4].includes(q.d))err(q.id+' d'); if(!q.q)err(q.id+' q');
 if(q.t==='mcq'){ if(!(q.o&&q.o.length>=2&&q.a>=0&&q.a<q.o.length))err(q.id+' mcq'); }
 if(q.t==='tf'&&typeof q.a!=='boolean')err(q.id+' tf');
 if(q.t==='num'&&!isFinite(q.a))err(q.id+' num');
 if(q.t==='reason'&&!(q.key&&q.key.length&&q.model))err(q.id+' reason');
 if(q.t==='multi'&&!q.steps.every(s=>s.a<s.o.length))err(q.id+' multi');
 if(q.t==='match'&&!(q.pairs.length>=2))err(q.id+' match');
 if(!q.e&&q.t!=='reason')err(q.id+' no explanation');
 const ok=checkQ(q, q.t==='mcq'||q.t==='tf'?q.a: q.t==='num'?String(q.a): q.t==='match'?q.pairs.map(p=>p[1]): q.t==='multi'?q.steps.map(s=>s.a): q.t==='reason'?q.key.map(()=>true):null);
 if(q.t!=='order'&&q.t!=='fill'&&!ok.ok)err(q.id+' self-check fails'); });
const counts={}; QB.forEach(q=>{const k=q.top+'/d'+q.d;counts[k]=(counts[k]||0)+1});
console.log('static questions',QB.length); const byTop={},byD={},byT={},byM={}; QB.forEach(q=>{byTop[q.top]=(byTop[q.top]||0)+1;byD[q.d]=(byD[q.d]||0)+1;byT[q.t]=(byT[q.t]||0)+1;byM[q.m]=(byM[q.m]||0)+1});
console.log(byTop,byD,byT,byM);
// generators
Object.keys(GEN).forEach(k=>{ for(let s=1;s<=200;s++){ const q=genQ(k,s); if(q.t==='num'){ if(!isFinite(q.a))err(k+s+' nan'); const r=checkQ(q,String(q.a)); if(!r.ok)err(k+s+' check'); if(/undefined|NaN/.test(q.q+q.e))err(k+s+' text '+q.q);} else { if(q.a>=q.o.length)err(k+s+' mcq'); }
  if(getQ(q.id).q!==q.q)err(k+s+' getQ round trip'); } });
console.log('sample gens:'); ['par','par2','par3','mid','trap','cent','vari','diag','sum4','tile','conv'].forEach(k=>{const q=genQ(k,7);console.log(' ',k,'|',q.q,'| ans',q.a)});
// par2 verify
for(let s=1;s<=200;s++){const q=genQ('par2',s); const m=q.q.match(/\((\d)x \+ (\d)\) cm and CD = \((\d)x ([−+]) (\d+)\)/); const p=+m[1],qq=+m[2],p1=+m[3],sg=m[4]==='−'?-1:1,k=+m[5]; const x=q.a; if(p*x+qq!==p1*x+sg*k)err('par2 '+s+' '+q.q);}
for(let s=1;s<=200;s++){const q=genQ('conv',s); const m=q.q.match(/∠A = \((\d)x \+ (\d+)\)° and ∠C = \((\d)x ([−+]) (\d+)\)°/); const y=+m[1],c=+m[2],y1=+m[3],sg=m[4]==='−'?-1:1,k=+m[5]; const x=(q.a-c)/y; if(!Number.isInteger(x)||y*x+c!==y1*x+sg*k)err('conv '+s+' '+q.q);}
// order questions
allOrderIds().forEach(id=>{const q=getQ(id); const perfect=q.steps.map((s,i)=>i); if(!checkQ(q,perfect).ok)err(id+' order'); const shuffled=perfect.slice().reverse(); const r=checkQ(q,shuffled); if(r.ok&&q.steps.length>1)err(id+' reversed accepted');});
console.log('order qs',allOrderIds().length);
// parseNum
console.log(parseNum('5/3'),parseNum(' 12 cm'),parseNum('90°'),parseNum('abc'),parseNum('−4'));
console.log(bad?'FAILED '+bad:'QUESTION TESTS PASSED');process.exit(bad?1:0);
