const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const X=require('./dist/work-life-model.js'),S=require('./dist/result-stories.js');
const source=fs.readFileSync('./dist/work-life-results.js','utf8');
function render({life=3,rules=[9],sample=false}={}){
  const app={innerHTML:''};
  const links=['mate-results.html#profile','mate-results.html#results','work-life-results.html','host.html#host'].map(href=>({href,getAttribute(){return this.href;},setAttribute(_,v){this.href=v;}}));
  const answers=Object.fromEntries(X.questions.map(q=>[q.id,q.type==='grid'?Array(7).fill(life):q.type==='multi'?[q.options.length-1]:q.type==='text'?'':5]));
  answers.workPriorities=rules;
  vm.runInNewContext(source,{document:{querySelector:()=>app,querySelectorAll:()=>links},location:{search:sample?'?sample=1':''},URLSearchParams,WorkLife:{...X,load:()=>({responses:[{answers}]})},ResultStories:S});
  return {cards:[...app.innerHTML.matchAll(/<a class="panel finding-card"[\s\S]*?<\/a>/g)].map(m=>m[0]),links};
}
const unknown=render();
assert(unknown.cards[0].includes('조정·중단 의견이 없어요'));
assert(unknown.cards[2].includes('유지 의견이 없어요'));
assert(!unknown.cards.join('').includes('의견이 가장 많아요'));
const keep=render({life:0,rules:[0,1]});
assert(keep.cards[2].includes('유지 의견 공동 최다'));
for(const name of X.lifeNames)assert(keep.cards[2].includes(name));
assert(keep.cards[1].includes('공동 최다 선택'));
for(const i of [0,1])assert(keep.cards[1].includes(X.questions.find(q=>q.id==='workPriorities').options[i]));
const change=render({life:1});
assert(change.cards[0].includes('조정·중단 의견 공동 최다'));
for(const name of X.lifeNames)assert(change.cards[0].includes(name));
const sample=render({sample:true});
assert(sample.cards[0].includes('회식 당번제'));
assert(sample.cards[0].includes('9명'));
assert.deepEqual(sample.links.map(a=>a.href),['mate-results.html?sample=1#profile','mate-results.html?sample=1#results','work-life-results.html?sample=1','host.html#host']);
console.log('Passed: zero-vote and all-unknown findings, all tied leaders, sample counts and navigation.');
