const load=require('./load'); process.env.EXPORTS='St,L,QB,TOPICS,genQ,getQ,checkQ,UNITS,CARDS,LABS_STUB';
const src=['core','geom','diagram','content1','content2','content3','content4','questions','logic'];
const X=(()=>{const fs=require('fs');const vm=require('vm');const path=require('path');
 const ctx={console,Math,JSON,Date,setTimeout:()=>0,clearTimeout(){},localStorage:{getItem(){return null},setItem(){}},navigator:{},location:{hash:''}};vm.createContext(ctx);
 const code=src.map(f=>fs.readFileSync(path.join(__dirname,'..','src',f+'.js'),'utf8')).join('\n;\n')+'\nvar LABS={explorer:{name:"Quadrilateral Explorer"},identify:{name:"Parallelogram Identification Lab"}};\n;globalThis.__X={St,L,QB,TOPICS,genQ,getQ,checkQ,UNITS,CARDS,LABS,hashStr,dayKey};';
 vm.runInContext(code,ctx);return ctx.__X;})();
const {St,L,QB,TOPICS,UNITS,CARDS}=X; let bad=0; const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}else console.log('ok  ',m)};
St.s=St.def();
ok(L.recs()[0].k==='start','fresh state recommends starting, no fake progress');
let st=L.stats(); ok(Object.values(st).every(o=>o.level.name==='Not started'),'all topics Not started at first');
// 3 correct attempts: still "Getting started"
const midQ=QB.filter(q=>q.top==='mid'&&q.d===2);
for(let i=0;i<3;i++) L.record(midQ[i],{ok:true,score:1},{mode:'practice'});
st=L.stats(); ok(st.mid.level.name==='Getting started','3 attempts is not enough evidence: '+st.mid.level.name);
// 5 wrong
const medQ=QB.filter(q=>q.top==='med');
for(let i=0;i<6;i++) L.record(medQ[i%medQ.length],{ok:false,score:0},{mode:'practice'});
st=L.stats(); ok(st.med.level.name==='Needs work','all-wrong is Needs work');
ok(L.recs().some(r=>r.k==='weak'&&/Medians/.test(r.msg)),'weak topic recommended with numbers: '+L.recs().find(r=>r.k==='weak').msg);
ok(L.openMistakes().length>=1,'mistakes recorded');
// strong then mastered rule
St.s=St.def(); const parQ=QB.filter(q=>q.top==='par');
const mix=parQ.slice().sort((a,b)=>b.d-a.d); for(let i=0;i<12;i++){ const q=mix[i]; L.record(q,{ok:true,score:1},{mode:'practice',hints:0}); }
st=L.stats(); ok(st.par.level.name==='Mastered','12 correct, includes level 3+ unaided => Mastered ('+st.par.level.name+', hi='+st.par.hi+')');
// hints reduce
St.s=St.def(); for(let i=0;i<12;i++){ const q=parQ[i%parQ.length]; L.record(q,{ok:true,score:1},{mode:'practice',hints:2}); }
st=L.stats(); ok(st.par.level.name!=='Mastered','hint-dependent correct answers do not give Mastered ('+st.par.level.name+')');
// only easy questions can't reach mastered
St.s=St.def(); const easy=QB.filter(q=>q.top==='par'&&q.d<=2); for(let i=0;i<14;i++) L.record(easy[i%easy.length],{ok:true,score:1},{mode:'practice'});
st=L.stats(); ok(st.par.level.name==='Strong','only easy questions cap at Strong ('+st.par.level.name+')');
// mistakes resolved
St.s=St.def(); L.record(QB[0],{ok:false,score:0},{mode:'practice'}); ok(L.openMistakes().length===1,'open mistake'); L.record(QB[0],{ok:true,score:1},{mode:'practice'}); ok(L.openMistakes().length===0,'mistake resolved after correct retry');
// exam-mode correct does not resolve
St.s=St.def(); L.record(QB[1],{ok:false,score:0},{mode:'practice'}); L.record(QB[1],{ok:true,score:1},{mode:'exam'}); ok(L.openMistakes().length===1,'exam answer does not silently resolve a mistake');
// SRS
St.s=St.def(); ok(L.dueCards().length===CARDS.length,'all cards due at first'); const f=L.gradeCard(CARDS[0].id,true); ok(f.box===1&&f.due>X.dayKey(),'good answer moves card to box 1 and due later: '+f.due); const g=L.gradeCard(CARDS[0].id,false); ok(g.box===0,'failed card returns to box 0'); ok(L.dueCards().length===CARDS.length,'failed card due again today');
// units
L.completeUnit('u1',true); ok(L.unitsDone()===1&&St.s.revs['unit-u1'],'unit completion adds a revision reminder'); L.completeUnit('u1',false); ok(L.unitsDone()===0&&!St.s.revs['unit-u1'],'un-completing removes it');
// streak
St.s=St.def(); L.bump(); ok(St.s.streak.n===1,'streak 1'); L.bump(); ok(St.s.streak.n===1,'same day does not double count'); St.s.streak.last=X.dayKey(Date.now()-864e5); L.bump(); ok(St.s.streak.n===2,'consecutive day => 2'); St.s.streak.last=X.dayKey(Date.now()-3*864e5); L.bump(); ok(St.s.streak.n===1,'gap resets');
// search
const r=L.search('midpoint theorem'); ok(r.length>3&&/Midpoint/i.test(r[0].title),'search finds midpoint theorem first: '+r[0].title); ok(L.search('centroid').length>3,'search centroid'); ok(L.search('zzzzqq').length===0,'nonsense returns none');
ok(L.search('Varignon').some(e=>e.type==='Theorem'),'search Varignon finds theorem');
// pickQ
let seen=new Set(); for(let i=0;i<60;i++){const q=L.pickQ({top:'til',d:3}); if(!q){bad++;console.log('FAIL pickQ null');break} if(q.top!=='til'||q.d!==3){bad++;console.log('FAIL pickQ filter',q.id)} seen.add(q.id);} ok(seen.size>1,'pickQ varied: '+seen.size);
ok(!!L.pickQ({proof:true}),'proof question available');
// daily deterministic
ok(L.daily().id===L.daily().id,'daily stable');
// export
St.s=St.def(); L.record(QB[0],{ok:true,score:1},{}); ok(L.attemptsCSV().split('\n').length===2,'csv rows');
// JSON import/export
St.s.name='Sanskar'; const js=St.exportJSON(); St.s=St.def(); St.importJSON(js); ok(St.s.att.length===1&&St.s.name==='Sanskar','JSON round trip'); let thrown=false; try{St.importJSON('{"a":1}')}catch(e){thrown=true} ok(thrown,'bad import rejected'); thrown=false; try{St.importJSON('not json')}catch(e){thrown=true} ok(thrown,'invalid JSON rejected');
console.log(bad?'FAILED '+bad:'LOGIC TESTS PASSED'); process.exit(bad?1:0);
