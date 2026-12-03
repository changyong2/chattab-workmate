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
  function mateReading(person,other,W,A,profile,focus){
    const a=profile.analyze(person,W,A),b=profile.analyze(other,W,A);
    const rows=a.map((x,i)=>({i,a:x,b:b[i],gap:Math.abs(x.mean-b[i].mean)}));
    const same=rows.filter(r=>r.a.direction!=='mixed'&&r.a.direction===r.b.direction).sort((x,y)=>(y.a.strength+y.b.strength)-(x.a.strength+x.b.strength)||x.i-y.i);
    const fact=r=>`‘${r.a.name}’에서 ${person.name}님에게는 ‘${r.a.label}’, ${other.name}님에게는 ‘${r.b.label}’ 선택이 드러나요.`;
    const gains=[
      ['새 과제를 받으면 둘 다 바로 첫 안을 내기보다, 왜 이 일을 하는지부터 이해하려는 쪽이에요. 배경을 묻는 시간이 길어져도 상대가 뜸을 들인다고 느끼기보다는 함께 출발선을 살펴볼 여지가 있어요.','말로만 돌던 아이디어를 작은 예시로 꺼내놓는 쪽에서 호흡이 맞을 수 있어요. “설명은 하면서 하고, 일단 하나 보자”가 통하면 백지 앞에 머무는 시간은 짧아질 법해요.'],
      ['생각을 먼저 적어 전하는 쪽이라 상대가 읽고 정리할 시간을 기다리는 일이 덜 낯설 수 있어요. 회의가 끝나고 뒤늦게 도착한 긴 메시지도 대화가 이어지는 방식으로 받아들일 여지가 있어요.','정답 같은 문장으로 다듬기 전에 질문을 주고받으며 생각을 푸는 쪽이에요. 처음에는 어설펐던 설명이 대화 중에 구체화되는 장면에서 서로의 말문을 열어주기 쉬울 수 있어요.'],
      ['질문을 모아 한 번에 맞추는 쪽이라, 한동안 조용하다고 곧바로 진행이 멈췄다고 여기지는 않을 수 있어요. 각자 집중한 뒤 정해둔 시점에 깊게 이야기하는 호흡이 어울려요.','작은 변화와 막힌 지점을 짧게 자주 나누는 쪽이에요. “이것만 잠깐 볼까요?”가 끼어들기보다 진행 과정의 일부로 받아들여지면, 서로 다른 방향으로 오래 달릴 가능성을 줄일 수 있어요.'],
      ['목표만 듣고 흩어지기보다 순서와 일정이 보일 때 편한 둘이에요. 누가 무엇을 언제까지 할지 펼쳐놓는 시간이 불필요한 준비처럼 느껴지지 않아, 같은 지도를 보고 출발하기 좋을 수 있어요.','먼 일까지 확정하기보다 지금 할 한 걸음부터 고르는 쪽이에요. 새 조건이 나오면 처음 계획을 지키는 데 매달리기보다 다음 행동을 바꾸는 대화가 비교적 자연스러울 수 있어요.'],
      ['어느 정도 다듬은 뒤 보여주고 싶은 쪽이라, 아직 말끔하지 않은 안을 설명해야 하는 부담을 서로 이해할 여지가 있어요. 첫 공개에서는 각자가 혼자 고민한 흔적을 함께 살펴보는 장면이 어울려요.','거친 초안을 중간에 내놓고 함께 고치는 쪽이에요. 지워질 선과 아직 빈칸인 문장을 완성품으로 오해하지 않으면, 피드백이 검수보다 작업 자체에 가까워질 수 있어요.'],
      ['되돌릴 수 있는 변경이어도 필요한 조건부터 확인하는 쪽이에요. “잠깐, 영향받는 데 없을까요?”가 추진을 막는 말보다 함께 빠진 곳을 찾는 말로 통할 수 있어요.','작게 시험하고 나온 반응을 보며 고르는 쪽이에요. 긴 찬반 토론보다 제한된 범위에서 직접 본 결과가 생겼을 때 대화가 빨라질 수 있어요.'],
      ['의견이 많아지면 주제를 묶거나 빠진 조건을 찾는 역할에 끌리는 둘이에요. 말이 여기저기로 뻗을 때 논점과 빈칸을 다시 보이게 하는 쪽에서 손이 함께 움직일 수 있어요.','이미 나온 안을 정리하기보다 다른 사례와 새로운 가능성을 보태는 역할에 끌리는 둘이에요. 한 가지 답으로 굳기 전에 선택지를 더 펼쳐놓는 순간에 서로의 생각을 자극할 수 있어요.'],
      ['새로운 첫 장보다 있는 안을 채우고 다듬는 구간을 선호해요. 다른 사람은 다 됐다고 지나갈 때 남은 예외와 디테일을 다시 보는 쪽에서 관심사가 겹칠 수 있어요.','아직 없는 첫 안을 만들거나 낯선 방식을 탐색하는 구간을 선호해요. 시작할 사람이 없어 비어 있던 자리에 각자의 작은 시도가 먼저 올라올 수 있어요.']
    ];
    const blind=[
      ['같이 읽는 것이 편한 만큼 자료를 더 모으는 일 자체가 진척처럼 느껴질 여지도 있어요.','시작이 빠른 것과 같은 문제를 이해한 것은 별개라, 서로 다른 문제의 예시를 만들고 있을 여지는 남아요.'],
      ['잘 쓴 메시지 두 개가 오가도 같은 단어를 다르게 이해한 채 지나갈 수는 있어요.','대화가 잘 풀렸다는 느낌과 무엇을 결정했는지가 같지는 않아, 각자 다른 결론을 들고 나올 여지는 있어요.'],
      ['중간의 작은 변화를 말하지 않아도 된다고 서로 짐작하면, 다음 점검에서야 달라진 전제를 발견할 수 있어요.','서로 물어보기 쉬운 만큼 집중이 자주 끊기는 피로를 둘 다 눈치채지 못할 여지도 있어요.'],
      ['일정표가 단단해도 아직 모르는 조건은 남아 있어, 계획을 채운 것만으로 불확실성이 사라지지는 않아요.','다음 한 걸음은 빨리 정해져도 멀리 있는 의존성과 마감은 한동안 빈칸으로 남을 수 있어요.'],
      ['서로 배려하며 기다리다 보면 방향이 다른 걸 첫 공개 뒤에 알게 될 수도 있어요.','의견이 오가기 쉬운 만큼 “지금도 바꿔도 되는 안인지”의 경계는 흐려질 수 있어요.'],
      ['확인할 항목이 서로 늘어나면, 작은 변경도 준비가 긴 일이 될 수 있어요.','둘 다 작다고 생각한 실험이라도 그 영향까지 작다는 뜻은 아니에요.'],
      ['정리본은 선명해져도 아직 나오지 않은 다른 선택지를 만드는 일은 뒤로 밀릴 수 있어요.','선택지는 늘어도 무엇을 버리고 하나를 고를지는 늦게 남을 수 있어요.'],
      ['다듬을 대상이 없을 때 첫 안을 누가 열지 잠시 눈치를 볼 수 있어요.','첫 안을 여는 재미 뒤에 남는 예외 처리와 마지막 손질은 서로 상대가 할 거라 생각할 여지가 있어요.']
    ];
    const scenes=[
      '한쪽이 배경을 읽는 동안 다른 쪽에는 작은 예시를 돌리는 것이 문제를 이해하는 방법일 수 있어요. 같은 “착수 중”이라도 먼저 눈에 보이는 산출물이 달라지는 장면이에요.',
      '한쪽은 이야기하며 생각을 완성하고, 다른 쪽은 읽거나 적어본 뒤 말을 보태고 싶을 수 있어요. 대화 중 조용한 시간이 곧 의견이 없다는 뜻은 아니고, 먼저 말을 꺼냈다고 결론까지 정했다는 뜻도 아닐 수 있어요.',
      '한쪽의 “바로 물어보면 금방인데”가 다른 쪽에는 집중을 끊는 알림이 될 수 있어요. 반대로 질문을 모아두는 시간은 답을 기다리는 쪽에 길게 느껴질 수 있어요.',
      '한쪽이 전체 순서가 보여야 출발하기 편할 때, 다른 쪽은 아직 모르는 일을 미리 채우는 데 답답함을 느낄 수 있어요. 서로 계획이 있고 없는 차이보다, 지금 확정하고 싶은 범위의 차이에 가까워요.',
      '한쪽은 의견을 받으려고 꺼낸 초안인데 다른 쪽에는 아직 검토하기 어려운 상태일 수 있어요. 반대로 충분히 정리한 안을 건넸을 때는 상대가 “방향부터 같이 생각하고 싶었는데”라고 느낄 여지가 있어요.',
      '한쪽의 “조건부터 보자”가 다른 쪽에는 시험을 미루는 일처럼, “작게 해보자”는 제안이 반대쪽에는 확인을 건너뛰는 일처럼 들릴 수 있어요. 두 사람이 우선 확인하고 싶은 재료가 다른 장면이에요.',
      '한쪽이 나온 의견을 묶기 시작할 때 다른 쪽은 아직 없던 대안을 더 보태고 싶을 수 있어요. 논의를 닫으려는 순간과 조금 더 열고 싶은 순간이 엇갈릴 수 있어요.',
      '한쪽은 지금 있는 안의 빈칸을 채우고 싶고, 다른 쪽은 아직 없는 첫 안을 여는 구간에 끌릴 수 있어요. 같은 일을 맡아도 먼저 손대고 싶은 부분이 달라 보이는 장면이에요.'
    ];
    const situational=[
      '일의 낯선 정도에 따라 자료를 먼저 볼 때와 작게 손대볼 때가 섞여 있어요. 상대가 늘 같은 출발 방식을 고를 거라 예상하면 이번에는 첫 행동이 다르게 보일 수 있어요.',
      '글과 대화 중 한 가지 방식에 고정되지 않은 응답이 포함돼 있어요. 이번 이야기에 미리 읽을 시간이 필요한지, 말하면서 풀고 싶은지에 따라 대화의 출발이 달라질 수 있어요.',
      '확인할 일을 모을 때와 바로 나눌 때가 섞여 있어요. 평소에 자주 이야기했다고 오늘의 침묵을 이상하게 여기거나, 한 번 바로 답했다고 늘 즉답을 기대하면 서로의 속도를 잘못 읽을 수 있어요.',
      '얼마나 멀리 계획할지에 상황별 선택이 포함돼 있어요. 같은 사람도 낯선 일에서는 전체 순서를, 익숙한 일에서는 다음 한 단계만 보고 싶을 수 있어요. 늘 촘촘하거나 늘 유연한 역할로 고정할 수는 없어요.',
      '초안을 일찍 보여줄 때와 조금 다듬고 보여줄 때가 섞여 있어요. 지난번에 쉽게 공유한 동료도 이번에는 혼자 정리할 시간이 필요할 수 있어, 첫 공개 시점을 한 번의 인상으로 예상하기는 어려워요.',
      '조건을 확인할 때와 직접 시험할 때가 섞여 있어요. 지난번 도입에 적극적이었다고 이번 변경도 같은 속도로 받아들이리라 기대하면, 서로 조심스러워진 이유를 놓칠 수 있어요.',
      '정리와 새로운 관점 중 어떤 일을 보태고 싶은지 상황별 선택이 포함돼 있어요. 지난 회의에서 정리하던 사람이 이번에는 대안을 더 꺼낼 수 있어, 늘 같은 역할을 맡을 거라는 기대와 달라질 수 있어요.',
      '있는 안을 다듬을 때와 새 초안을 열 때가 섞여 있어요. 먼저 손댄 작업만으로 그 사람이 모든 과제에서 같은 구간을 맡고 싶어 한다고 정하기는 어려워요.'
    ];
    const sceneFor=r=>r.a.direction==='mixed'||r.b.direction==='mixed'?situational[r.i]:scenes[r.i];
    const chosen=[...same.filter(r=>r.i<6&&r.i!==focus),...same.filter(r=>r.i<6&&r.i===focus),...same.filter(r=>r.i>=6&&r.i!==focus),...same.filter(r=>r.i>=6&&r.i===focus)].slice(0,2);
    const common=chosen.length?chosen.map(r=>{const side=r.a.direction==='left'?0:1;return `${fact(r)} ${gains[r.i][side]} ${blind[r.i][side]}`;}):['두 사람 모두 같은 방향으로 뚜렷하게 기운 관점은 없어요. 평균이 가까운 항목이 있어도 상황마다 고른 행동이 섞였을 수 있어, 두 사람을 한 가지 고정된 작업 방식으로 묶기는 어려워요.'];
    const diff=[...rows].sort((x,y)=>y.gap-x.gap||x.i-y.i)[0];
    let contrast;
    if(diff.gap<1e-9)contrast=['여덟 관점의 평균이 모두 같아요. 이번 응답에서는 크게 갈리는 관점을 골라낼 수 없어 억지로 반대 역할을 만들지 않았어요. 다만 평균이 같아도 세 상황에서 각각 고른 답이나 그 이유는 다를 수 있어요.'];
    else if(diff.gap<1)contrast=[`${fact(diff)} 가장 간격이 큰 관점도 1점 미만이라 두 사람을 정반대로 설명할 정도의 차이는 아니에요. 닮은 방식 안에서도 지금 얼마나 준비하고, 언제 상대를 끼워 넣을지가 조금씩 다를 여지는 있어요.`];
    else if(diff.a.direction!=='mixed'&&diff.a.direction===diff.b.direction)contrast=[`${fact(diff)} 같은 방향 안에서도 기울기의 크기는 달라요. ${blind[diff.i][diff.a.direction==='left'?0:1]} 상대도 같은 쪽을 골랐다고 해서 그 방식을 원하는 정도까지 같다고 볼 수는 없어요.`];
    else contrast=[`${fact(diff)} ${diff.a.direction==='mixed'||diff.b.direction==='mixed'?'상황별 선택이 포함돼 있으니 매번 반대 행동을 한다는 뜻은 아니에요. ':diff.a.direction===diff.b.direction?'같은 쪽으로 읽히지만 그 기울기의 크기는 달라요. ':''}${sceneFor(diff)}`];
    // A second substantial rhythm gap should not disappear behind a role preference.
    const second=rows.filter(r=>r.i!==diff.i&&r.i<6&&r.gap>=1).sort((x,y)=>y.gap-x.gap||x.i-y.i)[0];
    if(second)contrast.push(`${fact(second)} ${second.a.direction!=='mixed'&&second.a.direction===second.b.direction?'같은 방향 안에서 선호의 정도가 달라요. '+blind[second.i][second.a.direction==='left'?0:1]:sceneFor(second)}`);
    const role=rows[6],phase=rows[7],mixed=r=>r.a.direction==='mixed'||r.b.direction==='mixed';
    const roles=mixed(role)?'논의에서 맡고 싶은 역할에는 상황별 선택이 포함돼 있어요. 한 사람을 정리 담당, 다른 사람을 아이디어 담당으로 고정하기보다 이번 아이템에서 어느 역할이 먼저 필요한지에 따라 움직일 여지가 있는 조합이에요.':role.a.direction!==role.b.direction?`${person.name}님은 ${role.a.label}, ${other.name}님은 ${role.b.label} 쪽에 끌렸어요. 퀵기획에서는 선택지를 넓히는 장면과 사용자·사업자 가치의 빈칸을 찾아 묶는 장면에 각자 관심을 보탤 수 있겠어요. 이 선호를 곧바로 실력 차이나 고정 담당으로 읽지는 않아요.`:role.a.direction==='left'?'둘 다 구조와 맥락을 정리하는 역할에 끌려요. 퀵기획에서 사용자 문제와 사업자 가치가 빠진 곳을 함께 살펴보는 쪽은 관심사가 맞을 수 있어요. 대신 후보를 너무 일찍 한 안으로 묶으면 아직 해보지 않은 접근은 덜 펼쳐질 수 있어요.':'둘 다 가능성과 아이디어를 넓히는 역할에 끌려요. 퀵기획 초반에는 “그럼 이런 것도 가능하지 않을까”가 이어질 수 있어요. 아이템이 많아지는 속도에 비해 누구의 어떤 문제를 해결할지 한 줄로 좁히는 순간은 늦게 올 수도 있어요.';
    const phases=mixed(phase)?'작업 단계 선호에는 상황별 선택도 있어, 처음부터 끝까지 누가 어디를 맡을지 이 결과만으로 정할 수는 없어요.':phase.a.direction!==phase.b.direction?`${person.name}님은 ‘${phase.a.label}’, ${other.name}님은 ‘${phase.b.label}’ 구간을 선호해요. 첫 안을 여는 일과 나온 안의 빠진 부분을 채우는 일에 서로 다르게 끌릴 수 있어요. 둘이 필요한 구간이 달라질 여지는 있지만, 저절로 역할 분담이 완성된다는 뜻은 아니에요.`:phase.a.direction==='right'?'작업 단계는 둘 다 첫 시도와 출발 쪽이에요. 첫 콘셉트 두 개가 나오는 건 반가운 장면이지만, 발표 시간이 가까워졌을 때 하나를 남기고 근거를 채우는 구간까지 같은 속도로 즐겁지는 않을 수 있어요.':'작업 단계는 둘 다 마무리와 완성 쪽이에요. 후보가 정해지고 나면 빠진 근거를 채우는 일에 관심이 겹칠 수 있지만, 첫 아이템을 고르는 단계에서는 아직 없는 초안을 기다리는 시간이 생길 수도 있어요.';
    return [{heading:chosen.length?'함께하면 호흡이 맞을 대목':'하나의 닮은꼴로 묶기 어려운 둘',paragraphs:common},{heading:diff.gap>=1?'같은 일을 해도 기대가 갈릴 순간':'닮았다고 생략하기 쉬운 부분',paragraphs:contrast},{heading:'이번 퀵기획에서 두 사람이 한 팀이 되면',paragraphs:[roles,phases]}];
  }
  function friendlyPair(person,other,W,A,profile){
    const fit=W.workshopFit(person,other),aa=profile.analyze(person,W,A),bb=profile.analyze(other,W,A);
    const axis=fit.complementaryAxes.find(i=>i>=6)??fit.complementaryAxes[0];
    if(axis===undefined)return {title:'아직 못다 한 조합 찾기',paragraphs:['설문만으로 두 사람에게 반대 역할을 붙이기는 어려웠어요. 같이 해보고 싶은 일을 하나씩 꺼내보는 데서 시작할 짝꿍이에요.'],proof:null,reading:[{heading:'이 짝꿍은 이렇게 봐주세요',paragraphs:['전원이 한 번씩 짝을 이루는 조건에서 함께 편성됐어요. 둘이 완벽히 보완된다고 꾸며 말하지는 않을게요.']}],scene:null};
    const labels={0:['자료나 설명으로 먼저 이해하기','예시를 그리거나 직접 해보기'],3:['전체 순서와 일정을 먼저 잡기','다음 할 일부터 정하며 조정하기'],5:['필요한 조건부터 확인하기','작게 써보고 결과로 판단하기'],6:['의견을 묶고 빠진 조건 찾기','다른 사례와 새 아이디어 보태기'],7:['빠진 부분을 채우고 다듬기','새로운 시도나 첫 초안 만들기']};
    const side=d=>d.direction==='left'?0:1,left=side(aa[axis])===0?person:other,right=left===person?other:person;
    const l=left.name,r=right.name,questions=W.questions.filter(q=>q.dim===axis);
    const proof={topic:W.dimensions[axis].name,questions:questions.map(q=>({number:q.surveyNumber,text:q.text})),numbers:questions.map(q=>q.surveyNumber),people:[person,other].map((p,i)=>{const s=side(i?bb[axis]:aa[axis]);return {name:p.name,label:labels[axis][s],count:questions.filter(q=>s===0?p.answers[q.id]<=2:p.answers[q.id]>=3).length,total:questions.length};})};
    const weak=proof.people.filter(p=>p.count<p.total).map(p=>p.name);
    proof.opposingCount=questions.filter(q=>(person.answers[q.id]<=2)!==(other.answers[q.id]<=2)).length;
    proof.note=(weak.length?`${weak.join('·')}님은 다른 쪽도 골랐어요. “항상 네가 이거 해”라는 뜻은 아니에요.`:'두 사람 모두 각자 선호한 쪽을 세 번 모두 골랐어요.')+` 같은 세 상황 중 ${proof.opposingCount}개에서 서로 다른 쪽을 골랐어요.`;
    const copies={
      0:{title:'검색창 켠 사람 × 예시부터 꺼내는 사람',intro:`${l}님이 “전에 비슷한 거 없었나요?”를 찾는 동안, ${r}님은 벌써 작은 예시를 그리고 있을 그림이에요. 한 테이블에 참고 자료와 첫 안이 같이 올라오는 조합. 둘 다 검색하다가 점심시간 되는 사태는 좀 피할 수 있겠죠.`,body:`자료를 먼저 이해하고 싶은 ${l}님과, 눈에 보이는 예시로 생각을 풀고 싶은 ${r}님을 붙였어요. 한 사람이 가져온 사례가 다른 사람의 안을 구체적으로 만들고, 만든 안이 다시 “이건 자료로 확인됐나요?”를 묻게 되는 식이에요.`,scene:[{name:l,text:'이거 비슷한 사례 찾았어요. 근데 조건 하나가 달라요.'},{name:r,text:'그럼 제가 그 조건으로 예시 바꿔볼게요. 보면서 얘기해요.'}],watch:'자료를 더 보고 싶은 사람에게 “일단 해봐요”만 반복하면 답답할 수 있어요. 반대로 예시 하나 그린 걸 최종 결정처럼 받아들이면 만든 사람도 억울하고요. 아직 같이 보는 재료라는 말 한마디가 필요한 둘이에요.'},
      3:{title:'계획표와 지우개의 동맹',intro:`${l}님은 출발 전에 지도를 펼치고, ${r}님은 길이 막히면 다른 길부터 찾고 싶어 했어요. 한 명은 “일단 가죠”, 한 명은 “어디로요?” 하고 멈추기 쉬운 자리. 둘이 붙으면 목적지와 다음 한 걸음을 같이 챙겨볼 수 있겠어요.`,body:`${l}님은 전체 순서와 일정을 잡는 쪽을, ${r}님은 다음 할 일부터 정하며 조정하는 쪽을 더 골랐어요. 퀵기획에서는 꼭 답할 질문을 펼쳐놓는 일과, 지금 확인할 질문 하나부터 손대는 일을 이어본 거예요.`,scene:[{name:l,text:'발표 전에 이것 세 개는 답이 있어야 해요.'},{name:r,text:'좋아요. 그중 하나는 지금 작게 확인해볼게요.'}],watch:'계획을 고친다고 계획을 무시하는 건 아니고, 계획을 세운다고 모든 걸 고정하려는 것도 아니에요. 서로의 지우개를 뺏기 시작하면 이 동맹은 조금 피곤해질 수 있어요.'},
      5:{title:'“잠깐 확인”과 “한번 해봄” 사이',intro:`${l}님은 빠뜨린 조건이 없는지 보고, ${r}님은 작은 범위에서 직접 써보고 싶어 했어요. 한 명은 체크리스트, 한 명은 시험 결과를 들고 만나는 그림. 걱정만 한 바가지도, 근거 없는 자신감도 한 테이블에서 좀 걸러볼 수 있겠어요.`,body:`확인하고 싶은 것과 직접 해보고 싶은 것이 달라서 붙였어요. 퀵기획에서는 ${l}님이 지켜야 할 조건을 짚고 ${r}님이 그 조건 안에서 시험할 방법을 꺼내보는 식이에요. “좋아 보여요” 다음에 할 이야기가 하나 더 생기는 조합이죠.`,scene:[{name:l,text:'이 조건은 지켜야 해요. 이것만 먼저 볼게요.'},{name:r,text:'그럼 그 안에서 작게 한번 써볼게요. 결과 가져올게요.'}],watch:'신중한 쪽을 브레이크, 시도하는 쪽을 폭주 기관차로 정해버리면 서로 억울해요. 하고 싶은 역할이 다른 거지, 한 사람은 계속 말리고 한 사람은 계속 밀어붙이라는 배정은 아니에요.'},
      6:{title:'아이디어 무한리필 × 핵심만 포장',intro:`${r}님이 “그럼 이것도?”를 꺼내면, ${l}님은 “좋아요, 그래서 누구한테 좋은 거죠?”를 붙여볼 수 있어요. 메뉴는 늘어나는데 주문은 못 하는 회의, 둘이서는 마지막에 한 접시쯤 고를 수 있지 않을까요.`,body:`${r}님은 다른 사례나 새 아이디어를 보태는 쪽을, ${l}님은 나온 의견을 묶고 빠진 조건을 찾는 쪽을 더 골랐어요. 안을 넓히는 일과, 사용자·사업자에게 좋은 점을 붙여 발표할 한 줄로 만드는 일을 이어봤어요.`,scene:[{name:r,text:'그럼 이것도 할 수 있지 않을까요? 하나만 더요.'},{name:l,text:'좋아요. 지금 나온 걸 누구의 문제인지부터 묶어볼게요.'}],watch:'“하나만 더!”와 “이제 하나 고르죠”가 부딪힐 수는 있어요. 상대가 산으로 가거나 찬물을 끼얹는 게 아니라, 지금 더 펼치고 싶은지 정리하고 싶은지가 다른 순간일 수 있죠.'},
      7:{title:'초안은 너, 빈칸은 나',intro:`공유 문서가 비어 있으면 ${r}님 쪽에서 첫 안이 나올 법해요. 그걸 본 ${l}님은 “잠깐, 이건 누가 쓰는 거죠?” 같은 빈칸을 채우고 싶어 했고요. 한 명이 없던 첫 안을 꺼내면, 다른 한 명이 “이대로 내도 되나?”를 같이 보는 그림이에요.`,body:`${r}님은 새로운 시도나 첫 초안을 만드는 일, ${l}님은 이미 있는 안을 채우고 다듬는 일을 더 골랐어요. 그래서 둘에게 같은 일을 반씩 쪼개기보다, 첫 안을 꺼내는 일에서 근거와 빠진 조건을 채우는 일로 손길이 이어지게 붙였어요.`,scene:[{name:r,text:'일단 첫 안 썼어요. 빈칸은 아직 많아요.'},{name:l,text:'좋아요. 이제 빈칸에 질문부터 붙여보죠.'}],watch:'초안을 보여줬는데 빨간펜이 바로 나오면 “벌써 별로라는 건가?” 싶을 수 있어요. 반대로 열심히 채웠는데 새 안이 또 나오면 잠깐 모니터를 끄고 싶어질 수도 있고요. 지금은 펼칠 때인지, 한 안을 마무리할 때인지만 서로 놓치지 않으면 좋겠어요.'}
    };
    const copy=copies[axis];
    if(axis===7){
      if(right.answers[W.questions.find(q=>q.surveyNumber===17).id]>=3){copy.title='시동 거는 손 × 착륙시키는 손';copy.intro=`${r}님은 낯선 방법도 직접 열어보고 싶어 했고, ${l}님은 나온 안을 끝까지 다듬는 쪽을 골랐어요. “한번 만들어볼게요” 다음에 “그럼 이 부분은 제가 채워볼게요”가 붙을 수 있는 둘. 출발만 하거나 계속 활주로에 서 있는 일을 같이 줄여보는 그림이에요.`;}
      else if(left.answers[W.questions.find(q=>q.surveyNumber===26).id]===2){copy.title='초안 제조기와 마지막 저장 담당';copy.intro=`${r}님은 아직 없는 첫 안을 만드는 쪽, ${l}님은 거의 된 안을 다시 보고 다듬는 쪽에 손을 들었어요. “일단 만들었어요”와 “오, 여기 조금만 더”가 이어지는 조합. 파일명에 ‘최종’이 붙을 때까지 같이 손댈 거리가 남는 둘이에요.`;}
      else if((right===person?aa:bb)[4].direction==='left'){copy.title='조용히 만든 첫 안에 붙는 마지막 한 끗';copy.intro=`${r}님은 새 시도나 첫 초안을 만드는 일을 골랐지만, 공유는 어느 정도 만든 뒤 하고 싶은 쪽이었어요. ${l}님은 그 안에서 빠진 부분을 채우는 쪽이고요. 시끄럽게 아이디어를 던져야만 시작 담당은 아니죠. 첫 안이 도착하면 그다음 손길을 보태볼 둘이에요.`;}
    }
    const cautionIds=W.questions.filter(q=>[1,2,4].includes(q.dim)).map(q=>({q,gap:Math.abs(person.answers[q.id]-other.answers[q.id])})).sort((x,y)=>y.gap-x.gap||x.q.id-y.q.id);
    const warning=cautionIds[0]?.gap>=2?`말을 나누고 진행을 맞추는 아홉 상황 중 ${fit.criticalCount}개에서는 고른 답이 두 칸 이상 달랐어요. ${cautionIds[0].q.dim===4?'특히 초안을 언제 보여줄지는 각자 떠올린 시점이 다를 수 있어요. 한쪽은 방향만 물었는데 다른 쪽은 완성본 검사 중이면, 둘 다 열심히 하고도 묘하게 서운할 수 있겠죠.':cautionIds[0].q.dim===2?'특히 질문을 언제 모아서 주고받을지에는 생각이 다를 수 있어요. “이것만 잠깐”이 한쪽에는 빠른 해결, 다른 쪽에는 알림 열 번째일 수도 있으니까요.':'특히 글로 정리할지, 말로 풀지에는 생각이 다를 수 있어요. 조용하다고 의견이 없는 것도 아니고, 말을 꺼냈다고 이미 답을 정한 것도 아닐 수 있어요.'}`:copy.watch;
    proof.communicationNote=warning===copy.watch?'대화·공유·피드백의 아홉 상황에서 보기 두 칸 이상 벌어진 선택은 없었어요.':warning;
    const sharedCore=[1,2,4].find(i=>aa[i].direction!=='mixed'&&aa[i].direction===bb[i].direction);
    const common=sharedCore===1?(aa[1].direction==='right'?'다행히 두 사람 모두 말을 주고받으며 생각을 푸는 쪽이에요. 첫 안과 질문을 한 테이블에 올려놓고 얘기할 출발점은 있네요.':'두 사람 모두 생각을 먼저 글로 정리하는 쪽이에요. 말로 재촉하기보다 읽을 거리를 주고받으며 이어갈 수도 있겠네요.'):sharedCore===2?(aa[2].direction==='right'?'두 사람 모두 진행 중에 짧게 자주 맞추는 쪽이에요. 한 번에 완벽한 안을 기다리기보다, 작은 안과 질문이 오갈 자리는 있겠네요.':'두 사람 모두 질문을 모아 한 번에 맞추는 쪽이에요. 알림을 계속 띄우기보다 함께 볼 재료를 모아서 만나는 장면이 어울려요.'):sharedCore===4?(aa[4].direction==='right'?'두 사람 모두 초안부터 의견을 받고 싶은 쪽이에요. 빈칸 있는 안이 나와도 놀라기보다 같이 볼 재료가 생겼다고 시작할 수 있겠네요.':'두 사람 모두 어느 정도 만든 뒤 의견을 받고 싶은 쪽이에요. 첫 공개가 조금 늦어도, 아직 혼자 다듬는 중일 수 있다는 공통점은 있네요.'):'서로 맡고 싶은 일이 다르다는 건 분담의 출발점이에요. 같이 해보면서 역할을 바꿔도 괜찮고요.';
    return {title:copy.title,paragraphs:[copy.intro],proof,reading:[{heading:'둘을 붙인 이유는요',paragraphs:[copy.body]},{heading:'이럴 땐 잠깐 삐걱',paragraphs:[copy.watch,common]}],scene:{label:'답변으로 상상한 장면 · 실제 발언 아님',title:'같은 테이블에 앉으면',lines:copy.scene}};
  }
  function mate(person,other,W,A,profile,options={}){
    const story=mateBase(person,other,W,A,profile,options),copy=Flair.pair(person,other,W,A,profile,options.mode);
    story.title=copy.title;
    story.character=copy;
    story.kind='mate';
    story.reading=options.mode==='telepathy'?[]:mateReading(person,other,W,A,profile,copy.focus);
    story.illustration=copy.illustration;
    story.acknowledgement=copy.acknowledgement;
    story.scene=copy.scene;
    story.typeId=copy.typeId;
    story.variantId=copy.variantId;story.comparisonId=copy.comparisonId;
    story.basis=W.questions.filter(q=>q.dim===copy.focus).sort((a,b)=>Math.abs(person.answers[b.id]-other.answers[b.id])-Math.abs(person.answers[a.id]-other.answers[a.id])||a.id-b.id).slice(0,1).flatMap(q=>[person,other].map(p=>{const actual=W.questionFor(q,p.role);return {name:p.name,number:q.surveyNumber,text:A.optionsFor(actual).find(o=>o.id===p.answers[q.id]).text};}));
    if(options.mode==='paired'){
      story.paragraphs=[person.name+'님과 '+other.name+'님은 서로 다른 일을 보태고 싶어 한 선택을 보고 이어본 1:1 짝꿍이에요. 전원이 한 번씩 짝을 이루도록 함께 골랐어요.'];
      story.method='만들기와 다듬기, 아이디어 내기와 정리하기처럼 서로 다른 일을 보태고 싶어 한 조합을 먼저 골랐어요. 다음으로 자료를 먼저 이해하기와 예시를 만들어보기 같은 차이도 봤어요. 이 안에서 소통·공유·피드백 아홉 상황에서 실제 보기 선택의 차이가 적은 편성을 골랐고, 동률이면 진행 호흡과 31번 선호를 봤어요. 상황에 따라 골랐던 사람에게 반대 역할을 임의로 붙이지 않았어요. 잘하는 일을 검사한 게 아니라 맡고 싶다고 고른 일을 연결한 결과예요.';
    }
    story.analysisNotes=story.paragraphs;
    story.paragraphs=copy.paragraphs;
    if(options.mode==='paired')Object.assign(story,friendlyPair(person,other,W,A,profile));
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
      const proof=story.proof?`<section class="mate-proof"><h3>설문에서 찾은 단서</h3><p class="micro">${story.proof.numbers.map(esc).join('·')}번 · 관련 질문 세 개</p><ul>${story.proof.people.map(p=>`<li><strong>${esc(p.name)}</strong><span>${esc(p.label)}</span><b>${p.total}개 중 ${p.count}개</b></li>`).join('')}</ul><p>${esc(story.proof.note)}</p><details class="proof-questions"><summary>어떤 질문이었나요? · 대화 방식도 같이 보기</summary><p class="micro">${esc(story.proof.communicationNote)}</p><ul>${story.proof.questions.map(q=>`<li>${q.number}번 · ${esc(q.text)}</li>`).join('')}</ul></details></section>`:'';
      const reading=story.reading?.length?`<div class="mate-long-reading">${story.reading.map(section=>`<article><h3>${esc(section.heading)}</h3>${section.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</article>`).join('')}</div>`:'';
      const dialogue=story.scene?`<section class="work-preview"><p class="story-label">${esc(story.scene.label||'응답으로 그려본 협업 예고편 · 가상 대화')}</p><h3>${esc(story.scene.title)}</h3><div class="preview-dialogue">${story.scene.lines.map(line=>`<div><b>${esc(line.name)}</b><p>${esc(line.text)}</p></div>`).join('')}</div></section>`:'';
      return `<section class="result-story character-story mate-story" aria-label="${esc(label)}"><p class="story-label">${esc(label)}</p>${cover}<div class="story-paragraphs mate-reading"><p>${esc(story.paragraphs[0])}</p></div>${story.proof?dialogue+reading+proof:reading+dialogue}<details class="mate-evidence"><summary>내 답변과 해설 근거 보기</summary>${basis}${story.paragraphs.slice(1).map(p=>`<p class="micro">${esc(p)}</p>`).join('')}<div class="story-chapters">${story.sections.filter(section=>section.evidence?.length||section.table).map(section=>chapter({...section,prompt:null})).join('')}</div>${story.analysisNotes?`<div class="result-calculation">${story.analysisNotes.map(note=>`<p>${esc(note)}</p>`).join('')}</div>`:''}<p class="story-method">${esc(story.method||'')}</p></details></section>`;
    }
    return `<section class="result-story ${character?'character-story':''}" aria-label="${esc(label)}"><p class="story-label">${esc(label)}</p>${character?`<div class="character-cover ${story.illustration?'with-editorial-art':'copy-cover'}">${story.illustration?artHtml(story.illustration,esc):''}<div class="character-heading"><div class="character-tags">${[...new Set(character.tags)].map(tag=>`<span>${esc(tag)}</span>`).join('')}</div><h2>${esc(story.title)}</h2><p class="character-quote">“${esc(character.quote)}”</p></div></div>`:`<h2>${esc(story.title)}</h2>`}<div class="story-paragraphs">${(story.intro||story.paragraphs).map(p=>`<p>${esc(p)}</p>`).join('')}</div>${story.acknowledgement?`<aside class="result-care"><span>이 선택 뒤에는</span><p>${esc(story.acknowledgement)}</p></aside>`:''}${story.basis?`<section class="result-basis"><p>이 장면이 나온 실제 선택</p>${story.basis.map(answer=>`<blockquote><b>${esc(answer.name)} · ${answer.number}번</b><span>“${esc(answer.text)}”</span></blockquote>`).join('')}</section>`:''}${story.scene?`<section class="work-preview"><p class="story-label">${esc(story.scene.label||'응답으로 그려본 협업 예고편 · 가상 대화')}</p><h3>${esc(story.scene.title)}</h3><div class="preview-dialogue">${story.scene.lines.map(line=>`<div><b>${esc(line.name)}</b><p>${esc(line.text)}</p></div>`).join('')}</div></section>`:''}${story.sections?`<div class="story-chapters">${story.sections.map(chapter).join('')}</div>`:''}${story.analysisNotes?`<details class="result-calculation"><summary>선정 이유와 응답 수치 더 보기</summary>${story.analysisNotes.map(note=>`<p>${esc(note)}</p>`).join('')}</details>`:''}${story.method?`<p class="story-method">${esc(story.method)}</p>`:''}</section>`;
  }
  const api={personal,mate,teaser,team,teamType,html};root.ResultStories=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
