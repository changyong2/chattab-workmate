(function(){
  const W=Workmate,A=WorkmateAnswers,P=PersonalProfile,T=ResultTypes,S=ResultStories;
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const base={...W.demoPeople()[0],name:'예시 멤버'};
  const personal=[];
  for(let axis=0;axis<8;axis++)for(const side of [0,1])for(const second of [0,1]){
    const person={...base,answers:W.questions.map(q=>q.dim===axis?(side?4:1):q.dim===T.secondaryAxes[axis]?(second?[3,4,3]:[1,2,2])[Math.floor(q.id/8)]:[2,3,2][Math.floor(q.id/8)])};
    personal.push({label:T.personal[axis][side][second][0],story:()=>S.personal(person.name,P.analyze(person,W,A))});
  }
  const climates=[[3,3,3,4,4,4,4,3,2,2],[0,0,0,0,1,1,1,2,2,2],[0,0,0,3,3,3,3,3,3,3],Array(10).fill(2)];
  const team=[];
  for(let climate=0;climate<4;climate++)for(let pattern=0;pattern<4;pattern++){
    const data={n:10,temperature:WorkLife.temperature(climates[climate]),satisfaction:{work:Array(10).fill(pattern===0||pattern===2?4:3),life:Array(10).fill(pattern===0||pattern===1?4:3)},life:[{name:'팀 점심',counts:[7,2,1,0]},{name:'좌석 변경',counts:[5,4,1,0]}],work:[['결정 사항을 한곳에 기록하기',6]],priorityNames:['결정 사항을 한곳에 기록하기']};
    team.push({label:T.team[climate][pattern][0],story:()=>S.team(data)});
  }
  const mine={...base,name:'모아',answers:Array(24).fill(1)},near={...base,name:'차곡',answers:Array(24).fill(1)},far={...base,name:'바로',answers:Array(24).fill(4),funAnswers:base.funAnswers.map((v,i)=>i===2?1-v:v)};
  const mate=[['similar','유사형 · 닮아서 놓칠 것까지',near],['different','다른 관점 · 서로의 방식 나누기',far],['friction','가장 안 맞는 메이트 · 리듬 약속',far],['telepathy','텔레파시 · 실제 취향으로 대화하기',far]].map(([mode,label,other])=>({label,story:()=>S.mate(mine,other,W,A,P,{mode,people:[mine,near,far]})}));
  const groups={personal,team,mate},group=document.querySelector('#type-group'),choice=document.querySelector('#type-choice'),preview=document.querySelector('#type-preview');
  function render(){const selected=groups[group.value][Number(choice.value)];preview.innerHTML=S.html(selected.story(),escape,group.value==='team'?'우리 팀의 업무·생활을 읽어보면':group.value==='mate'?'두 사람이 함께 일한다면':'나의 업무 캐릭터 · 가상 응답');}
  function chooseGroup(){choice.innerHTML=groups[group.value].map((item,i)=>`<option value="${i}">${i+1}. ${escape(item.label)}</option>`).join('');render();}
  const params=new URLSearchParams(location.search);if(Object.hasOwn(groups,params.get('group')))group.value=params.get('group');
  chooseGroup();const requested=Number(params.get('type'));if(Number.isInteger(requested)&&requested>=1&&requested<=groups[group.value].length){choice.value=String(requested-1);render();}
  group.addEventListener('change',chooseGroup);choice.addEventListener('change',render);
})();
