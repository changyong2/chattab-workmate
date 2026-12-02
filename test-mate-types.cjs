const assert=require('node:assert/strict');
const M=require('./dist/mate-types.js'),F=require('./dist/result-flair.js'),S=require('./dist/result-stories.js'),W=require('./dist/model.js'),A=require('./dist/answers.js'),P=require('./dist/personal-profile.js');
const base=W.demoPeople()[0],low=[1,1,1],high=[4,4,4],mixed=[1,2,4],mixedOther=[1,3,4];
const cases=[[low,low],[high,high],[low,high],[low,mixed],[high,mixed],[mixed,mixedOther]];
const person=(axis,values,name,role='pm')=>({...base,name,role,answers:W.questions.map(q=>(q.dim===axis?values:mixed)[Math.floor(q.id/8)])});
const ids=new Set(),titles=new Set(),reads=new Set(),agreements=new Set();
for(let axis=0;axis<8;axis++)for(let relation=0;relation<6;relation++){
  const a=person(axis,cases[relation][0],'가람','dev'),b=person(axis,cases[relation][1],'나래','design'),mode=relation<2?'similar':'different';
  const before=W.match(a,b),story=S.mate(a,b,W,A,P,{mode,people:[a,b]}),copy=story.character;
  assert.equal(copy.focus,axis);assert.equal(copy.relation,M.relations[relation]);assert.equal(story.variantId,`work-${axis}-${M.relations[relation]}`);
  ids.add(story.variantId);titles.add(story.title);reads.add(story.paragraphs[0]);agreements.add(story.sections[0].prompt);
  assert(story.paragraphs[0].length>65);assert(story.sections[0].prompt.length>20);
  assert.deepEqual(copy.scene.lines.map(line=>line.name),[a.name,b.name]);
  const html=S.html(story,String),visible=html.split('<details class="mate-evidence">')[0];
  assert(visible.includes(story.paragraphs[0]));assert(!visible.includes(' 둘이 맞춰볼 약속'));assert(!visible.includes('함께 이야기해볼 것'));assert(!visible.includes('계산표 펼치기'));assert(!visible.includes('이 장면이 나온 실제 선택'));
  assert(!/정해보세요|해보세요|물어보세요|나눠보세요/.test(story.paragraphs[0]));
  assert(html.includes('내 답변과 해설 근거 보기'));assert(html.includes('이 장면이 나온 실제 선택'));
  assert.deepEqual(W.match(a,b),before);
  for(const [i,p] of [a,b].entries()){
    const q=W.questions.find(q=>q.surveyNumber===story.basis[i].number);assert.equal(q.dim,axis);assert.equal(story.basis[i].text,W.questionFor(q,p.role).optionsText[p.answers[q.id]-1]);
    if(P.analyze(p,W,A)[axis].direction==='mixed')assert.equal(copy.scene.lines[i].text,i===1&&relation===5?M.mixedReplies[axis]:M.mixedQuotes[axis]);
  }
  const reverse=F.pair(b,a,W,A,P,mode);assert.equal(reverse.variantId,copy.variantId);assert.equal(reverse.title,copy.title);
  if(relation===2){assert(copy.illustration.caption.includes('왼쪽: 가람님'));assert(reverse.illustration.caption.includes('왼쪽: 가람님'));}
  if(relation>=3){assert(!copy.illustration.portraits);assert(!copy.illustration.caption.includes('왼쪽:'));}
}
assert.equal(ids.size,48);assert.equal(titles.size,48);assert.equal(reads.size,48);assert.equal(agreements.size,48);
// Friction focus remains in the six rhythm axes, including same-direction and mixed gaps.
for(let axis=0;axis<6;axis++)for(const [x,y] of [[low,[1,2,2]],[high,[3,3,4]],cases[2],cases[3],cases[4],cases[5]]){
  const a=person(axis,x,'기준'),b=person(axis,y,'동료'),story=S.mate(a,b,W,A,P,{mode:'friction',people:[a,b]});
  assert.equal(story.character.focus,axis);assert(story.sections[0].heading.includes('마찰'));assert(story.sections[0].body.includes('여섯 축'));
}
const roleOnly=person(7,high,'역할만 다름'),noRhythm=person(7,low,'나');
assert.equal(W.recommendations(noRhythm,[noRhythm,roleOnly]).leastCompatible.length,0);
assert.equal(F.pair(noRhythm,roleOnly,W,A,P,'friction').focus,0);
const funIds=new Set(),funTitles=new Set(),funReads=new Set();
for(let countOther=0;countOther<=4;countOther++)for(const firstBreak of [0,1])for(const secondBreak of [0,1]){
  const a={...base,name:'왼편',funAnswers:Array(6).fill(0)},b={...base,name:'오른편',funAnswers:Array(6).fill(1)};
  a.funAnswers[2]=firstBreak;b.funAnswers[2]=secondBreak;
  W.telepathyIds.filter(id=>id!==2).slice(0,countOther).forEach(id=>b.funAnswers[id]=a.funAnswers[id]);
  const count=countOther+(firstBreak===secondBreak?1:0),shape=firstBreak===secondBreak?firstBreak:2;
  const story=S.mate(a,b,W,A,P,{mode:'telepathy',people:[a,b]});
  assert.equal(story.variantId,`telepathy-${count}-${shape}`);assert(M.telepathy[count][shape]);assert(story.paragraphs[1].includes(`${count}개`));
  assert.deepEqual(story.scene.lines.map(line=>line.name),[a.name,b.name]);
  funIds.add(story.variantId);funTitles.add(story.title);funReads.add(story.paragraphs[0]);
  if(count===0){assert(story.sections[0].body.includes('모두 달랐어요'));assert(!story.sections[0].body.includes('같은 편이 되는 순간'));}
  assert.equal(F.pair(b,a,W,A,P,'telepathy').variantId,story.variantId);
  assert(story.basis.every(e=>e.number===30));assert(story.sections[0].prompt.length>15);
}
assert.equal(funIds.size,15);assert.equal(funTitles.size,15);assert.equal(funReads.size,15);
assert.equal(M.telepathy[0][0],null);assert.equal(M.telepathy[0][1],null);assert.equal(M.telepathy[5][2],null);
// Secondary cue evidence belongs to its actual axis and each respondent's role.
for(const a of W.demoPeople())for(const b of W.demoPeople().filter(p=>p.name!==a.name)){
  const story=S.mate(a,b,W,A,P,{mode:'different',people:[a,b]});
  if(story.character.secondaryFocus!==null){const chapter=story.sections[1],source=chapter.evidence[0],number=Number(source.label.match(/설문 (\d+)번/)[1]),q=W.questions.find(q=>q.surveyNumber===number);assert.equal(q.dim,story.character.secondaryFocus);assert.notEqual(q.dim,story.character.focus);[a,b].forEach((p,i)=>assert.equal(source.answers[i].text,W.questionFor(q,p.role).optionsText[p.answers[q.id]-1]));}
}
console.log('Passed: 48 reachable work-mate titles/readings/agreements, all mixed relationships and reversed names, six-axis friction limits, 15 reachable telepathy stories, impossible-case exclusion and exact secondary evidence.');
