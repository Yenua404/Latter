// Edit interface text and interview copy for each language here.
const translations = {
  ko: {
    description: '유학생과의 인터뷰를 바탕으로 낯선 캠퍼스에서 시작한 대학 생활을 과거, 현재, 미래로 소개.',
    skip: '본문으로 건너뛰기',
    navigation: '주 메뉴',
    chooseLanguage: '언어 선택',
    homeTitle: '당신을 위한 편지',
    homeHeading: '당신을 위한 편지',
    homeLead: '먼저 이국의 학교로 온 사람들로부터 도착한 편지',
    homeIntro: '낯설기만 했던 과거부터 한 명의 학생이 되어가는 현재, 그리고 학교를 통해 더욱 성장해나갈 우리의 미래.\n우리의 과거와 현재, 미래에 대한 이야기.',
    gallery: '인터뷰 사진',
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
    answerPending: '인터뷰 답변 추가 예정',
    imagePending: '사진 추가 예정',
    imageError: '사진을 불러올 수 없습니다',
    aboutTab: '프로젝트 소개',
    aboutTitleFirst: '유학생을 위한',
    aboutTitleSecond: '선배의 이야기 속 우리 학교.',
    aboutLead: '는 유학생의 연대기를 과거, 현재, 미래를 기준으로 나누어 우리 학교로의 유학을 고민하고 있는 입학예정자들을 위한 이야기를 담은 편지입니다.',
    aboutIntro: '부산외국어대학교에 오기까지의 계기와 단순한 수업 외의 유학생만의 시간, 우리 학교를 통해 펼칠 본인들의 이야기를 담아냈습니다.',
    stories: {
      'first-semester': {
        topic: '도착과 적응',
        caption: '우리의 학교로 오기까지의 우리, 자신만의 마음과 생각을 믿으며 이국의 땅으로',
        intro: '처음 캠퍼스에 도착했을 때부터 새로운 학교에 익숙해지기까지의 이야기를 담습니다.',
        questions: [
          { question: '이 학교를 선택한 이유는 무엇인가요?', answer: '' },
          { question: '캠퍼스에 처음 도착한 날, 무엇이 가장 기억에 남나요?', answer: '' }
        ]
      },
      'in-class': {
        topic: '전공과 학업',
        caption: '다른 나라, 같은 사람, 낯설지만 설레고, 두렵지만 새로운 나의 학교',
        intro: '낯선 언어와 수업 방식에 적응하면서 어떤 경험을 했는지 들어봅니다.',
        questions: [
          { question: '이전에 다니던 학교와 수업 방식이 어떻게 달랐나요?', answer: '' },
          { question: '가장 기억에 남는 수업이나 과제가 있나요?', answer: '' }
        ]
      },
      'daily-life': {
        topic: '친구와 학교생활',
        caption: '인생에 스쳐지나갈 뿐이 아닌, 미래를 향한 발돋음이 될 이 곳',
        intro: '수업이 끝난 뒤 자주 가는 곳과 친구를 사귀며 쌓아 온 일상을 소개합니다.',
        questions: [
          { question: '수업이 없는 날에는 보통 어떻게 시간을 보내나요?', answer: '' },
          { question: '학교에서 친구들과 가까워진 계기가 있나요?', answer: '' }
        ]
      },
      'looking-ahead': {
        topic: '조언과 앞으로의 계획',
        caption: '우리와 함께 해준 사람들의 기록',
        intro: '유학을 준비하는 학생에게 전하고 싶은 조언과 앞으로의 계획을 묻습니다.',
        questions: [
          { question: '처음 유학을 준비하는 학생에게 어떤 조언을 해주고 싶나요?', answer: '' },
          { question: '남은 대학 생활에서 꼭 해보고 싶은 일은 무엇인가요?', answer: '' }
        ]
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
    homeLead: 'ひと足先に異国の大学へやって来た人たちから届いた手紙',
    homeIntro: '何もかもが見慣れなかった過去、少しずつ一人の学生になっていく今、そして大学でさらに成長していく私たちの未来。\n私たちの過去と現在、そして未来の物語。',
    gallery: 'インタビュー写真',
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
    answerPending: 'インタビューの回答は後日掲載予定です',
    imagePending: '写真は後日掲載予定です',
    imageError: '写真を読み込めませんでした',
    aboutTab: 'プロジェクト紹介',
    aboutTitleFirst: '留学生の皆さんへ',
    aboutTitleSecond: '先輩たちの物語に見る、私たちの大学。',
    aboutLead: 'は、留学生の歩みを過去・現在・未来に分け、本学への留学を考えている入学予定の皆さんに届ける手紙です。',
    aboutIntro: '釜山外国語大学に来るきっかけ、授業の外で過ごす留学生ならではの時間、そしてこの大学を舞台にこれから紡いでいく一人ひとりの物語を綴りました。',
    stories: {
      'first-semester': {
        topic: '到着と新生活',
        caption: '私たちの大学にたどり着くまで。自分の気持ちと考えを信じて、異国の地へ。',
        intro: '初めてキャンパスを訪れた日から、新しい大学に慣れるまでの話を聞きます。',
        questions: [
          { question: 'この大学を選んだ理由は何ですか？', answer: '' },
          { question: '初めてキャンパスに来た日、いちばん印象に残っていることは何ですか？', answer: '' }
        ]
      },
      'in-class': {
        topic: '専攻と学び',
        caption: '国は違っても、同じ人間。知らないことばかりで、怖くもわくわくする、私の新しい大学。',
        intro: '慣れない言葉や授業の進め方に少しずつ慣れていくなかで、どんな経験をしたのか聞きます。',
        questions: [
          { question: '以前通っていた学校と、授業の進め方はどう違いましたか？', answer: '' },
          { question: '特に印象に残っている授業や課題はありますか？', answer: '' }
        ]
      },
      'daily-life': {
        topic: '友人とキャンパスライフ',
        caption: '人生の途中でただ通り過ぎる場所ではなく、未来への一歩を踏み出すきっかけとなる、この場所。',
        intro: '授業が終わったあとによく行く場所や、友人との出会いを通じて形づくられた日常を紹介します。',
        questions: [
          { question: '授業のない日は、普段どのように過ごしていますか？', answer: '' },
          { question: '大学で友人と親しくなったきっかけはありますか？', answer: '' }
        ]
      },
      'looking-ahead': {
        topic: 'アドバイスとこれからの計画',
        caption: '私たちと時間をともにしてくれた人たちの記録。',
        intro: '留学を考えている学生に伝えたいことや、これからの計画を聞きます。',
        questions: [
          { question: '初めての留学を準備している学生に、どんなアドバイスを送りたいですか？', answer: '' },
          { question: '残りの大学生活で、ぜひやってみたいことは何ですか？', answer: '' }
        ]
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
    homeLead: 'Letters from those who came to study in another country before us',
    homeIntro: 'From a past when everything felt unfamiliar, to the present as we find our footing as students, and on to a future in which we’ll keep growing through our time at university.\nA story about our past, present, and future.',
    gallery: 'Interview photos',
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
    answerPending: 'Interview response coming soon',
    imagePending: 'Photo coming soon',
    imageError: 'This photo could not be loaded',
    aboutTab: 'Overview',
    aboutTitleFirst: 'For international students',
    aboutTitleSecond: 'Our university through the stories of students who came before you.',
    aboutLead: ' is a letter to prospective students considering studying at our university. It follows international students’ journeys through their past, present, and future.',
    aboutIntro: 'It shares what brought them to Busan University of Foreign Studies, the time they make their own outside the classroom, and the stories they’ll go on to write here.',
    stories: {
      'first-semester': {
        topic: 'Arrival and settling in',
        caption: 'The journeys that brought us to this university, trusting our own feelings and ideas as we set out for another country.',
        intro: 'From the day they arrived on campus to the moment their new university began to feel familiar.',
        questions: [
          { question: 'Why did you choose this university?', answer: '' },
          { question: 'What do you remember most about your first day on campus?', answer: '' }
        ]
      },
      'in-class': {
        topic: 'Majors and academic life',
        caption: 'A different country, the same people. My new university feels unfamiliar, exciting, and a little daunting.',
        intro: 'What was it like to get used to a new language and a different way of learning?',
        questions: [
          { question: 'How were classes different from those at your previous school?', answer: '' },
          { question: 'Is there a class or assignment that stands out in your memory?', answer: '' }
        ]
      },
      'daily-life': {
        topic: 'Friendship and campus life',
        caption: 'This place is more than a stop along the way. It’s where we take our first steps toward the future.',
        intro: 'The places students go after class and the routines they build as they make new friends.',
        questions: [
          { question: 'How do you usually spend days when you don’t have class?', answer: '' },
          { question: 'What helped you become closer to your friends at university?', answer: '' }
        ]
      },
      'looking-ahead': {
        topic: 'Advice and plans for the future',
        caption: 'A record of the people who shared this time with us.',
        intro: 'What students would tell someone preparing to study abroad, and what they hope to do next.',
        questions: [
          { question: 'What advice would you give someone preparing to study abroad for the first time?', answer: '' },
          { question: 'What’s something you’d like to do before you graduate?', answer: '' }
        ]
      }
    }
  }
};
