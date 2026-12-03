(function(){
  const data=JSON.parse(document.querySelector('#shared-data').textContent),view=document.querySelector('#mate-view');
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let selected=data.members[0].name;
  function detail(person,result,title,kind){
    const metric=kind==='paired'?'편성 참고 점수':kind==='telepathy'?'재미 선택 일치율':kind==='friction'?'업무 리듬 유사도':'업무 응답 유사도';
    document.querySelector('#shared-reading').innerHTML=`<section class="match-hero result-match-strip"><span class="pill">${esc(title)}</span><h2>${esc(person.name)}님과 ${esc(result.name)}님</h2><p class="sub">${kind==='paired'?`전원 중복 없는 1:1 편성 · 협업 리듬과 역할 조합을 함께 봤어요.`:metric+' '+result.score+'%'}</p></section>${result.story}<p class="micro">선정 이유는 위 해설에서 확인할 수 있어요. 응답으로 구성한 워크숍 짝꿍이며 실제 협업 성과를 예측하는 결과는 아니에요.</p>`;
  }
  function render(){
    const person=data.members.find(p=>p.name===selected)||data.members[0];
    view.innerHTML=`<section class="page wide"><details class="panel" open><summary>오늘의 1:1 짝꿍 · 전체 ${data.pairs.length}쌍</summary><ul class="share-pairs">${data.pairs.map((p,i)=>`<li><span>${i+1}조</span><strong>${p.names.map(esc).join(' · ')}</strong></li>`).join('')}</ul><p class="micro">협업 리듬을 우선하고 역할 선호의 차이를 함께 고려한 새 편성이에요. 전원이 한 번씩만 들어가는 6쌍을 함께 골랐어요.</p></details><details class="panel"><summary>짝꿍 선정 기준</summary><p class="note-text">먼저 소통·공유 주기·피드백 시점의 평균 차이가 1.5점 이상인 관점의 총수를 최소화해요. 그다음 협업 리듬 75%, 역할 선호 차이 20%, 31번 선호 5%로 전체 편성 점수의 합을 높여요. 소통·공유·피드백은 다른 리듬보다 두 배로 반영해요. 유사형 1위를 그대로 짝꿍으로 삼지는 않아요.</p><p class="micro">이번 워크숍을 위한 편성 규칙이며 검증된 궁합 공식은 아니에요. 역할 차이를 능력의 보완이라고 단정하지 않아요. 직군·재미 질문·업무생활 응답은 편성에 쓰지 않아요.</p></details><label class="field-label" for="shared-person">누구의 메이트를 볼까요?</label><select class="input select" id="shared-person">${data.members.map(p=>`<option ${p.name===person.name?'selected':''}>${esc(p.name)}</option>`).join('')}</select><div id="shared-reading" aria-live="polite"></div><button class="btn primary" id="assigned-mate">오늘의 1:1 짝꿍 해설 보기</button><section class="mate-directory"><h2>짝꿍과 별도로 보는 응답 비교</h2><div class="insight-grid mate-candidate-grid">${person.groups.map((g,gi)=>`<article class="panel"><h3>${esc(g.title)}</h3><p class="micro">${esc(g.note)}</p>${g.rows.map((r,ri)=>`<button class="btn ghost small" data-group="${gi}" data-row="${ri}">${esc(r.name)} 해설 보기 · ${r.score}%</button>`).join('')||'<p>업무 리듬 평균에 차이가 없어 따로 고르지 않았어요.</p>'}${g.rows.length>1?'<p class="micro">동률 후보를 모두 표시했어요.</p>':''}</article>`).join('')}</div></section></section>`;
    detail(person,person.assigned,'오늘의 1:1 짝꿍','paired');
    document.querySelector('#shared-person').onchange=e=>{selected=e.target.value;render();};
    document.querySelector('#assigned-mate').onclick=()=>{detail(person,person.assigned,'오늘의 1:1 짝꿍','paired');document.querySelector('#shared-reading').scrollIntoView({block:'start'});};
    view.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{const g=person.groups[+b.dataset.group];detail(person,g.rows[+b.dataset.row],g.title,g.key);document.querySelector('#shared-reading').scrollIntoView({block:'start'});});
  }
  function route(){const team=['#team','#life-balance','#work-priorities'].includes(location.hash);view.hidden=team;document.querySelector('#team-view').hidden=!team;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(team?'#team':'#mates')));if(['#team','#mates',''].includes(location.hash))window.scrollTo(0,0);}
  document.querySelector('#copy-share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);document.querySelector('#share-status').textContent='공유 링크를 복사했어요.';}catch{document.querySelector('#share-status').textContent='주소창의 링크를 복사해서 전달해주세요.';}};
  window.addEventListener('hashchange',route);render();route();
})();
