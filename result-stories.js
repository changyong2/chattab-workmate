(function(root){
  const Flair=root.ResultFlair||(typeof module!=='undefined'?require('./result-flair.js'):null);
  const Types=root.ResultTypes||(typeof module!=='undefined'?require('./result-types.js'):null);
  function teamBase({n,satisfaction,life,work,priorityNames,temperature}){
    if(!n)return null;
    const paragraphs=[];
    if(temperature){
      if(temperature.degrees===null)paragraphs.push('팀 온도는 아직 판단을 보류한 응답뿐이에요. 서로를 알아갈 시간이 더 필요할 수 있어요.');
      else if(temperature.warm/temperature.count>=.25&&temperature.cold/temperature.count>=.25)paragraphs.push(`채팅탭의 평균 팀 온도는 ${temperature.degrees}°C지만, 편하게 느끼는 ${temperature.warm}명과 조심스러운 ${temperature.cold}명의 체감이 함께 있어요. 두 쪽이 각각 유효 응답의 25% 이상이라 평균 하나로 같은 분위기라고 읽지 않았어요.`);
      else if(temperature.warm>temperature.count/2)paragraphs.push(`채팅탭의 팀 온도는 ${temperature.degrees}°C예요. 응답한 ${temperature.count}명 중 ${temperature.warm}명이 의견과 도움 요청을 편하게 꺼내거나 서로 먼저 챙기는 분위기를 골랐어요. 이 온기를 유지할 작은 습관을 찾아보면 좋겠어요.`);
      else if(temperature.cold>temperature.count/2)paragraphs.push(`채팅탭의 팀 온도는 ${temperature.degrees}°C예요. 응답한 ${temperature.count}명 중 ${temperature.cold}명이 말을 꺼내기 조심스럽거나 필요한 말 위주로 한다고 답했어요. 이번 팀미팅에서는 결론보다 각자의 이야기를 듣는 시간을 먼저 가져보면 좋겠어요.`);
      else paragraphs.push(`채팅탭의 팀 온도는 ${temperature.degrees}°C예요. 편하게 느끼는 정도가 한쪽으로 모이지 않았어요. 평균 온도 하나로 팀을 단정하기보다 어떤 상황에서 말하기 편하거나 어려운지 나눠보세요.`);
    }
    for(const [key,title] of [['work','회의·협의를 거쳐 업무를 진행하는 과정'],['life','회식·점심 등 함께 지내는 운영 방식']]){
      const values=satisfaction[key],yes=values.filter(v=>v===4||v===5).length,no=values.filter(v=>v===1||v===2).length,unknown=values.filter(v=>v===6).length;
      paragraphs.push(yes>n/2?`${title}은 편하다는 응답이 ${n}명 중 ${yes}명으로 과반이에요.`:no>n/2?`${title}은 불편하다는 응답이 ${n}명 중 ${no}명으로 과반이에요. 불편했던 장면부터 함께 짚어보면 좋겠어요.`:unknown>=n/2?`${title}은 판단을 보류한 응답이 ${n}명 중 ${unknown}명이에요. 지금 자료만으로 편안함을 한쪽으로 정리하기는 어려워요.`:`${title}은 편하다와 불편하다 중 어느 쪽도 과반이 아니에요. 하나의 평가로 묶기보다 응답의 분포를 함께 살펴보세요.`);
    }
    const change=[...life].sort((a,b)=>b.counts[1]+b.counts[2]-a.counts[1]-a.counts[2])[0],keep=[...life].sort((a,b)=>b.counts[0]-a.counts[0])[0];
    const hasChange=change&&change.counts[1]+change.counts[2]>0;
    const lead=work.filter(([name,count])=>priorityNames.includes(name)&&count>0).sort((a,b)=>b[1]-a[1])[0];
    if(lead)paragraphs.push(`업무에서는 ‘${lead[0]}’를 새 팀의 공통규칙으로 고른 응답이 ${lead[1]}명으로 가장 많았어요${work.filter(([name,count])=>priorityNames.includes(name)&&count===lead[1]).length>1?'(공동 최다)':''}. 지금 채팅탭에서도 지킬 규칙으로 삼을지 이야기해보면 좋겠어요.`);
    else paragraphs.push('팀의 구체적인 공통규칙에 표가 모이지 않았어요. “공통규칙을 따로 두고 싶지 않다”와 “잘 모르겠다”를 구분해 아래 응답을 확인해보세요.');
    if(keep?.counts[0])paragraphs.push(`생활에서는 ‘${keep.name}’의 유지 의견이 ${keep.counts[0]}명으로 가장 많았어요${life.filter(x=>x.counts[0]===keep.counts[0]).length>1?'(공동 최다)':''}.`);
    if(hasChange)paragraphs.push(`한편 ‘${change.name}’는 일부 조정 ${change.counts[1]}명, 중단 ${change.counts[2]}명으로 변경 의견이 가장 많았어요${life.filter(x=>x.counts[1]+x.counts[2]===change.counts[1]+change.counts[2]).length>1?'(공동 최다)':''}. ‘없애기’로 묶기 전에 어떤 부분을 바꾸고 싶은지부터 확인해보세요.`);
    else paragraphs.push('생활 룰에는 조정·중단 의견이 없었어요. 유지와 판단 보류의 비율을 구분해서 읽어주세요.');
    return {title:lead&&hasChange?'업무의 기준은 맞추고, 생활 룰은 필요한 곳만 수리할 타이밍!':hasChange?'팀 생활, 전면 공사보다 불편한 부분부터 리모델링!':'일단 현행 유지파? 판단 보류표까지 열어보고 이야기해요.',paragraphs};
  }
  const agreements=[
    ['배경을 먼저 확인하고 싶은 사람에게는 목표·이전 결정·참고 자료를 함께 건네보세요.','생각할 시간이 길어져 보일 때는 “어디까지 확인하면 시작할 수 있을까?”를 먼저 맞춰보세요.','배경을 같이 읽는 시간과 작은 예시를 만들어볼 시간을 각각 정해보세요.'],
    ['글로 정리하는 사람과 말로 푸는 사람이 만났다면, 짧은 메모를 먼저 주고 10분만 함께 이야기해보세요.','짧은 대답이 무관심을, 긴 글이 고집을 뜻하지는 않아요. 어떤 방식에서 서로 이해가 빨라지는지 확인해보세요.','논의 전 핵심 세 줄을 공유하고, 대화 뒤 결정 한 줄을 남겨보세요.'],
    ['자주 확인하는 방식은 재작업을 줄일 수 있고, 모아서 확인하는 방식은 집중을 지킬 수 있어요. 둘 중 하나를 정답으로 두지 말고 공유할 순간을 정해보세요.','조용히 일하는 시간을 “공유를 안 한다”로, 잦은 질문을 “혼자 못 한다”로 읽기 전에 기대하는 주기를 물어보세요.','지금 바로 알릴 변화와 다음 점검까지 모아둘 질문을 나눠보세요.'],
    ['계획을 세밀하게 정하는 방식과 해보며 바꾸는 방식 사이에서는, 바꾸지 않을 목표와 바꿔도 되는 방법을 나눠보세요.','계획을 바꾸자는 말이 약속을 가볍게 여긴다는 뜻은 아니고, 순서를 정하자는 말이 변화를 막겠다는 뜻도 아니에요.','이번 주에 고정할 일 두 개와 실험해도 되는 일 한 개를 정해보세요.'],
    ['초안을 일찍 주고받고 싶다면 “아직 결정 전”이라는 표시와 지금 받고 싶은 피드백을 같이 적어보세요.','다듬은 뒤 보여주는 사람에게 공유가 늦는 이유를, 일찍 보여주는 사람에게 지금 필요한 피드백의 범위를 먼저 물어보세요.','첫 초안을 언제 볼지, 그때는 방향·완성도 중 무엇을 볼지 먼저 정해보세요.'],
    ['확인하고 싶은 조건이 많은 사람과 일단 시험하고 싶은 사람이 만났다면, 확인할 조건과 되돌릴 범위를 함께 정해보세요.','신중함이 항상 느림은 아니고, 빠른 시도가 항상 무모함은 아니에요. 이번 결정에서 무엇을 지킬지 말로 맞춰보세요.','적용 전 확인할 조건 두 개와 문제가 생기면 되돌릴 방법 하나를 정해보세요.'],
    ['정리와 확장 중 누구에게 무엇이 편한지 물어보고, 이번 일에서 맡고 싶은 역할을 직접 골라보세요.','아이디어를 많이 보탠다고 정리를 못 하는 것도, 구조를 잡는다고 새 생각이 없는 것도 아니에요. 이번 응답에서 먼저 끌린 역할의 차이예요.','아이디어를 넓히는 시간과 안을 정리하는 시간을 나누고 역할은 서로 골라보세요.'],
    ['처음 가능성을 여는 일과 끝까지 완성하는 일 중 이번에 각자 맡고 싶은 구간을 먼저 물어보세요.','시작을 좋아한다고 마무리를 못 하는 것도, 완성을 고른다고 새 시도를 꺼린다는 뜻도 아니에요.','첫 예시를 만들 사람과 사용하기 좋게 다듬을 사람을 정하되, 서로 역할을 바꿔볼 기회도 남겨두세요.']
  ];
  const pct=(count,n)=>n?Math.round(count/n*100):0;
  const fixed=value=>Number(value).toFixed(2);
  const source=(q,answers)=>({label:`설문 ${q.surveyNumber}번`,question:q.text,answers});
  function personal(name,dims){
    const character=Flair.personal(dims),story={title:'',paragraphs:[],character},clear=[...dims].filter(d=>d.direction!=='mixed'&&Math.max(d.leftCount,d.rightCount)>=2).sort((a,b)=>b.strength-a.strength||a.dim-b.dim);
    const focus=character.secondaryAxis!==undefined?[dims[character.axis],dims[character.secondaryAxis]]:[dims[character.axis],...dims.filter(d=>d.dim!==character.axis)].slice(0,2);
    story.sections=focus.map((d,i)=>{
      const evidence=d.evidence||d.examples,opposite=d.direction==='left'?d.rightCount:d.leftCount;
      return {heading:i===0?'이 별명이 나온 진짜 단서':'이 타입을 나누는 두 번째 모습',
        body:d.direction==='mixed'?`‘${d.name}’는 세 답변이 한쪽으로 뚜렷하게 모이지 않았어요. ‘${d.left}’ ${d.leftCount}개와 ‘${d.right}’ ${d.rightCount}개를 함께 골랐으므로, 상황에 따라 다른 접근을 택한 것으로 읽었어요.`:`‘${d.name}’의 세 상황 중 ${d.direction==='left'?d.leftCount:d.rightCount}개에서 ‘${d.label}’ 쪽 행동을 골랐어요.${opposite?` 반대 방향의 행동도 ${opposite}개 있어 “언제나 그렇다”로 묶지는 않았어요.`:' 세 상황의 방향이 같아 이번 응답에서 비교적 선명한 단서로 골랐어요.'}`,
        evidence:evidence.slice(0,2).map(({q,option})=>source(q,[{name:'내가 고른 행동',text:option.text}])),
        note:`이 관점의 3문항 전체는 아래 ‘${d.name}’에서 확인할 수 있어요.`};
    });
    const top=focus[0],mixed=dims.filter(d=>d.direction==='mixed');
    if(top){
      story.sections.push({heading:'동료에게 건네는 나의 사용 설명서',body:character.request||agreements[top.dim][0]+' '+agreements[top.dim][1],prompt:agreements[top.dim][2]});
      const ties=clear.filter(d=>Math.abs(d.strength-(clear[0]?.strength||0))<1e-9);
      story.method=`업무 상황 24개를 8개 관점으로 나눠 각 3개 답변을 읽었어요. 가장 뚜렷한 관점의 양쪽 방향과 미리 짝지은 두 번째 관점을 조합한 32개 기본 타입이에요. 두 번째 관점은 강도 순위 2위라는 뜻은 아니며, 혼합 응답은 32개에 억지로 넣지 않아요.${ties.length>1?` 대표 강도가 같은 관점이 ${ties.length}개라 문항 순서가 앞선 관점을 대표로 표시했어요.`:''}${mixed.length?` ${mixed.length}개 관점은 ‘상황에 따라 선택’으로 표시했어요.`:''} 별명은 재미 표현이며 밸런스 게임과 업무·생활 의견은 판단에 넣지 않았어요.`;
    }
    story.typeId=character.typeId||'personal-mixed';
    story.illustration=story.character.illustration;
    story.secondaryIllustration=story.character.secondaryIllustration;
    if(story.secondaryIllustration)story.sections[1].illustration=story.secondaryIllustration;
    story.acknowledgement=story.character.acknowledgement;
    story.title=`${name}님은 ‘${story.character.title}’`;
    story.paragraphs=story.character.paragraphs;
    story.basis=focus.slice(0,2).map(d=>{const e=d.examples[0]||d.evidence[0];return {name:'내가 고른 답',number:e.q.surveyNumber,text:e.option.text};});
    return story;
  }
  function mateBase(person,other,W,A,profile,{people=[],mode='default'}={}){
    if(mode==='friction')return friction(person,other,W,A,profile,{people});
    const m=W.match(person,other),a=profile.analyze(person,W,A),b=profile.analyze(other,W,A);
    const gaps=a.map((d,i)=>({a:d,b:b[i],gap:m.gaps[i]})).sort((x,y)=>y.gap-x.gap||x.a.dim-y.a.dim),largest=gaps[0];
    const same=W.questions.filter(q=>person.answers[q.id]===other.answers[q.id]);
    const comparison=q=>({label:`설문 ${q.surveyNumber}번 · 같은 축의 직군별 질문`,question:W.dimensions[q.dim].name,answers:[person,other].map(p=>{const actual=W.questionFor(q,p.role);return {name:p.name,text:actual.text+' → '+A.optionsFor(actual).find(o=>o.id===p.answers[q.id]).text};})});
    const recommendations=W.recommendations(person,people),preference=W.socialQuestions.find(q=>q.id==='matePreference');
    const ties=recommendations.recommended;
    return {title:`${person.name}님과 ${other.name}님, 닮은 선택과 다른 관점을 함께 봐요.`,paragraphs:[`8개 축에서 평균 차이의 합은 ${fixed(m.totalDiff)}점이고, 가능한 최대 차이 24점과 비교한 응답 유사도는 ${m.score}%예요. 관계나 협업 성과를 예측하는 확률은 아니에요.`,`31번에서는 ‘${preference.options[person.socialAnswers.matePreference]}’를 골랐어요.${recommendations.preference===1?' 차이가 큰 후보를 다른 관점을 살펴볼 동료로 제안해요. 차이가 크다고 서로의 부족한 역량을 보완한다는 뜻은 아니에요.':recommendations.showBoth?' 선호를 한쪽으로 정하지 않아 유사형과 다른 관점 후보를 함께 보여줘요.':' 응답이 비슷한 후보부터 보여줘요.'}${ties.length>1?` 같은 비교값의 추천 후보가 ${ties.length}명이라 모두 함께 표시했어요.`:''}`],sections:[
      {heading:'응답 유사도를 계산한 실제 값',wide:true,body:'각 축은 3문항의 선택값(1~4)의 평균이에요. 반올림 전 값으로 차이를 계산하며 8개 축을 같은 비중으로 비교해요.',table:{caption:'8개 축의 평균과 차이 · 범위 1~4',columns:['비교 축',person.name,other.name,'절대 차이'],rows:a.map((axis,i)=>[axis.name,fixed(axis.mean),fixed(b[i].mean),fixed(m.gaps[i])])},note:`100 × (1 − ${fixed(m.totalDiff)} ÷ 24) = ${fixed(m.rawScore)} → ${m.score}%. 직군별 문항의 측정 동등성을 검증한 척도는 아니에요.`},
      {heading:same.length?'같은 방향으로 고른 행동':'같은 질문에서 갈린 선택',body:`24개 대응 상황 중 ${same.length}개에서 같은 번호의 행동을 골랐어요. 평균이 같아도 개별 상황의 답은 다를 수 있어요.`,evidence:(same.length?same:W.questions).slice(0,2).map(comparison)},
      {heading:'함께 일하기 전에 맞춰볼 지점',body:`가장 차이가 큰 축 중 하나는 ‘${largest.a.name}’이고 ${fixed(largest.gap)}점 차이예요. ${person.name}님은 ‘${largest.a.label}’, ${other.name}님은 ‘${largest.b.label}’로 읽었어요.`,evidence:W.questions.filter(q=>q.dim===largest.a.dim).slice(0,1).map(comparison),prompt:agreements[largest.a.dim][2]},
      {heading:'재미 선택으로 보는 텔레파시',body:`9·18·28·29·30번 다섯 질문 중 ${m.funSame}개가 같아 ${m.telepathyRate}% 일치해요. 업무 응답 유사도에는 더하지 않았어요. 27·32번은 재미 별명, 44번은 듣고 싶은 말로 따로 보여줘요.`,evidence:W.telepathyIds.slice(0,2).map(id=>{const q=W.funQuestions[id];return source(q,[person,other].map(p=>({name:p.name,text:q.options[p.funAnswers[id]]})));})}
    ],method:'직군 자체, 재미 별명, 44번의 한마디, 팀 업무·생활 응답은 업무 점수에 반영하지 않아요. 추천은 서로를 독점 배정하는 방식이 아니며 동률 후보를 함께 표시해요.'};
  }
  function mate(person,other,W,A,profile,options={}){
    const story=mateBase(person,other,W,A,profile,options),copy=Flair.pair(person,other,W,A,profile,options.mode);
    story.title=copy.title;
    story.character=copy;
    story.kind='mate';
    story.illustration=copy.illustration;
    story.acknowledgement=copy.acknowledgement;
    story.scene=copy.scene;
    story.typeId=copy.typeId;
    story.variantId=copy.variantId;story.comparisonId=copy.comparisonId;
    story.basis=W.questions.filter(q=>q.dim===copy.focus).sort((a,b)=>Math.abs(person.answers[b.id]-other.answers[b.id])-Math.abs(person.answers[a.id]-other.answers[a.id])||a.id-b.id).slice(0,1).flatMap(q=>[person,other].map(p=>{const actual=W.questionFor(q,p.role);return {name:p.name,number:q.surveyNumber,text:A.optionsFor(actual).find(o=>o.id===p.answers[q.id]).text};}));
    if(options.mode==='paired'){const pref=W.socialQuestions.find(q=>q.id==='matePreference');story.paragraphs=[person.name+'님과 '+other.name+'님은 전원 중복 없이 편성한 오늘의 1:1 짝꿍이에요. 두 사람의 선호를 함께 반영하므로 개인별 추천 1위와 다를 수 있어요.',person.name+': '+pref.options[person.socialAnswers.matePreference]+' / '+other.name+': '+pref.options[other.socialAnswers.matePreference]+'. 상황별·미정은 유사형 기준을 적용해요. 직군과 재미 질문은 편성 점수에 쓰지 않아요.'];story.method='8개 축 차이의 합을 바탕으로 유사 선호는 유사도를, 다른 성향 선호는 차이를 높게 반영해요. 두 사람 점수를 같은 비중으로 더하고 전원이 한 번씩만 들어가게 편성해요. 20명까지 전체 조합의 합계 최대, 22명부터 두 쌍 교환으로 개선해요. 동점은 닉네임 순서로 결정하며 협업 성과를 보장하지 않아요.';}
    story.analysisNotes=story.paragraphs;
    story.paragraphs=copy.paragraphs;
    story.sections=story.sections.map(section=>section.table?{...section,collapsed:true}:section);
    story.sections.sort((a,b)=>Number(!!a.collapsed)-Number(!!b.collapsed));
    story.sections.unshift(copy.chapter);
    if(copy.secondaryChapter){
      const q=W.questions.filter(q=>q.dim===copy.secondaryFocus).sort((a,b)=>Math.abs(person.answers[b.id]-other.answers[b.id])-Math.abs(person.answers[a.id]-other.answers[a.id])||a.id-b.id)[0];
      const evidence={label:`설문 ${q.surveyNumber}번 · 각자 직군의 실제 선택`,question:W.dimensions[q.dim].name,answers:[person,other].map(p=>({name:p.name,text:W.questionFor(q,p.role).optionsText[p.answers[q.id]-1]}))};
      story.sections.splice(1,0,{...copy.secondaryChapter,evidence:[evidence]});
    }
    if(options.mode==='telepathy'){
      const ids=W.telepathyIds;
      story.basis=[person,other].map(p=>({name:p.name,number:30,text:W.funQuestions[2].options[p.funAnswers[2]]}));
      story.sections=[copy.chapter,{heading:'다섯 질문의 실제 취향 비교',body:'일치 수만 비교했어요. 서로 다른 답도 대화 소재이며, 이 점수를 업무 유사도에 더하지 않아요.',table:{caption:'9·18·28·29·30번 · 재미 질문',columns:['질문',person.name,other.name,'선택 비교'],rows:ids.map(id=>{const q=W.funQuestions[id];return [q.surveyNumber+'번 · '+q.text,q.options[person.funAnswers[id]],q.options[other.funAnswers[id]],person.funAnswers[id]===other.funAnswers[id]?'같음':'다름'];})},collapsed:true},
        {heading:'그림에 담은 쉬는 시간',body:'그림과 가상 대화는 30번에서 실제로 고른 휴식 방식에 맞췄어요. 다른 재미 질문의 일치 수가 높아도 이 답이 다르면 서로 다른 장면으로 보여요.',evidence:[source(W.funQuestions[2],[person,other].map(p=>({name:p.name,text:W.funQuestions[2].options[p.funAnswers[2]]})))]}];
      story.analysisNotes=[`재미 질문 5개 중 ${W.match(person,other).funSame}개 일치 × 20 = ${W.match(person,other).telepathyRate}%. 업무 응답·직군·44번의 말은 이 계산에 넣지 않았어요.`];
      story.method='텔레파시는 9·18·28·29·30번의 같은 선택 조합으로 해설해요. 취향의 일치이며 관계나 협업 성과를 예측하지 않아요.';
    }
    return story;
  }
  function teaser(person,other,W,A,profile,mode){return Flair.pair(person,other,W,A,profile,mode);}
  function friction(person,other,W,A,profile,{people=[]}={}){
    const m=W.match(person,other),a=profile.analyze(person,W,A),b=profile.analyze(other,W,A);
    const differences=a.slice(0,6).map((d,i)=>({a:d,b:b[i],gap:m.gaps[i]})).filter(d=>d.gap>1e-9).sort((x,y)=>y.gap-x.gap||x.a.dim-y.a.dim);
    const ties=W.recommendations(person,people).leastCompatible;
    return {title:`${person.name}님과 ${other.name}님, 업무 리듬 조율이 가장 필요한 메이트예요.`,paragraphs:[`업무 리듬 6개 축의 차이 합이 ${fixed(m.rhythmGap)}점으로 이번 참가자 중 가장 커요. 업무 리듬 유사도는 ${m.rhythmScore}%예요.${ties.length>1?` 같은 차이 합을 가진 동료 ${ties.length}명을 공동으로 표시했어요.`:''}`,`시작·소통·공유 주기·계획·피드백·변화 도입의 응답을 비교했어요. 역할 선호와 재미 선택은 이 선정에 넣지 않았어요. 실제로 사이가 나쁘거나 함께 일할 수 없다는 뜻은 아니에요.`],sections:[
      {heading:'가장 안 맞는 메이트를 고른 근거',wide:true,body:'여섯 축은 각각 3문항의 평균(1~4)이에요. 반올림 전 차이 합이 가장 큰 동료를 모두 표시했어요.',table:{caption:'업무 리듬 6개 축의 실제 평균',columns:['업무 리듬',person.name,other.name,'차이'],rows:a.slice(0,6).map((d,i)=>[d.name,fixed(d.mean),fixed(b[i].mean),fixed(m.gaps[i])])},note:`100 × (1 − ${fixed(m.rhythmGap)} ÷ 18) = ${fixed(m.rawRhythmScore)} → ${m.rhythmScore}%. 전체 8개 축의 업무 응답 유사도 ${m.score}%와는 비교 범위가 달라요.`},
      ...differences.slice(0,3).map(d=>({heading:`먼저 맞춰볼 것 · ${d.a.name}`,body:`${person.name}님은 ‘${d.a.label}’(${fixed(d.a.mean)}), ${other.name}님은 ‘${d.b.label}’(${fixed(d.b.mean)})로 읽었어요. 차이는 ${fixed(d.gap)}점이에요.`,evidence:W.questions.filter(q=>q.dim===d.a.dim).slice(0,1).map(q=>({label:`설문 ${q.surveyNumber}번 · 각자 고른 행동`,question:d.a.name,answers:[person,other].map(p=>{const actual=W.questionFor(q,p.role);return {name:p.name,text:actual.text+' → '+A.optionsFor(actual).find(o=>o.id===p.answers[q.id]).text};})})),prompt:agreements[d.a.dim][2]}))
    ],method:'개인별 응답 비교이므로 서로의 가장 안 맞는 메이트가 반드시 같지는 않아요. 차이의 크기와 함께 각자 떠올린 상황을 나누고 실제 협업 약속을 정해보세요.'};
  }
  function teamType({n,satisfaction,temperature}){
    if(n<3)return {id:'team-small',title:'아직은 팀 전체보다, 먼저 온 응답을 읽을 때',body:`지금은 ${n}명분이에요. 온도와 항목별 응답은 보여드리되, 이 선택을 팀 전체의 타입으로 이름 붙이기에는 자료가 적어요.`,action:'응답이 더 모인 뒤 팀 결과를 다시 살펴보세요.'};
    const unknown=key=>satisfaction[key].filter(v=>v===6).length;
    if(!temperature||temperature.count<=n/2||unknown('work')>=n/2||unknown('life')>=n/2)return {id:'team-pending',title:'우리 팀 타입은 잠시 보류, 경험부터 더 모을 때',body:'말하기 분위기나 업무·생활의 편안함을 판단할 응답이 충분히 모이지 않았어요. 판단 보류를 불편함으로 바꾸거나, 응답한 일부의 경험을 팀 전체의 모습으로 붙이지 않았어요.',action:'경험이 적은 항목을 먼저 설명하고, 판단할 수 있었던 항목의 실제 장면부터 나눠보세요.'};
    const divided=temperature.warm/temperature.count>=.25&&temperature.cold/temperature.count>=.25;
    const climate=divided?2:temperature.warm>temperature.count/2?0:temperature.cold>temperature.count/2?1:3;
    const easy=key=>satisfaction[key].filter(v=>v===4||v===5).length>n/2;
    const pattern=easy('work')?(easy('life')?0:2):(easy('life')?1:3);
    const [title,body,action]=Types.team[climate][pattern];
    return {id:`team-${Types.climates[climate]}-${Types.patterns[pattern]}`,climate:Types.climates[climate],pattern:Types.patterns[pattern],title,body,action};
  }
  function team(data){
    const story=teamBase(data);if(!story)return story;
    const {n,satisfaction,life,work,priorityNames,temperature,signals={}}=data;
    const lead=work.filter(([name,count])=>priorityNames.includes(name)&&count>0).sort((a,b)=>b[1]-a[1])[0];
    const changes=[...life].sort((a,b)=>b.counts[1]+b.counts[2]-a.counts[1]-a.counts[2]),change=changes[0];
    const keep=[...life].sort((a,b)=>b.counts[0]-a.counts[0])[0];
    const counts=values=>[values.filter(v=>v===4||v===5).length,values.filter(v=>v===3).length,values.filter(v=>v===1||v===2).length,values.filter(v=>v===6).length];
    const workFeel=counts(satisfaction.work),lifeFeel=counts(satisfaction.life);
    story.intro=[...(temperature?[story.paragraphs[0]]:[]),`회의·협의를 거쳐 일하는 과정이 편하다는 답은 ${n}명 중 ${workFeel[0]}명(${pct(workFeel[0],n)}%), 회식·점심 등 함께 지내는 운영이 편하다는 답은 ${lifeFeel[0]}명(${pct(lifeFeel[0],n)}%)예요. 생활의 불편과 업무 진행의 불편은 따로 보고, 유지할 점과 바꿀 점을 골라보면 좋겠어요.`];
    story.sections=[];
    if(temperature){
      const polarized=temperature.count>0&&temperature.warm/temperature.count>=.25&&temperature.cold/temperature.count>=.25;
      story.sections.push({heading:polarized?'평균 온도 안에 서로 다른 체감이 있어요':'팀 온도에서 무엇을 읽었나요?',
        body:temperature.count?`${temperature.total}명 중 판단 보류 ${temperature.unknown}명을 빼고 ${temperature.count}명으로 계산했어요. 따뜻하거나 먼저 챙기는 분위기 ${temperature.warm}명(${pct(temperature.warm,temperature.count)}%), 조심스럽거나 필요한 말 위주인 분위기 ${temperature.cold}명(${pct(temperature.cold,temperature.count)}%), 실온 ${temperature.count-temperature.warm-temperature.cold}명이에요.${polarized?' 따뜻함과 조심스러움이 각각 25% 이상이므로 평균 온도만으로 팀 전체가 같다고 읽지 않았어요.':' 이 값은 업무 성과가 아니라 의견과 도움 요청을 꺼낼 때의 편안함이에요.'}`:'모든 응답이 판단 보류여서 0°C로 바꾸거나 차가운 팀이라고 설명하지 않았어요.',
        evidence:[{label:'설문 34번',question:'내 의견을 말하거나 동료에게 도움을 부탁할 때의 분위기',detail:temperature.degrees===null?'계산할 응답 없음':`유효 ${temperature.count}명 · 평균 ${temperature.degrees}°C · 판단 보류 ${temperature.unknown}명`}],prompt:'“어떤 상황에서는 편하게 말했고, 어떤 상황에서는 말을 아꼈나요?”를 한 가지씩 나눠보세요.'});
    }
    const paired=satisfaction.work.filter((v,i)=>v<=5&&satisfaction.life[i]<=5).length;
    const lifeHigher=satisfaction.work.filter((v,i)=>v<=5&&satisfaction.life[i]<=5&&satisfaction.life[i]>v).length;
    story.sections.push({heading:'함께 지내는 편안함과 일의 편안함을 따로 읽어요',
      body:`편함 비율은 모두 전체 ${n}명을 분모로 했고, 중간이나 판단 보류를 불편함으로 합치지 않았어요.${paired?` 두 질문 모두 판단한 ${paired}명 중 ${lifeHigher}명은 업무 진행보다 함께 지내는 운영을 더 편하게 답했어요.`:''} 불편한 사람이 누구인지를 추정하기보다 회의·협의 과정과 생활 운영 중 어느 장면을 이야기할지 고르는 자료예요.`,
      table:{caption:'편안함 질문의 전체 응답 분포',columns:['질문','편함','중간','불편함','판단 보류'],rows:[['설문 33번 · 업무 진행',...workFeel.map(v=>v+'명')],['설문 38번 · 함께 지내기',...lifeFeel.map(v=>v+'명')]]}});
    const ruleTies=lead?work.filter(([name,count])=>priorityNames.includes(name)&&count===lead[1]):[];
    const keepSignal=signals.workKeep;
    const keepTop=keepSignal?keepSignal.question.options.map((name,i)=>({name,count:keepSignal.counts[i],i})).filter(x=>x.i<6&&x.count>0).sort((a,b)=>b.count-a.count||a.i-b.i)[0]:null;
    story.sections.push({heading:'새 규칙은 선호이고, 현재 팀의 잘못을 뜻하지 않아요',
      body:lead?`새 팀을 꾸린다면 ‘${lead[0]}’를 고른 사람이 ${lead[1]}명(${pct(lead[1],n)}%)이에요.${ruleTies.length>1?` 같은 수로 나온 규칙이 ${ruleTies.length}개라 공동 최다로 읽었어요.`:''}${lead[1]>n/2?' 전체의 과반이 고른 규칙이라 이번 팀에서도 적용할지 이야기할 만해요.':' 최다 선택이지만 과반은 아니므로 팀 전체가 동의한다고 보지는 않았어요.'}${keepTop?` 이미 도움이 됐던 습관에서는 ‘${keepTop.name}’를 ${keepTop.count}명이 골랐어요. 새 규칙을 더할 때 이런 습관을 함께 살려볼 수 있어요.`:''}`:'구체적인 규칙을 고른 응답이 없어요. 공통규칙을 두고 싶지 않은 선택과 판단 보류를 따로 확인해야 해요.',
      evidence:[...(lead?[{label:'설문 37번 · 최대 3개 복수 선택',question:'새 팀에서 지켰으면 하는 공통규칙',detail:work.filter(([name,count])=>priorityNames.includes(name)&&count>0).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([name,count])=>`${name}: ${count}/${n}명(${pct(count,n)}%)`).join(' / ')}]:[]),...(keepTop?[{label:'설문 35번 · 복수 선택',question:keepSignal.question.text,detail:`${keepTop.name}: ${keepTop.count}/${n}명`}]:[])],prompt:'가장 표가 많은 규칙 하나를 골라 “어떤 상황에, 누가, 어떻게 확인할까?”까지 정해보세요.',note:'복수 선택 질문이므로 비율을 더하면 100%를 넘을 수 있어요.'});
    if(signals.painPoints){const signal=signals.painPoints,ranked=signal.question.options.map((name,i)=>({name,count:signal.counts[i],i})).filter(x=>x.i<5&&x.count>0).sort((a,b)=>b.count-a.count),top=ranked[0],ties=top?ranked.filter(x=>x.count===top.count):[];
      story.sections.push({heading:'최근 실제로 막힌 순간과 새 규칙 선호를 구분해요',body:top?`실제 경험을 물은 36번에서는 ‘${top.name}’가 ${top.count}명(${pct(top.count,n)}%)으로 ${ties.length>1?'공동 ':''}최다예요. 새 팀의 규칙을 물은 37번과는 다른 질문이에요. 과반 여부와 ‘막히는 점 없음’·‘경험 부족’ 응답도 아래 전체 분포에서 함께 확인하세요.`:'구체적인 막힘을 고른 응답이 없어요. 막힘이 없다는 답과 경험이 적어 판단하기 어렵다는 답을 구분해 읽어주세요.',evidence:[{label:'설문 36번 · 최대 3개 복수 선택',question:signal.question.text,detail:signal.question.options.map((name,i)=>`${name}: ${signal.counts[i]}명`).join(' / ')}],prompt:'실제로 막혔던 장면을 하나 정하고, 바꿀 규칙이 그 문제를 줄일지 이야기해보세요.'});}
    if(change&&keep&&change.counts[1]+change.counts[2]===0&&keep.counts[0]===0){
      story.sections.push({heading:'아직 유지·변경의 방향을 고르기 어려워요',body:'생활 항목에 유지·조정·중단을 고른 응답이 없고 판단 보류만 있어요. 참여 경험이 있는지, 각 운영 방식을 알고 있는지부터 확인해야 하므로 특정 항목을 유지하거나 없애자고 정리하지 않았어요.',evidence:[{label:'설문 39번',question:'생활 항목별 유지·조정·중단·판단 보류',detail:`${life.length}개 항목 모두 판단 보류뿐이에요.`}],prompt:'팀에서 실제로 어떤 방식을 운영 중인지 먼저 설명하고 의견을 다시 들어보세요.'});
    }else if(change&&keep){
      const changeCount=change.counts[1]+change.counts[2],ties=life.filter(x=>x.counts[1]+x.counts[2]===changeCount).length;
      const split=[...life].filter(x=>x.counts[0]>0&&x.counts[1]+x.counts[2]>0).sort((a,b)=>Math.min(b.counts[0],b.counts[1]+b.counts[2])-Math.min(a.counts[0],a.counts[1]+a.counts[2]))[0];
      story.sections.push({heading:'운영 방식을 바꾸고 싶은 것과 없애고 싶은 것은 달라요',
        body:`${keep.counts[0]?`‘${keep.name}’는 유지가 ${keep.counts[0]}명(${pct(keep.counts[0],n)}%)으로 ${life.filter(x=>x.counts[0]===keep.counts[0]).length>1?'공동 ':''}최다예요.`:'생활 항목에서 유지로 고른 응답은 없어요.'} ${changeCount?`변경 의견은 ‘${change.name}’가 ${changeCount}명으로 ${ties>1?'공동 ':''}최다지만, 그 안은 조정 ${change.counts[1]}명과 중단 ${change.counts[2]}명으로 나뉘어요. ${change.counts[1]>change.counts[2]?'활동 자체보다 운영 방식을 바꾸려는 선택이 더 많으니 무엇이 불편했는지부터 확인해보세요.':change.counts[2]>change.counts[1]?'중단 의견이 조정보다 많지만, 유지·판단 보류까지 함께 보고 다음 결정을 정해야 해요.':'조정과 중단의 수가 같아 같은 변경 의견으로 뭉뚱그리기 어려워요.'}`:'조정·중단 의견은 없지만, 판단 보류를 유지에 찬성한 표로 바꾸지는 않았어요.'}${split?` ‘${split.name}’처럼 유지(${split.counts[0]}명)와 변경(${split.counts[1]+split.counts[2]}명)이 함께 있는 항목도 있어요.`:''}`,
        table:{caption:'설문 39번 · 유지와 변경을 함께 보는 근거',columns:['생활 항목','유지','조정','중단','판단 보류'],rows:[change,...(keep.name!==change.name?[keep]:[]),...(split&&split.name!==change.name&&split.name!==keep.name?[split]:[])].map(x=>[x.name,...x.counts.map(v=>v+'명')])},prompt:'“그만하고 싶은가요, 아니면 어떤 부분만 바꾸면 괜찮을까요?”를 나눠 물어보세요.'});
    }
    const method=signals.changeMethod;
    if(method){const ranked=method.question.options.map((name,i)=>({name,count:method.counts[i],i})).filter(x=>x.i<4&&x.count>0).sort((a,b)=>b.count-a.count||a.i-b.i);const preferred=ranked[0];
      if(preferred)story.sections.push({heading:'이번 팀미팅에서 바로 정해볼 작은 실험',body:`규칙을 바꾸는 과정에서는 ‘${preferred.name}’를 ${preferred.count}명(${pct(preferred.count,n)}%)이 골랐어요. 가장 많은 절차 선호 중 하나이지, 이미 합의가 끝났다는 뜻은 아니에요. 안건을 한꺼번에 늘리기보다 규칙이나 생활 운영 하나를 골라 시도하고 확인할 시점을 함께 정해보세요.`,evidence:[{label:'설문 40번',question:method.question.text,detail:ranked.slice(0,2).map(x=>`${x.name}: ${x.count}명`).join(' / ')}],prompt:'“무엇을 한 번 바꿔보고, 언제 다시 이야기할까?”를 회의가 끝나기 전에 한 줄로 남겨보세요.'});}
    const type=teamType(data);
    story.typeId=type.id;story.title=type.title;
    story.intro.unshift(type.body);
    story.sections.unshift({heading:'이 조합에서 먼저 해볼 한 가지',body:type.action,note:'말하기 분위기와 업무·생활 편안함의 조합이에요. 편하다는 답이 과반이 아니어도 곧바로 불편한 팀이라는 뜻은 아니며, 중간·판단 보류 응답을 따로 봐요.'});
    const commentCount=signals.commentCount||0;
    story.method=`업무·생활 코드 ${n}명분에서 항목별 선택 수를 집계했어요. 팀 제목은 말하기 분위기 4가지와 업무·생활 편안함 조합 4가지의 16개 기본 타입이에요. 따뜻함과 조심스러움이 각각 유효 응답의 25% 이상이면 체감 차이를 먼저 읽어요. 편안함은 전체 응답의 과반 기준이며, 3명 미만이거나 분위기·업무·생활 중 판단 보류가 절반 이상인 항목이 있으면 타입을 보류해요. 이름이나 개인 성향 코드와 연결하지 않았어요.${commentCount?` 선택 서술 의견이 ${commentCount}건 있어요. 아래 원문도 함께 읽고, 숫자만으로 이유를 단정하지 말아주세요.`:' 서술 의견의 이유를 자동으로 추측하거나 실제 발언처럼 만들어 쓰지 않았어요.'} 질문에 판단 보류가 있으면 별도로 표시했어요.`;
    return story;
  }
  function artHtml(art,esc){
    const portrait=(side,name)=>`<figure class="state-portrait"><div class="portrait-window crop-${side}"><img src="${esc(art.src)}" alt="${esc(name+': '+(art.sides?.[side]||art.alt))}" loading="lazy" decoding="async"></div><figcaption>${esc(name)}</figcaption></figure>`;
    if(art.portraits)return `<div class="state-pair-portraits">${art.portraits.map(p=>portrait(p.side,p.name+'님')).join('')}</div>`;
    if(art.crop===0||art.crop===1)return portrait(art.crop,art.caption);
    return `<figure class="result-editorial-art"><img src="${esc(art.src)}" alt="${esc(art.alt)}" loading="lazy" decoding="async"><figcaption>${esc(art.caption||'')}</figcaption></figure>`;
  }
  function html(story,esc,label='결과를 문장으로 읽으면'){
    if(!story)return '';
    const character=story.character;
    const chapter=section=>{
      const body=`${section.illustration?`<div class="secondary-state">${artHtml(section.illustration,esc)}</div>`:''}<p>${esc(section.body)}</p>${section.table?`<div class="reason-table-wrap"><table class="reason-table"><caption>${esc(section.table.caption)}</caption><thead><tr>${section.table.columns.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${section.table.rows.map(row=>`<tr>${row.map((v,i)=>i?`<td>${esc(String(v))}</td>`:`<th scope="row">${esc(String(v))}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}${section.evidence?.length?`<details class="answer-evidence"><summary>이 해설이 나온 실제 답변</summary><div class="reason-evidence">${section.evidence.map(e=>`<div class="reason-source"><span>${esc(e.label)}</span><p class="reason-question">${esc(e.question)}</p>${e.detail?`<p>${esc(e.detail)}</p>`:''}${(e.answers||[]).map(a=>`<p class="reason-answer"><b>${esc(a.name)}</b><br>“${esc(a.text)}”</p>`).join('')}</div>`).join('')}</div></details>`:''}${section.prompt?`<div class="reason-prompt"><span>${esc(section.promptLabel||'함께 이야기해볼 것')}</span><p>${esc(section.prompt)}</p></div>`:''}${section.note?`<p class="micro">${esc(section.note)}</p>`:''}`;
      return section.collapsed?`<details class="story-chapter story-chapter-wide calculation-detail"><summary>${esc(section.heading)} · 계산표 펼치기</summary>${body}</details>`:`<article class="story-chapter ${section.wide?'story-chapter-wide':''}"><h3>${esc(section.heading)}</h3>${body}</article>`;
    };
    if(story.kind==='mate'){
      const cover=`<div class="character-cover ${story.illustration?'with-editorial-art':'copy-cover'}">${story.illustration?artHtml(story.illustration,esc):''}<div class="character-heading"><div class="character-tags">${[...new Set(character.tags)].map(tag=>`<span>${esc(tag)}</span>`).join('')}</div><h2>${esc(story.title)}</h2></div></div>`;
      const basis=`<div class="result-basis"><p>이 장면이 나온 실제 선택</p>${story.basis.map(answer=>`<blockquote><b>${esc(answer.name)} · ${answer.number}번</b><span>“${esc(answer.text)}”</span></blockquote>`).join('')}</div>`;
      const dialogue=story.scene?`<section class="work-preview"><p class="story-label">${esc(story.scene.label||'응답으로 그려본 협업 예고편 · 가상 대화')}</p><h3>${esc(story.scene.title)}</h3><div class="preview-dialogue">${story.scene.lines.map(line=>`<div><b>${esc(line.name)}</b><p>${esc(line.text)}</p></div>`).join('')}</div></section>`:'';
      return `<section class="result-story character-story mate-story" aria-label="${esc(label)}"><p class="story-label">${esc(label)}</p>${cover}<div class="story-paragraphs mate-reading"><p>${esc(story.paragraphs[0])}</p></div>${dialogue}<details class="mate-evidence"><summary>내 답변과 해설 근거 보기</summary>${basis}${story.paragraphs.slice(1).map(p=>`<p class="micro">${esc(p)}</p>`).join('')}<div class="story-chapters">${story.sections.filter(section=>section.evidence?.length||section.table).map(section=>chapter({...section,prompt:null})).join('')}</div>${story.analysisNotes?`<div class="result-calculation">${story.analysisNotes.map(note=>`<p>${esc(note)}</p>`).join('')}</div>`:''}<p class="story-method">${esc(story.method||'')}</p></details></section>`;
    }
    return `<section class="result-story ${character?'character-story':''}" aria-label="${esc(label)}"><p class="story-label">${esc(label)}</p>${character?`<div class="character-cover ${story.illustration?'with-editorial-art':'copy-cover'}">${story.illustration?artHtml(story.illustration,esc):''}<div class="character-heading"><div class="character-tags">${[...new Set(character.tags)].map(tag=>`<span>${esc(tag)}</span>`).join('')}</div><h2>${esc(story.title)}</h2><p class="character-quote">“${esc(character.quote)}”</p></div></div>`:`<h2>${esc(story.title)}</h2>`}<div class="story-paragraphs">${(story.intro||story.paragraphs).map(p=>`<p>${esc(p)}</p>`).join('')}</div>${story.acknowledgement?`<aside class="result-care"><span>이 선택 뒤에는</span><p>${esc(story.acknowledgement)}</p></aside>`:''}${story.basis?`<section class="result-basis"><p>이 장면이 나온 실제 선택</p>${story.basis.map(answer=>`<blockquote><b>${esc(answer.name)} · ${answer.number}번</b><span>“${esc(answer.text)}”</span></blockquote>`).join('')}</section>`:''}${story.scene?`<section class="work-preview"><p class="story-label">${esc(story.scene.label||'응답으로 그려본 협업 예고편 · 가상 대화')}</p><h3>${esc(story.scene.title)}</h3><div class="preview-dialogue">${story.scene.lines.map(line=>`<div><b>${esc(line.name)}</b><p>${esc(line.text)}</p></div>`).join('')}</div></section>`:''}${story.sections?`<div class="story-chapters">${story.sections.map(chapter).join('')}</div>`:''}${story.analysisNotes?`<details class="result-calculation"><summary>선정 이유와 응답 수치 더 보기</summary>${story.analysisNotes.map(note=>`<p>${esc(note)}</p>`).join('')}</details>`:''}${story.method?`<p class="story-method">${esc(story.method)}</p>`:''}</section>`;
  }
  const api={personal,mate,teaser,team,teamType,html};root.ResultStories=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
