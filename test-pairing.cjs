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
function edge(a,b){const g=W.dimensions.map((_,dim)=>Math.abs(W.questions.filter(q=>q.dim===dim).reduce((s,q)=>s+a.answers[q.id]-b.answers[q.id],0)));const d=g.reduce((s,v)=>s+v,0),rhythm=g.slice(0,6).reduce((s,v,i)=>s+v*[1,2,2,1,2,1][i],0),role=g[6]+g[7],preference=[a,b].reduce((s,p)=>s+(p.socialAnswers.matePreference===1?d:72-d),0),critical=[1,2,4].filter(i=>g[i]>=5).length;return 400*(81-rhythm)+480*role+15*preference-critical*(ps.length/2*43200+1);}
function brute(xs){if(!xs.length)return 0;let best=-Infinity;for(let j=1;j<xs.length;j++)best=Math.max(best,edge(xs[0],xs[j])+brute(xs.slice(1).filter((_,i)=>i!==j-1)));return best;}
assert.equal(r.totalSelectionUtility,brute(ps));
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
assert(rolePairs.pairs.every(p=>p.selection.rhythmScore===100&&p.selection.roleContrastScore===100));
assert.equal(W.workshopFit(fixture('A',1),fixture('B',1)).roleContrastScore,0);
console.log('Passed: disjoint reciprocal pairs, exhaustive optimum for 12, deterministic ties/order, even groups 2–100, odd refusal, role/fun exclusion, previous-release WM9 codec and pairing export/story.');
