const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {build}=require('./build-shared-results.cjs'),W=global.Workmate,X=global.WorkLife;
const people=W.demoPeople().flatMap(p=>[p,{...p,name:p.name+'2'}]);
const life=X.demoResponses().map((p,i)=>({...p,id:'anonymous-test-'+i,answers:{...p.answers,lifeComment:'PRIVATE_COMMENT_SENTINEL',comment:'PRIVATE_COMMENT_SENTINEL',newLifeOther:'PRIVATE_OTHER_SENTINEL'}}));
const mates=people.map(W.encode).join('\n'),codes=life.map(X.encode).join('\n');
const {html,data}=build(mates,codes,'2026-12-04');
assert.equal(data.pairs.length,6);assert.equal(new Set(data.pairs.flatMap(p=>p.names)).size,12);
for(const m of data.members){
  assert.equal(m.assigned.name,W.assignedMate(people.find(p=>p.name===m.name),people).person.name);
  assert.equal(data.members.find(p=>p.name===m.assigned.name).assigned.name,m.name);
  assert.deepEqual(Object.keys(m).sort(),['assigned','groups','name']);
  assert(!m.assigned.story.includes('mate-evidence'));
  assert(m.assigned.story.includes('mate-long-reading'));
  assert(m.assigned.story.includes('이번 퀵기획'));
  assert(m.assigned.story.length>2000);
}
for(const forbidden of ['WM9.','WL4.','PRIVATE_COMMENT_SENTINEL','PRIVATE_OTHER_SENTINEL','anonymous-test-','"answers":','"socialAnswers":','"funAnswers":','"extraAnswers":','"role":'])assert(!html.includes(forbidden),forbidden);
assert(html.includes('temperature-number'));assert(html.includes('생활 룰별 유지·변경 균형'));
assert.throws(()=>build(mates,mates,'today'));
const nodes=new Map(),get=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',textContent:'',hidden:false,classList:{toggle(){}},querySelectorAll(){return[];}});return nodes.get(s);};
get('#shared-data').textContent=JSON.stringify(data);
const events={},context={document:{querySelector:get,querySelectorAll:()=>[]},location:{hash:'#mates'},localStorage:{getItem(){throw Error('must not read local storage');},setItem(){throw Error('must not write local storage');}},navigator:{},window:{scrollTo(){},addEventListener:(name,fn)=>events[name]=fn}};
vm.runInNewContext(fs.readFileSync('dist/shared-results.js','utf8'),context);
assert(get('#mate-view').innerHTML.includes('전체 6쌍'));assert(get('#shared-reading').innerHTML.includes(data.members[0].assigned.name));
context.location.hash='#team';events.hashchange();assert(get('#mate-view').hidden);assert(!get('#team-view').hidden);
context.location.hash='#life-balance';events.hashchange();assert(!get('#team-view').hidden);
context.location.hash='#mates';events.hashchange();assert(!get('#mate-view').hidden);assert(get('#team-view').hidden);
get('#shared-person').onchange({target:{value:data.members[11].name}});assert(get('#shared-reading').innerHTML.includes(data.members[11].name));
console.log('Shared snapshot: reciprocal 6 pairs, anonymous aggregates, no codes/IDs/open text, empty-storage rendering and routes passed.');
