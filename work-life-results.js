(function(){
  const app=document.querySelector('#app');
  const demo=new URLSearchParams(location.search).get('sample')==='1';
  const X=WorkLife,real=demo?X.demoResponses():X.load().responses,n=real.length;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const satisfaction={work:real.map(p=>p.answers.workSatisfaction+1),life:real.map(p=>p.answers.lifeSatisfaction+1)};
  const life=X.lifeNames.map((name,i)=>({name,counts:[0,1,2,3].map(v=>real.filter(p=>p.answers.lifeRules[i]===v).length)}));
  const workOptions=X.questions.find(q=>q.id==='workPriorities').options;
  const work=workOptions.map((name,i)=>[name,real.filter(p=>p.answers.workPriorities.includes(i)).length]).sort((a,b)=>b[1]-a[1]);
  const temperature=X.temperature(real.map(p=>p.answers.teamTemperature));
  const aggregate=id=>{const question=X.questions.find(q=>q.id===id);return {question,counts:question.options.map((_,i)=>real.filter(p=>Array.isArray(p.answers[id])?p.answers[id].includes(i):p.answers[id]===i).length)};};
  const signals={workKeep:aggregate('workKeep'),painPoints:aggregate('painPoints'),newLife:aggregate('newLife'),changeMethod:aggregate('changeMethod'),commentCount:real.reduce((sum,p)=>sum+['lifeComment','comment'].filter(id=>typeof p.answers[id]==='string'&&p.answers[id].trim()).length,0)};
  const percent=count=>n?Math.round(count/n*100):0;
  const legend=labels=>`<div class="balance-legend">${labels.map((s,i)=>`<span><i class="balance-color-${i}"></i>${s}</span>`).join('')}</div>`;
  const stack=(counts,labels)=>`<div class="balance-stack" role="img" aria-label="${counts.map((c,i)=>`${labels[i]} ${c}명 (${percent(c)}%)`).join(', ')}">${counts.map((c,i)=>c?`<span class="balance-color-${i}" style="width:${c/n*100}%" aria-hidden="true">${c>=2?percent(c)+'%':''}</span>`:'').join('')}</div>`;
  function satisfactionCard(key,title){
    const a=satisfaction[key],counts=[a.filter(v=>v===4||v===5).length,a.filter(v=>v===3).length,a.filter(v=>v<=2).length,a.filter(v=>v===6).length];
    return `<article class="panel"><div class="flex spread"><h3>${title}</h3><span class="micro">${n}명 응답</span></div><div class="balance-headline"><strong>${percent(counts[0])}%</strong><span>편함 · 매우 편함<br>${counts[0]}명 / ${n}명</span></div>${stack(counts,['편함','중간','불편함','판단 보류'])}<p class="micro">편함 ${counts[0]}명 · 중간 ${counts[1]}명 · 불편함 ${counts[2]}명 · 보류 ${counts[3]}명</p></article>`;
  }
  function signalPanel(id,title){const {question,counts}=signals[id];return `<section class="panel"><h2>${title}</h2><p class="micro">설문 ${question.surveyNumber}번 · 최대 ${question.max}개 복수 선택 · 전체 ${n}명 기준 · 판단 보류와 별도 의견도 함께 표시해요.</p>${question.options.map((name,i)=>({name,count:counts[i]})).sort((a,b)=>b.count-a.count).map(({name,count})=>`<div class="insight-option"><div class="insight-option-label"><span>${esc(name)}</span><strong>${count}명 (${percent(count)}%)</strong></div><div class="insight-track" aria-hidden="true"><span style="width:${percent(count)}%"></span></div></div>`).join('')}</section>`;}
  function details(){
    return `<section class="panel"><h2>전체 문항과 서술 의견</h2><p class="micro">서술 내용은 작성자를 알아볼 수 있는 표현이 있는지 확인한 뒤 함께 보세요.</p>${X.questions.filter(q=>q.type!=='grid').map(q=>{
      const included=real.filter(p=>X.visible(q,p.answers));
      const notes=included.map(p=>p.answers[q.id+'Other']).filter(Boolean);
      let body='';
      if(q.type==='text'){const comments=included.map(p=>p.answers[q.id]).filter(Boolean);body=comments.length?comments.map(t=>`<p class="notice" style="white-space:pre-wrap">${esc(t)}</p>`).join(''):'<p class="micro">작성된 의견이 없어요.</p>';}
      else body=q.options.map((name,i)=>{const count=included.filter(p=>Array.isArray(p.answers[q.id])?p.answers[q.id].includes(i):p.answers[q.id]===i).length;return `<div class="insight-option"><div class="insight-option-label"><span>${esc(name)}</span><strong>${count}명</strong></div><div class="insight-track" aria-hidden="true"><span style="width:${included.length?count/included.length*100:0}%"></span></div></div>`;}).join('');
      return `<details class="insight-detail"><summary>${q.surveyNumber}번 · ${esc(q.text)}</summary><p class="micro">${included.length}명 대상${q.type==='multi'?' · 복수 선택':''}</p>${body}${notes.map(t=>`<p class="notice">기타: ${esc(t)}</p>`).join('')}</details>`;
    }).join('')}</section>`;
  }
  function render(){
    if(!n){
      app.innerHTML=`<section class="page wide"><div class="eyebrow">WORK & LIFE</div><h1>우리의 업무·생활 방식</h1><p class="sub">만족도의 균형과 유지·변경 의견을 함께 살펴봐요.</p><section class="panel"><h2>공유된 12명 결과를 바로 볼 수 있어요</h2><p class="note-text">아래 링크는 다른 기기에서도 코드 등록 없이 열 수 있어요.</p><a class="btn primary" href="shared-results.html#team">12명 업무·생활 공유 결과 보기</a><h3>이 브라우저에서 별도로 취합하려면</h3><p class="note-text">주최자 페이지에서 WL4 코드를 등록하면 실제 결과를 볼 수 있어요. 가상 응답으로도 미리 볼 수 있어요.</p><a class="btn primary" href="?sample=1">가상 응답 12명으로 미리보기</a></section></section>`;return;
    }
    const priorities=[...life].sort((a,b)=>(b.counts[1]+b.counts[2])-(a.counts[1]+a.counts[2]));
    const preserve=[...life].sort((a,b)=>b.counts[0]-a.counts[0]);
    const changeCount=priorities[0].counts[1]+priorities[0].counts[2];
    const keepCount=preserve[0].counts[0];
    const changeTies=priorities.filter(x=>x.counts[1]+x.counts[2]===changeCount);
    const keepTies=preserve.filter(x=>x.counts[0]===keepCount);
    const names=items=>items.map(x=>x.name).join(' · ');
    const priorityNames=X.questions.find(q=>q.id==='workPriorities').options.slice(0,7);
    const workFinding=work.filter(([name,count])=>priorityNames.includes(name)&&count>0)[0]||['선택된 공통규칙이 없어요',0];
    const ruleTies=work.filter(([name,count])=>priorityNames.includes(name)&&count===workFinding[1]&&count>0);
    app.innerHTML=`<section class="page wide work-life-dashboard"><div class="eyebrow">WORK & LIFE</div><h1>잘 맞는 것, 맞춰볼 것</h1><p class="sub">업무와 생활에서 무엇을 유지하고 어디를 조정할지 함께 봐요.</p>${demo?'<div class="sample-banner">미리보기 · 가상 응답 12명으로 만든 예시입니다. 실제 수집 결과가 아니에요.</div>':`<p class="notice">등록된 업무·생활 코드 ${n}명분을 집계했어요. 메이트 코드와 별도로 취합한 결과예요.</p>`}
      <section class="panel team-temperature"><span class="pill">의견을 말하고 도움을 청할 때의 분위기</span><h2>지금 채팅탭의 팀 온도</h2><div class="temperature-number">${temperature.degrees===null?'아직 모르는 온도':temperature.degrees+'<small>°C</small>'}</div>${temperature.degrees===null?'':`<div class="temperature-track" role="img" aria-label="평균 팀 온도 ${temperature.degrees}도"><i style="left:${5+(temperature.degrees-10)/80*90}%"></i></div><div class="bar-labels"><span>말을 꺼내기 조심스러움</span><span>서로 먼저 묻고 챙김</span></div>`}<p class="note-text">따뜻하거나 먼저 챙기는 분위기 ${temperature.warm}명 · 조심스럽거나 필요한 말 위주인 분위기 ${temperature.cold}명 · 실온 ${temperature.count-temperature.warm-temperature.cold}명 · 판단 보류 ${temperature.unknown}명</p><p class="micro">의견·도움 요청의 편안함을 고른 5개 선택지를 10·30·50·70·90°C로 바꾼 재미 척도예요. 판단 보류는 평균에서 빼고 ${temperature.count}명의 응답으로 계산했어요. 개인의 능력이나 팀 성과를 뜻하지 않아요.</p></section>
      ${ResultStories.html(ResultStories.team({n,satisfaction,life,work,priorityNames:X.questions.find(q=>q.id==='workPriorities').options.slice(0,7),temperature,signals}),esc,'우리 팀의 업무·생활을 읽어보면')}
      <section aria-labelledby="findings-title"><h2 id="findings-title">먼저 이야기할 세 가지</h2><div class="finding-grid">
      <a class="panel finding-card" href="#life-balance"><span class="micro">${changeCount?(changeTies.length>1?'조정·중단 의견 공동 최다':'조정·중단 의견이 가장 많아요'):'조정·중단 의견이 없어요'}</span><h3>${changeCount?names(changeTies):'유지와 판단 보류를 함께 확인해요'}</h3><strong>${changeCount}명 <small>/ ${n}명</small></strong><p>${changeCount?changeTies.map(x=>`${x.name}: 일부 조정 ${x.counts[1]}명 · 중단 ${x.counts[2]}명`).join('<br>'):'변경 의견이 없다고 모두 유지에 찬성한 것은 아니에요.'}</p><span class="micro">유지 의견과 함께 보기 ↓</span></a>
      <a class="panel finding-card" href="#work-priorities"><span class="micro">새 팀에서 지키고 싶은 공통규칙</span><h3>${ruleTies.length?ruleTies.map(([name])=>name).join(' · '):workFinding[0]}</h3><strong>${workFinding[1]}명 <small>/ ${n}명</small></strong><p>${workFinding[1]?(ruleTies.length>1?'새 팀의 공통규칙으로 공동 최다 선택':'새 팀의 공통규칙으로 선택'):'공통규칙을 두지 않으려는 의견과 판단 보류도 함께 확인'}</p><span class="micro">공통규칙 선택 전체 보기 ↓</span></a>
      <a class="panel finding-card" href="#life-balance"><span class="micro">${keepCount?(keepTies.length>1?'유지 의견 공동 최다':'유지 의견이 가장 많아요'):'유지 의견이 없어요'}</span><h3>${keepCount?names(keepTies):'변경과 판단 보류를 함께 확인해요'}</h3><strong>${keepCount}명 <small>/ ${n}명</small></strong><p>${keepCount?'현재 방식 그대로 유지 선택':'유지 응답이 없다고 모두 변경에 찬성한 것은 아니에요.'}</p><span class="micro">유지·변경 균형 보기 ↓</span></a></div></section>
      <section aria-labelledby="satisfaction-title"><div class="insight-heading"><h2 id="satisfaction-title">업무와 함께 지내기, 편안함의 균형</h2><p class="micro">5개 선택지를 편함(4~5번), 중간(3번), 불편함(1~2번)으로 묶었어요. 판단 보류는 회색으로 구분해요.</p>${legend(['편함','중간','불편함','판단 보류'])}</div><div class="balance-domains">${satisfactionCard('work','회의·협의와 업무 진행')}${satisfactionCard('life','회식·점심 등 함께 지내는 운영')}</div></section>
      <section id="life-balance" class="panel" aria-labelledby="life-title"><div class="insight-heading"><h2 id="life-title">생활 룰별 유지·변경 균형</h2><p class="micro">각 룰에 한 명이 하나씩 선택한 결과예요. 조정·중단 의견이 많은 순서로 정렬했어요. 회색은 경험이 없어 판단을 보류한 응답이에요.</p>${legend(['유지','일부 조정','중단','판단 보류'])}</div><div class="balance-table"><table><caption class="sr-only">생활 룰 7개별 유지, 일부 조정, 중단, 판단 보류 응답 수</caption><thead><tr><th scope="col">생활 룰</th><th scope="col">의견의 균형</th><th scope="col">유지</th><th scope="col">조정</th><th scope="col">중단</th><th scope="col">보류</th></tr></thead><tbody>${priorities.map(x=>`<tr><th scope="row">${x.name}</th><td>${stack(x.counts,['유지','일부 조정','중단','판단 보류'])}</td>${x.counts.map(c=>`<td>${c}명</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="micro">조정을 원한다는 응답과 중단을 원한다는 응답은 구분해서 읽어주세요.</p></section>
      <section id="work-priorities" class="panel"><div class="insight-heading"><h2>새 팀을 꾸린다면 정하고 싶은 공통규칙</h2><p class="micro">최대 3개 복수 선택 · ${n}명 응답 · 비율의 합은 100%를 넘을 수 있어요.</p></div><div class="work-priority-bars">${work.map(([name,count])=>`<div class="insight-option"><div class="insight-option-label"><span>${name}</span><strong>${count}명 <small>(${percent(count)}%)</small></strong></div><div class="insight-track" aria-hidden="true"><span style="width:${count/n*100}%"></span></div></div>`).join('')}</div></section>
      ${signalPanel('painPoints','실제로 아쉽거나 자주 막힌 순간')}${signalPanel('newLife','새로 해보고 싶은 활동')}
      ${details()}<p class="micro">업무·생활 결과는 메이트 매칭과 별도로 봐요. 두 영역을 합산한 점수나 개인별 순위는 만들지 않아요.</p><a class="btn ghost small" href="work-life-results.html">실제 결과 보기</a></section>`;
  }
  render();
  if(demo)document.querySelectorAll('nav a[href]').forEach(a=>{const href=a.getAttribute('href');if(/^(mate-results|work-life-results)\.html/.test(href))a.setAttribute('href',href.replace('.html','.html?sample=1'));});
})();
