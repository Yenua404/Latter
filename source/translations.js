// Edit interface text and interview copy for each language here.
const translations = {
  ko: {
    description: '유학생과의 인터뷰를 바탕으로 낯선 캠퍼스에서 시작한 대학 생활을 과거, 현재, 미래로 소개.',
    skip: '본문으로 건너뛰기',
    navigation: '주 메뉴',
    chooseLanguage: '언어 선택',
    homeTitle: '당신을 위한 편지',
    homeHeading: '당신을 위한 편지',
    introMessage: 'A letter for you has arrived.',
    introAction: '시작 화면',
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
    stickerImages: '인터뷰 사진 스티커',
    stickerPlaceholder: '스티커 사진',
    stickerMoveHint: '드래그하거나 방향키로 위치를 옮길 수 있습니다.',
    participantName: '참가자 이름',
    participantDepartment: '참가자 소속 학과',
    participantThanks: '귀중한 시간을 내주어 감사합니다.',
    recording: '영상',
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
          { question: '이 학교를 선택한 이유는 무엇인가요?', answer: '' },
          { question: '캠퍼스에 처음 도착한 날, 무엇이 가장 기억에 남나요?', answer: '' }
        ]
      },
      present: {
        topic: '현재의 이야기',
        caption: '다른 나라, 같은 사람, 낯설지만 설레고, 두렵지만 새로운 나의 학교',
        intro: '부산외대의 학생으로써의 나 자신과, 유학생으로써의 나.',
        questions: [
          { question: '이전에 다니던 학교와 수업 방식이 어떻게 달랐나요?', answer: '' },
          { question: '가장 기억에 남는 수업이나 과제가 있나요?', answer: '' }
        ]
      },
      future: {
        topic: '미래의 이야기',
        caption: '인생에 스쳐지나갈 뿐이 아닌, 미래를 향한 발돋음이 될 이 곳',
        intro: '정착과 귀국, 아직 멀게만 느껴질 수도 있지만, 동시에 유학을 준비하는 우리에겐 필요한 이야기.',
        questions: [
          { question: '수업이 없는 날에는 보통 어떻게 시간을 보내나요?', answer: '' },
          { question: '학교에서 친구들과 가까워진 계기가 있나요?', answer: '' }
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
    introMessage: 'あなたへの手紙が届きました。',
    introAction: 'イントロ画面',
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
    stickerImages: 'インタビュー写真ステッカー',
    stickerPlaceholder: 'ステッカー写真',
    stickerMoveHint: 'ドラッグまたは矢印キーで位置を移動できます。',
    participantName: '参加者の名前',
    participantDepartment: '参加者の所属学科',
    participantThanks: '貴重なお時間を割いていただき、ありがとうございます。',
    recording: '動画',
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
          { question: 'この大学を選んだ理由は何ですか？', answer: '' },
          { question: '初めてキャンパスに来た日、いちばん印象に残っていることは何ですか？', answer: '' }
        ]
      },
      present: {
        topic: '現在の物語',
        caption: '国は違っても、同じ人間。知らないことばかりで、怖くもわくわくする、私の新しい大学。',
        intro: '釜山外国語大学の学生としての私と、留学生としての私。',
        questions: [
          { question: '以前通っていた学校と、授業の進め方はどう違いましたか？', answer: '' },
          { question: '特に印象に残っている授業や課題はありますか？', answer: '' }
        ]
      },
      future: {
        topic: '未来の物語',
        caption: '人生の途中でただ通り過ぎる場所ではなく、未来への一歩を踏み出すきっかけとなる、この場所。',
        intro: 'そのまま暮らすか、母国へ帰るか。まだ先のことに思えるかもしれませんが、留学を準備する私たちにとって考えておきたい話です。',
        questions: [
          { question: '授業のない日は、普段どのように過ごしていますか？', answer: '' },
          { question: '大学で友人と親しくなったきっかけはありますか？', answer: '' }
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
    introMessage: 'A letter for you has arrived.',
    introAction: 'Intro screen',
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
    stickerImages: 'Interview photo stickers',
    stickerPlaceholder: 'Sticker photo',
    stickerMoveHint: 'Drag or use the arrow keys to move.',
    participantName: 'Participant name',
    participantDepartment: 'Participant department',
    participantThanks: 'Thank you for taking the time to speak with us.',
    recording: 'Video',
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
          { question: 'Why did you choose this university?', answer: '' },
          { question: 'What do you remember most about your first day on campus?', answer: '' }
        ]
      },
      present: {
        topic: 'Stories of the Present',
        caption: 'A different country, the same people. My new university feels unfamiliar, exciting, and a little daunting.',
        intro: 'Who I am as a student at Busan University of Foreign Studies, and who I am as an international student.',
        questions: [
          { question: 'How were classes different from those at your previous school?', answer: '' },
          { question: 'Is there a class or assignment that stands out in your memory?', answer: '' }
        ]
      },
      future: {
        topic: 'Stories of the Future',
        caption: 'This place is more than a stop along the way. It’s where we take our first steps toward the future.',
        intro: 'Settling abroad or returning home may still feel far off, but it’s a choice worth thinking about as we prepare to study abroad.',
        questions: [
          { question: 'How do you usually spend days when you don’t have class?', answer: '' },
          { question: 'What helped you become closer to your friends at university?', answer: '' }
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
