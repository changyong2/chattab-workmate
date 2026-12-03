const assert=require('node:assert/strict');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const W=require('./dist/model.js');
const A=require('./dist/answers.js');
const P=require('./dist/personal-profile.js');
const S=require('./dist/result-stories.js');
const base=W.demoPeople()[0];
function people(n,seed=1){return Array.from({length:n},(_,i)=>({...base,name:`멤버${String(i+1).padStart(2,'0')}`,role:['pm','dev','design'][i%3],answers:Array.from({length:24},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>16)%4+1;}),socialAnswers:{...base.socialAnswers,matePreference:i%4}}));}
const key=result=>result.pairs.map(p=>p.members.map(x=>x.name));
function complete(ps){const r=W.pairing(ps);assert.equal(r.status,'ready');assert.equal(r.pairs.length,ps.length/2);assert.equal(new Set(r.pairs.flatMap(p=>p.members.map(x=>x.name))).size,ps.length);for(const p of ps){const other=W.assignedMate(p,ps).person;assert.notEqual(other.name,p.name);assert.equal(W.assignedMate(other,ps).person.name,p.name);}assert.deepEqual(key(W.pairing([...ps].reverse())),key(r));return r;}
const ps=people(12,42),r=complete(ps);
// Independent exhaustive oracle: all 10,395 ways to pair 12 people.
function edge(a,b){const sum=(p,i)=>W.questions.filter(q=>q.dim===i).reduce((s,q)=>s+p.answers[q.id],0),aa=W.dimensions.map((_,i)=>sum(a,i)),bb=W.dimensions.map((_,i)=>sum(b,i)),g=aa.map((v,i)=>Math.abs(v-bb[i])),side=v=>v<=6?0:v>=9?1:null,op=[0,3,5,6,7].filter(i=>side(aa[i])!==null&&side(bb[i])!==null&&side(aa[i])!==side(bb[i])&&W.questions.filter(q=>q.dim===i&&(a.answers[q.id]<=2)!==(b.answers[q.id]<=2)).length>=2),distance=g.reduce((s,v)=>s+v,0);return [+op.some(i=>i>=6),+!!op.length,-W.questions.filter(q=>[1,2,4].includes(q.dim)&&Math.abs(a.answers[q.id]-b.answers[q.id])>=2).length,27-W.questions.filter(q=>[1,2,4].includes(q.dim)).reduce((s,q)=>s+Math.abs(a.answers[q.id]-b.answers[q.id]),0),[a,b].reduce((s,p)=>s+(p.socialAnswers.matePreference===1?distance:72-distance),0)];}
const add=(a,b)=>a.map((v,i)=>v+b[i]),greater=(a,b)=>a.some((v,i)=>v>b[i]&&a.slice(0,i).every((v,k)=>v===b[k]));
function brute(xs){if(!xs.length)return [0,0,0,0,0];let best=null;for(let j=1;j<xs.length;j++){const v=add(edge(xs[0],xs[j]),brute(xs.slice(1).filter((_,i)=>i!==j-1)));if(!best||greater(v,best))best=v;}return best;}
assert.deepEqual(r.pairs.reduce((v,p)=>add(v,edge(...p.members)),[0,0,0,0,0]),brute(ps));
for(const n of [2,4,6,20,22,100])complete(people(n,n));
const identical=ps.map(p=>({...p,answers:Array(24).fill(2),socialAnswers:{...p.socialAnswers,matePreference:0}}));complete(identical);assert.deepEqual(key(W.pairing(identical)),Array.from({length:6},(_,i)=>[identical[i*2].name,identical[i*2+1].name]));
assert.deepEqual(key(W.pairing(ps.map(p=>({...p,role:'dev',funAnswers:p.funAnswers.map(x=>1-x)})))),key(r));
assert.equal(W.pairing([]).status,'insufficient');assert.equal(W.pairing(ps.slice(0,11)).status,'needs-even-count');assert.equal(W.pairing(ps.slice(0,11)).pairs.length,0);
assert.equal(W.assignedMate(ps[0],ps.slice(0,11)),null);assert.throws(()=>W.pairing([...ps,ps[0]]));
// Compare the previous release's codec to ensure already issued WM9 codes survive.
const old={exports:{}};vm.runInNewContext(execFileSync('git',['show','HEAD:dist/model.js'],{encoding:'utf8'}),{module:old,require:(p)=>require('./dist/'+p.replace('./','')),TextEncoder,TextDecoder,btoa,atob});
for(const p of ps){const code=old.exports.encode(p);assert.equal(W.encode(p),code);assert.deepEqual(W.decode(code),p);}
const report=W.report(ps);assert.equal(report.pairing.pairs.length,6);for(const p of report.participants){const other=report.participants.find(x=>x.nickname===p.assignedMate);assert.equal(other.assignedMate,p.nickname);}
const mate=W.assignedMate(ps[0],ps).person,story=S.mate(ps[0],mate,W,A,P,{people:ps,mode:'paired'});assert(story.analysisNotes.some(x=>x.includes('1:1')));assert(!story.method.includes('독점 배정하는 방식이 아니'));
const fixture=(name,roleValue)=>({...base,name,answers:W.questions.map(q=>q.dim<6?2:roleValue),socialAnswers:{...base.socialAnswers,matePreference:0}});
const rolePairs=W.pairing([fixture('A',1),fixture('B',1),fixture('C',4),fixture('D',4)]);
assert.deepEqual(key(rolePairs),[['A','C'],['B','D']]);
assert.equal(rolePairs.totalCriticalCount,0);
assert(rolePairs.pairs.every(p=>p.selection.roleComplement&&p.selection.hasComplement));
assert.equal(W.workshopFit(fixture('A',1),fixture('B',1)).roleComplement,false);
// Complementary coverage must win even when identical partners offer closer communication.
const contrastFixture=[fixture('A',1),fixture('B',1),fixture('C',4),fixture('D',4)].map((p,i)=>({...p,answers:W.questions.map(q=>[1,2,4].includes(q.dim)?(i<2?1:4):p.answers[q.id])}));
assert.equal(W.pairing(contrastFixture).roleComplementPairs,2);
assert(W.pairing(contrastFixture).pairs.every(p=>p.selection.roleComplement));
assert(Number.isSafeInteger(W.pairing(people(100,100)).totalSelectionUtility));
console.log('Passed: disjoint reciprocal pairs, exhaustive optimum for 12, deterministic ties/order, even groups 2–100, odd refusal, role/fun exclusion, previous-release WM9 codec and pairing export/story.');

// Equal averages can hide opposite decisions in the same communication scenario.
const patterned=(name,values)=>({...base,name,answers:W.questions.map(q=>[1,2,4].includes(q.dim)?values[Math.floor(q.id/8)]:2)});
const ca=patterned('CA',[1,4,1]),cb=patterned('CB',[4,1,1]);
assert.equal(W.match(ca,cb).rhythmGap,0);assert.equal(W.workshopFit(ca,cb).criticalCount,6);
const onlyOne=(name,values)=>({...base,name,answers:W.questions.map(q=>q.dim===7?values[Math.floor(q.id/8)]:2)});
assert(!W.workshopFit(onlyOne('A',[1,1,4]),onlyOne('B',[1,4,4])).complementaryAxes.includes(7));
console.log('Passed: item-level coordination catches average cancellation; one opposite answer cannot establish complementarity.');
