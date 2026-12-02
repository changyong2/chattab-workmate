(function(){
  const W=Workmate,A=WorkmateAnswers,P=PersonalProfile,T=ResultTypes,S=ResultStories,M=MateTypes;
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
  const mate=[],telepathy=[],left=[1,1,1],right=[4,4,4],mixed=[1,2,4],mixedOther=[1,3,4];
  const configurations=[[left,left],[right,right],[left,right],[left,mixed],[right,mixed],[mixed,mixedOther]];
  for(let axis=0;axis<8;axis++)for(let relation=0;relation<6;relation++){
    const people=configurations[relation].map((values,j)=>({...base,name:j?'나래':'모아',answers:W.questions.map(q=>(q.dim===axis?values:mixed)[Math.floor(q.id/8)])}));
    const mode=relation<2?'similar':'different';
    mate.push({label:M.work[axis][relation][0],story:()=>S.mate(...people,W,A,P,{mode,people})});
  }
  for(let count=0;count<6;count++)for(let shape=0;shape<3;shape++){
    if(!M.telepathy[count][shape])continue;
    const a={...base,name:'모아',funAnswers:Array(6).fill(0)},b={...base,name:'나래',funAnswers:Array(6).fill(1)};
    if(shape!==2){a.funAnswers[2]=shape;b.funAnswers[2]=shape;}
    W.telepathyIds.filter(id=>id!==2).slice(0,count-(shape===2?0:1)).forEach(id=>b.funAnswers[id]=a.funAnswers[id]);
    telepathy.push({label:M.telepathy[count][shape][0],story:()=>S.mate(a,b,W,A,P,{mode:'telepathy',people:[a,b]})});
  }
  const groups={personal,team,mate,telepathy},group=document.querySelector('#type-group'),choice=document.querySelector('#type-choice'),preview=document.querySelector('#type-preview');
  function render(){const selected=groups[group.value][Number(choice.value)];preview.innerHTML=S.html(selected.story(),escape,group.value==='team'?'우리 팀의 업무·생활을 읽어보면':group.value==='telepathy'?'두 사람의 취향으로 읽는 텔레파시':group.value==='mate'?'두 사람이 함께 일한다면':'나의 업무 캐릭터 · 가상 응답');}
  function chooseGroup(){choice.innerHTML=groups[group.value].map((item,i)=>`<option value="${i}">${i+1}. ${escape(item.label)}</option>`).join('');render();}
  const params=new URLSearchParams(location.search);if(Object.hasOwn(groups,params.get('group')))group.value=params.get('group');
  chooseGroup();const requested=Number(params.get('type'));if(Number.isInteger(requested)&&requested>=1&&requested<=groups[group.value].length){choice.value=String(requested-1);render();}
  group.addEventListener('change',chooseGroup);choice.addEventListener('change',render);
})();
