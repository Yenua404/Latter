Ps. U
=====

실행
루트의 index.html을 열면 source/index.html로 이동합니다.
source/index.html을 바로 열어도 됩니다. 설치나 빌드 과정은 없습니다.

사진 추가
1. 사진 파일을 source/assets/에 넣습니다.
2. source/script.js 상단의 stories에서 원하는 이야기의 cover와 stickers를 찾습니다.
3. src에 assets/파일이름.jpg를, alt에 실제 사진을 설명하는 문구를 넣습니다.
   예: { src: 'assets/past-cover.jpg', alt: '부산외국어대학교 강의동 입구' }
   언어별 설명을 적으려면 alt를 { ko: '강의동 입구', ja: '講義棟の入口', en: 'Entrance to the lecture hall' } 형식으로 넣습니다.
   cover는 홈과 상세 화면 상단에 같이 표시됩니다.
   stickers는 Past, Present, Future 큰 사진의 아래 모서리에 겹쳐지는 사진입니다. 각 페이지에 두 자리가 있으며, 화면에서 드래그해 옮길 수 있습니다.
   페이지 주소는 #letter, #overview, #past, #present, #future, #thanks-for 형식입니다.

인터뷰 수정
공통 제목은 source/script.js의 stories에서 수정합니다.
source/translations.js의 ko, ja, en에 화면 문구가 있고, 각 언어의 stories에 주제, 소개, 질문과 답변이 있습니다.
각 이야기의 questions는 인터뷰 A, questionsB는 인터뷰 B의 문답입니다. questionsB를 생략하면 A와 같은 질문으로 B가 표시됩니다.
해당 언어의 answer에 실제 인터뷰 답변을 넣으면 상세 화면에 표시됩니다.

Thanks for 영상 추가
1. 영상 파일을 source/assets/에 넣습니다.
2. source/script.js의 Thanks for 아래 recordings에서 첫 번째와 두 번째 항목의 video에 각각 경로를 적습니다.
   예: video: 'assets/participant-1.mp4'
3. 같은 항목의 name과 department에 참가자 이름과 소속 학과를 적습니다.
   언어마다 표기를 달리하려면 사진 alt와 같은 ko, ja, en 형식을 사용합니다.

시작화면 글꼴
Broadcast Matter를 사용합니다. 제작자가 제공한 사용 안내에 따라 개인 용도로만 사용할 수 있으며, 상업적 사용에는 별도 라이선스가 필요합니다. 원본 안내는 source/assets/Broadcast_Matter_ReadMe.rtf에 포함되어 있습니다.
