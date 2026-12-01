(function(root){
  const questions=[
  {
    "id": "workSatisfaction",
    "text": "최근 한 달, 채팅탭에서 회의로 방향을 맞추고 동료와 협의하며 맡은 일을 진행하는 과정은 전반적으로 어땠나요?",
    "type": "single",
    "options": [
      "진행하기 매우 불편했어요",
      "불편한 점이 있는 편이었어요",
      "좋은 점과 불편한 점이 비슷했어요",
      "대체로 일하기 편했어요",
      "매우 일하기 편했어요",
      "함께 일한 기간이나 경험이 적어 판단하기 어려워요"
    ],
    "surveyNumber": 33
  },
  {
    "id": "teamTemperature",
    "text": "요즘 채팅탭에서 내 의견을 말하거나 동료에게 도움을 부탁할 때, 팀 분위기는 어떤 온도에 가깝나요?",
    "type": "single",
    "options": [
      "얼음 깨는 중 · 말을 꺼내기 많이 조심스러워요",
      "조금 쌀쌀 · 꼭 필요한 말 위주로 하게 돼요",
      "실온 · 업무 이야기는 무난하게 나눠요",
      "따뜻 · 의견도 도움 요청도 편하게 꺼내요",
      "온기 충전 · 서로 먼저 묻고 챙겨주는 편이에요",
      "아직 함께한 경험이 적어 판단하기 어려워요"
    ],
    "surveyNumber": 34
  },
  {
    "id": "workKeep",
    "text": "채팅탭에서 앞으로도 계속했으면 하는 일하는 습관은 무엇인가요? 실제로 경험했고 도움이 됐던 것을 골라주세요.",
    "type": "multi",
    "options": [
      "위클리에서 서로의 진행 상황과 막힌 점 나누기",
      "일정한 주기로 업무를 돌아보는 회고하기",
      "회고에서 다음에 바꿔볼 행동 정하기",
      "과제에 필요한 사람끼리 모여 짧게 협의하기",
      "결정한 내용과 이유를 글로 남기기",
      "상황이 달라지면 계획을 함께 조정하기",
      "기타",
      "아직 유지하고 싶은 습관을 고르기 어려워요"
    ],
    "exclusive": [
      7
    ],
    "surveyNumber": 35
  },
  {
    "id": "painPoints",
    "text": "최근 채팅탭에서 일하면서 ‘이 부분은 조금 아쉽거나 자주 막힌다’고 느꼈던 순간이 있나요? 최대 3개를 골라주세요.",
    "type": "multi",
    "max": 3,
    "options": [
      "급한 요청이 들어올 때 기존 일과의 우선순위가 모호할 때",
      "결정된 내용이나 이전 논의 기록을 다시 찾기 어려울 때",
      "과제의 담당자나 최종 결정자가 분명하지 않을 때",
      "회의나 메신저 알림 때문에 집중할 시간이 부족할 때",
      "다른 동료나 직군의 진행 상황을 파악하기 어려울 때",
      "기타",
      "크게 아쉽거나 막히는 점은 없어요",
      "함께 일한 경험이 적어 잘 모르겠어요"
    ],
    "exclusive": [
      6,
      7
    ],
    "surveyNumber": 36
  },
  {
    "id": "workPriorities",
    "text": "내가 새 팀을 꾸린다면, 함께 일할 때 꼭 지켰으면 하는 공통규칙은 무엇인가요? 최대 3개를 골라주세요.",
    "type": "multi",
    "max": 3,
    "options": [
      "급한 요청이 오면 기존 일과 우선순위를 함께 정하기",
      "과제를 시작할 때 담당자와 최종 결정자를 정하기",
      "업무를 논의할 메신저방이나 채널을 정해두기",
      "결정 사항은 모두가 찾을 수 있는 한곳에 기록하기",
      "주간 공유는 진행 상황과 막힌 점 위주로 짧게 하기",
      "회고에서 정한 개선은 다음 회고 때 확인하기",
      "집중할 시간을 미리 공유하고 그 시간의 회의 줄이기",
      "기타",
      "팀 전체의 공통규칙을 따로 두고 싶지 않아요",
      "아직 잘 모르겠어요"
    ],
    "exclusive": [
      8,
      9
    ],
    "surveyNumber": 37
  },
  {
    "id": "lifeSatisfaction",
    "text": "회식·팀 점심·생일 챙기기·간식·좌석 변경처럼, 업무 외에 함께 지내는 활동과 운영 방식은 나에게 얼마나 편한가요?",
    "type": "single",
    "options": [
      "참여하거나 챙기기가 매우 불편해요",
      "불편한 점이 있는 편이에요",
      "편한 점과 불편한 점이 비슷해요",
      "대체로 편하게 참여하고 지내요",
      "지금 방식이 매우 편하고 좋아요",
      "참여하거나 경험한 적이 적어 판단하기 어려워요"
    ],
    "surveyNumber": 38
  },
  {
    "id": "lifeRules",
    "text": "채팅탭에서 함께 지내는 생활 규칙을 점검하려고 해요. 각 항목을 보고 지금처럼 유지할지·운영 방법을 바꿀지·그만할지 골라주세요.",
    "type": "grid",
    "rows": [
      "근무·휴가 공유",
      "회식 당번제",
      "생일 챙기기",
      "간식 운영",
      "좌석 변경",
      "격주 팀 점심",
      "퇴근 시간 존중"
    ],
    "descriptions": [
      "공유캘린더로 확인하고 특이사항만 따로 알리는 방식",
      "회식 준비를 당번이 돌아가며 맡는 방식",
      "생일을 맞은 동료를 회식 당번이 챙기는 방식",
      "견과류를 비치하고 여행 간식을 함께 나누는 방식",
      "일 년에 두 번 뽑기로 자리를 바꾸는 방식",
      "격주로 팀 점심을 잡고 원하는 사람이 참여하는 방식",
      "정해둔 퇴근 시간을 지킬 수 있도록 서로 배려하는 방식"
    ],
    "options": [
      "지금 운영 방식 그대로 유지하기",
      "활동은 하되 운영 방법 바꾸기",
      "이 활동이나 규칙은 그만하기",
      "경험이 없거나 내용을 몰라 판단 보류"
    ],
    "surveyNumber": 39
  },
  {
    "id": "changeMethod",
    "text": "예를 들어 팀 점심 운영에 불편하다는 의견이 나와 방식을 바꾸기로 한다면, 어떤 과정을 거치는 것이 좋겠나요?",
    "type": "single",
    "options": [
      "의견을 모아 새 방법을 정하고 다음 팀 점심부터 바로 적용하기",
      "몇 번만 새 방법으로 시험해본 뒤 계속할지 함께 정하기",
      "정기 팀미팅에 안건으로 올려 다른 규칙과 함께 검토하기",
      "불편을 겪는 사람들과 상황을 먼저 확인한 뒤 변경 절차 정하기",
      "기타",
      "아직 잘 모르겠어요"
    ],
    "surveyNumber": 40
  },
  {
    "id": "newLife",
    "text": "채팅탭 동료들과 조금 더 편하게 가까워지기 위해, 새로 해보고 싶은 활동이 있나요? 실제로 참여해볼 만한 것을 최대 2개 골라주세요.",
    "type": "multi",
    "max": 2,
    "options": [
      "고마웠던 동료나 도움받은 일을 짧게 나누기",
      "원하는 사람끼리 가벼운 문화 활동하기",
      "내가 아는 업무 팁이나 도구를 서로 소개하기",
      "새 멤버가 편하게 물어볼 수 있는 버디 정하기",
      "가끔 업무를 벗어나 대화하는 워크숍 열기",
      "기타",
      "새 활동을 늘리지 않고 지금 정도로 지내고 싶어요",
      "아직 잘 모르겠어요"
    ],
    "exclusive": [
      6,
      7
    ],
    "surveyNumber": 41
  },
  {
    "id": "lifeComment",
    "text": "위에서 살펴본 생활 규칙(회식·팀 점심·생일·간식·좌석·근무 및 퇴근) 중, ‘계속했으면 좋겠는 점’이나 ‘바꾸고 싶은 점’이 있다면 자유롭게 적어주세요.",
    "type": "text",
    "optional": true,
    "hint": "예) 팀 점심이 선택 참여라 부담 없어 좋아요 / 회식 준비를 혼자 맡기 부담스러워 두 명이 같이 하면 좋겠어요. 떠오르는 내용이 없으면 비워도 돼요.",
    "surveyNumber": 42
  },
  {
    "id": "comment",
    "text": "이번 워크숍에서 채팅탭 동료들과 꼭 이야기하고 싶은 것이 있나요? 함께 일하면서 좋았던 점, 불편했던 점, 서로에게 바라는 점 중 하나를 적어주세요.",
    "type": "text",
    "optional": true,
    "hint": "실제 겪은 상황과 바라는 변화를 함께 적으면 대화하기 좋아요. 특정 사람의 이름은 적지 않아도 돼요.",
    "surveyNumber": 43
  }
];
  const lifeNames=questions.find(q=>q.id==='lifeRules').rows;
  const lifeDescriptions=questions.find(q=>q.id==='lifeRules').descriptions;
  function visible(q,a){return !q.conditional||Array.isArray(a.lifeRules)&&a.lifeRules.some(v=>v===1||v===2);}
  function validAnswer(q,v){
    if(q.type==='text')return (v===undefined&&q.optional)||(typeof v==='string'&&v.length<=2000);
    if(q.type==='single')return Number.isInteger(v)&&v>=0&&v<q.options.length;
    if(q.type==='grid')return Array.isArray(v)&&v.length===q.rows.length&&Array.from(v).every(x=>Number.isInteger(x)&&x>=0&&x<q.options.length);
    return Array.isArray(v)&&v.length>0&&v.length<=(q.max||q.options.length)&&new Set(v).size===v.length&&Array.from(v).every(x=>Number.isInteger(x)&&x>=0&&x<q.options.length)&&(!v.some(x=>q.exclusive?.includes(x))||v.length===1);
  }
  function complete(a){return !!a&&typeof a==='object'&&!Array.isArray(a)&&questions.every(q=>(!visible(q,a)||validAnswer(q,a[q.id]))&&(a[q.id+'Other']===undefined||typeof a[q.id+'Other']==='string'&&a[q.id+'Other'].length<=500));}
  function valid(p){return p&&p.version===4&&typeof p.id==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(p.id)&&complete(p.answers);}
  function checksum(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(36);}
  function clean(p){const answers={};for(const q of questions)if(visible(q,p.answers)){if(p.answers[q.id]!==undefined)answers[q.id]=p.answers[q.id];const other=q.options?.indexOf('기타');if(other>=0&&(p.answers[q.id]===other||Array.isArray(p.answers[q.id])&&p.answers[q.id].includes(other))&&p.answers[q.id+'Other'])answers[q.id+'Other']=p.answers[q.id+'Other'];}return {version:4,id:p.id,answers};}
  function encode(p){if(!valid(p))throw Error('업무·생활 문항을 확인해주세요.');const raw=JSON.stringify(clean(p));const b64=btoa(Array.from(new TextEncoder().encode(raw),c=>String.fromCharCode(c)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return `WL4.${b64}.${checksum(b64)}`;}
  function decode(code){try{if(code.length>60000)throw 0;const [tag,b64,hash,...extra]=code.split('.');if(tag!=='WL4'||extra.length||checksum(b64)!==hash)throw 0;const raw=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(b64.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));const p=JSON.parse(raw);if(!valid(p))throw 0;return clean(p);}catch{throw Error('업무·생활 코드가 온전하지 않아요. WL4부터 끝까지 복사해주세요.');}}
  const key='wm-work-life-v4';
  function load(){try{const s=JSON.parse(localStorage.getItem(key));if(s&&Array.isArray(s.responses)&&s.responses.every(valid))return s;}catch{}return {responses:[]};}
  function temperature(values){const valid=values.filter(v=>Number.isInteger(v)&&v>=0&&v<=4);return {degrees:valid.length?Math.round(valid.reduce((sum,v)=>sum+10+20*v,0)/valid.length):null,count:valid.length,total:values.length,unknown:values.length-valid.length,warm:valid.filter(v=>v>=3).length,cold:valid.filter(v=>v<=1).length,counts:[0,1,2,3,4].map(v=>valid.filter(x=>x===v).length)};}
  function numberedAnswers(response){const answers={};for(const q of questions){const value=response.answers[q.id];answers[q.surveyNumber]=Array.isArray(value)?value.map(v=>v+1):typeof value==='number'?value+1:value??'';if(response.answers[q.id+'Other'])answers[q.surveyNumber+'Other']=response.answers[q.id+'Other'];}return answers;}
  function report(responses){
    const validResponses=[...new Map(responses.filter(valid).map(p=>[p.id,p])).values()],n=validResponses.length;
    const scale=id=>{const values=validResponses.map(p=>p.answers[id]),judged=values.filter(v=>v<5);return {total:n,valid:judged.length,unknown:values.length-judged.length,average:judged.length?judged.reduce((s,v)=>s+v+1,0)/judged.length:null,counts:[0,1,2,3,4,5].map(i=>values.filter(v=>v===i).length)};};
    return {schema:'workmate-team-44-v1',respondentCount:n,responses:validResponses.map(p=>({id:p.id,answers:numberedAnswers(p)})),condition:{collaborationEase:scale('workSatisfaction'),teamTemperature:temperature(validResponses.map(p=>p.answers.teamTemperature)),cultureEase:scale('lifeSatisfaction')},questions:questions.map(q=>{const values=validResponses.map(p=>p.answers[q.id]);return {number:q.surveyNumber,id:q.id,text:q.text,type:q.type,denominator:n,...(q.type==='text'?{comments:values.filter(v=>typeof v==='string'&&v.trim())}:q.type==='grid'?{rows:q.rows.map((name,i)=>({name,options:q.options.map((text,j)=>({text,count:values.filter(v=>v[i]===j).length})),valid:values.filter(v=>v[i]<3).length,unknown:values.filter(v=>v[i]===3).length}))}:{options:q.options.map((text,i)=>({option:i+1,text,count:values.filter(v=>Array.isArray(v)?v.includes(i):v===i).length})),otherComments:validResponses.map(p=>p.answers[q.id+'Other']).filter(Boolean)})};}),method:'분모'+'는 전체 응답자 수입니다. 판단 보류는 별도 표시하고, 평균에서 제외합니다. 복수 선택 비율 합은 100%를 넘을 수 있습니다. 유지·조정·중단은 각각 보존합니다. 이름·직군·메이트 코드와 연결하지 않습니다.'};
  }
  function demoResponses(){
    const n=12,lifeCounts=[[10,1,0,1],[3,7,2,0],[7,3,1,1],[9,2,0,1],[4,4,3,1],[8,3,1,0],[9,1,0,2]];
    const grids=lifeCounts.map(counts=>counts.flatMap((count,i)=>Array(count).fill(i)));
    const priorities=Array.from({length:n},()=>[]);
    [9,7,4,6,2,3,5].forEach((count,option)=>{const available=priorities.map((a,i)=>({i,n:a.length})).sort((a,b)=>a.n-b.n||a.i-b.i);available.slice(0,count).forEach(({i})=>priorities[i].push(option));});
    return Array.from({length:n},(_,i)=>({version:4,id:'demo-response-'+i,answers:{workSatisfaction:[1,2,3,3,3,4,4,4,4,4,5,5][i]-1,lifeSatisfaction:[2,3,4,4,4,4,4,4,5,5,5,5][i]-1,teamTemperature:[3,4,4,3,2,3,4,3,2,1,3,4][i],workKeep:[i%6,(i+2)%6],painPoints:[i%5,(i+2)%5],workPriorities:priorities[i],lifeRules:grids.map((row,j)=>row[(i+j)%n]),changeMethod:[1,1,1,1,1,1,1,0,0,2,3,5][i],newLife:[i%5],lifeComment:'',comment:''}}));
  }
  const api={version:4,questions,demoResponses,report,numberedAnswers,lifeNames,lifeDescriptions,temperature,visible,validAnswer,complete,valid,encode,decode,load,key};root.WorkLife=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
