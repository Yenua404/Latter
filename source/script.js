'use strict';
// 수정 3. 화면별 안내와 메뉴 문구를 세 언어로 수정하세요.
const copy = {
  ko: {
    title:'학교 우편함 | School Post',
    openMail:'우체통 열기', closeMail:'우체통 닫기', chooseLanguage:'편지의 언어를 고르세요', openingLetter:'편지를 여는 중',
    languageMenu:'언어', archiveTitle:'편지가 도착했습니다.', archiveIntro:'편지지를 골라 펼쳐 보세요.',
    journey:'지나온 화면', journeyStart:'시작', journeyArchive:'메뉴',
    archiveTouch:'한 번 눌러 제목을 보고 다시 눌러 편지를 여세요.',
    chapters:'편지 목록', back:'편지 목록으로', photos:'편지 사진',
    help:'사진을 끌거나, 사진을 누른 뒤 놓을 곳을 누르세요. 방향키로도 옮길 수 있습니다.',
    picked:'사진을 놓을 곳을 고르세요.', placed:'사진을 옮겼습니다.', canceled:'사진 선택을 해제했습니다.'
  },
  ja: {
    title:'学校のポスト | School Post',
    openMail:'ポストを開く', closeMail:'ポストを閉じる', chooseLanguage:'手紙の言語を選んでください', openingLetter:'手紙を開いています',
    languageMenu:'言語', archiveTitle:'手紙が届きました。', archiveIntro:'手紙を選んで開いてください。',
    journey:'ここまでの経路', journeyStart:'最初', journeyArchive:'メニュー',
    archiveTouch:'一度タップすると題名が表示され、もう一度タップすると開きます。',
    chapters:'手紙の一覧', back:'手紙の一覧へ戻る', photos:'手紙の写真',
    help:'写真をドラッグするか、写真を押してから置きたい場所を押してください。矢印キーでも動かせます。',
    picked:'写真を置く場所を選んでください。', placed:'写真を移動しました。', canceled:'写真の選択を解除しました。'
  },
  en: {
    title:'School Post | A letter for you',
    openMail:'Open the mailbox', closeMail:'Close the mailbox', chooseLanguage:'Choose a language for your letters', openingLetter:'Opening your letter',
    languageMenu:'Language', archiveTitle:'A letter has arrived.', archiveIntro:'Choose a letter to open it.',
    journey:'Visited screens', journeyStart:'Start', journeyArchive:'Menu',
    archiveTouch:'Tap to see the title, then tap again to open the letter.',
    chapters:'Letters', back:'Return to all letters', photos:'Photos in the letter',
    help:'Drag a photo, or select it and tap where it should go. You can also move it with the arrow keys.',
    picked:'Choose where to place the photo.', placed:'Photo moved.', canceled:'Photo selection cleared.'
  }
};

// 수정 4. 각 편지의 제목, 본문, 질문·답변, 사진 설명을 채우세요.
const chapters = {
  past: {
    tab:'Past',
    text:{
      ko:{
        questions:[
          ['질문 1. 부산외국어대학교를 어떻게 알게 되었나요?', '답변  러시아 대학교의 협력학교 중 하나였습니다.'],
          ['질문 2. 부산외국어대학교를 선택한 이유는 무엇인가요?', '답변  한국어 공부를 더 하고 싶고, 부산에서 살아보고 싶었기 때문입니다.'],
          ['질문 3. 우리 학교에 처음 왔을 때 어떤 느낌이었죠?', '답변  너무 이쁘다고 생각했습니다. 대학교가 엄청 넓지 않아서 좋았고, 이뻤습니다. 어학당 선생님, 교수님, 기숙사 전체적으로 좋았습니다.']
        ],
        photos:['[학교 전경 예시]', '[학교 활동 사진]']
      },
      ja:{
        questions:[
          ['質問1. 釜山外国語大学をどのように知りましたか？', '回答　ロシアの大学の提携校の一つでした。'],
          ['質問2. 釜山外国語大学を選んだ理由は何ですか？', '回答　韓国語をもっと勉強したかったのと、釜山に住んでみたかったからです。'],
          ['質問3. 初めてこの大学に来たとき、どんな印象を持ちましたか？', '回答　とてもきれいだと思いました。キャンパスが広すぎないのもよかったですし、きれいでした。語学堂の先生方も、大学の先生方も、寮も、全体的によかったです。']
        ],
        photos:['[学校の外観の例]', '[学校活動の写真]']
      },
      en:{
        questions:[
          ['Question 1. How did you hear about Busan University of Foreign Studies?', 'Answer  It was one of the partner institutions of a Russian university.'],
          ['Question 2. Why did you choose Busan University of Foreign Studies?', 'Answer  I wanted to study Korean more and try living in Busan.'],
          ['Question 3. What was your first impression when you arrived at the university?', 'Answer  I thought it was really beautiful. I liked that the campus wasn’t too big, and it was lovely. Overall, I had a good impression of the language institute teachers, the professors, and the dormitory.']
        ],
        photos:['[Sample campus photo]', '[School activity photo]']
      }
    },
    photos:[
      {id:'campus', image:'campus', x:.27, y:.13, mobileX:.16, mobileY:.22, tilt:-5},
      {id:'activities', image:'landscape', x:.65, y:.38, mobileX:.77, mobileY:.36, tilt:3}
    ]
  },
  present: {
    tab:'Present',
    text:{
      ko:{title:'인터뷰', paragraphs:['[인터뷰 참여자 및 소개]'], questions:[['[질문 1]','[답변 1]'],['[질문 2]','[답변 2]']], photos:['[인터뷰 사진]']},
      ja:{title:'インタビュー', paragraphs:['[インタビュー相手の紹介]'], questions:[['[質問 1]','[回答 1]'],['[質問 2]','[回答 2]']], photos:['[インタビューの写真]']},
      en:{title:'Interview', paragraphs:['[Interview participant and introduction]'], questions:[['[Question 1]','[Answer 1]'],['[Question 2]','[Answer 2]']], photos:['[Interview photo]']}
    },
    photos:[{id:'interview', image:'interview', x:.56, y:.18, mobileX:.52, mobileY:.13, tilt:-1}]
  },
  future: {
    tab:'Future',
    text:{
      ko:{title:'앞으로의 이야기', paragraphs:['[학교의 비전과 목표]', '[향후 계획과 예정 활동]'], photos:['[미래 프로젝트 이미지]']},
      ja:{title:'これからの話', paragraphs:['[学校のビジョンと目標]', '[今後の計画と活動]'], photos:['[今後のプロジェクト画像]']},
      en:{title:'Looking ahead', paragraphs:['[School vision and goals]', '[Upcoming plans and activities]'], photos:['[Future project image]']}
    },
    photos:[{id:'project', image:'campus', x:.50, y:.12, mobileX:.50, mobileY:.12, tilt:0}]
  }
};

const $ = selector => document.querySelector(selector);
const opening = $('#opening');
const archive = $('#archive');
const reader = $('#reader');
const journeyDock = $('#journey-dock');
const journeyToggle = $('#journey-toggle');
const journey = $('#journey');
const journeySteps = [...journey.querySelectorAll('[data-step]')];
const visitedChapters = new Set();
const mailTrigger = $('#mail-trigger');
const closeMail = $('#close-mail');
const menu = $('#language-menu');
const envelopeStack = menu.querySelector('.envelopes');
const delivery = $('#delivery');
const letterSpread = reader.querySelector('.letter-spread');
const archiveFiles = [...archive.querySelectorAll('.file')];
const sheet = reader.querySelector('.sheet');
const letterIntro = reader.querySelector('.letter-intro');
const lastPanel = reader.querySelector('.flight-bottom');
const photoHelp = $('#photo-help');
const chapterTabs = [...reader.querySelectorAll('.chapter-tab')];
const pastLettering = $('#past-lettering');
const photoLayer = $('#photo-layer');
const status = $('#status');
const mobile = matchMedia('(max-width:750px)');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const languageNames = {ko:'한국어', ja:'日本語', en:'English'};
// 수정 6. 뚜껑은 앞쪽으로 열린 다음 내려가고, 닫을 때 같은 경로를 거꾸로 움직입니다.
const lidDuration = Number.parseFloat(getComputedStyle(opening).getPropertyValue('--door'));
const lidMotion = opening.querySelector('.mail-door').animate([
  {transform:'translateY(0) rotateX(0deg)',offset:0,easing:'cubic-bezier(.38,.12,.48,1)'},
  {transform:'translateY(0) rotateX(-102deg)',offset:.52,easing:'cubic-bezier(.42,.08,.63,.95)'},
  {transform:'translateY(27px) rotateX(-113deg)',offset:.74},
  {transform:'translateY(145px) rotateX(-116deg)',offset:1}
], {duration:lidDuration,fill:'both'});
lidMotion.pause();
lidMotion.currentTime = 0;
let language = 'ko';
let chapterId = 'past';
let cards = [];
let topLayer = 0;
let activeDrag = null;
let selectedCard = null;
let previewedFile = null;

function chapterLabel(chapter) {
  const title = chapter.text[language].title;
  return title ? chapter.tab + ' · ' + title : chapter.tab;
}

function translate() {
  const labels = copy[language];
  document.documentElement.lang = language;
  document.title = labels.title;
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = labels[element.dataset.copy];
  });
  document.querySelectorAll('[data-label]').forEach(element => {
    element.setAttribute('aria-label', labels[element.dataset.label]);
  });
  for (const file of archiveFiles) {
    const chapter = chapters[file.dataset.chapter];
    file.setAttribute('aria-label', chapterLabel(chapter));
  }
}

// 수정 7. 오른쪽 진행 메뉴의 항목 순서는 HTML의 .journey 목록에서 수정합니다.
function expandJourney(expanded) {
  journeyToggle.setAttribute('aria-expanded', String(expanded));
  journey.hidden = !expanded;
}

function updateJourney(step) {
  if (Object.hasOwn(chapters, step)) visitedChapters.add(step);
  for (const button of journeySteps) {
    const destination = button.dataset.step;
    button.parentElement.hidden = Object.hasOwn(chapters, destination) && !visitedChapters.has(destination);
    if (destination === step) button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current');
  }
}

function showScene(scene, focus) {
  for (const candidate of [opening, archive, reader]) candidate.hidden = candidate !== scene;
  journeyDock.hidden = scene === opening;
  journeyDock.inert = false;
  if (journeyDock.hidden) expandJourney(false);
  else updateJourney(scene === archive ? 'archive' : chapterId);
  window.scrollTo(0, 0);
  focus.focus({preventScroll:true});
}

function launchEnvelopes() {
  const mouth = mailTrigger.getBoundingClientRect();
  const stack = envelopeStack.getBoundingClientRect();
  const originX = mouth.left + mouth.width * .61;
  const originY = mouth.top + mouth.height * .8;
  for (const envelope of envelopeStack.children) {
    const centerX = stack.left + envelope.offsetLeft + envelope.offsetWidth / 2;
    const centerY = stack.top + envelope.offsetTop + envelope.offsetHeight / 2;
    envelope.style.setProperty('--from-x', originX - centerX + 'px');
    envelope.style.setProperty('--from-y', originY - centerY + 'px');
  }
  envelopeStack.classList.add('is-entering');
}

function moveLid(isOpen, instant = reduced.matches) {
  const destination = isOpen ? lidDuration : 0;
  if (instant) {
    lidMotion.pause();
    lidMotion.currentTime = destination;
  } else if (lidMotion.currentTime !== destination) {
    lidMotion.updatePlaybackRate(isOpen ? 1 : -1);
    lidMotion.play();
  }
}

function toggleMailbox(isOpen) {
  opening.classList.toggle('is-open', isOpen);
  moveLid(isOpen);
  mailTrigger.setAttribute('aria-expanded', String(isOpen));
  mailTrigger.disabled = isOpen;
  menu.hidden = !isOpen;
  closeMail.hidden = !isOpen;
  if (isOpen) launchEnvelopes();
  else envelopeStack.classList.remove('is-entering');
  (isOpen ? menu.querySelector('button') : mailTrigger).focus({preventScroll:true});
}

reduced.addEventListener('change', () => {
  if (reduced.matches) moveLid(opening.classList.contains('is-open'), true);
});

function waitForMotion(elements) {
  const animations = elements.flatMap(element => element.getAnimations());
  return Promise.allSettled(animations.map(animation => animation.finished));
}

// 마우스·키보드는 버튼의 click을 사용하고, 터치에서는 같은 곳에 손을 뗀 탭도 처리합니다.
function onActivate(button, activate) {
  let tap = null;
  let fallback;
  let fallbackHandled = false;
  button.addEventListener('click', event => {
    clearTimeout(fallback);
    const fromTouch = event.pointerType === 'touch' || event.sourceCapabilities?.firesTouchEvents;
    if (fromTouch && fallbackHandled) return;
    activate(fromTouch ? 'touch' : 'click');
  });
  button.addEventListener('pointerdown', event => {
    clearTimeout(fallback);
    fallbackHandled = false;
    if (event.isPrimary && event.pointerType === 'touch') {
      tap = {id:event.pointerId, x:event.clientX, y:event.clientY};
    }
  });
  button.addEventListener('pointermove', event => {
    if (tap?.id === event.pointerId && Math.hypot(tap.x - event.clientX, tap.y - event.clientY) > 10) tap = null;
  });
  button.addEventListener('pointercancel', event => {
    if (tap?.id === event.pointerId) tap = null;
  });
  button.addEventListener('pointerup', event => {
    if (tap?.id !== event.pointerId) return;
    const distance = Math.hypot(tap.x - event.clientX, tap.y - event.clientY);
    tap = null;
    const releaseTarget = document.elementFromPoint(event.clientX, event.clientY);
    if (distance <= 10 && button.contains(releaseTarget)) {
      // 기본 탭 click을 먼저 기다려 새로 열린 화면에 같은 탭이 다시 적용되지 않게 합니다.
      fallback = setTimeout(() => {
        if (button.disabled || button.closest('[hidden],[inert]')) return;
        fallbackHandled = true;
        activate('touch');
      }, 90);
    }
  });
}

onActivate(mailTrigger, () => {
  if (menu.hidden && delivery.hidden) toggleMailbox(true);
});
onActivate(closeMail, () => {
  if (!menu.hidden) toggleMailbox(false);
});
opening.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) toggleMailbox(false);
});

document.querySelectorAll('[data-lang]').forEach(button => {
  onActivate(button, async () => {
    if (menu.hidden) return;
    const origin = button.getBoundingClientRect();
    const angle = getComputedStyle(button).rotate;
    language = button.dataset.lang;
    translate();
    menu.hidden = true;
    envelopeStack.classList.remove('is-entering');
    closeMail.hidden = true;
    opening.classList.add('is-delivering');
    if (!reduced.matches) {
      const name = $('#delivery-language');
      name.textContent = languageNames[language];
      name.lang = language;
      delivery.hidden = false;
      const envelope = delivery.querySelector('.delivery-envelope');
      envelope.style.setProperty('--entry-x', origin.left + origin.width / 2 - delivery.clientWidth / 2 + 'px');
      envelope.style.setProperty('--entry-y', origin.top + origin.height / 2 - delivery.clientHeight / 2 + 'px');
      envelope.style.setProperty('--entry-scale', Math.max(.22, origin.width / envelope.offsetWidth));
      envelope.style.setProperty('--entry-angle', angle === 'none' ? '0deg' : angle);
      delivery.focus({preventScroll:true});
      await waitForMotion([envelope]);
    }
    showScene(archive, $('#archive-title'));
    delivery.hidden = true;
    opening.classList.remove('is-delivering', 'is-open');
    moveLid(false, true);
    mailTrigger.disabled = false;
    mailTrigger.setAttribute('aria-expanded','false');
  });
});

function returnToOpening(chooseLanguage = false) {
  stopDrag();
  selectCard(null);
  previewChapter(null);
  showScene(opening, mailTrigger);
  if (chooseLanguage) toggleMailbox(true);
}

onActivate(journeyToggle, () => {
  if (!journeyDock.hidden && !journeyDock.inert) expandJourney(journey.hidden);
});
document.addEventListener('click', event => {
  if (!journey.hidden && !journeyDock.inert && !journeyDock.contains(event.target)) expandJourney(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented || journey.hidden || journeyDock.inert) return;
  event.preventDefault();
  expandJourney(false);
  journeyToggle.focus({preventScroll:true});
});

function addText(container, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  container.append(element);
}

function announce(key) {
  status.textContent = key ? copy[language][key] : '';
}

function previewChapter(file) {
  previewedFile?.classList.remove('is-previewed');
  previewedFile = file;
  previewedFile?.classList.add('is-previewed');
}

async function unfoldChapter(source) {
  const packet = source.querySelector('.folded-paper').getBoundingClientRect();
  const archiveBounds = archive.getBoundingClientRect();
  // 목록은 선택했던 위치에 고정하고, 실제 편지의 세 단은 처음부터 최종 자리에서 펼칩니다.
  archive.style.setProperty('--archive-top', archiveBounds.top + 'px');
  archive.style.setProperty('--archive-height', archiveBounds.height + 'px');
  archive.classList.add('is-leaving');
  archive.inert = true;
  journeyDock.inert = true;
  source.classList.add('is-selected');
  reader.classList.add('is-unfolding');
  reader.inert = true;
  reader.hidden = false;
  document.documentElement.classList.add('is-opening-letter');
  window.scrollTo(0, 0);

  const intro = letterIntro.getBoundingClientRect();
  const introCenterX = intro.left + intro.width / 2;
  const introCenterY = intro.top + intro.height / 2;
  const packetBounds = {
    '--packet-from-x':packet.left + packet.width / 2 - introCenterX,
    '--packet-from-y':packet.top + packet.height / 2 - introCenterY,
    '--packet-center-y':window.innerHeight / 2 - introCenterY
  };
  for (const [property, value] of Object.entries(packetBounds)) {
    sheet.style.setProperty(property, value + 'px');
  }
  sheet.style.setProperty('--packet-scale-x', packet.height / intro.width);
  sheet.style.setProperty('--packet-scale-y', packet.width / intro.height);
  sheet.classList.add('paper-in-motion');
  cards.forEach(card => draw(card));
  await waitForMotion([letterIntro, lastPanel]);

  sheet.classList.remove('paper-in-motion');
  archive.hidden = true;
  archive.inert = false;
  archive.classList.remove('is-leaving');
  source.classList.remove('is-selected');
  previewChapter(null);
  reader.classList.remove('is-unfolding');
  reader.classList.add('is-revealing');
  await waitForMotion([$('.header-rule'), chapterTabs[0], photoLayer]);

  reader.classList.remove('is-revealing');
  reader.inert = false;
  document.documentElement.classList.remove('is-opening-letter');
}


function renderChapter(id) {
  chapterId = id;
  const chapter = chapters[id];
  const content = chapter.text[language];
  reader.dataset.chapter = id;
  const title = $('#reader-title');
  if (id === 'past') {
    title.lang = 'en';
    title.replaceChildren(pastLettering.content.cloneNode(true));
  } else {
    title.removeAttribute('lang');
    title.textContent = content.title;
  }
  const body = $('#chapter-body');
  body.replaceChildren();
  content.paragraphs?.forEach(text => addText(body, 'p', text));
  if (content.questions) {
    const list = document.createElement('dl');
    for (const [question, answer] of content.questions) {
      addText(list, 'dt', question);
      addText(list, 'dd', answer);
    }
    body.append(list);
  }
  for (const tab of chapterTabs) {
    const destination = chapters[tab.dataset.chapter];
    if (tab.dataset.chapter === id) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
    tab.setAttribute('aria-label', chapterLabel(destination));
  }
  announce('');
  renderPhotos(chapter.photos, content.photos);
  return title;
}

async function openChapter(source) {
  if (!reader.hidden) return;
  const title = renderChapter(source.dataset.chapter);
  if (!reduced.matches) await unfoldChapter(source);
  else previewChapter(null);
  showScene(reader, title);
  cards.forEach(card => draw(card));
}

// 화면이 돌아가거나 창 크기가 바뀌면 기존 좌표의 회전을 끝내고 새 배치에서 본문을 표시합니다.
window.addEventListener('resize', () => {
  if (!sheet.classList.contains('paper-in-motion')) return;
  for (const element of [letterIntro, lastPanel]) {
    for (const animation of element.getAnimations()) animation.finish();
  }
});

async function switchChapter(id) {
  if (reader.inert || chapterId === id) return;
  reader.inert = true;
  journeyDock.inert = true;
  const layers = [letterSpread, photoLayer];
  const fadeOut = reduced.matches ? [] : layers.map(layer => layer.animate(
    [{opacity:1},{opacity:0}], {duration:140,easing:'ease-in',fill:'forwards'}));
  await Promise.allSettled(fadeOut.map(animation => animation.finished));

  const title = renderChapter(id);
  window.scrollTo(0, 0);
  cards.forEach(card => draw(card));
  const fadeIn = !fadeOut.length || reduced.matches ? [] : layers.map(layer => layer.animate(
    [{opacity:0},{opacity:1}], {duration:240,easing:'ease-out'}));
  fadeOut.forEach(animation => animation.cancel());
  await Promise.allSettled(fadeIn.map(animation => animation.finished));
  reader.inert = false;
  journeyDock.inert = false;
  updateJourney(id);
  title.focus({preventScroll:true});
}

archiveFiles.forEach(button => {
  onActivate(button, input => {
    if (!reader.hidden) return;
    if (input === 'touch' && button !== previewedFile) {
      previewChapter(button);
      return;
    }
    openChapter(button);
  });
});
chapterTabs.forEach(button => onActivate(button, () => switchChapter(button.dataset.chapter)));
function returnToArchive() {
  if (reader.inert || reader.hidden) return;
  stopDrag();
  selectCard(null);
  showScene(archive, archiveFiles.find(file => file.dataset.chapter === chapterId));
}
onActivate($('#back'), returnToArchive);
journeySteps.forEach(button => {
  onActivate(button, () => {
    if (journey.hidden || journeyDock.inert) return;
    const step = button.dataset.step;
    if (step === 'start' || step === 'language') returnToOpening(step === 'language');
    else if (step === 'archive') returnToArchive();
    else if (reader.hidden) openChapter(archiveFiles.find(file => file.dataset.chapter === step));
    else switchChapter(step);
  });
});

// 수정 5. 좌표는 화면 내 이동 가능 거리의 0~1 비율입니다. 이전에 저장한 배치는 읽어서 표시합니다.
const storageKey = () => 'school-post.full-layout.v2.' + chapterId;
const clamp = value => Math.min(1, Math.max(0, value));
const arrows = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]};
const observer = new ResizeObserver(() => {
  if (!reader.hidden) cards.forEach(card => draw(card));
});
observer.observe(photoLayer);

function readLayout() {
  try { return JSON.parse(localStorage.getItem(storageKey())) || {}; }
  catch { return {}; }
}

function renderPhotos(photos, captions) {
  stopDrag();
  selectCard(null);
  cards.forEach(card => observer.unobserve(card.element));
  photoLayer.replaceChildren();
  const stored = readLayout();
  topLayer = 0;
  cards = photos.map((photo, index) => {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = 'photo';
    element.dataset.photo = photo.id;
    element.setAttribute('aria-describedby','photo-help');
    element.setAttribute('aria-pressed','false');
    element.style.setProperty('--tilt', photo.tilt + 'deg');
    element.append($('#image-' + photo.image).content.cloneNode(true));
    const img = element.querySelector('img');
    if (img) img.draggable = false;
    addText(element, 'span', captions[index]);
    const found = stored[photo.id];
    const moved = Number.isFinite(found?.x) && Number.isFinite(found?.y);
    const layer = moved && Number.isSafeInteger(found.layer) && found.layer >= 0 ? found.layer : 0;
    const card = {photo, element, layer, moved, x:moved ? clamp(found.x) : 0, y:moved ? clamp(found.y) : 0};
    topLayer = Math.max(topLayer, layer);
    bindPhoto(card);
    photoLayer.append(element);
    observer.observe(element);
    return card;
  });
}

function position(card, area) {
  if (card.moved) return {x:card.x, y:card.y};
  const {photo,element} = card;
  const travel = area ?? bounds(element);
  const canvas = photoLayer.getBoundingClientRect();
  // 접힘이 회전하는 동안에도 배치 좌표는 펼친 종이 위의 위치를 사용합니다.
  const galleryTop = letterSpread.getBoundingClientRect().top - canvas.top + lastPanel.offsetTop;
  const top = galleryTop + 16;
  const bottom = galleryTop + photoHelp.offsetTop - element.offsetHeight - 16;
  const fraction = mobile.matches ? photo.mobileY : photo.y;
  const inset = top + Math.max(0, bottom - top) * fraction;
  return {x:mobile.matches ? photo.mobileX : photo.x, y:travel.height ? clamp((inset - travel.top) / travel.height) : 0};
}

function bounds(element) {
  const rect = element.getBoundingClientRect();
  const left = Math.max(0, (rect.width - element.offsetWidth) / 2) + 5;
  const top = Math.max(0, (rect.height - element.offsetHeight) / 2) + 5;
  return {
    left, top,
    width:Math.max(0, photoLayer.clientWidth - element.offsetWidth - 2 * left),
    height:Math.max(0, photoLayer.clientHeight - element.offsetHeight - 2 * top)
  };
}

function draw(card, area = bounds(card.element)) {
  const {x,y} = position(card, area);
  card.element.style.left = area.left + area.width * x + 'px';
  card.element.style.top = area.top + area.height * y + 'px';
  card.element.style.zIndex = card.layer;
}

function move(card, x, y, area) {
  card.moved = true;
  card.x = clamp(x);
  card.y = clamp(y);
  draw(card, area);
}

function bringForward(card) {
  card.layer = ++topLayer;
  draw(card);
}

function selectCard(card) {
  if (selectedCard) {
    selectedCard.element.dataset.selected = 'false';
    selectedCard.element.setAttribute('aria-pressed','false');
  }
  selectedCard = card;
  if (card) {
    card.element.dataset.selected = 'true';
    card.element.setAttribute('aria-pressed','true');
    bringForward(card);
  }
}

function stopDrag() {
  if (!activeDrag) return;
  activeDrag.card.element.classList.remove('is-dragging');
  activeDrag = null;
}

function bindPhoto(card) {
  const {element} = card;
  let suppressClick = false;
  element.addEventListener('pointerdown', event => {
    if (event.button !== 0 || activeDrag) return;
    suppressClick = false;
    activeDrag = {id:event.pointerId, card, x:event.clientX, y:event.clientY, start:position(card)};
    element.setPointerCapture(event.pointerId);
  });
  element.addEventListener('pointermove', event => {
    if (activeDrag?.id !== event.pointerId || activeDrag.card !== card) return;
    const dx = event.clientX - activeDrag.x;
    const dy = event.clientY - activeDrag.y;
    if (!suppressClick) {
      if (Math.hypot(dx,dy) < 5) return;
      suppressClick = true;
      selectCard(null);
      bringForward(card);
      element.classList.add('is-dragging');
      announce('');
    }
    const area = bounds(element);
    const {x,y} = activeDrag.start;
    move(card, x + (area.width ? dx / area.width : 0), y + (area.height ? dy / area.height : 0), area);
  });
  for (const name of ['pointerup','pointercancel','lostpointercapture']) {
    element.addEventListener(name, event => {
      if (activeDrag?.id === event.pointerId && activeDrag.card === card) stopDrag();
    });
  }
  element.addEventListener('click', event => {
    if (suppressClick && event.detail) return;
    const next = selectedCard === card ? null : card;
    selectCard(next);
    announce(next ? 'picked' : 'canceled');
  });
  element.addEventListener('keydown', event => {
    const direction = arrows[event.key];
    if (!Array.isArray(direction)) return;
    event.preventDefault();
    bringForward(card);
    const area = bounds(element);
    const {x,y} = position(card);
    const step = event.shiftKey ? 32 : 10;
    move(card, x + (area.width ? direction[0] * step / area.width : 0),
      y + (area.height ? direction[1] * step / area.height : 0), area);
  });
}

reader.addEventListener('click', event => {
  if (!selectedCard || event.target.closest('button,a,input')) return;
  const card = selectedCard;
  const rect = photoLayer.getBoundingClientRect();
  const area = bounds(card.element);
  const x = event.clientX - rect.left - card.element.offsetWidth / 2 - area.left;
  const y = event.clientY - rect.top - card.element.offsetHeight / 2 - area.top;
  move(card, area.width ? x / area.width : 0, area.height ? y / area.height : 0, area);
  selectCard(null);
  announce('placed');
});
reader.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !selectedCard) return;
  selectCard(null);
  announce('canceled');
});
