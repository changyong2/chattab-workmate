(function(root){
  const Types=root.ResultTypes||(typeof module!=='undefined'?require('./result-types.js'):null);
  // Original workshop copy. The dialogues are fictional examples derived from answer directions.
  const cards=[
  {
    "tags": [
      "일단 이전 자료부터 찾는 사람",
      "일단 하나 만들어보는 사람"
    ],
    "quotes": [
      "혹시 전에 비슷하게 한 거 있어요?",
      "제가 일단 작게 하나 해볼게요."
    ],
    "reads": [
      "처음 보는 일을 받으면 머릿속에서 참고 자료 찾기 창이 먼저 열려요. 자료를 읽거나 해본 사람에게 설명을 듣는 선택을 더 골랐거든요. “일단 해보죠”에 동의는 했는데, 손은 이미 지난 기록을 찾고 있는 장면. 어디서부터 이어진 일인지 알아야 내 첫 삽의 위치도 정해지는 쪽이에요.",
      "낯선 일을 받았을 때 예시를 그리거나 작은 부분부터 해보는 선택을 더 골랐어요. 설명을 다 듣기 전에 “그러면 이런 건가요?” 하며 뭔가를 꺼내놓는 장면이 어울려요. 대단한 완성품까지 필요하진 않아요. 작아도 눈앞에 하나 있어야 다음 할 말이 생기는 쪽이에요."
    ],
    "same": [
      "둘 다 이전 자료 링크부터 꺼내는 조합",
      "일단 만들어놓고 설명하는 조합"
    ],
    "opposite": "한 명은 레퍼런스 찾는 중, 한 명은 벌써 만드는 중",
    "scene": "처음 보는 과제를 같이 받았을 때"
  },
  {
    "tags": [
      "말보다 키보드가 먼저인 사람",
      "말하다가 생각이 정리되는 사람"
    ],
    "quotes": [
      "제가 정리해서 보내드릴게요.",
      "잠깐만요, 말하다 보니까 생각났어요."
    ],
    "reads": [
      "의견이 다를 때 바로 말하기보다 글이나 메시지로 전하는 쪽을 더 골랐어요. 대화가 끝난 뒤 보내는 메시지에 진짜 본론이 들어 있는 장면이 떠올라요. 할 말이 없는 게 아니라, 문장으로 한번 옮기면 내 이유가 더 또렷해지는 쪽. 이 사람의 “정리해서 드릴게요”에는 보통 뒷이야기가 있어요.",
      "의견이 갈리면 통화하거나 만나서, 같은 예시를 보며 얘기하는 쪽을 더 골랐어요. “그래서 제 생각은요”로 시작했다가 질문을 주고받는 사이 더 좋은 표현을 찾는 장면이 어울려요. 생각이 다 끝나야 회의를 여는 쪽보다는, 얘기하는 시간이 생각의 일부인 쪽이에요."
    ],
    "same": [
      "회의 끝나고 메시지가 길어지는 두 사람",
      "생각 정리하다 대화가 한 판 더 열리는 두 사람"
    ],
    "opposite": "“정리해서 드릴게요”와 “지금 잠깐 돼요?”의 만남",
    "scene": "같은 안을 두고 의견이 갈렸을 때"
  },
  {
    "tags": [
      "질문도 묶음배송하는 사람",
      "궁금하면 바로 배송하는 사람"
    ],
    "quotes": [
      "질문 모아서 한 번에 드릴게요.",
      "이거 하나만 잠깐 여쭤봐도 돼요?"
    ],
    "reads": [
      "질문이나 진행 상황을 모아서 맞추는 선택을 더 골랐어요. 조용히 일하는 동안 질문이 사라진 건 아니에요. 임시저장 중이었다가 점검 시간에 목록으로 도착하는 장면이 어울려요. 한번 흐름을 잡으면 이어서 하고 싶고, 확인할 때는 한 번에 쭉 확인하고 싶은 쪽이에요.",
      "막히거나 중요한 변화가 생기면 짧게 확인하는 선택을 더 골랐어요. “이거 맞죠?” 한마디를 주고받아야 다음 칸으로 편하게 넘어가는 장면이 어울려요. 공유할 대단한 완성품이 없어도 괜찮아요. 작은 중간 상황도 대화가 될 수 있는 쪽이에요."
    ],
    "same": [
      "질문 목록 열리면 점검 시간이 꽉 차는 조합",
      "둘만 있는 방에도 진행 중계가 켜지는 조합"
    ],
    "opposite": "질문 묶음배송과 실시간 퀵배송의 만남",
    "scene": "작업 중 서로 확인할 게 생겼을 때"
  },
  {
    "tags": [
      "시작 전에 일정표부터 펴는 사람",
      "계획의 다음 칸은 연필인 사람"
    ],
    "quotes": [
      "좋아요. 그래서 언제까지 뭘 하면 되죠?",
      "일단 오늘 할 것부터 정해볼까요?"
    ],
    "reads": [
      "목표를 받으면 할 일, 순서, 일정으로 바꾸는 선택을 더 골랐어요. “해봅시다” 다음에 바로 “그럼 누가 언제까지요?”가 붙는 장면이 어울려요. 아직 시작하지 않았어도 일단 어디로 가는지는 눈앞에 있었으면 해요. 일이 바뀌면 다음 움직임 전에 계획도 한번 다시 맞추는 쪽이에요.",
      "목표와 당장 할 일을 정하고 나머지는 해보며 정하는 선택을 더 골랐어요. 다음 달의 모든 칸을 오늘 채우기보다는, 오늘 해본 뒤 내일 칸을 채우는 장면이 어울려요. 계획표가 있다면 먼 쪽 칸은 연필로 써둔 느낌. 새 정보가 나오면 그때의 다음 한 걸음을 고르는 쪽이에요."
    ],
    "same": [
      "“언제까지요?”가 동시에 나오는 조합",
      "다음 일정 칸에 둘 다 연필을 쓰는 조합"
    ],
    "opposite": "한 명은 전체 일정, 한 명은 오늘 할 일부터",
    "scene": "진행하던 일의 방법을 바꿔야 할 때"
  },
  {
    "tags": [
      "초안인데 표지까지 붙어 있는 사람",
      "초안이라는 말 그대로 보내는 사람"
    ],
    "quotes": [
      "초안이에요. 거의 다 하긴 했는데요.",
      "아직 아무것도 안 정했는데 한번 보실래요?"
    ],
    "reads": [
      "정리된 안이나 핵심 예시를 만든 뒤 피드백을 받는 쪽을 더 골랐어요. 내 화면에서는 아직 초안인데 받는 사람은 “이거 거의 완성 아냐?”라고 할 법한 장면. 무엇을 말하려는지 보이는 상태로 꺼내고 싶은 쪽이에요. 보여주기 전 혼자 한 수정은 결과물에만 조용히 쌓여 있어요.",
      "만드는 중인 초안이나 문제 자체부터 공유하는 쪽을 더 골랐어요. 빈칸도 고민도 그대로 있는 안을 대화 자리에 가져가는 장면이 어울려요. 이때 “초안입니다”는 정말로 초안이라는 뜻. 지금 같이 얘기하면서 방향을 고르자는 초대에 가까워요."
    ],
    "same": [
      "서로 초안이라고 보내고 최종본 같은 걸 받는 조합",
      "빈칸 있는 초안 두 개를 붙여보는 조합"
    ],
    "opposite": "“이게 초안이야?”와 “벌써 다 정한 거야?”",
    "scene": "처음으로 안을 공유하려고 할 때"
  },
  {
    "tags": [
      "바꾸기 전에 체크부터 하는 사람",
      "되돌릴 버튼 찾고 눌러보는 사람"
    ],
    "quotes": [
      "바꾸면 어디에 영향 가는지만 볼게요.",
      "작게 써보고 별로면 돌아오죠."
    ],
    "reads": [
      "새 방법을 쓰기 전에 조건과 영향을 확인하는 쪽을 더 골랐어요. 다들 바꾸자고 고개를 끄덕일 때 “잠깐, 이건 확인했어요?”를 꺼내는 장면이 어울려요. 변경 버튼 옆에 확인할 항목도 같이 보이는 쪽이에요. 시작 전 체크가 끝나면 그다음 얘기가 쉬워져요.",
      "작은 부분에 먼저 써보고 결과로 판단하는 쪽을 더 골랐어요. 되돌릴 수 있는 변화라면 긴 설명 대신 시험 결과 하나를 보고 싶은 장면이 어울려요. 머릿속의 찬반 표가 아직 반반이면, 작은 실험부터 열어보는 쪽이에요."
    ],
    "same": [
      "변경 버튼 앞에서 체크리스트가 합쳐지는 조합",
      "한번 써보고 얘기하자는 말이 동시에 나오는 조합"
    ],
    "opposite": "한 명은 영향 확인, 한 명은 시험 결과 들고 옴",
    "scene": "되돌릴 수 있는 새 방법을 제안받았을 때"
  },
  {
    "tags": [
      "아이디어에 폴더부터 만드는 사람",
      "닫힌 안건에도 새 탭 여는 사람"
    ],
    "quotes": [
      "잠깐만요. 지금 나온 거 한번 묶어볼게요.",
      "이 방향도 한번 볼 수 있지 않을까요?"
    ],
    "reads": [
      "여러 의견이 나오면 비슷한 주제로 묶거나 빠진 조건을 짚는 역할을 더 골랐어요. 이야기는 한참 했는데 무엇이 남았는지 모르겠을 때, 제목과 항목을 붙이는 장면이 어울려요. 새 의견이 하나 더 나오면 머릿속에서는 일단 어느 묶음에 들어갈지 보고 있는 쪽이에요.",
      "다른 관점이나 아직 안 나온 방법을 보태는 역할을 더 골랐어요. 안이 하나로 모이려는 순간 “다른 방식도 있을 것 같은데요” 하며 탭을 하나 더 여는 장면이 어울려요. 이미 나온 안을 닫기 전에 아직 안 본 가능성도 한번 꺼내보고 싶은 쪽이에요."
    ],
    "same": [
      "회의 끝나면 정리본이 두 개 생길 것 같은 조합",
      "닫으려던 안건에 새 탭 두 개 뜨는 조합"
    ],
    "opposite": "아이디어 발사대와 생각 수거반",
    "scene": "회의에서 여러 의견이 쏟아졌을 때"
  },
  {
    "tags": [
      "마지막 빈칸이 자꾸 보이는 사람",
      "첫 장이 비어 있으면 손이 가는 사람"
    ],
    "quotes": [
      "이거 두 가지만 더 채우면 진짜 끝나요.",
      "첫 안은 제가 한번 잡아볼게요."
    ],
    "reads": [
      "이미 있는 안을 채우거나 다듬는 구간을 더 골랐어요. 다 끝난 줄 알고 내려놓은 결과물에서 빈 조건이나 손볼 부분이 눈에 들어오는 장면이 어울려요. 새로운 첫 장보다 이미 있는 마지막 장에 손이 가는 쪽. 작은 수정이지만 실제로 쓸 수 있게 만드는 구간을 골랐어요.",
      "새 방법의 예시를 만들거나 아직 안 한 부분을 시작하는 구간을 더 골랐어요. 아무도 첫 줄을 안 쓰고 있을 때 일단 한 줄 꺼내놓는 장면이 어울려요. 백지에서 첫 안으로 넘어가는 구간에 더 손이 가는 쪽이에요. 이번 선택에서 끌린 건 아직 모양이 없는 부분이었어요."
    ],
    "same": [
      "마지막 검토가 한 번 더 추가되는 조합",
      "첫 안 후보가 동시에 두 개 생기는 조합"
    ],
    "opposite": "첫 장 쓰는 사람과 마침표 찍는 사람",
    "scene": "동료의 과제를 도울 수 있게 됐을 때"
  }
];
  const sceneArt=[
    ['reference-vs-prototype','자료를 찾는 햄스터와 시제품을 만든 햄스터','자료를 살펴보는 쪽','작은 예시를 먼저 만드는 쪽'],
    ['writing-vs-talking','긴 메시지를 쓰는 햄스터와 전화를 거는 햄스터','글로 정리하는 쪽','대화로 풀어가는 쪽'],
    ['bundled-vs-instant','질문을 묶음으로 보내는 햄스터와 한 건씩 배달하는 햄스터','질문을 모아 보내는 쪽','짧게 바로 확인하는 쪽'],
    ['full-plan-vs-next-step','전체 계획을 펼친 햄스터와 다음 발판을 놓는 햄스터','전체 길을 먼저 보는 쪽','다음 한 걸음부터 고르는 쪽'],
    ['polished-vs-rough-draft','정교한 초안을 보여주는 햄스터와 거친 초안을 꺼낸 햄스터','다듬은 뒤 보여주는 쪽','만드는 중부터 보여주는 쪽'],
    ['checking-vs-small-trial','변경 전 조건을 확인하는 햄스터와 작은 시험을 하는 햄스터','조건을 확인하는 쪽','작게 시험해보는 쪽'],
    ['organizing-vs-expanding','의견을 모으는 햄스터와 새 아이디어를 보태는 햄스터','생각을 묶어보는 쪽','가능성을 보태는 쪽'],
    ['finishing-vs-starting','모형을 마무리하는 햄스터와 첫 블록을 놓는 햄스터','마지막까지 다듬는 쪽','첫 안을 만들어보는 쪽']
  ];
  const care=[
    ['맡은 일을 어디서부터 이어받는지 알고 시작하고 싶은 선택일 수 있어요. 시작 전에 살핀 맥락도 그 일을 하는 시간의 일부니까요.','작더라도 눈앞에 하나 꺼내두면 동료도 거기에 말을 보탤 수 있어요. 첫 예시를 만드는 선택에는 함께 생각할 출발점을 마련하는 면도 있어요.'],
    ['그 자리에서 다 못 꺼낸 생각도 정리해 전하면 일에 남아요. 읽을 사람이 내 이유를 따라올 수 있게 준비하는 방식일 수 있겠어요.','아직 문장이 완벽하지 않아도 같이 답을 찾는 시간을 여는 선택이에요. 질문이 오갈 자리까지 포함해 생각하는 방식일 수 있겠어요.'],
    ['붙잡고 있는 일의 흐름을 이어가면서 필요한 확인도 놓치고 싶지 않은 선택일 수 있어요. 조용한 시간에 모아둔 질문도 협업의 한 부분이에요.','작은 확인 한 번으로 서로 같은 방향인지 알고 싶은 선택일 수 있어요. 혼자 멀리 간 뒤 돌아오는 일을 줄이고 싶은 마음도 담길 수 있겠어요.'],
    ['서로 무엇을 언제까지 하기로 했는지 눈앞에 두고 싶은 선택일 수 있어요. 다음 사람이 기다릴 시간을 미리 생각하는 방식으로도 쓸 수 있어요.','앞으로 새로 알게 될 것을 계획에 넣을 자리를 남겨둔 선택일 수 있어요. 오늘 얻은 정보를 다음 한 걸음에 쓰는 방식이에요.'],
    ['보여주기 전에 혼자 고친 부분은 잘 드러나지 않죠. 그래도 받는 사람이 무엇을 봐야 할지 알 수 있게 준비하는 손길일 수 있어요.','답이 아직 정리되지 않았을 때도 같이 볼 자리를 여는 선택이에요. 동료가 방향에 영향을 줄 수 있는 시간이 일찍 생겨요.'],
    ['내 한 번의 변경이 다른 사람의 일에 어디까지 닿는지 살피는 선택일 수 있어요. 확인하려고 잠깐 멈춘 시간에도 함께 일하는 사람이 들어 있어요.','작게 확인한 결과 하나를 가져오면 다음 대화가 구체적이 될 수 있어요. 시험 범위를 작게 잡아 다음 판단의 재료를 만드는 방식이에요.'],
    ['길게 나눈 이야기가 다음 행동으로 남도록 모아두는 역할이에요. 흩어진 말에 제목을 붙이는 일도 다음 사람이 이어받는 데 도움이 될 수 있어요.','이미 나온 안 옆에 아직 안 본 가능성을 놓아두는 역할이에요. 모두가 지나치려던 질문 하나가 다음 안의 시작이 될 수도 있어요.'],
    ['마지막의 작은 수정은 결과물을 쓰는 사람에게 닿아요. 첫 장만큼 눈에 띄지는 않아도 실제로 쓸 수 있는 상태까지 살피는 구간이에요.','첫 안이 생기면 동료들도 구체적으로 말을 얹을 수 있어요. 아무도 첫 줄을 못 쓰던 자리에 일단 한 줄을 놓는 역할이에요.']
  ];
  function illustrationFor(axis,side=null){const art=sceneArt[axis];return {key:art[0],src:`assets/${art[0]}.jpg`,alt:side===null?art[1]:art[side+2],crop:side,sides:art.slice(2),caption:side===null?'같은 일을 대하는 두 가지 방식':art[side+2]};}
  const index=d=>d.direction==='left'?0:d.direction==='right'?1:null;
  function axis(d){const side=index(d);return side===null?{quote:'이건 상황 따라 다를 것 같은데요.',read:'이 축에서는 세 상황의 답이 한쪽으로 모이지 않았어요. 늘 쓰는 모드 하나로 소개하기에는 다른 답도 같이 골랐거든요. 아래 실제 답을 보면, 어떤 상황에서는 기다리고 어떤 상황에서는 바로 움직였는지 차이를 볼 수 있어요.'}:{quote:cards[d.dim].quotes[side],read:cards[d.dim].reads[side]};}
  function personal(dims){const clear=dims.filter(d=>index(d)!==null).sort((a,b)=>b.strength-a.strength||a.dim-b.dim),top=clear[0];
    if(!top){const mixedAxis=[...dims].sort((a,b)=>{const spread=d=>Math.max(...d.evidence.map(e=>e.option.point))-Math.min(...d.evidence.map(e=>e.option.point));return spread(b)-spread(a)||a.dim-b.dim;})[0]?.dim??0;return {illustration:{...illustrationFor(mixedAxis),caption:'이 축에서도 상황에 따라 서로 다른 선택을 골랐어요.'},title:'한 가지 모드로는 소개가 안 되는 사람',axis:mixedAxis,direction:'mixed',quote:'정해진 모드 하나보다, 오늘 상황부터 볼게요.',tags:['상황에 따라 모드 전환','한 가지 유형으론 부족해'],paragraphs:['세 상황의 선택이 한쪽에 모이지 않은 관점이 많아요. 같은 사람도 과제의 익숙함이나 함께 일하는 동료에 따라 편한 방식이 달라질 수 있죠. 이번에는 어느 장면에서 다른 선택을 했는지 나눠보면 이야깃거리가 더 많겠어요.']};}
    const side=index(top),second=dims.find(d=>d.dim===Types.secondaryAxes[top.dim]),secondSide=index(second);
    const subtype=secondSide===null?null:Types.personal[top.dim][side][secondSide];
    return {typeId:`personal-${top.dim}-${side}-${secondSide===null?'mixed':secondSide}`,secondaryAxis:second.dim,
      illustration:illustrationFor(top.dim,side),secondaryIllustration:illustrationFor(second.dim,secondSide),
      acknowledgement:care[top.dim][side],title:subtype?subtype[0]:cards[top.dim].tags[side],axis:top.dim,direction:top.direction,
      quote:cards[top.dim].quotes[side],tags:[cards[top.dim].tags[side],secondSide===null?'두 번째 모습은 상황에 따라':cards[second.dim].tags[secondSide]],
      paragraphs:[subtype?subtype[1]:`‘${second.name}’에서는 세 답이 한쪽으로 모이지 않았어요. 대표 성향은 보이지만 이 관점에서 편한 방식은 상황에 따라 달랐어요. 이 부분을 정해진 두 번째 타입으로 붙이지 않고 실제 선택을 함께 보여드려요.`,cards[top.dim].reads[side]],
      request:subtype?subtype[2]:`‘${second.name}’에 대해서는 이번 과제에서 편한 방법을 먼저 물어봐주세요.`};
  }
  function pair(p,o,W,A,P,mode='recommended'){
    const a=P.analyze(p,W,A),b=P.analyze(o,W,A),m=W.match(p,o),friction=mode==='friction';
    const axes=a.map((d,i)=>({a:d,b:b[i],gap:m.gaps[i]}));
    const common=axes.filter(d=>index(d.a)!==null&&d.a.direction===d.b.direction).sort((x,y)=>(y.a.strength+y.b.strength)-(x.a.strength+x.b.strength)||x.gap-y.gap||x.a.dim-y.a.dim);
    const differences=axes.filter(d=>(!friction||d.a.dim<6)&&d.gap>1e-9).sort((x,y)=>y.gap-x.gap||x.a.dim-y.a.dim);
    const focus=(friction||mode==='different'?differences[0]:common[0])||differences[0]||axes[0],i=focus.a.dim,c=cards[i],ia=index(focus.a),ib=index(focus.b),opposite=ia!==null&&ib!==null&&ia!==ib;
    let title=friction?(opposite?c.opposite:'한 박자 맞추면 덜 삐걱거릴 듀오'):common[0]&&mode!=='different'?cards[common[0].a.dim].same[index(common[0].a)]:opposite?c.opposite:'매번 같은 모드는 아닌 상황별 듀오';
    const contrasts=[
      '같은 “시작하자”를 듣고 한 명은 지난 기록을 열고, 한 명은 예시를 만들기 시작하는 장면이에요. 나중에 만나면 “벌써 만들었어요?”와 “아직 자료 보고 있어요?”가 동시에 나올 법하죠. 출발 전에 필요한 재료의 양이 다른 조합이에요.',
      '한 명은 생각을 정리한 메시지를 보내고, 한 명은 “이거 잠깐 통화할까요?”를 보내는 장면이에요. 서로 친절하게 답하고 있는데 대화 채널이 엇갈릴 수 있어요. 같은 얘기도 글로 한번 보고 싶은 사람과 주고받으며 풀고 싶은 사람이 만났어요.',
      '한 명의 질문은 묶음배송인데 다른 한 명은 한 건씩 바로 도착해요. “점검 때 같이 보려던 건데”와 “지금 한마디면 끝날 것 같은데”가 동시에 성립하는 조합. 질문 내용보다 언제 묻고 답할지가 먼저 안 맞을 수 있어요.',
      '한 명은 전체 일정표를 펴고, 한 명은 당장 해볼 첫 칸을 고르는 장면이에요. 둘 다 계획 얘기를 하는데 확대 비율이 달라요. 다음 달까지의 길을 보고 싶은 쪽과 오늘 움직일 길부터 보고 싶은 쪽이 만났어요.',
      '같은 “초안”을 받았는데 한쪽은 거의 다 정리된 안을, 다른 한쪽은 고민이 그대로 적힌 빈칸 많은 안을 떠올려요. 그래서 “벌써 다 정한 거예요?”와 “아직 이 부분을 안 정한 거예요?”가 엇갈릴 수 있어요. 첫 공개의 기준부터 다른 조합이에요.',
      '한 명은 바뀌는 조건을 확인하고 있는데 다른 한 명은 작은 시험 결과를 들고 오는 장면이에요. “확인하고 바꾸자”와 “바꿔봐야 알지”가 마주 앉았어요. 이번에는 어느 범위까지 확인하고 어느 범위를 시험할지가 쟁점이 되겠어요.',
      '한 명이 나온 의견을 정리해서 닫으려는 순간, 다른 한 명이 새 안을 하나 더 꺼내요. 회의록의 “결정” 항목 옆에서 새 탭이 열리는 장면. 생각을 모으는 구간과 더 펼치는 구간을 다르게 고른 조합이에요.',
      '한 명은 이미 있는 안의 빈칸에, 다른 한 명은 아직 비어 있는 첫 장에 손이 가요. 도와준다고 모였는데 서로 보고 있는 페이지가 다른 장면이죠. 처음과 마무리 중 이번에 누가 어느 구간을 맡고 싶은지 물어볼 이야기가 있어요.'
    ];
    const sameFact=common[0]?Types.pair[common[0].a.dim].same[index(common[0].a)]: '두 분 모두 뚜렷하게 같은 방향으로 모인 축은 없었어요. 같은 선택이 나온 장면과 서로 달랐던 장면을 하나씩 고르면 대화를 시작하기 좋겠어요.';
    const gapFact=differences[0]?`둘의 다른 장면은 ‘${differences[0].a.name}’에서 나와요. ${p.name}님은 ‘${differences[0].a.label}’, ${o.name}님은 ‘${differences[0].b.label}’ 쪽으로 답했어요. 서로 ‘당연히 이쯤에는 알겠지’ 하는 타이밍이 다를 수 있는 부분이에요. 같은 결과를 보고 있어도 거기까지 가는 순서는 한번 말로 꺼내볼 만해요.`:'8개 축의 평균이 모두 같아요. 평균이 같은 만큼 마음까지 자동으로 읽힌다고 생각하기보다, 실제로 어떤 상황을 떠올렸는지 이야기해보세요.';
    const quoteFor=d=>index(d)===null?'어떤 상황인지부터 보고 골라볼까요?':cards[d.dim].quotes[index(d)];
    let paragraphs=mode==='different'?(differences.length?[opposite?contrasts[i]:gapFact,opposite?Types.pair[i].different:'평균 차이는 있지만 서로 정반대로 모인 응답은 아니에요. 실제 답을 보면서 어느 상황에서 다른 선택을 했는지 먼저 나눠보세요.']:[gapFact,sameFact]):[sameFact,gapFact];
    if(friction)paragraphs=[opposite?contrasts[i]:`${p.name}님과 ${o.name}님의 ‘${focus.a.name}’ 응답에는 차이가 있어요. 서로 정반대라고 부를 정도로 양쪽에 모인 답은 아니지만, 어느 상황에서 무엇을 골랐는지 보면 타이밍 차이를 짚어볼 수 있어요.`,common[0]?`그래도 만나는 지점은 있어요. ‘${common[0].a.name}’에서는 두 분 모두 ‘${common[0].a.label}’ 쪽을 더 골랐어요. 이 공통점에서 시작해 차이가 큰 지점의 약속을 하나씩 정해보세요.`:'뚜렷한 공통 방향은 아직 찾기 어려워요. 첫 과제부터 모든 방식을 맞추려 하기보다, 무엇부터 같이 확인할지 한 가지만 정해보세요.'];
    if(friction&&differences.length)title=opposite?Types.pair[i].title:'같은 쪽인 줄 알았는데, 간격이 다른 두 사람';
    const sameDirection=ia!==null&&ia===ib;
    const nextMove=mode==='different'&&opposite?Types.pair[i].different:mode==='different'&&!differences.length?'평균은 같아도 실제로 고른 답이 같은지 하나씩 비교해보세요. 차이가 없는데 서로 다른 역할을 맡아야 한다고 정하지는 않았어요.':Types.pair[i].repair;
    const typeId=mode==='telepathy'?`telepathy-${W.telepathyIds.map(id=>p.funAnswers[id]===o.funAnswers[id]?1:0).join('')}`:`${friction?'friction':mode==='different'?'different':'similar'}-${i}-${ia??'mixed'}-${ib??'mixed'}`;
    let chapter={heading:friction?'이 조합의 마찰을 줄일 약속':mode==='different'?'다른 선택을 함께 써볼 장면':'닮아서 편한 만큼, 같이 놓치지 않을 것',body:friction?`‘${focus.a.name}’에서 ${p.name}님은 ‘${focus.a.label}’, ${o.name}님은 ‘${focus.b.label}’로 답했어요. ${opposite?'어느 한쪽을 기준으로 맞추기보다 두 방식이 필요한 순서를 정해볼 수 있어요.':'같은 방향 안의 차이나 혼합 응답도 있으므로 두 분을 정반대 유형으로 붙이지 않았어요.'}`:mode==='different'?(opposite?Types.pair[i].different:gapFact):(sameDirection?Types.pair[i].same[ia]:sameFact),prompt:nextMove};
    if(mode==='telepathy'){
      title=Types.telepathyTitles[m.funSame];
      const shared=W.telepathyIds.filter(id=>p.funAnswers[id]===o.funAnswers[id]),differentFun=W.telepathyIds.filter(id=>p.funAnswers[id]!==o.funAnswers[id]);
      const sharedText=shared.map(id=>W.funQuestions[id].surveyNumber+'번').join('·');
      const differentText=differentFun.map(id=>W.funQuestions[id].surveyNumber+'번').join('·');
      paragraphs=[`다섯 재미 질문 중 ${m.funSame}개가 같았어요. ${shared.length?sharedText+'에서는 같은 답을 골랐어요. 선택한 이유까지 같을지는 이제 서로 물어볼 차례예요.':'같은 답은 없어요. 대신 서로의 선택 이유를 묻는 대화 소재가 다섯 개 생겼어요. 서로의 취향을 바꾸기보다 이유부터 들어보면 어떨까요?'}`,differentFun.length?differentText+'에서는 다른 답을 골랐어요. 같은 편을 찾는 재미와 다른 취향을 듣는 재미를 함께 봐요. 재미 선택의 일치 수로 업무 호흡이 좋고 나쁨을 정하지는 않아요.':'다섯 질문의 선택이 전부 같아도 떠올린 장면은 다를 수 있어요. 특히 혼자 쉴 때와 함께 쉴 때 무엇이 편한지 한 장면씩 나눠보세요. 취향 일치는 업무 성향 점수에 더하지 않아요.'];
      chapter={heading:shared.length?'같은 답 뒤에 숨은 서로의 이유':'다른 답으로 여는 첫 대화',body:shared.length?'같은 보기를 고른 질문 하나를 골라, 그 선택이 절실했던 최근의 장면을 서로 이야기해보세요. 선택이 같다는 사실보다 그 이유가 더 기억에 남을 수 있어요.':'각자 상대의 답 중 가장 궁금한 질문 하나를 골라보세요. 설득하기보다 “왜 그게 더 좋아요?”를 묻는 시간으로 써보면 좋겠어요.',prompt:shared.length?sharedText+' 중 하나를 골라 “최근 언제 이 선택이 생각났어요?”를 물어보세요.':differentText+' 중 하나를 골라 상대가 고른 이유를 먼저 들어보세요.'};
    }
    const replies=[['좋아요. 참고 링크는 제가 한곳에 모아둘게요.','좋아요. 첫 실험 끝나면 바로 같이 봐요.'],['읽고 생각할 시간까지 세트로 주세요!','좋아요. 이야기하다 나온 결론은 제가 적을게요.'],['집중 모드 켜고, 점검 시간에 만나요.','저도 궁금했어요. 지금 이 부분만 맞춰요.'],['그 일정표, 제 캘린더에도 넣을게요.','좋아요. 오늘 할 한 걸음만 같이 정해요.'],['첫 공개 날짜는 미리 잡아둘까요?','초안 환영이에요. 아직 지워도 되는 선이죠?'],['확인할 항목에 제 체크도 하나 얹을게요.','시험 범위랑 되돌릴 버튼만 같이 정해요.'],['좋아요. 저는 그 묶음에 이름부터 붙일게요.','저도 다른 안 하나 있어요. 일단 펼쳐봐요.'],['마지막 빈칸, 제가 체크할게요.','그 첫 안 옆에 제 실험도 붙여볼게요.']];
    const art=mode==='telepathy'?{key:'solo-vs-cafe',src:'assets/solo-vs-cafe.jpg',alt:'혼자 조용히 쉬는 햄스터와 카페에서 대화하는 햄스터',sides:['혼자 조용히 충전하기','동료와 카페에서 수다 떨기'],caption:'30번 · 쉬는 시간의 취향'}:illustrationFor(i);
    if(art&&opposite)art.caption=`왼쪽: ${ia===0?p.name:o.name}님 · 오른쪽: ${ia===1?p.name:o.name}님`;
    if(art&&ia!==null&&ia===ib)art.portraits=[{side:ia,name:p.name},{side:ib,name:o.name}];
    if(art&&!opposite&&(ia===null||ib===null))art.caption='한쪽에 고정되지 않은 응답도 있어 두 방식을 함께 봐요.';
    if(mode==='telepathy'){
      const left=p.funAnswers[2],right=o.funAnswers[2];
      delete art.portraits;
      if(left===right)art.portraits=[{side:left,name:p.name},{side:right,name:o.name}];
      art.caption=left===right?`30번 · 두 분 모두 ${art.sides[left]}`:`30번 · 왼쪽: ${left===0?p.name:o.name}님 · 오른쪽: ${left===1?p.name:o.name}님`;
    }
    return {typeId,chapter,title,illustration:art,acknowledgement:null,axis:i,direction:focus.a.direction,
      quote:friction?'방식이 다른 만큼, 약속 한 줄부터 맞춰봐요.':mode==='different'?'같은 목표에 서로 다른 출발점을 가져왔어요.':mode==='telepathy'?'일 말고 이 질문부터 해볼까요?':'익숙한 방식이 두 개, 미리 맞출 약속은 하나.',
      tags:mode==='telepathy'?[m.funSame+'개 같은 선택',p.funAnswers[2]===o.funAnswers[2]?'충전 방식도 같은 편':'충전 방식은 각자 취향']:[friction?'업무 리듬 조율 중':mode==='different'?'다른 관점 교환소':'함께 일하는 장면',ia===null?'상황에 따라 선택':c.tags[ia],ib===null?'상황에 따라 선택':c.tags[ib]],paragraphs,
      scene:mode==='telepathy'?{title:'자유 시간 한 시간이 생겼을 때',lines:[{name:p.name,text:p.funAnswers[2]===0?'저는 조용히 충전하고 올게요.':'저는 카페 갈 사람부터 찾아볼게요.'},{name:o.name,text:o.funAnswers[2]===0?'저도 제 방식으로 쉬고 다시 만나요.':'저는 커피 마시며 얘기하다 올게요.'}]}:{title:(friction?'먼저 약속을 맞춰본다면 · ':mode==='different'?'서로의 방식을 나눠본다면 · ':'익숙하게 시작한다면 · ')+c.scene,lines:[{name:p.name,text:quoteFor(focus.a)},{name:o.name,text:sameDirection?replies[i][ib]:quoteFor(focus.b)},{name:'둘이 맞춰볼 약속',text:nextMove}]},focus:i,common:common[0]?.a.dim??null,different:differences[0]?.a.dim??null};
  }
  function mascot(){return '';}
  const api={personal,pair,mascot,axis,illustrationFor};root.ResultFlair=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
