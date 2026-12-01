const assert=require('node:assert/strict');
const F=require('./dist/result-flair.js'),S=require('./dist/result-stories.js'),W=require('./dist/model.js'),A=require('./dist/answers.js'),P=require('./dist/personal-profile.js');
const base={...W.demoPeople()[0],name:'기준',answers:Array(24).fill(1)},same={...base,name:'같은 선택'},opposite={...base,name:'다른 선택',answers:Array(24).fill(4)};
const person=value=>({...base,answers:Array(24).fill(value)});
for(let dim=0;dim<8;dim++)for(const value of [1,4]){
  const p={...person(2),answers:W.questions.map(q=>q.dim===dim?value:2)},dims=P.analyze(p,W,A),axis=F.axis(dims[dim]);
  assert(axis.read.length>50);assert(axis.quote.length>3);assert.equal(F.mascot(dim,dims[dim].direction),'');
  assert(!axis.read.includes('undefined'));
}
const similar=F.pair(base,same,W,A,P,'similar'),different=F.pair(base,opposite,W,A,P,'different');assert.notEqual(similar.title,different.title);
assert.equal(similar.common,0);assert.equal(different.different,0);assert(different.illustration.src.endsWith('.png'));assert.equal(F.pair(base,same,W,A,P,'similar').illustration,null);
assert.equal(different.scene.lines[0].text,F.axis(P.analyze(base,W,A)[different.focus]).quote);
assert.equal(different.scene.lines[1].text,F.axis(P.analyze(opposite,W,A)[different.focus]).quote);
const mixed={...base,answers:W.questions.map(q=>[1,2,4][Math.floor(q.id/8)])};
assert(F.personal(P.analyze(mixed,W,A)).tags.includes('상황에 따라 모드 전환'));
const mixedPair=F.pair(mixed,mixed,W,A,P);assert(mixedPair.tags.includes('상황에 따라 선택'));assert(!mixedPair.tags.includes('맥락 수집가'));
for(const mode of ['similar','different','friction','telepathy']){
  const story=S.mate(base,opposite,W,A,P,{mode,people:[base,same,opposite]});
  assert(story.character);assert(story.scene);assert.equal(story.basis.length,2);assert(!S.html(story,String).includes('<svg'));for(const [i,person] of [base,opposite].entries()){const q=W.questions.find(q=>q.surveyNumber===story.basis[i].number);assert.equal(story.basis[i].text,W.questionFor(q,person.role).optionsText[person.answers[q.id]-1]);}assert(story.paragraphs.every(p=>p.length>30));
  const html=S.html(story,s=>String(s).replace(/</g,'&lt;'));
  assert(html.includes('가상 대화'));assert(html.includes('계산표 펼치기'));assert(html.includes('이 해설이 나온 실제 답변'));
  assert(html.indexOf('협업 예고편')<html.indexOf('계산표 펼치기'));
}
const unsafe={...base,name:'<script>bad</script>'},html=S.html(S.mate(unsafe,opposite,W,A,P),s=>String(s).replace(/</g,'&lt;'));
assert(!html.includes('<script>'));assert(html.includes('&lt;script>'));
for(const p of W.demoPeople())for(const other of W.demoPeople().filter(o=>o.name!==p.name))for(const mode of ['similar','different','friction','telepathy']){
  const result=F.pair(p,other,W,A,P,mode);assert(!JSON.stringify(result).includes('undefined'));assert(result.title.length>5);
}
console.log('Passed: all 16 axis interpretations, direction-grounded fictional dialogue, distinct pair modes, mixed responses, story-before-calculation order and escaped names.');
