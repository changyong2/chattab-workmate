// Build an explicitly published, read-only snapshot. Private inputs stay outside Git.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
require('./dist/answers.js');
const W=require('./dist/model.js'),X=require('./dist/work-life-model.js');
require('./dist/roles.js');require('./dist/result-types.js');require('./dist/mate-types.js');
require('./dist/result-flair.js');const Stories=require('./dist/result-stories.js'),P=require('./dist/personal-profile.js');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function build(mateCodes,lifeCodes,date){
  const people=mateCodes.trim().split(/\s+/).map(W.decode),responses=lifeCodes.trim().split(/\s+/).map(X.decode);
  if(people.length!==12||responses.length!==12||new Set(people.map(p=>p.name)).size!==12||new Set(responses.map(p=>p.id)).size!==12)throw Error('12명의 중복 없는 두 응답 목록이 필요합니다.');
  const pairing=W.pairing(people);if(pairing.pairs.length!==6||pairing.unpaired.length)throw Error('완전한 6쌍이 필요합니다.');
  function story(a,b,mode){
    const s=Stories.mate(a,b,W,global.WorkmateAnswers,P,{people,mode});
    // Publish narrative only: no question-level answers, evidence tables, or score vectors.
    const html=Stories.html({...s,basis:[],sections:[],analysisNotes:[]},esc,'두 사람이 함께 일한다면');
    return html.split('<details class="mate-evidence">')[0]+'</section>';
  }
  const members=people.map(person=>{
    const rec=W.recommendations(person,people),assigned=W.assignedMate(person,people);
    const row=(r,mode)=>({name:r.person.name,score:mode==='telepathy'?r.telepathyRate:mode==='friction'?r.rhythmScore:r.score,...(mode==='paired'?{selection:{roleComplement:r.selection.roleComplement,complementaryAxes:r.selection.complementaryAxes}}:{}),story:story(person,r.person,mode)});
    return {name:person.name,assigned:row(assigned,'paired'),groups:[
      {key:'similar',title:'유사형 메이트',note:'8개 업무 관점의 평균이 가장 비슷한 동료',rows:rec.similar.map(r=>row(r,'similar'))},
      {key:'different',title:'다른 관점 메이트',note:'8개 업무 관점의 차이가 가장 큰 동료',rows:rec.different.map(r=>row(r,'different'))},
      {key:'friction',title:'가장 안 맞는 메이트',note:'업무 리듬 6개 관점의 차이가 가장 큰 동료예요. 실제 관계를 평가하는 뜻은 아니에요.',rows:rec.leastCompatible.map(r=>row(r,'friction'))},
      {key:'telepathy',title:'텔레파시 메이트',note:'재미 질문 5개의 선택이 가장 많이 일치한 동료',rows:rec.telepathy.map(r=>row(r,'telepathy'))}
    ]};
  });
  // Reuse the existing team renderer at build time; only its aggregate HTML is shipped.
  // Strip all open text before rendering, including Other fields, even on future rebuilds.
  const anonymous=responses.map(p=>({answers:Object.fromEntries(Object.entries(p.answers).map(([k,v])=>[k,typeof v==='string'?'':v]))}));
  const app={innerHTML:''};
  const context={WorkLife:{...X,load:()=>({responses:anonymous})},ResultStories:Stories,URLSearchParams,location:{search:''},document:{querySelector:()=>app,querySelectorAll:()=>[]}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'dist/work-life-results.js'),'utf8'),context);
  let team=app.innerHTML.replace('<a class="btn ghost small" href="work-life-results.html">실제 결과 보기</a>','');
  team=team.replace('<h2>전체 문항과 서술 의견</h2><p class="micro">서술 내용은 작성자를 알아볼 수 있는 표현이 있는지 확인한 뒤 함께 보세요.</p>','<h2>전체 문항 집계</h2><p class="micro">공유 화면에는 선택지별 집계만 담았어요. 개인 응답과 서술 원문은 포함하지 않았어요.</p>');
  team=team.replace(/작성된 의견이 없어요\./g,'서술 원문은 공유하지 않아요.');
  const data={date,policy:W.pairingPolicy.id,roleComplementPairs:pairing.roleComplementPairs,complementaryPairs:pairing.complementaryPairs,count:people.length,pairs:pairing.pairs.map(p=>({names:p.members.map(x=>x.name),score:p.score})),members};
  const json=JSON.stringify(data).replace(/</g,'\\u003c');
  const html=`<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>WORKMATE — 12명 워크숍 공유 결과</title><link rel="stylesheet" href="style.css?v=mate-depth-1"><link rel="stylesheet" href="shared-results.css?v=1"><script defer src="shared-results.js?v=complement-3"></script></head>
<body><header class="site-header"><a class="brand" href="#mates">WORKMATE <span class="draft-tag">워크숍 결과</span></a><nav aria-label="공유 결과 메뉴"><a href="#mates">메이트 결과</a><a href="#team">업무·생활 결과</a><button class="btn ghost small" id="copy-share">링크 복사</button></nav></header>
<main><section class="page wide share-intro"><div class="eyebrow">OUR WORKSHOP RESULTS</div><h1>우리의 워크메이트</h1><p class="sub">12명의 응답으로 만난 6쌍, 그리고 우리 팀의 업무와 생활.</p><p class="notice">${esc(date)} 집계 · 공유 링크가 있으면 로그인이나 코드 등록 없이 볼 수 있어요. 닉네임·메이트 결과와 익명 팀 집계만 담았어요.</p></section><div id="mate-view"></div><div id="team-view" hidden>${team}</div></main>
<footer class="site-footer"><span>CHATTING TAB SQUAD · 12명 결과</span><a href="about-results.html">결과를 읽는 방법</a><span>고정된 공유본 · 응답 변경 시 갱신 필요</span></footer><p id="share-status" role="status" aria-live="polite"></p><script id="shared-data" type="application/json">${json}</script></body></html>`;
  for(const code of [...mateCodes.split(/\s+/),...lifeCodes.split(/\s+/)].filter(Boolean))if(html.includes(code))throw Error('응답 코드 포함');
  for(const p of responses)if(html.includes(p.id))throw Error('응답 ID 포함');
  return {html,data};
}
if(require.main===module){const [mateFile,lifeFile,date]=process.argv.slice(2);if(!mateFile||!lifeFile||!date)throw Error('node build-shared-results.cjs <private-mate-file> <private-life-file> <date>');const {html}=build(fs.readFileSync(mateFile,'utf8'),fs.readFileSync(lifeFile,'utf8'),date);fs.writeFileSync(path.join(__dirname,'dist/shared-results.html'),html);console.log('Built read-only shared snapshot: 12 members / 6 pairs; codes and IDs excluded.');}
module.exports={build};
