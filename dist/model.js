/* Workshop conversation aid. Scores are transparent heuristics, not validated assessments. */
(function (root) {
  const dimensions = [
    {name:'시작하는 방식',left:'생각을 모은 뒤',right:'일단 작게 해보기',kind:'rhythm'},
    {name:'의견을 나누는 방식',left:'글로 정리해서',right:'대화로 풀면서',kind:'rhythm'},
    {name:'함께 맞추는 주기',left:'모아서 깊게',right:'짧게 자주',kind:'rhythm'},
    {name:'계획을 다루는 방식',left:'순서가 선명하게',right:'상황에 유연하게',kind:'rhythm'},
    {name:'피드백을 받는 순간',left:'어느 정도 다듬은 뒤',right:'거친 초안부터',kind:'rhythm'},
    {name:'변화·도입 태도',left:'사전 검증·안정 중시',right:'소규모 시범·빠른 적용',kind:'rhythm'},
    {name:'자연스럽게 맡는 역할',left:'구조와 맥락 정리',right:'가능성과 아이디어 확장',kind:'role'},
    {name:'힘이 나는 구간',left:'마무리와 완성',right:'첫 시도와 출발',kind:'role'}
  ];
  dimensions.forEach((d,i)=>d.key=['startStyle','communication','syncCycle','planning','feedbackTiming','changeAttitude','meetingRole','workPhase'][i]);
  // Three concrete prompts per dimension. Original action rows remain stable.
  const values = [{"id": "company", "text": "카카오를 위해 행동합니다."}, {"id": "user", "text": "사용자의 문제를 해결합니다."}, {"id": "goal", "text": "높은 목표를 추구합니다."}, {"id": "beyond", "text": "경험으로 한계짓지 않습니다."}, {"id": "ownership", "text": "이름에 기대어 일하지 않습니다."}, {"id": "honest", "text": "솔직하고 소신있게 말합니다."}, {"id": "cross", "text": "경계를 넘나들며 협업합니다."}, {"id": "commit", "text": "결정을 존중하고 헌신합니다."}];
  const scenarios=root.WorkmateScenarios||(typeof module!=='undefined'?require('./survey-data.js'):null);
  const metadata=[{"id": 0, "dim": 0, "value": "user", "surveyNumber": 1}, {"id": 1, "dim": 1, "value": "honest", "surveyNumber": 2}, {"id": 2, "dim": 2, "value": "cross", "surveyNumber": 3}, {"id": 3, "dim": 3, "value": "commit", "surveyNumber": 4}, {"id": 4, "dim": 4, "value": "beyond", "surveyNumber": 5}, {"id": 5, "dim": 5, "value": "user", "surveyNumber": 6}, {"id": 6, "dim": 6, "value": "cross", "surveyNumber": 7}, {"id": 7, "dim": 7, "value": "goal", "surveyNumber": 8}, {"id": 8, "dim": 0, "value": "ownership", "surveyNumber": 10}, {"id": 9, "dim": 1, "value": "cross", "surveyNumber": 11}, {"id": 10, "dim": 2, "value": "goal", "surveyNumber": 12}, {"id": 11, "dim": 3, "value": "ownership", "surveyNumber": 13}, {"id": 12, "dim": 4, "value": "cross", "surveyNumber": 14}, {"id": 13, "dim": 5, "value": "company", "surveyNumber": 15}, {"id": 14, "dim": 6, "value": "commit", "surveyNumber": 16}, {"id": 15, "dim": 7, "value": "beyond", "surveyNumber": 17}, {"id": 16, "dim": 0, "value": "goal", "surveyNumber": 19}, {"id": 17, "dim": 1, "value": "ownership", "surveyNumber": 20}, {"id": 18, "dim": 2, "value": "cross", "surveyNumber": 21}, {"id": 19, "dim": 3, "value": "user", "surveyNumber": 22}, {"id": 20, "dim": 4, "value": "goal", "surveyNumber": 23}, {"id": 21, "dim": 5, "value": "beyond", "surveyNumber": 24}, {"id": 22, "dim": 6, "value": "beyond", "surveyNumber": 25}, {"id": 23, "dim": 7, "value": "ownership", "surveyNumber": 26}];
  const questions=metadata.map(q=>({...q,...scenarios.pm[q.id]}));
  function questionFor(q,role='pm'){return {...q,...(scenarios[role]||scenarios.pm)[q.id]};}
  const funQuestions = [
  {
    "id": 0,
    "text": "채팅탭 업무 중 나에게만 평생 하나의 능력이 생긴다면? 둘 다 가질 수는 없다.",
    "options": [
      "복잡한 내용을 누구나 이해할 한 장의 문서로 바로 정리하기",
      "말로 설명하면 머릿속 생각이 눈앞에 그림으로 바로 나타나기"
    ],
    "labels": [
      "한 장 문서 마법사",
      "생각 시각화 능력자"
    ]
  },
  {
    "id": 1,
    "text": "채팅탭에서 나에게만 다음 초능력 중 하나가 생긴다면 무엇을 고르겠나요?",
    "options": [
      "회의가 끝나면 내가 할 일이 30초 안에 끝나기",
      "다시 찾고 싶은 결정 사항이나 대화를 1초 만에 찾아내기"
    ],
    "labels": [
      "회의 뒤 액션 30초 컷",
      "결정 사항 인간 검색엔진"
    ]
  },
  {
    "id": 2,
    "text": "오늘 할 일을 모두 마쳤고 퇴근까지 자유 시간 1시간이 생겼다. 같은 선택을 한 동료와 보낼 수 있다면?",
    "options": [
      "각자 조용히 쉬거나 산책하며 혼자 충전하기",
      "희망하는 동료들과 카페에 가서 수다 떨기"
    ],
    "labels": [
      "혼자 충전 만렙",
      "카페 수다 충전 만렙"
    ]
  },
  {
    "id": 3,
    "text": "이번 팀미팅이 끝난 뒤, 동료에게 둘 중 한마디를 들을 수 있다면 무엇이 더 좋겠나요?",
    "options": [
      "“너랑 하면 복잡한 일도 풀리더라.”",
      "“너랑 하면 어려운 얘기도 편하게 하게 돼.”"
    ],
    "labels": [
      "복잡한 일을 풀어주는 해결 메이트",
      "어려운 얘기도 편하게 하는 대화 메이트"
    ]
  }
];
  const extraFun=[
    {id:4,surveyNumber:9,text:'[잠깐 쉬어가기] 월요일 아침, 출근하자마자 둘 중 더 마주치기 싫은 상황은?',options:['안 읽은 메신저 99+개인데 전부 나를 멘션함','오늘 캘린더에 목적 안 적힌 ‘잠깐 논의해요’ 회의가 4개 잡혀있음'],labels:['멘션 폭풍은 사양할게요','목적 없는 회의는 사양할게요']},
    {id:5,surveyNumber:18,text:'[잠깐 쉬어가기] 나에게 딱 하나의 ‘출퇴근 치트키’가 생긴다면?',options:['출근길 1초 만에 회사 자리로 순간이동 (단, 퇴근은 원래대로)','점심시간이 매일 2시간 (단, 낮잠 금지)'],labels:['출근 순간이동 선택','두 시간 점심 선택']}
  ];
  funQuestions[0].text='채팅탭 업무 중 나에게만 평생 하나의 초능력이 생긴다면?';
  funQuestions[1].text='채팅탭에서 나에게만 다음 초능력 중 하나가 생긴다면?';
  funQuestions[3].text='이번 워크숍이 끝난 뒤, 동료에게 둘 중 한마디를 들을 수 있다면 무엇이 더 좋겠나요?';
  funQuestions.forEach((q,i)=>q.surveyNumber=[28,29,30,44][i]);
  funQuestions.push(...extraFun);
  const socialQuestions=[
    {id:'island',surveyNumber:27,text:'[잠깐 쉬어가기] 만약 채팅탭 팀원들과 무인도에 떨어졌다! 내가 가장 먼저 맡을 역할은?',options:['불 피우고 집 짓는 야생 생존 실무자','식량 배분표와 탈출 로드맵을 짜는 전략가','“일단 진정하고…” 분위기 띄우는 멘탈 케어 담당','조용히 야자수 그늘에서 탈출 아이디어만 내는 참모'],labels:['야생 생존 실무자','탈출 로드맵 전략가','분위기 멘탈 케어러','야자수 그늘 참모']},
    {id:'matePreference',surveyNumber:31,text:'함께 일할 때 나와 가장 좋은 호흡(시너지)을 낼 것 같은 워크메이트는 어떤 동료인가요?',options:['일하는 속도나 방식이 나와 비슷해 말이 잘 통하는 동료','내가 놓치기 쉬운 부분을 채워주는, 나와 다른 성향의 동료','상황이나 과제에 따라 비슷해도, 달라도 다 좋다','아직 잘 모르겠어요']},
    {id:'leaveWork',surveyNumber:32,text:'퇴근 10분 전, 워크메이트가 “이것만 같이 봐줄 수 있어?”라고 했을 때 나의 반응은?',options:['“당연하지!” (속으로 울지만 입꼬리는 올라감)','“내일 아침 10시에 제일 먼저 볼게!” (칼퇴 수호자)','“커피 한 잔 사주면 지금 바로 봄” (명확한 거래형)','이미 모니터 끄고 가방 메고 있음 (빛의 속도)'],labels:['속울음 프로수락러','철벽 칼퇴 수호자','명확한 커피 거래형','빛의 속도 퇴근러']}
  ];
  const telepathyIds=[4,5,0,1,2];
  function validFun(a){return Array.isArray(a)&&a.length===6&&Array.from(a).every(v=>v===0||v===1);}
  function validSocial(a){return !!a&&typeof a==='object'&&!Array.isArray(a)&&socialQuestions.every(q=>Number.isInteger(a[q.id])&&a[q.id]>=0&&a[q.id]<q.options.length);}
  function validProfile(p){return !!p&&typeof p.name==='string'&&p.name.trim().length>0&&p.name.length<=20&&['dev','pm','design'].includes(p.role)&&p.scale===9&&Array.isArray(p.answers)&&p.answers.length===24&&Array.from(p.answers).every(a=>Number.isInteger(a)&&a>=1&&a<=4)&&validFun(p.funAnswers)&&validSocial(p.socialAnswers);}
  function checksum(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(36);}
  function encode(p){if(!validProfile(p))throw Error('44문항 버전의 업무 성향·재미 질문과 닉네임을 확인해주세요.');const raw=JSON.stringify([9,p.name.trim(),p.answers.join(''),p.role,p.funAnswers.join(''),socialQuestions.map(q=>p.socialAnswers[q.id])]);const b64=btoa(Array.from(new TextEncoder().encode(raw),c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return `WM9.${b64}.${checksum(b64)}`;}
  function decode(code){try{if(typeof code!=='string'||code.length>2000)throw 0;const [tag,b64,hash,...extra]=code.trim().split('.');if(tag!=='WM9'||extra.length||checksum(b64)!==hash)throw 0;const raw=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(b64.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));const payload=JSON.parse(raw);if(!Array.isArray(payload)||payload.length!==6)throw 0;const [v,name,answers,role,fun,social]=payload;if(v!==9||typeof answers!=='string'||!/^[1-4]{24}$/.test(answers)||typeof fun!=='string'||!/^[01]{6}$/.test(fun)||!Array.isArray(social)||social.length!==3)throw 0;const p={name,answers:[...answers].map(Number),role,scale:9,funAnswers:[...fun].map(Number),socialAnswers:Object.fromEntries(socialQuestions.map((q,i)=>[q.id,social[i]]))};if(!validProfile(p))throw 0;return p;}catch{throw Error('44문항 버전 WM9 코드가 필요해요. 이전 문항의 코드는 함께 집계하지 않아요.');}}
  function scores(p){if(!validProfile(p))throw Error('새 설문의 완성된 응답이 필요해요.');return dimensions.map((_,d)=>questions.filter(q=>q.dim===d).reduce((s,q)=>s+p.answers[q.id],0)/3);}
  function match(a,b){const x=scores(a),y=scores(b),gaps=x.map((v,i)=>Math.abs(v-y[i]));const totalDiff=gaps.reduce((s,v)=>s+v,0),rawScore=100*(1-totalDiff/24),shared=100*(1-gaps.slice(0,6).reduce((s,v)=>s+v,0)/18),balance=100*gaps.slice(6).reduce((s,v)=>s+v,0)/6;const funSame=telepathyIds.filter(i=>a.funAnswers[i]===b.funAnswers[i]).length;return {score:Math.round(rawScore),rawScore,totalDiff,gaps,rhythmGap:gaps.slice(0,6).reduce((s,v)=>s+v,0),rawRhythmScore:shared,rhythmScore:Math.round(shared),shared:Math.round(shared),balance:Math.round(balance),a:x,b:y,funSame,telepathyRate:funSame*20};}
  function teamCompatibility(person,people){const others=people.filter(p=>p.name!==person.name&&validProfile(p));if(!others.length)return null;const mine=scores(person),otherScores=others.map(scores),team=dimensions.map((_,i)=>otherScores.reduce((sum,x)=>sum+x[i],0)/others.length);const fit=mine.slice(0,6).reduce((sum,x,i)=>sum+1-Math.abs(x-team[i])/3,0)/6;return {score:Math.round(fit*100),rawScore:fit*100,meanGap:mine.slice(0,6).reduce((sum,x,i)=>sum+Math.abs(x-team[i]),0)/6,others:others.length,team,mine};}
  function ranking(person,people){return people.filter(p=>p!==person&&p.name!==person.name).map(p=>({person:p,...match(person,p)})).sort((a,b)=>b.rawScore-a.rawScore||a.person.name.localeCompare(b.person.name,'ko'));}
  function evidence(a,b){
    const m=match(a,b),point=(p,q)=>root.WorkmateAnswers.optionsFor(q).find(o=>o.id===p.answers[q.id]).point;
    const same=questions.filter(q=>q.dim<6&&a.answers[q.id]===b.answers[q.id]).slice(0,3);
    const close=questions.filter(q=>q.dim<6&&a.answers[q.id]!==b.answers[q.id]).sort((q,r)=>Math.abs(point(a,q)-point(b,q))-Math.abs(point(a,r)-point(b,r)));
    return {same,close:close.slice(0,Math.max(0,3-same.length)),gap:dimensions.map((d,i)=>({...d,dim:i,gap:Math.abs(m.a[i]-m.b[i])})).filter(d=>d.dim<6).sort((a,b)=>b.gap-a.gap)[0],role:dimensions.map((d,i)=>({...d,dim:i,gap:Math.abs(m.a[i]-m.b[i])})).slice(6).sort((a,b)=>b.gap-a.gap)[0]};
  }
  function answerLabel(q,value){return root.WorkmateAnswers.optionsFor(q).find(o=>o.id===value)?.text||'이전 설문의 응답';}
  function demoPeople(){const seeds=[['모모',[1,2,3,1,3,2,1,1]],['루카',[1,2,3,1,3,2,4,4]],['누리',[4,4,1,4,2,4,4,4]],['도담',[4,4,1,4,2,4,1,1]],['보리',[2,1,4,2,4,2,1,3]],['유자',[2,1,4,2,4,2,4,1]]];return seeds.map(([name,values],i)=>({name,role:['pm','dev','design'][i%3],scale:9,funAnswers:[i%2,Math.floor(i/2)%2,(i+1)%2,Math.floor(i/3)%2,i%2,(i+1)%2],socialAnswers:{island:i%4,matePreference:i%4,leaveWork:(i+1)%4},answers:questions.map(q=>Math.min(4,values[q.dim]+((q.id+i*2)%11===0?1:0)))}));}
  const pairingPolicy={id:'item-complement-v4',contributionAxes:[0,3,5,6,7],primaryAxes:[6,7],coordinationAxes:[1,2,4],minimumOpposingSituations:2,itemDifference:2};
  function selectionFromSums(a,b,pa,pb,personA,personB){
    const gaps=a.map((v,i)=>Math.abs(v-b[i]));
    const direction=v=>v<=6?0:v>=9?1:null;
    const complementaryAxes=pairingPolicy.contributionAxes.filter(i=>direction(a[i])!==null&&direction(b[i])!==null&&direction(a[i])!==direction(b[i])&&questions.filter(q=>q.dim===i&&(personA.answers[q.id]<=2)!==(personB.answers[q.id]<=2)).length>=2);
    const coordinationQuestions=questions.filter(q=>pairingPolicy.coordinationAxes.includes(q.dim)),itemGaps=coordinationQuestions.map(q=>Math.abs(personA.answers[q.id]-personB.answers[q.id]));
    const criticalQuestions=coordinationQuestions.filter((q,i)=>itemGaps[i]>=2),criticalAxes=[...new Set(criticalQuestions.map(q=>q.dim))];
    const coordinationUnits=27-itemGaps.reduce((s,g)=>s+g,0);
    const distance=gaps.reduce((s,g)=>s+g,0),preferenceUnits=[pa,pb].reduce((s,p)=>s+(p===1?distance:72-distance),0);
    return {policy:pairingPolicy.id,roleComplement:complementaryAxes.some(i=>i>=6),hasComplement:!!complementaryAxes.length,complementaryAxes,coordinationUnits,preferenceUnits,coordinationScore:Math.round(coordinationUnits/27*100),criticalCount:criticalQuestions.length,criticalQuestions:criticalQuestions.map(q=>q.surveyNumber),criticalAxes:criticalAxes.map(i=>dimensions[i].name)};
  }
  function workshopFit(a,b){
    const sums=p=>dimensions.map((_,d)=>questions.filter(q=>q.dim===d).reduce((s,q)=>s+p.answers[q.id],0));
    return selectionFromSums(sums(a),sums(b),a.socialAnswers.matePreference,b.socialAnswers.matePreference,a,b);
  }
  let pairingCache=null;
  function pairing(people){
    if(!Array.isArray(people)||!people.every(validProfile))throw Error('완성된 메이트 응답이 필요해요.');
    const ordered=[...people].sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);
    const names=ordered.map(p=>p.name.normalize('NFKC').toLocaleLowerCase());
    if(new Set(names).size!==names.length)throw Error('서로 다른 닉네임으로 등록해주세요.');
    const signature=JSON.stringify(ordered.map(p=>[p.name,p.answers,p.socialAnswers.matePreference]));
    function materialize(result){return {status:result.status,method:result.method,policy:pairingPolicy.id,totalSelectionUtility:result.totalSelectionUtility,roleComplementPairs:result.indices.filter(([i,j])=>fits[i][j].roleComplement).length,complementaryPairs:result.indices.filter(([i,j])=>fits[i][j].hasComplement).length,totalCriticalCount:result.indices.reduce((s,[i,j])=>s+fits[i][j].criticalCount,0),pairs:result.indices.map(([i,j])=>({members:[ordered[i],ordered[j]],...match(ordered[i],ordered[j]),selection:fits[i][j]})),unpaired:result.status==='ready'?[]:ordered};}
    // Axis sums keep all comparisons in exact integer units (0..72).
    const sums=ordered.map(p=>dimensions.map((_,d)=>questions.filter(q=>q.dim===d).reduce((n,q)=>n+p.answers[q.id],0)));
    const fits=ordered.map((p,i)=>ordered.map((q,j)=>i===j?null:selectionFromSums(sums[i],sums[j],p.socialAnswers.matePreference,q.socialAnswers.matePreference,p,q)));
    // Lexicographic priorities, encoded in safe exact integers for at most 100 people:
    // role/stage coverage > any contribution coverage > fewer coordination risks >
    // coordination closeness > declared preference. No similarity can displace coverage.
    const pairs=ordered.length/2,preferenceBase=pairs*144+1,criticalBase=(pairs*27+1)*preferenceBase,contributionBase=(pairs*9+1)*criticalBase,roleBase=(pairs+1)*contributionBase;
    function weight(i,j){const f=fits[i][j];return +f.roleComplement*roleBase + +f.hasComplement*contributionBase-f.criticalCount*criticalBase+f.coordinationUnits*preferenceBase+f.preferenceUnits;}
    if(pairingCache?.signature===signature)return materialize(pairingCache.result);
    let result;
    if(ordered.length<2||ordered.length%2){result={status:ordered.length<2?'insufficient':'needs-even-count',method:null,indices:[],totalSelectionUtility:null};}
    else if(ordered.length<=20){
      const n=ordered.length,memo=new Map([[0,0]]),choices=new Map();
      function solve(mask){if(memo.has(mask))return memo.get(mask);let i=0;while(!(mask&(1<<i)))i++;const rest=mask^(1<<i);let best=-Infinity,bestJ=-1;for(let j=i+1;j<n;j++){if(!(rest&(1<<j)))continue;const score=weight(i,j)+solve(rest^(1<<j));if(score>best){best=score;bestJ=j;}}memo.set(mask,best);choices.set(mask,[i,bestJ]);return best;}
      let mask=(1<<n)-1;const total=solve(mask),indices=[];while(mask){const [i,j]=choices.get(mask);indices.push([i,j]);mask^=(1<<i)|(1<<j);}
      result={status:'ready',method:'exact',indices,totalSelectionUtility:total};
    }else{
      // Large groups still receive disjoint pairs; do not claim a global optimum.
      const remaining=new Set(ordered.map((_,i)=>i)),indices=[];
      while(remaining.size){let best=null;for(const i of remaining)for(const j of remaining)if(i<j){const score=weight(i,j);if(!best||score>best.score)best={i,j,score};}indices.push([best.i,best.j]);remaining.delete(best.i);remaining.delete(best.j);}
      let changed=true;while(changed){changed=false;for(let a=0;a<indices.length;a++)for(let b=a+1;b<indices.length;b++){const [i,j]=indices[a],[k,l]=indices[b],old=weight(i,j)+weight(k,l),alternatives=[[[i,k],[j,l]],[[i,l],[j,k]]];for(const alt of alternatives){if(weight(...alt[0])+weight(...alt[1])>old){indices[a]=alt[0];indices[b]=alt[1];changed=true;break;}}}}
      indices.forEach(p=>p.sort((a,b)=>a-b));indices.sort((a,b)=>a[0]-b[0]);result={status:'ready',method:'improved-greedy',indices,totalSelectionUtility:indices.reduce((n,p)=>n+weight(...p),0)};
    }
    pairingCache={signature,result};return materialize(result);
  }
  function assignedMate(person,people){const group=pairing(people).pairs.find(pair=>pair.members.some(p=>p.name===person.name));if(!group)return null;const other=group.members.find(p=>p.name!==person.name);return {person:other,...match(person,other),selection:workshopFit(person,other)};}
  function recommendations(person,people){
    const candidates=ranking(person,people);
    const leaders=(rows,key,desc)=>{const sorted=[...rows].sort((a,b)=>(desc?b[key]-a[key]:a[key]-b[key])||a.person.name.localeCompare(b.person.name,'ko'));return sorted.length?sorted.filter(x=>Math.abs(x[key]-sorted[0][key])<1e-9):[];};
    const similar=leaders(candidates,'totalDiff',false),different=leaders(candidates,'totalDiff',true),telepathy=leaders(candidates,'telepathyRate',true);
    const leastCompatible=leaders(candidates,'rhythmGap',true).filter(row=>row.rhythmGap>1e-9);
    const preference=person.socialAnswers.matePreference;
    return {preference,similar,different,telepathy,leastCompatible,recommended:preference===1?different:similar,showBoth:preference>=2};
  }
  function individual(p){const means=scores(p);const traits=dimensions.map((d,i)=>({name:d.name,key:d.key,score:means[i],strength:Math.abs(means[i]-2.5),label:means[i]<=2?d.left:means[i]>=3?d.right:null})).filter(x=>x.label).sort((a,b)=>b.strength-a.strength);const cutoff=traits[Math.min(1,traits.length-1)]?.strength;return {nickname:p.name,role:p.role,topTraits:traits.filter(t=>t.strength>=cutoff),scores:Object.fromEntries(dimensions.map((d,i)=>[d.key,means[i]])),axes:dimensions.map((d,i)=>({...d,score:means[i],label:means[i]<=2?d.left:means[i]>=3?d.right:'상황에 따라 선택',questionNumbers:questions.filter(q=>q.dim===i).map(q=>q.surveyNumber)})),characterTitle:socialQuestions.filter(q=>q.labels).map(q=>q.labels[p.socialAnswers[q.id]]).join(' · '),preferredMateType:p.socialAnswers.matePreference+1,preferredWords:funQuestions[3].options[p.funAnswers[3]]};}
  function numberedAnswers(p){const answers={};for(const q of questions)answers[q.surveyNumber]=p.answers[q.id];for(const q of funQuestions)answers[q.surveyNumber]=p.funAnswers[q.id]+1;for(const q of socialQuestions)answers[q.surveyNumber]=p.socialAnswers[q.id]+1;return answers;}
  function report(people){const valid=people.filter(validProfile),groups=pairing(valid);return {pairing:{status:groups.status,method:groups.method,policy:pairingPolicy,totalCriticalCount:groups.totalCriticalCount,pairs:groups.pairs.map(p=>({members:p.members.map(x=>x.name),similarity:p.score,selection:p.selection})),unpaired:groups.unpaired.map(p=>p.name)},schema:'workmate-44-v1',questionCatalog:{roles:Object.fromEntries(['pm','dev','design'].map(role=>[role,questions.map(q=>questionFor(q,role))])),fun:funQuestions,social:socialQuestions},method:'8개 축 각각 3문항(1~4)의 평균. 유사도=100×(1−축 평균 차이 합/24). 다른 관점은 차이 합이 큰 후보이며 보완 성과를 뜻하지 않음. 가장 안 맞는 메이트는 업무 리듬 6개 축의 차이 합이 가장 큰 동료이며 역할 선호 2개 축은 제외. 모든 리듬 평균이 같으면 선정하지 않음. 재미 일치율은 9·18·28·29·30번만 사용.',participants:valid.map(p=>({id:p.name,nickname:p.name,role:p.role,answers:numberedAnswers(p),profile:individual(p),assignedMate:assignedMate(p,valid)?.person.name||null,matches:Object.fromEntries(Object.entries(recommendations(p,valid)).map(([key,value])=>[key,Array.isArray(value)?value.map(row=>({nickname:row.person.name,role:row.person.role,similarity:row.score,rawSimilarity:row.rawScore,totalDiff:row.totalDiff,rhythmSimilarity:row.rhythmScore,rawRhythmSimilarity:row.rawRhythmScore,rhythmGap:row.rhythmGap,telepathyRate:row.telepathyRate})):value]))})),roleAverages:['dev','design','pm'].map(role=>{const group=valid.filter(p=>p.role===role);return {role,count:group.length,axes:group.length?dimensions.map((d,i)=>({name:d.name,average:group.reduce((sum,p)=>sum+scores(p)[i],0)/group.length})):[]};}),note:'직군별 문항은 같은 축의 대응 시나리오이나 측정 동등성을 검증한 척도는 아닙니다. 작은 직군 그룹은 개인 응답에 가까울 수 있습니다. 팀 업무·생활 응답과 연결하지 않습니다.'};}
  const choices=[1,2,3,4];
  const api={dimensions,questions,values,choices,funQuestions,socialQuestions,telepathyIds,validFun,validSocial,demoPeople,encode,decode,scores,match,teamCompatibility,ranking,evidence,answerLabel,validProfile,questionFor,pairingPolicy,workshopFit,pairing,assignedMate,recommendations,individual,numberedAnswers,report};
  root.Workmate=api;
  if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
