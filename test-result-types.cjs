const assert=require('node:assert/strict');
const T=require('./dist/result-types.js'),F=require('./dist/result-flair.js'),S=require('./dist/result-stories.js'),W=require('./dist/model.js'),A=require('./dist/answers.js'),P=require('./dist/personal-profile.js'),X=require('./dist/work-life-model.js');
const base={...W.demoPeople()[0],name:'검증'};
function fixture(dim,side,secondary){return {...base,answers:W.questions.map(q=>{
  const slot=Math.floor(q.id/8);
  return q.dim===dim?(side?4:1):q.dim===T.secondaryAxes[dim]?(secondary===null?[2,3,2]:secondary?[3,4,3]:[1,2,2])[slot]:[2,3,2][slot];
})};}
const ids=new Set(),titles=new Set(),texts=new Set();
for(let dim=0;dim<8;dim++)for(const side of [0,1])for(const second of [0,1]){
  const person=fixture(dim,side,second),story=S.personal(person.name,P.analyze(person,W,A));
  assert.equal(story.character.axis,dim);assert.equal(story.character.secondaryAxis,T.secondaryAxes[dim]);
  assert.equal(story.character.illustration.crop,side);assert.equal(story.secondaryIllustration.crop,second);
  ids.add(story.typeId);titles.add(story.title);texts.add(story.paragraphs[0]);
  assert(story.paragraphs[0].length>60);assert(story.character.request.length>15);
  assert.equal(story.basis[1].number,W.questions.find(q=>q.dim===T.secondaryAxes[dim]&&((second===0&&person.answers[q.id]<=2)||(second===1&&person.answers[q.id]>=3))).surveyNumber);
  for(const [i,dimId] of [dim,T.secondaryAxes[dim]].entries())for(const e of story.sections[i].evidence){const q=W.questions.find(q=>e.label===`설문 ${q.surveyNumber}번`);assert.equal(q.dim,dimId);assert.equal(e.answers[0].text,W.questionFor(q,person.role).optionsText[person.answers[q.id]-1]);}
}
assert.equal(ids.size,32);assert.equal(titles.size,32);assert.equal(texts.size,32);
for(let dim=0;dim<8;dim++){
  const story=S.personal('혼합',P.analyze(fixture(dim,0,null),W,A));assert(story.typeId.endsWith('mixed'));assert(story.paragraphs[0].includes('한쪽으로 모이지'));assert.equal(story.secondaryIllustration.crop,null);
}
const climates=[[3,3,3,4,4,4,4,3,2,2],[0,0,0,0,1,1,1,2,2,2],[0,0,0,3,3,3,3,3,3,3],Array(10).fill(2)];
const idsTeam=new Set(),teamTitles=new Set(),actions=new Set();
for(let climate=0;climate<4;climate++)for(let pattern=0;pattern<4;pattern++){
  const workEasy=pattern===0||pattern===2,lifeEasy=pattern===0||pattern===1;
  const data={n:10,temperature:X.temperature(climates[climate]),satisfaction:{work:Array(10).fill(workEasy?4:3),life:Array(10).fill(lifeEasy?4:3)},life:[{name:'점심',counts:[7,2,1,0]}],work:[['기록',6]],priorityNames:['기록']};
  const type=S.teamType(data),story=S.team(data);
  assert.equal(type.climate,T.climates[climate]);assert.equal(type.pattern,T.patterns[pattern]);assert.equal(story.typeId,type.id);
  idsTeam.add(type.id);teamTitles.add(story.title);actions.add(story.sections[0].body);
  assert.equal(story.intro[0],type.body);assert(type.body.length>60);
}
assert.equal(idsTeam.size,16);assert.equal(teamTitles.size,16);assert.equal(actions.size,16);
const teamData={n:10,temperature:X.temperature(climates[0]),satisfaction:{work:Array(10).fill(4),life:Array(10).fill(4)}};
assert.equal(S.teamType({...teamData,n:2}).id,'team-small');
assert.equal(S.teamType({...teamData,temperature:X.temperature(Array(10).fill(5))}).id,'team-pending');
assert.equal(S.teamType({...teamData,temperature:X.temperature([4,4,4,4,4,5,5,5,5,5])}).id,'team-pending');
assert.equal(S.teamType({...teamData,satisfaction:{...teamData.satisfaction,work:[6,6,6,6,6,4,4,4,4,4]}}).id,'team-pending');
// Exactly half comfortable is not a comfortable majority; unknowns are not counted as discomfort.
assert.equal(S.teamType({...teamData,satisfaction:{work:[4,4,4,4,4,3,3,3,3,3],life:Array(10).fill(4)}}).pattern,'work-check');
const allOpposite={...base,name:'다른동료',answers:Array(24).fill(4)},allLeft={...base,answers:Array(24).fill(1)};
const modeStories=['similar','different','friction','telepathy'].map(mode=>S.mate(allLeft,allOpposite,W,A,P,{mode,people:[allLeft,allOpposite]}));
assert.equal(new Set(modeStories.map(s=>s.sections[0].heading)).size,4);
assert.deepEqual(modeStories[1].scene,modeStories[2].scene); // Same pair/axis keeps the same two-person scene; selection reasons differ.
assert.notEqual(modeStories[1].sections[0].heading,modeStories[2].sections[0].heading);
const masks=new Set();
for(let mask=0;mask<32;mask++){
  const other={...base,name:'취향동료',funAnswers:[...base.funAnswers]};W.telepathyIds.forEach((id,i)=>other.funAnswers[id]=(mask>>i&1)?base.funAnswers[id]:1-base.funAnswers[id]);
  const story=S.mate(base,other,W,A,P,{mode:'telepathy',people:[base,other]});masks.add(story.comparisonId);
  const count=W.telepathyIds.filter(id=>base.funAnswers[id]===other.funAnswers[id]).length;assert(story.paragraphs[1].includes(`${count}개`));
  assert(story.basis.every(e=>e.number===30));assert.equal(story.sections[1].table.rows.length,5);
  for(const [i,row] of story.sections[1].table.rows.entries()){const id=W.telepathyIds[i];assert.equal(row[3],base.funAnswers[id]===other.funAnswers[id]?'같음':'다름');}
}
assert.equal(masks.size,32);
console.log('Passed: 32 reachable personal types and exact evidence, mixed companion guards, 16 reachable team narratives/actions, sample/unknown/majority boundaries, 4 mate stories and all 32 telepathy masks.');
