// Edit interface text and interview copy for each language here.
const translations = {
  ko: {
    description: '유학생과의 인터뷰를 바탕으로 낯선 캠퍼스에서 시작한 대학 생활을 과거, 현재, 미래로 소개.',
    skip: '본문으로 건너뛰기',
    navigation: '주 메뉴',
    chooseLanguage: '언어 선택',
    homeTitle: '당신을 위한 편지',
    homeHeading: '당신을 위한 편지',
    introAction: '시작 화면',
    homeLead: '먼저 이국의 학교로 온 사람들로부터 도착한 편지',
    homeIntro: '낯설기만 했던 과거부터 한 명의 학생이 되어가는 현재, 그리고 학교를 통해 더욱 성장해나갈 우리의 미래.\n우리의 과거와 현재, 미래에 대한 이야기.',
    gallery: '인터뷰 사진',
    musicPlayer: '배경 음악 플레이어',
    musicNowPlaying: '지금 재생 중',
    musicPlay: '배경 음악 재생',
    musicPause: '배경 음악 일시 정지',
    musicVolume: '음량',
    musicSeek: '재생 위치',
    musicUnavailable: 'source/assets/home-bgm.mp3 파일을 추가해 주세요.',
    layout: '보기 방식',
    vertical: '세로',
    grid: '전체',
    verticalTip: '스크롤로 편지를 탐색하고 사진을 눌러 이야기를 읽으세요.',
    gridTip: '사진을 눌러 이야기를 읽으세요.',
    storyNavigation: '이야기 이동',
    previous: '이전 이야기',
    next: '다음 이야기',
    storyCount: '현재 이야기 번호',
    readStory: title => title + ' 인터뷰 읽기',
    back: '← 인터뷰 목록',
    backToList: '인터뷰 목록으로',
    nextCue: '다음 이야기　',
    interview: '인터뷰',
    interviewA: '인터뷰 A',
    interviewB: '인터뷰 B',
    selectInterview: '인터뷰 대상자 선택',
    answerPending: '인터뷰 답변 추가 예정',
    imagePending: '사진 추가 예정',
    imageError: '사진을 불러올 수 없습니다',
    stickerImages: '인터뷰 사진 스티커',
    stickerPlaceholder: '스티커 사진',
    stickerMoveHint: '드래그하거나 방향키로 위치를 옮길 수 있습니다.',
    participantName: '참가자 이름',
    participantDepartment: '참가자 소속 학과',
    participantThanks: '귀중한 시간을 내주어 감사합니다.',
    recordingPending: '영상 추가 예정',
    recordingError: '영상을 불러올 수 없습니다.',
    aboutTab: '프로젝트 소개',
    aboutTitleFirst: '유학생을 위한',
    aboutTitleSecond: '선배의 이야기 속 우리 학교.',
    aboutLead: '는 유학생의 연대기를 과거, 현재, 미래를 기준으로 나누어 우리 학교로의 유학을 고민하고 있는 입학예정자들을 위한 이야기를 담은 편지입니다.',
    aboutIntro: '부산외국어대학교에 오기까지의 계기와 단순한 수업 외의 유학생만의 시간, 우리 학교를 통해 펼칠 본인들의 이야기를 담아냈습니다.',
    stories: {
      past: {
        topic: '과거의 이야기',
        caption: '우리의 학교로 오기까지의 우리, 자신만의 마음과 생각을 믿으며 이국의 땅으로',
        intro: '부산외국어대학교에 오기까지, 불안을 갖거나 기대감을 품은 저마다의 이야기.',
        questions: [
          { question: '부산외국어대학교를 어떻게 알게 되었나요?', answer: '러시아에 있는 대학교의 협력 학교 중 하나였어요. 유학을 고민하던 시기에 그 사실을 알게 되면서 부산외국어대학교를 처음 알아보기 시작했습니다. 어떤 곳에서 한국어를 배우고 지내게 될지 하나씩 찾아보는 과정은 막연했던 유학을 실제로 그려보게 해줬어요. 학교와 부산에 대해 알아갈수록 새로운 생활에 대한 기대도 조금씩 커졌습니다.' },
          { question: '부산외국어대학교를 선택한 이유는 무엇인가요?', answer: '한국어 공부를 더 하고 싶었고, 부산에서 살아보고 싶었기 때문이에요. 수업에서 배운 표현을 일상에서도 사용하고, 한국어로 사람들과 이야기하며 배움을 이어가고 싶었습니다. 부산은 공부뿐 아니라 새로운 도시의 생활을 경험할 수 있는 곳으로 느껴졌어요. 한국어를 계속 공부하고 부산에서 생활해보고 싶다는 두 가지 바람이 학교를 선택하는 데 큰 이유가 됐습니다.' },
          { question: '우리 학교에 처음 왔을 때 어떤 느낌이었죠?', answer: '처음 학교에 왔을 때 외관이 정말 예쁘다고 생각했어요. 학교 규모가 너무 크지도 작지도 않아서 수업이 끝난 뒤 다음 강의실로 이동하기에도 편했습니다. 처음에는 건물과 교실을 익히는 것만으로도 낯설었는데, 이동이 어렵지 않아 조금씩 학교에 적응할 수 있었어요. 어학당 교수님들도 친절하셨고, 모르는 것을 편하게 물어볼 수 있어 든든했습니다. 기숙사도 비교적 신축이라 쾌적했고, 수업을 마친 뒤 편히 쉴 수 있었어요. 캠퍼스 풍경과 수업 동선, 교수님과 기숙사까지 전반적으로 좋은 첫인상으로 남았습니다.' }
        ],
        questionsB: [
          { question: '부산외국어대학교를 어떻게 알게 되었나요?', answer: '교환 협정이 맺어진 학교가 부산외국어대학교뿐이어서 자연스럽게 알게 되었습니다. 선택지를 비교하기보다 협정교를 통해 부산외대와 먼저 인연을 맺게 된 셈이에요. 학교에 대해 알아보고 교환학생 생활을 준비하면서, 이곳에서 어떤 시간을 보내게 될지 조금씩 구체적으로 상상할 수 있었습니다. 처음에는 협정교라는 사실이 계기였지만, 학교를 알아가는 과정 자체가 새로운 도전을 기대하게 만들었습니다.' },
          { question: '부산외국어대학교를 선택한 이유는 무엇인가요?', answer: '교환학생으로 왔을 때는 부산외국어대학교 외에 선택지가 없었습니다. 이후 대학원 진학을 생각했을 때는 장학금과 관련된 혜택이 선택에 큰 영향을 준 것 같아요. 학업을 이어가는 데 필요한 비용과 여건을 함께 생각해야 했기 때문에, 장학 지원은 앞으로의 계획을 세우는 데 중요한 기준이 되었습니다. 교환학생으로 시작한 학교와의 인연이 대학원 선택으로 이어졌고, 현실적인 지원도 그 결정을 뒷받침해주었습니다.' },
          { question: '우리 학교에 처음 왔을 때 어떤 느낌이었죠?', answer: '건물들이 정말 예뻤고, 외국인 학생을 지원하는 팀이 국가별로 마련되어 있다는 점이 좋았습니다. 교환학생으로 왔을 당시 국제학생지원팀에서 실제로 도움을 많이 받았어요. 낯선 환경에서는 서류나 생활 관련해 어디에 물어봐야 할지 막막할 때가 있는데, 필요한 도움을 받을 수 있는 곳이 있다는 점이 든든했습니다. 지금도 학교를 지나가다 보면 많은 외국인 학생들이 그 팀을 찾아가는 모습을 볼 수 있습니다. 학생들이 필요할 때 도움을 구하고 있다는 걸 볼 때마다, 학교 안에 그런 지원이 계속 이어지고 있다는 생각이 들어 반갑습니다.' }
        ]
      },
      present: {
        topic: '현재의 이야기',
        caption: '다른 나라, 같은 사람, 낯설지만 설레고, 두렵지만 새로운 나의 학교',
        intro: '부산외대의 학생으로써의 나 자신과, 유학생으로써의 나.',
        questions: [
          { question: '수업은 어떤가요? 인상 깊었거나 힘들었던 점이 있나요?', answer: '처음 왔을 때는 한국어를 잘하지 못해 말하거나 수업 내용을 이해하는 데 어려움이 있었습니다. 수업 난이도도 꽤 있다고 느꼈던 것 같아요. 한국어를 충분히 공부하고 온 뒤 수업을 시작했다기보다, 부산에 온 뒤 수업과 생활 속에서 조금씩 더 많이 배우며 익숙해진 편입니다. 처음에는 모르는 표현이 많아 긴장했지만, 계속 듣고 말하다 보니 전보다 이해할 수 있는 부분이 늘어가는 것이 느껴졌습니다.' },
          { question: '기숙사 생활은 어떤가요?', answer: '2년 동안 기숙사에서 지냈는데 정말 좋았습니다. 1층에 라운지가 있어 여러 나라에서 온 친구들뿐 아니라 한국인 친구들과도 만날 수 있는 장소였어요. 방에서 쉬는 것과는 다른 분위기라 자연스럽게 사람들과 이야기를 나누고 친해질 수 있었습니다. 기숙사는 잠만 자는 곳이 아니라 학교 안에서 다양한 친구들을 만나고 함께 시간을 보낼 수 있는 생활 공간으로 기억에 남아 있습니다.' },
          { question: '교류 프로그램이나 한국인·외국인 친구들과 교류한 경험이 있나요?', answer: '주로 기숙사 라운지와 동아리에서 한국인 친구들을 만났습니다. 라운지에서 마주쳐 이야기를 나누거나 동아리 활동을 함께하면서 자연스럽게 교류할 기회가 생겼어요. 따로 큰 계획을 세우지 않아도 일상적으로 얼굴을 보고 인사를 나누는 시간이 쌓이면서 친구들과 가까워질 수 있었습니다.' },
          { question: '아르바이트를 하고 있나요? 어떤 일을 하나요?', answer: '예전에는 고깃집과 술집에서 아르바이트를 했고, 지금은 학교 국제교류팀에서 인턴십으로 근무하고 있습니다. 서로 다른 환경에서 일하면서 사람들과 소통하는 경험을 쌓을 수 있었고, 지금은 학교 안에서 유학생들과 가까운 업무를 접하고 있어요. 학생으로 학교를 다니는 것과는 또 다른 시선으로 캠퍼스를 경험하고 있습니다.' },
          { question: '한국에서 취미나 자주 놀러 가는 곳이 있나요?', answer: '쉬는 날에는 친구를 만나 식사를 하거나 드라마를 보며 시간을 보내요. 부산대나 서면에 놀러 가는 것도 좋아합니다. 친구와 맛있는 것을 먹고 이야기를 나누거나, 익숙한 동네를 벗어나 다른 분위기의 장소를 둘러보는 것이 일상의 즐거움이에요. 바쁜 학기 중에도 이런 시간이 좋은 휴식이 됩니다.' },
        ],
        questionsB: [
          { question: '수업은 어떤가요? 인상 깊었거나 힘들었던 점이 있나요?', answer: '힘들었던 점은 없었고, 교환학생 때 수업을 들으며 재미있게 한국어를 배울 수 있었습니다. 일본어 학부 탄뎀 수업뿐 아니라 일반 교양 탄뎀 수업에서도 한국인, 중국인 등 여러 나라에서 온 학생들과 함께 공부했어요. 서로 다른 언어와 문화를 가진 학생들이 짝을 이루어 배우는 방식이 특히 인상 깊었습니다. 수업에서 자연스럽게 대화하고 함께 활동하면서 한국어를 즐겁게 익힐 수 있었습니다.' },
          { question: '기숙사 생활은 어떤가요?', answer: '기숙사가 신축이라 비교적 깔끔하게 생활할 수 있었고, 지하 1층에 편의시설이 갖춰져 있어 좋았습니다. 생활에 필요한 시설을 가까이에서 이용할 수 있어 편리했고, 기숙사 안에서 공부하거나 쉬는 일상을 꾸리기에도 괜찮았습니다. 낯선 곳에서 지내는 유학생에게 깔끔하고 편리한 생활 환경이 있다는 점이 도움이 됐습니다.' },
          { question: '아르바이트를 하고 있나요? 어떤 일을 하나요?', answer: '교환학생 때는 아르바이트를 할 수 없었고, 대학원에 들어온 뒤 카페 아르바이트와 학교 인턴십을 하고 있습니다. 학업과 일을 함께 하다 보면 시간을 나누어 쓰는 것이 중요하다고 느껴요. 카페와 학교에서 각각 다른 사람들을 만나며 새로운 경험을 쌓고 있고, 두 활동 모두 지금의 대학원 생활을 이루는 한 부분이 되었습니다.' },
          { question: '쉬는 날에는 어떤 취미 생활을 하나요?', answer: '요즘은 요리에 빠져 있어 일본 요리를 주로 만드는 것이 취미입니다. 오코노미야끼와 카레를 특히 좋아해요. 재료를 준비하고 직접 만들어 먹는 과정이 재미있고, 완성한 음식을 즐기며 쉬는 시간이 기분 전환이 됩니다. 새로운 요리를 하나씩 시도해보는 것도 요즘의 작은 즐거움입니다.' },
          { question: '자주 놀러 가는 곳은 어디인가요?', answer: '바닷가를 좋아해서 광안리에 자주 놀러갑니다. 대학원 과제나 발표를 준비하다가 지치면 바닷가 근처 카페에 가서 잠시 쉬곤 해요. 바다를 바라보며 머리를 식히고 나면 다시 할 일을 시작할 힘을 얻을 수 있습니다. 광안리는 공부로 바쁜 일상에서 잠깐 숨을 고를 수 있는 장소입니다.' }
        ]
      },
      future: {
        topic: '미래의 이야기',
        caption: '인생에 스쳐지나갈 뿐이 아닌, 미래를 향한 발돋음이 될 이 곳',
        intro: '정착과 귀국, 아직 멀게만 느껴질 수도 있지만, 동시에 유학을 준비하는 우리에겐 필요한 이야기.',
        questions: [
          { question: '유학생 생활이 끝난 뒤에는 한국에 남을 생각인가요, 돌아갈 생각인가요?', answer: '한국에서 취직하고 싶습니다. 유학생으로 지내며 공부하고 생활했던 경험을 앞으로의 진로와 연결해보고 싶어요. 아직 준비해야 할 일들이 있겠지만, 한국에서 계속 일하며 생활하는 미래를 생각하고 있습니다.' },
          { question: '한국에서 남기로 한 이유가 무엇이죠?', answer: '졸업 후에는 화장품 회사에서 일해보고 싶어 한국에서 취업하는 방향으로 생각하고 있습니다. 관심을 갖고 있는 분야에서 경험을 쌓으며 한국에서 생활을 이어가고 싶어요. 만약 그 계획이 뜻대로 되지 않더라도, 러시아에서 한국과 관련된 일을 하며 살아가는 길도 생각해두고 있습니다. 어느 곳에 있든 지금까지 쌓은 한국어와 유학 경험을 진로에 연결하고 싶습니다.' },
          { question: '부산외국어대학교가 유학생에게 어떤 영향을 주었는지 궁금합니다.', answer: '2년 동안 즐거운 유학 생활을 할 수 있었고, 그 시간은 한국어 실력을 키우는 데에도 큰 도움이 됐습니다. 수업과 일상에서 한국어를 계속 사용하며 조금씩 자신감을 얻었고, 새로운 환경에서 스스로 해나가는 경험도 쌓을 수 있었어요. 러시아에 돌아간다면 한국어 교육자가 되는 진로를 생각하고 있습니다. 부산외대에서 보낸 시간이 그 목표를 떠올리는 데 좋은 영향을 주었고, 앞으로의 길을 구체적으로 그려보는 계기가 되었습니다.' }
        ],
        questionsB: [
          { question: '유학생 생활이 끝난 뒤에는 한국에 남을 생각인가요, 돌아갈 생각인가요?', answer: '한국에 남을 생각입니다. 아직 어떤 진로를 선택할지는 고민하고 있지만, 한국에서 생활을 이어가며 제가 잘할 수 있는 일을 찾아보고 싶어요. 대학원에서의 경험을 바탕으로 여러 가능성을 차근차근 살펴보며 앞으로의 방향을 결정해가려 합니다.' },
          { question: '한국에서 남기로 한 이유가 무엇이죠?', answer: '통번역과를 선택했지만, 졸업 후에도 통번역 분야에서 일할지는 아직 고민 중입니다. 전공에서 배운 언어와 경험을 살릴 수 있는 길을 생각해보는 한편, 제 관심과 적성에 맞는 진로가 무엇인지도 함께 알아가고 있어요. 진로를 열어둔 채 한국에서 공부하고 생활하며 가능한 선택지를 찾아가는 중입니다.' },
          { question: '통번역과를 선택한 이유나 계기는 무엇인가요?', answer: '교환학생 시절의 즐거웠던 기억과 한국어를 더 전문적으로 배우고 싶다는 마음이 통번역과를 선택한 계기였습니다. 교환학생으로 지내며 한국어와 한국 문화를 가까이에서 접한 경험이 오래 기억에 남았어요. 언어를 체계적으로 공부하고, 서로 다른 언어를 잇는 방법을 배워보고 싶다는 생각이 대학원 진학으로 이어졌습니다.' },
          { question: '부산외국어대학교가 당신에게 어떤 영향을 주었는지 궁금합니다.', answer: '한국에서 대학원을 졸업한 경험은 앞으로 일본에 가게 되더라도 한국과 관련된 일을 하는 데 큰 도움이 될 것 같습니다. 한국어와 한국에 대해 공부하며 쌓은 지식뿐 아니라, 한국에서 생활하고 다양한 사람들과 만난 경험도 소중한 자산이 되었어요. 이곳에서 보낸 시간이 앞으로 한국과 일본을 잇는 일을 생각해보는 기반이 되었습니다.' }
        ]
      },
      'thanks-for': {
        topic: '목소리가 담긴 기록',
        caption: '우리와 함께 해준 사람들의 기록',
        intro: '인터뷰에 참가해준 유학생 선배들의 이야기를 직접 들어봅시다.'
      }
    }
  },

  ja: {
    description: '留学生へのインタビューをもとに、見知らぬキャンパスで始まった大学生活を、過去・現在・未来の視点から紹介します。',
    skip: '本文に移動',
    navigation: 'メインメニュー',
    chooseLanguage: '言語を選択',
    homeTitle: 'あなたへの手紙',
    homeHeading: 'あなたへの手紙',
    introAction: 'イントロ画面',
    homeLead: 'ひと足先に異国の大学へやって来た人たちから届いた手紙',
    homeIntro: '何もかもが見慣れなかった過去、少しずつ一人の学生になっていく今、そして大学でさらに成長していく私たちの未来。\n私たちの過去と現在、そして未来の物語。',
    gallery: 'インタビュー写真',
    musicPlayer: 'BGMプレーヤー',
    musicNowPlaying: '再生中',
    musicPlay: 'BGMを再生',
    musicPause: 'BGMを一時停止',
    musicVolume: '音量',
    musicSeek: '再生位置',
    musicUnavailable: 'source/assets/home-bgm.mp3 を追加してください。',
    layout: '表示方法',
    vertical: '縦表示',
    grid: '一覧',
    verticalTip: 'スクロールして手紙を探し、写真を選ぶと物語を読めます。',
    gridTip: '写真を選ぶと物語を読めます。',
    storyNavigation: '物語の切り替え',
    previous: '前の物語',
    next: '次の物語',
    storyCount: '表示中の物語の番号',
    readStory: title => title + 'のインタビューを読む',
    back: '← インタビュー一覧',
    backToList: 'インタビュー一覧に戻る',
    nextCue: '次の物語　',
    interview: 'インタビュー',
    interviewA: 'インタビュー A',
    interviewB: 'インタビュー B',
    selectInterview: 'インタビュー対象者を選択',
    answerPending: 'インタビューの回答は後日掲載予定です',
    imagePending: '写真は後日掲載予定です',
    imageError: '写真を読み込めませんでした',
    stickerImages: 'インタビュー写真ステッカー',
    stickerPlaceholder: 'ステッカー写真',
    stickerMoveHint: 'ドラッグまたは矢印キーで位置を移動できます。',
    participantName: '参加者の名前',
    participantDepartment: '参加者の所属学科',
    participantThanks: '貴重なお時間を割いていただき、ありがとうございます。',
    recordingPending: '動画は後日掲載予定です',
    recordingError: '動画を読み込めませんでした。',
    aboutTab: 'プロジェクト紹介',
    aboutTitleFirst: '留学生の皆さんへ',
    aboutTitleSecond: '先輩たちの物語に見る、私たちの大学。',
    aboutLead: 'は、留学生の歩みを過去・現在・未来に分け、本学への留学を考えている入学予定の皆さんに届ける手紙です。',
    aboutIntro: '釜山外国語大学に来るきっかけ、授業の外で過ごす留学生ならではの時間、そしてこの大学を舞台にこれから紡いでいく一人ひとりの物語を綴りました。',
    stories: {
      past: {
        topic: '過去の物語',
        caption: '私たちの大学にたどり着くまで。自分の気持ちと考えを信じて、異国の地へ。',
        intro: '釜山外国語大学に来るまで、不安を感じたり期待をふくらませたりした、それぞれの物語。',
        questions: [
          { question: '釜山外国語大学をどのように知りましたか？', answer: 'ロシアにある大学の提携校の一つでした。留学を考えていた時期にそのことを知り、釜山外国語大学を調べ始めたのだと思います。韓国語を学びながらどんな場所で暮らすことになるのか、一つずつ調べるうちに、漠然としていた留学生活を具体的に思い描けるようになりました。大学や釜山について知るほど、新しい生活への期待も少しずつふくらみました。' },
          { question: '釜山外国語大学を選んだ理由は何ですか？', answer: '韓国語をもっと勉強したかったことと、釜山で暮らしてみたかったことが理由です。授業で学んだ表現を日常でも使い、韓国語で人と話しながら学び続けたいと思っていました。釜山なら、勉強だけでなく新しい街での暮らしも経験できると感じました。韓国語の勉強と釜山での生活、二つの希望が大学選びにつながりました。' },
          { question: '初めて大学に来たとき、どんな印象を持ちましたか？', answer: '初めて大学に来たとき、外観がとてもきれいだと思いました。大きすぎず小さすぎないので、授業の間に教室を移動するのも便利でした。最初は建物や教室を覚えるだけでも慣れないことでしたが、移動しやすかったおかげで少しずつ大学生活に慣れていけました。語学堂の先生方も親切で、分からないことを気軽に聞けるのが心強かったです。比較的新しい寮は快適で、授業の後にゆっくり休めました。キャンパスの景色や移動のしやすさ、先生や寮の印象も含め、全体的に好印象でした。' }
        ],
        questionsB: [
          { question: '釜山外国語大学をどのように知りましたか？', answer: '交換留学協定を結んでいる大学が釜山外国語大学だけだったため、自然と知ることになりました。いくつかの選択肢を比べたというより、協定校を通じてまず釜山外国語大学との縁ができたという感じです。大学について調べ、交換留学の準備をするうちに、ここでどんな時間を過ごすのか少しずつ具体的に想像できるようになりました。最初のきっかけは協定校だったことですが、大学を知っていく過程で新しい挑戦への期待も高まりました。' },
          { question: '釜山外国語大学を選んだ理由は何ですか？', answer: '交換留学生として来たときは、釜山外国語大学以外に選択肢がありませんでした。その後、大学院への進学を考えたときは、奨学金に関する支援が選択に大きく影響したと思います。学業を続けるために必要な費用や環境も考える必要があったので、奨学金は今後の計画を立てるうえで大切な判断材料でした。交換留学で始まった大学との縁が大学院選びにもつながり、現実的な支援もその決断を後押ししてくれました。' },
          { question: '初めて大学に来たとき、どんな印象を持ちましたか？', answer: '建物がとてもきれいで、外国人留学生を支援するチームが国ごとに設けられているのが良いと思いました。交換留学生として来たとき、国際学生支援チームには実際にたくさん助けてもらいました。慣れない環境では、書類や生活のことでどこに相談すればよいか迷うこともありますが、必要な支援を受けられる場所があるのは心強かったです。今でも大学を通りかかると、多くの留学生がそのチームを訪ねているのを見かけます。学生が必要なときに相談できる場所が今も活用されているのを見ると、うれしく感じます。' }
        ]
      },
      present: {
        topic: '現在の物語',
        caption: '国は違っても、同じ人間。知らないことばかりで、怖くもわくわくする、私の新しい大学。',
        intro: '釜山外国語大学の学生としての私と、留学生としての私。',
        questions: [
          { question: '授業はどうですか？印象に残っていることや大変だったことはありますか？', answer: '来たばかりの頃は韓国語があまりできず、話したり授業の内容を理解したりするのが難しかったです。授業の難易度もかなり高いと感じていたと思います。韓国語を十分に勉強してから授業を始めたというより、釜山に来てから授業や日常生活の中で少しずつ学び、慣れていった感覚です。最初は知らない表現が多く緊張しましたが、聞いたり話したりするうちに、以前より分かることが増えていくのを感じました。' },
          { question: '寮生活はどうですか？', answer: '2年間寮で過ごしましたが、とても良かったです。1階にラウンジがあり、さまざまな国から来た友人だけでなく、韓国人の友人とも出会える場所でした。部屋で休むのとは違う雰囲気があり、自然に人と話したり仲良くなったりできました。寮は寝るだけの場所ではなく、大学の中でいろいろな友人と出会い、一緒に時間を過ごせる生活の場として印象に残っています。' },
          { question: '交流プログラムや、韓国人・留学生と交流した経験はありますか？', answer: '主に寮のラウンジやサークルで韓国人の友人と出会いました。ラウンジで顔を合わせて話したり、サークル活動を一緒にしたりする中で、自然と交流する機会ができました。特別な計画を立てなくても、日常的に会って挨拶を交わす時間が重なり、友人との距離が少しずつ縮まっていきました。' },
          { question: 'アルバイトをしていますか？どんな仕事ですか？', answer: '以前は焼肉店や居酒屋でアルバイトをしていて、今は大学の国際交流チームでインターンとして働いています。異なる環境で働くことで、人とコミュニケーションを取る経験を積むことができました。今は大学の中で留学生に関わる仕事に触れていて、学生として過ごすのとはまた違う視点でキャンパスを経験しています。' },
          { question: '韓国での趣味や、よく出かける場所はありますか？', answer: '休みの日は友人と会って食事をしたり、ドラマを見たりして過ごします。釜山大学周辺や西面に出かけるのも好きです。友人とおいしいものを食べて話したり、いつもと違う雰囲気の場所を訪ねたりするのが日常の楽しみです。忙しい学期の中でも、こうした時間が良い気分転換になります。' },
        ],
        questionsB: [
          { question: '授業はどうですか？印象に残っていることや大変だったことはありますか？', answer: '大変だったことはなく、交換留学中の授業では楽しく韓国語を学ぶことができました。日本語学部のタンデム授業だけでなく、一般教養のタンデム授業でも、韓国や中国などさまざまな国の学生と一緒に学びました。異なる言語や文化を持つ学生同士がペアになって学ぶ方法が特に印象に残っています。授業で自然に会話し、一緒に活動する中で、韓国語を楽しく身につけることができました。' },
          { question: '寮生活はどうですか？', answer: '寮は新しく、比較的きれいな環境で生活できました。地下1階に便利な施設がそろっていたのも良かったです。必要な設備を近くで利用できて便利でしたし、寮の中で勉強したり休んだりする日常を過ごしやすかったです。慣れない場所で暮らす留学生にとって、清潔で便利な環境があるのは助けになりました。' },
          { question: 'アルバイトをしていますか？どんな仕事ですか？', answer: '交換留学生のときはアルバイトができませんでしたが、大学院に入ってからカフェのアルバイトと大学のインターンをしています。勉強と仕事を両立するには、時間の使い方が大切だと感じます。カフェと大学でそれぞれ違う人に出会い、新しい経験を重ねています。どちらも今の大学院生活を形づくる一部になっています。' },
          { question: '休みの日はどんな趣味を楽しんでいますか？', answer: '最近は料理に夢中で、日本料理をよく作るのが趣味です。お好み焼きとカレーを特に気に入っています。材料を準備して自分で作る過程が楽しく、完成した料理を食べながら過ごす時間が気分転換になります。新しい料理に少しずつ挑戦するのも、最近の小さな楽しみです。' },
          { question: 'よく出かける場所はどこですか？', answer: '海辺が好きなので、広安里によく出かけます。大学院の課題や発表の準備で疲れたときは、海辺のカフェに行って少し休みます。海を眺めて気分を切り替えると、またやるべきことに取り組む力が湧いてきます。広安里は忙しい勉強の合間に、ひと息つける場所です。' }
        ]
      },
      future: {
        topic: '未来の物語',
        caption: '人生の途中でただ通り過ぎる場所ではなく、未来への一歩を踏み出すきっかけとなる、この場所。',
        intro: 'そのまま暮らすか、母国へ帰るか。まだ先のことに思えるかもしれませんが、留学を準備する私たちにとって考えておきたい話です。',
        questions: [
          { question: '留学生活が終わった後、韓国に残る予定ですか？それとも帰国しますか？', answer: '韓国で就職したいです。留学生として勉強し生活した経験を、これからの進路につなげていきたいと思っています。まだ準備することはありますが、韓国で働きながら暮らしていく未来を考えています。' },
          { question: '韓国に残ることにした理由は何ですか？', answer: '卒業後は化粧品会社で働いてみたいので、韓国で就職する方向を考えています。関心のある分野で経験を積みながら、韓国での生活を続けたいです。もしその計画が思い通りにいかなくても、ロシアで韓国に関わる仕事をしながら暮らす道も考えています。どこで暮らすことになっても、これまで身につけた韓国語と留学の経験を将来につなげていきたいです。' },
          { question: '釜山外国語大学は留学生にどのような影響を与えましたか？', answer: '2年間、楽しい留学生活を送ることができ、その時間は韓国語の力を伸ばすうえでも大きな助けになりました。授業や日常生活で韓国語を使い続ける中で少しずつ自信がつき、新しい環境で自分で行動する経験も重ねられました。ロシアに帰ることになれば、韓国語教師になる道を考えています。釜山外国語大学で過ごした時間はその目標を思い描くきっかけとなり、これからの進路を具体的に考えるうえで良い影響を与えてくれました。' }
        ],
        questionsB: [
          { question: '留学生活が終わった後、韓国に残る予定ですか？それとも帰国しますか？', answer: '韓国に残るつもりです。まだ進路は迷っていますが、韓国で生活を続けながら自分に合う仕事を探していきたいです。大学院での経験をもとに、いくつかの可能性を一つずつ考え、これからの方向を決めていこうと思います。' },
          { question: '韓国に残ることにした理由は何ですか？', answer: '通訳・翻訳学科を選びましたが、卒業後も通訳や翻訳の仕事に就くかどうかはまだ考えているところです。専攻で学んだ言語や経験を生かす道を考える一方で、自分の関心や適性に合う進路についても探しています。選択肢を広く持ちながら、韓国で勉強し生活する中で、自分に合った道を見つけているところです。' },
          { question: '通訳・翻訳学科を選んだきっかけは何ですか？', answer: '交換留学中の楽しかった思い出と、韓国語を専門的に学びたいという気持ちが、通訳・翻訳学科を選んだきっかけです。交換留学で韓国語や韓国文化に身近に触れた経験が、今も心に残っています。言語を体系的に学び、異なる言語をつなぐ方法を学びたいと思ったことが、大学院への進学につながりました。' },
          { question: '釜山外国語大学はあなたにどのような影響を与えましたか？', answer: '韓国で大学院を卒業した経験は、将来日本に行くことになっても、韓国に関わる仕事をするうえで大きな助けになると思います。韓国語や韓国について学んだ知識だけでなく、韓国で生活し、さまざまな人と出会った経験も大切な財産になりました。この大学で過ごした時間は、これから韓国と日本をつなぐ仕事を考えるための土台になっています。' }
        ]
      },
      'thanks-for': {
        topic: '声を残す記録',
        caption: '私たちと時間をともにしてくれた人たちの記録。',
        intro: 'インタビューに参加してくれた留学生の先輩たちの話を、本人の声で聞いてみましょう。'
      }
    }
  },

  en: {
    description: 'Interviews with international students trace the past, present, and future of a university life that began on an unfamiliar campus.',
    skip: 'Skip to main content',
    navigation: 'Main navigation',
    chooseLanguage: 'Choose a language',
    homeTitle: 'A Letter for You',
    homeHeading: 'A Letter for You',
    introAction: 'Intro screen',
    homeLead: 'Letters from those who came to study in another country before us',
    homeIntro: 'From a past when everything felt unfamiliar, to the present as we find our footing as students, and on to a future in which we’ll keep growing through our time at university.\nA story about our past, present, and future.',
    gallery: 'Interview photos',
    musicPlayer: 'Background music player',
    musicNowPlaying: 'NOW PLAYING',
    musicPlay: 'Play background music',
    musicPause: 'Pause background music',
    musicVolume: 'Volume',
    musicSeek: 'Playback position',
    musicUnavailable: 'Add source/assets/home-bgm.mp3 to enable playback.',
    layout: 'View options',
    vertical: 'Vertical',
    grid: 'Grid',
    verticalTip: 'Scroll through the letters and select a photo to read its story.',
    gridTip: 'Select a photo to read its story.',
    storyNavigation: 'Browse stories',
    previous: 'Previous story',
    next: 'Next story',
    storyCount: 'Current story number',
    readStory: title => 'Read the interview: ' + title,
    back: '← All interviews',
    backToList: 'Back to all interviews',
    nextCue: 'Next story　',
    interview: 'Interview',
    interviewA: 'Interview A',
    interviewB: 'Interview B',
    selectInterview: 'Choose an interview participant',
    answerPending: 'Interview response coming soon',
    imagePending: 'Photo coming soon',
    imageError: 'This photo could not be loaded',
    stickerImages: 'Interview photo stickers',
    stickerPlaceholder: 'Sticker photo',
    stickerMoveHint: 'Drag or use the arrow keys to move.',
    participantName: 'Participant name',
    participantDepartment: 'Participant department',
    participantThanks: 'Thank you for taking the time to speak with us.',
    recordingPending: 'Video coming soon',
    recordingError: 'This video could not be loaded.',
    aboutTab: 'Overview',
    aboutTitleFirst: 'For international students',
    aboutTitleSecond: 'Our university through the stories of students who came before you.',
    aboutLead: ' is a letter to prospective students considering studying at our university. It follows international students’ journeys through their past, present, and future.',
    aboutIntro: 'It shares what brought them to Busan University of Foreign Studies, the time they make their own outside the classroom, and the stories they’ll go on to write here.',
    stories: {
      past: {
        topic: 'Stories of the Past',
        caption: 'The journeys that brought us to this university, trusting our own feelings and ideas as we set out for another country.',
        intro: 'Each person has their own story of coming to Busan University of Foreign Studies, with worries, hopes, or a little of both.',
        questions: [
          { question: 'How did you first hear about Busan University of Foreign Studies?', answer: 'It was one of the partner universities of my university in Russia. I learned about it while I was thinking about studying abroad, and that was when I began looking into it. As I explored what it might be like to study Korean and live there, studying abroad started to feel less like a distant idea and more like a real possibility. The more I learned about the university and Busan, the more excited I became about starting somewhere new.' },
          { question: 'Why did you choose Busan University of Foreign Studies?', answer: 'I wanted to continue studying Korean and experience living in Busan. I hoped to use what I learned in class in everyday life and keep learning by speaking Korean with people around me. Busan also seemed like a place where I could experience life in a new city as well as focus on my studies. Those two hopes—continuing my Korean studies and living in Busan—played a big part in my decision.' },
          { question: 'What was your first impression when you arrived at the university?', answer: 'The campus looked really beautiful when I first arrived. It was neither too big nor too small, so getting from one class to the next was convenient. At first, even learning the buildings and classrooms felt unfamiliar, but it was easy to get around, and that helped me settle in little by little. The language institute professors were kind, and it felt reassuring to be able to ask them questions. The relatively new dormitory was comfortable and gave me a pleasant place to rest after class. The campus, easy walks between classes, welcoming professors, and comfortable dorm all left me with a very positive first impression.' }
        ],
        questionsB: [
          { question: 'How did you first hear about Busan University of Foreign Studies?', answer: 'Busan University of Foreign Studies was the only university with an exchange agreement, so I came to know about it naturally. Rather than comparing several options, my connection with BUFS began through that exchange partnership. As I looked into the university and prepared for my exchange, I gradually began to picture the kind of time I might spend there. The partnership was the first reason I heard of BUFS, and learning more about it made me look forward to the new experience.' },
          { question: 'Why did you choose Busan University of Foreign Studies?', answer: 'When I came as an exchange student, BUFS was the only option available to me. Later, when I considered graduate school, scholarship benefits seem to have had a major influence on my decision. I also had to think about the costs and support I would need to continue my studies, so scholarship assistance became an important part of planning ahead. My connection with the university began with the exchange program and continued into my graduate school decision, with practical support helping make that choice possible.' },
          { question: 'What was your first impression when you arrived at the university?', answer: 'The buildings were beautiful, and I liked that there were teams supporting international students from different countries. When I was an exchange student, the International Student Support Team helped me a lot. In a new environment, it can be hard to know where to ask about paperwork or daily life, so having a place to turn to made me feel supported. Even now, when I walk by, I see many international students visiting the team. It is reassuring to see that students continue to make use of the support available to them.' }
        ]
      },
      present: {
        topic: 'Stories of the Present',
        caption: 'A different country, the same people. My new university feels unfamiliar, exciting, and a little daunting.',
        intro: 'Who I am as a student at Busan University of Foreign Studies, and who I am as an international student.',
        questions: [
          { question: 'How are classes? Has anything stood out or felt challenging?', answer: 'When I first arrived, I didn’t know much Korean, so speaking and understanding what was said in class were difficult. I think the classes felt quite challenging at first. Rather than arriving after studying Korean extensively, I felt that I learned more and more after coming here, through classes and daily life. I was nervous when so many expressions were unfamiliar, but as I kept listening and speaking, I began to notice that I could understand more than before.' },
          { question: 'What is dorm life like?', answer: 'I lived in the dormitory for two years, and I really enjoyed it. There is a lounge on the first floor, and I thought it was a great place to meet friends from different countries as well as Korean students. It had a different feel from staying in my room, and it was easy to start conversations and get to know people. I remember the dorm as more than a place to sleep: it was part of campus life where I could meet different people and spend time together.' },
          { question: 'Have you joined an exchange program or spent time with Korean and international students?', answer: 'I mostly met Korean friends in the dorm lounge and through clubs. We would run into each other in the lounge and talk, or take part in club activities together, so chances to connect came naturally. Even without making special plans, seeing familiar faces and greeting each other in everyday life helped us grow closer over time.' },
          { question: 'Do you have a part-time job? What kind of work do you do?', answer: 'I used to work at a Korean barbecue restaurant and a bar, and now I am an intern with the university’s International Exchange Team. Working in different settings has given me opportunities to communicate with many people. These days, I am involved in work connected to international students on campus, which lets me experience the university from a different perspective than I have as a student.' },
          { question: 'Do you have hobbies or favorite places to visit in Korea?', answer: 'On days off, I meet friends for a meal or watch dramas. I also like going to the area around Pusan National University or to Seomyeon. Sharing good food and conversation with friends, or exploring a place with a different atmosphere, has become one of the pleasures of everyday life. It is a nice way to rest during a busy semester.' },
        ],
        questionsB: [
          { question: 'How are classes? Has anything stood out or felt challenging?', answer: 'I did not find anything particularly difficult, and I enjoyed learning Korean in my classes as an exchange student. I took tandem classes in the Japanese department as well as general education tandem classes, where I studied with students from Korea, China, and other countries. It was especially memorable to learn in pairs with people who brought different languages and cultures. We could talk and take part in activities naturally, which made learning Korean fun.' },
          { question: 'What is dorm life like?', answer: 'The dormitory was relatively new, so I was able to live in a clean environment. I also liked that there were useful facilities on the basement level. Having those amenities nearby was convenient, and it made everyday life in the dorm comfortable for studying and relaxing. For an international student settling into an unfamiliar place, a clean and convenient living environment was helpful.' },
          { question: 'Do you have a part-time job? What kind of work do you do?', answer: 'I was not able to work part-time during my exchange, but after entering graduate school I started working at a café and doing an internship at the university. Balancing work and study has made me realize how important it is to manage my time. I meet different people in the café and at the university and continue to gain new experiences. Both activities have become part of my graduate school life.' },
          { question: 'What do you like to do on your days off?', answer: 'Lately I have been enjoying cooking, especially Japanese food. I particularly like making okonomiyaki and curry. I enjoy preparing the ingredients and making a meal myself, and taking time to enjoy what I have made helps me unwind. Trying new dishes one by one has become a small pleasure in my routine.' },
          { question: 'Where do you like to go most often?', answer: 'I love the coast, so I often go to Gwangalli. When I get tired while working on graduate assignments or preparing presentations, I go to a café by the beach to take a break. Looking out at the sea helps me clear my head and find the energy to get back to work. Gwangalli is a place where I can pause and catch my breath during a busy study routine.' }
        ]
      },
      future: {
        topic: 'Stories of the Future',
        caption: 'This place is more than a stop along the way. It’s where we take our first steps toward the future.',
        intro: 'Settling abroad or returning home may still feel far off, but it’s a choice worth thinking about as we prepare to study abroad.',
        questions: [
          { question: 'After your studies, would you like to stay in Korea or return home?', answer: 'I would like to find a job in Korea. I hope to connect the experience I have gained studying and living here as an international student with my future career. There is still preparation ahead, but I am thinking about a future where I continue working and living in Korea.' },
          { question: 'What is your reason for wanting to stay in Korea?', answer: 'After graduating, I would like to work for a cosmetics company, so I am hoping to build my career in Korea. I would like to gain experience in a field that interests me and continue making a life here. If that plan does not work out, I am also open to living in Russia and working in a Korea-related field. Wherever I end up, I hope to carry the Korean skills and study-abroad experience I have gained into my future career.' },
          { question: 'How has Busan University of Foreign Studies influenced you as an international student?', answer: 'I had an enjoyable two years studying abroad, and the experience helped me improve my Korean. Using Korean in class and in everyday life gradually built my confidence, and I also learned to navigate a new environment on my own. If I return to Russia, I think I may become a Korean-language educator. My time at BUFS helped shape that possibility and gave me many positive experiences to draw on as I think about my future.' }
        ],
        questionsB: [
          { question: 'After your studies, would you like to stay in Korea or return home?', answer: 'I plan to stay in Korea. I am still thinking about what career path to take, but I would like to continue living here while I explore the kind of work that suits me. I hope to consider the possibilities step by step, drawing on what I have learned in graduate school as I decide what comes next.' },
          { question: 'What is your reason for wanting to stay in Korea?', answer: 'I chose interpretation and translation as my major, but I am still deciding whether I want to work in that field after graduating. I am considering ways to use the languages and experience I have gained through my studies, while also exploring what matches my interests and strengths. For now, I am keeping my options open and looking for a path that feels right as I study and live in Korea.' },
          { question: 'What led you to choose interpretation and translation?', answer: 'I chose it because I have fond memories of my exchange student experience and wanted to study Korean in a more specialized way. The time I spent engaging with the Korean language and culture during my exchange has stayed with me. I wanted to study languages systematically and learn how to connect people across languages, and that interest led me to graduate school.' },
          { question: 'How has Busan University of Foreign Studies influenced you?', answer: 'Having completed graduate school in Korea, I think that experience will be a great help if I go to Japan and work in a Korea-related field. The knowledge I gained about the Korean language and Korea, along with my experience living here and meeting people from different backgrounds, has become a valuable asset. My time at BUFS has given me a foundation for thinking about work that connects Korea and Japan.' }
        ]
      },
      'thanks-for': {
        topic: 'A Record of Their Voices',
        caption: 'A record of the people who shared this time with us.',
        intro: 'Hear directly from the international students who came before us and took part in the interviews.'
      }
    }
  }
};
