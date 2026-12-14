// 사진을 source/assets/에 넣고 src에 'assets/파일이름.jpg'를 입력하세요.
// cover는 홈과 상세 페이지 상단에 표시됩니다. stickers는 상세 사진 아래 모서리에 겹쳐지는 이미지 슬롯입니다.
// Thanks for의 각 영상은 recordings의 video에 경로를 넣습니다.
const stories = [
  {
    id: 'past',
    title: 'Past',
    tone: '#d7d1c6',
    cover: { src: 'assets/학교사진1.png', alt: '홈사진1' },
    stickers: [{ src: 'assets/학교사진6.png', alt: '스티커1' }, { src: 'assets/학교사진5.png', alt: '스티커2' }]
  },
  {
    id: 'present',
    title: 'Present',
    tone: '#d9d9d1',
    cover: { src: 'assets/학교사진2.png', alt: '홈사진2' },
    stickers: [{ src: 'assets/학교사진8.png', alt: '스티커3' }, { src: 'assets/학교사진7.png', alt: '스티커4' }]
  },
  {
    id: 'future',
    title: 'Future',
    tone: '#d0cfc7',
    cover: { src: 'assets/학교사진3.png', alt: '홈사진3' },
    stickers: [{ src: 'assets/학교사진9.png', alt: '스티커5' }, { src: 'assets/학교사진10.png', alt: '스티커6' }]
  },
  {
    id: 'thanks-for',
    title: 'Thanks for',
    tone: '#ded8d1',
    cover: { src: 'assets/학교사진4.png', alt: '홈사진4' },
    recordings: [
      { artwork: 'assets/cassette-ink-1.webp', video: 'assets/PsU알리나-h264.mp4', name: { ko: '알리나', ja: 'Alina', en: 'Alina' }, department: { ko: '산업경영대학원 경영전공', ja: 'Graduate School of Industrial Management, Business Administration', en: 'Graduate School of Industrial Management, Business Administration' } },
      { artwork: 'assets/cassette-ink-2.webp', video: 'assets/PsU코토미-h264.mp4', name: { ko: '나카츠카사 코토미', ja: 'Kotomi Nakatsukasa', en: 'Kotomi Nakatsukasa' }, department: { ko: '통역번역대학원 한일전공', ja: 'Graduate School of Interpretation and Translation, Korean-Japanese Major', en: 'Graduate School of Interpretation and Translation, Korean-Japanese Major' } }
    ]
  }
];

const home = document.querySelector('#home');
const storyView = document.querySelector('#story');
const about = document.querySelector('#about');
const introScreen = document.querySelector('#intro-screen');
const main = document.querySelector('#main');
const gallery = document.querySelector('#gallery');
const storyIndex = document.querySelector('#story-index');
const musicPlayer = document.querySelector('#music-player');
const backgroundMusic = document.querySelector('#background-music');
const musicDiscButton = document.querySelector('#music-disc-button');
const musicPlayButton = document.querySelector('#music-play-button');
const musicVolume = document.querySelector('#music-volume');
const musicProgress = document.querySelector('#music-progress');
const musicCurrentTime = document.querySelector('#music-current-time');
const musicDuration = document.querySelector('#music-duration');
const musicStatus = document.querySelector('#music-status');
const activeTitle = document.querySelector('#active-title');
const activeTopic = document.querySelector('#active-topic');
const storyCount = document.querySelector('#story-count');
const galleryTip = document.querySelector('#gallery-tip');
const siteHeader = document.querySelector('.site-header');
const siteFooter = document.querySelector('.site-footer');
const previousButton = document.querySelector('#previous-story');
const nextButton = document.querySelector('#next-story');
const layoutButtons = Array.from(document.querySelectorAll('.view-options button'));
const homeLink = document.querySelector('#nav-home');
const aboutLink = document.querySelector('#nav-about');
const languagePicker = document.querySelector('.language-picker');
const languageToggle = document.querySelector('#language-toggle');
const languageOptions = document.querySelector('#language-options');
const languageButtons = Array.from(languageOptions.querySelectorAll('[data-language]'));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('ko') : null;
const enteringText = new WeakSet();
const languagePreference = 'ps-u.language';
const interviewEmphasis = {
  ko: { past: [
    [[['러시아에 있는 대학교의 협력 학교', 'highlight'], ['새로운 생활', 'circle']], [['한국어 공부', 'circle'], ['부산', 'circle']], [['외관이 정말 예쁘다고 생각했어요.', 'highlight'], ['어학당 교수님들', 'circle'], ['기숙사', 'circle']]],
    [[['교환 협정이 맺어진 학교', 'highlight']], [['장학금', 'circle'], ['대학원 선택', 'circle'], ['현실적인 지원도 그 결정을 뒷받침해주었습니다.', 'highlight']], [['외국인 학생을 지원하는 팀이 국가별로 마련되어 있다는 점이 좋았습니다.', 'highlight'], ['국제학생지원팀', 'circle']]]
  ], present: [
    [[], [['2년 동안', 'circle'], ['라운지', 'circle'], ['여러 나라에서 온 친구들뿐 아니라 한국인 친구들과도 만날 수 있는 장소', 'highlight']], [['기숙사 라운지', 'circle'], ['동아리', 'circle'], ['동아리 활동을 함께하면서 자연스럽게 교류할 기회가 생겼어요.', 'highlight']], [['국제교류팀', 'circle'], ['지금은 학교 안에서 유학생들과 가까운 업무를 접하고 있어요.', 'highlight']], [['부산대나 서면에 놀러 가는 것도 좋아합니다.', 'highlight']]],
    [[['탄뎀 수업', 'circle'], ['서로 다른 언어와 문화를 가진 학생들이 짝을 이루어 배우는 방식이 특히 인상 깊었습니다.', 'highlight']], [['편의시설', 'circle'], ['낯선 곳에서 지내는 유학생에게 깔끔하고 편리한 생활 환경이 있다는 점', 'highlight']], [['카페 아르바이트', 'circle'], ['학교 인턴십', 'circle']], [['일본 요리를 주로 만드는 것이 취미입니다.', 'highlight']], [['광안리', 'circle'], ['바닷가를 좋아해서 광안리에 자주 놀러갑니다.', 'highlight']]]
  ], future: [
    [[['한국에서', 'circle'], ['공부하고 생활했던 경험을 앞으로의 진로와 연결해보고 싶어요.', 'highlight']], [['화장품 회사', 'circle'], ['유학 경험', 'circle'], ['어느 곳에 있든 지금까지 쌓은 한국어와 유학 경험을 진로에 연결하고 싶습니다.', 'highlight']], [['새로운 환경에서 스스로 해나가는 경험도 쌓을 수 있었어요.', 'highlight'], ['한국어 교육자', 'circle']]],
    [[['한국에서 생활을 이어가며 제가 잘할 수 있는 일을 찾아보고 싶어요.', 'highlight']], [['진로를 열어둔 채 한국에서 공부하고 생활하며', 'highlight'], ['통번역과', 'circle']], [['교환학생 시절의 즐거웠던 기억과 한국어를 더 전문적으로 배우고 싶다는 마음', 'highlight'], ['대학원 진학', 'circle']], [['한국에서 생활하고 다양한 사람들과 만난 경험도 소중한 자산이 되었어요.', 'highlight'], ['소중한 자산', 'circle']]]
  ] },
  ja: { past: [
    [[['ロシアにある大学の提携校', 'highlight'], ['新しい生活', 'circle']], [['韓国語の勉強', 'circle'], ['釜山', 'circle']], [['外観がとてもきれいだと思いました。', 'highlight'], ['語学堂の先生方', 'circle'], ['寮', 'circle']]],
    [[['交換留学協定を結んでいる大学', 'highlight']], [['奨学金', 'circle'], ['大学院選び', 'circle'], ['現実的な支援もその決断を後押ししてくれました。', 'highlight']], [['外国人留学生を支援するチームが国ごとに設けられているのが良いと思いました。', 'highlight'], ['国際学生支援チーム', 'circle']]]
  ], present: [
    [[], [['2年間', 'circle'], ['ラウンジ', 'circle'], ['さまざまな国から来た友人だけでなく、韓国人の友人とも出会える場所', 'highlight']], [['寮のラウンジ', 'circle'], ['サークル', 'circle'], ['サークル活動を一緒にする中で、自然と交流する機会ができました。', 'highlight']], [['国際交流チーム', 'circle'], ['今は大学の中で留学生に関わる仕事に触れていて', 'highlight']], [['釜山大学周辺や西面に出かけるのも好きです。', 'highlight']]],
    [[['タンデム授業', 'circle'], ['異なる言語や文化を持つ学生同士がペアになって学ぶ方法が特に印象に残っています。', 'highlight']], [['便利な施設', 'circle'], ['慣れない場所で暮らす留学生にとって、清潔で便利な環境があるのは', 'highlight']], [['カフェのアルバイト', 'circle'], ['大学のインターン', 'circle']], [['日本料理をよく作るのが趣味です。', 'highlight']], [['広安里', 'circle'], ['海辺が好きなので、広安里によく出かけます。', 'highlight']]]
  ], future: [
    [[['韓国で', 'circle'], ['留学生として勉強し生活した経験を、これからの進路につなげていきたいと思っています。', 'highlight']], [['化粧品会社', 'circle'], ['留学の経験', 'circle'], ['どこで暮らすことになっても、これまで身につけた韓国語と留学の経験を将来につなげていきたいです。', 'highlight']], [['新しい環境で自分で行動する経験も重ねられました。', 'highlight'], ['韓国語教師', 'circle']]],
    [[['韓国で生活を続けながら自分に合う仕事を探していきたいです。', 'highlight']], [['選択肢を広く持ちながら、韓国で勉強し生活する中で', 'highlight'], ['通訳・翻訳学科', 'circle']], [['交換留学中の楽しかった思い出と、韓国語を専門的に学びたいという気持ち', 'highlight'], ['大学院への進学', 'circle']], [['韓国で生活し、さまざまな人と出会った経験も大切な財産になりました。', 'highlight'], ['大切な財産', 'circle']]]
  ] },
  en: { past: [
    [[['one of the partner universities of my university in Russia', 'highlight'], ['starting somewhere new', 'circle']], [['studying Korean', 'circle'], ['Busan', 'circle']], [['The campus looked really beautiful when I first arrived.', 'highlight'], ['language institute professors', 'circle'], ['dormitory', 'circle']]],
    [[['the only university with an exchange agreement', 'highlight']], [['scholarship', 'circle'], ['graduate school decision', 'circle'], ['practical support helping make that choice possible.', 'highlight']], [['I liked that there were teams supporting international students from different countries.', 'highlight'], ['International Student Support Team', 'circle']]]
  ], present: [
    [[], [['two years', 'circle'], ['lounge', 'circle'], ['a great place to meet friends from different countries as well as Korean students', 'highlight']], [['dorm lounge', 'circle'], ['clubs', 'circle'], ['chances to connect came naturally', 'highlight']], [['International Exchange Team', 'circle'], ['These days, I am involved in work connected to international students on campus', 'highlight']], [['I also like going to the area around Pusan National University or to Seomyeon.', 'highlight']]],
    [[['tandem classes', 'circle'], ['It was especially memorable to learn in pairs with people who brought different languages and cultures.', 'highlight']], [['useful facilities', 'circle'], ['For an international student settling into an unfamiliar place, a clean and convenient living environment', 'highlight']], [['at a café', 'circle'], ['internship at the university', 'circle']], [['Lately I have been enjoying cooking, especially Japanese food.', 'highlight']], [['Gwangalli', 'circle'], ['I love the coast, so I often go to Gwangalli.', 'highlight']]]
  ], future: [
    [[['in Korea', 'circle'], ['I hope to connect the experience I have gained studying and living here as an international student with my future career.', 'highlight']], [['cosmetics company', 'circle'], ['study-abroad experience', 'circle'], ['Wherever I end up, I hope to carry the Korean skills and study-abroad experience I have gained into my future career.', 'highlight']], [['I also learned to navigate a new environment on my own.', 'highlight'], ['Korean-language educator', 'circle']]],
    [[['I would like to continue living here while I explore the kind of work that suits me.', 'highlight']], [['For now, I am keeping my options open and looking for a path that feels right as I study and live in Korea.', 'highlight'], ['interpretation and translation', 'circle']], [['I chose it because I have fond memories of my exchange student experience and wanted to study Korean in a more specialized way.', 'highlight'], ['graduate school', 'circle']], [['my experience living here and meeting people from different backgrounds, has become a valuable asset.', 'highlight'], ['valuable asset', 'circle']]]
  ] }
};

let language = readLanguage();
let copy = translations[language];

let activeIndex = 1;
let visibleView = home;
let openedStory = null;
let homePosition = { gallery: 0, page: 0 };
let scrollFrame = 0;
let glideFrame = 0;
let glideTarget = 0;
let glidePosition = 0;
let lastGlideTime = 0;
let requestedCard = null;
const selectedInterviewByStory = Object.create(null);
let renderedHash;
let pendingLayout = null;
let transitioning = false;
let previousMusicVolume = Number(musicVolume.value);
let musicUnavailable = false;
let resumeMusicAfterThanks = false;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function decoration(className, content) {
  const node = element('span', className, content);
  node.setAttribute('aria-hidden', 'true');
  return node;
}

function canAnimate() {
  return !reducedMotion.matches && typeof home.animate === 'function';
}

function revealText(node, delay) {
  if (enteringText.has(node)) return;
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const sources = [];
  let text;
  while ((text = walker.nextNode())) {
    if (text.data.trim()) sources.push(text);
  }
  if (!sources.length) return;

  const letters = [];
  const replacements = sources.map(source => {
    const accessible = element('span', 'sr-only', source.data);
    const visual = decoration('');
    for (const token of source.data.split(/(\s+)/)) {
      if (!token.trim()) {
        visual.append(token);
        continue;
      }
      const word = element('span', 'entrance-word');
      const graphemes = segmenter ? Array.from(segmenter.segment(token), part => part.segment) : Array.from(token);
      for (const grapheme of graphemes) {
        const letter = element('span', 'entrance-letter', grapheme);
        word.append(letter);
        letters.push(letter);
      }
      visual.append(word);
    }
    source.replaceWith(accessible, visual);
    return { source, accessible, visual };
  });

  enteringText.add(node);
  const interval = Math.min(21, 650 / letters.length);
  const animations = letters.map((letter, i) => letter.animate(
    [{ opacity: 0, transform: 'translateY(.6em)' }, { opacity: 1, transform: 'none' }],
    { duration: 420, delay: delay + i * interval, easing: 'cubic-bezier(.2,.72,.25,1)', fill: 'backwards' }
  ));
  Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
    replacements.forEach(({ source, accessible, visual }) => {
      accessible.replaceWith(source);
      visual.remove();
    });
    enteringText.delete(node);
  });
}

function reveal(root, start = 0) {
  if (!canAnimate()) return;
  root.querySelectorAll('[data-reveal]').forEach((node, i) => {
    if (!node.getClientRects().length) return;
    const delay = start + Math.min(i * 22, 220);
    if (node.dataset.reveal === 'text') {
      revealText(node, delay);
    } else {
      node.animate([{ opacity: 0, transform: 'translateY(22px)' }, {}],
        { duration: 660, delay, easing: 'cubic-bezier(.2,.72,.25,1)', fill: 'backwards' });
    }
  });
}

function storyHref(story) {
  return '#' + story.id;
}

function number(value) {
  return String(value).padStart(2, '0');
}

function localizedText(text) {
  return typeof text === 'string' ? text : text?.[language] ?? text?.ko ?? '';
}

function media(photo, tone, className, eager = false, animateReveal = true) {
  const panel = element('div', className ? 'media ' + className : 'media');
  if (animateReveal) panel.dataset.reveal = '';
  panel.style.setProperty('--tone', tone);

  function showPlaceholder(missing = false) {
    const label = element('span', 'media-empty');
    if (animateReveal) label.dataset.reveal = 'text';
    label.dataset.i18n = missing ? 'imageError' : 'imagePending';
    label.textContent = copy[label.dataset.i18n];
    panel.replaceChildren(label);
  }

  const src = photo.src?.trim();
  if (!src) {
    showPlaceholder();
    return panel;
  }

  const image = element('img');
  image.alt = localizedText(photo.alt);
  image.loading = eager ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.addEventListener('error', () => showPlaceholder(true), { once: true });
  panel.append(image);
  image.src = src;
  return panel;
}

const cards = [];
const indexButtons = [];

stories.forEach((story, index) => {
  const button = element('button', 'index-button');
  button.dataset.reveal = 'text';
  button.type = 'button';
  button.setAttribute('aria-controls', 'gallery');
  const listTitle = element('span', '', story.title);
  listTitle.lang = 'en';
  button.append(decoration('index-number', number(index + 1)), listTitle);
  button.addEventListener('click', () => goToCard(index));
  indexButtons.push(button);
  storyIndex.append(button);

  const card = element('a', 'story-card');
  card.href = storyHref(story);
  card.dataset.reveal = '';
  card.setAttribute('aria-label', copy.readStory(story.title));
  const label = element('div', 'card-label');
  label.dataset.reveal = 'text';
  const cardTitle = element('span', 'card-title', story.title);
  cardTitle.lang = 'en';
  label.append(cardTitle, decoration('card-number', number(index + 1)));
  card.append(media(story.cover, story.tone, '', index === activeIndex, false), label);
  function selectGridCard() {
    if (gallery.dataset.layout === 'grid' && index !== activeIndex) setActive(index);
  }
  card.addEventListener('focus', selectGridCard);
  card.addEventListener('click', selectGridCard);
  cards.push(card);
  gallery.append(card);
});

function setActive(index) {
  activeIndex = index;
  const story = stories[index];
  indexButtons.forEach((button, i) => {
    if (i === index) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
    cards[i].classList.toggle('is-active', i === index);
  });
  activeTitle.textContent = story.title;
  activeTitle.href = storyHref(story);
  activeTopic.textContent = copy.stories[story.id].caption;
  storyCount.textContent = number(index + 1) + ' / ' + number(stories.length);
  previousButton.disabled = index === 0;
  nextButton.disabled = index === stories.length - 1;
}

function stopGlide() {
  if (glideFrame) cancelAnimationFrame(glideFrame);
  glideFrame = 0;
  lastGlideTime = 0;
  requestedCard = null;
  gallery.classList.remove('is-gliding');
}

function updateGlide(time) {
  const elapsed = lastGlideTime ? Math.min(time - lastGlideTime, 40) : 16;
  lastGlideTime = time;
  const remaining = glideTarget - glidePosition;
  if (Math.abs(remaining) < .8 || reducedMotion.matches) {
    gallery.scrollTop = glideTarget;
    stopGlide();
    syncActive();
    return;
  }
  glidePosition += remaining * (1 - Math.exp(-elapsed / 145));
  gallery.scrollTop = glidePosition;
  glideFrame = requestAnimationFrame(updateGlide);
}

function glideTo(top, cardIndex = null) {
  const maximum = gallery.scrollHeight - gallery.clientHeight;
  glideTarget = Math.max(0, Math.min(maximum, top));
  requestedCard = cardIndex;
  if (!glideFrame) {
    glidePosition = gallery.scrollTop;
    gallery.classList.add('is-gliding');
    glideFrame = requestAnimationFrame(updateGlide);
  }
}

function centerY(node) {
  const bounds = node.getBoundingClientRect();
  return (bounds.top + bounds.bottom) / 2;
}

function goToCard(index, { revealGrid = true, animate = true } = {}) {
  const card = cards[index];
  if (!card) return;
  setActive(index);
  if (gallery.dataset.layout === 'grid') {
    if (revealGrid) {
      card.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      card.focus({ preventScroll: true });
    }
    return;
  }

  const top = gallery.scrollTop + centerY(card) - centerY(gallery);
  if (animate && !reducedMotion.matches) {
    glideTo(top, index);
  } else {
    stopGlide();
    gallery.scrollTop = top;
  }
}

function syncActive() {
  if (visibleView !== home || gallery.dataset.layout === 'grid' || requestedCard !== null) return;
  const middle = centerY(gallery);
  const index = cards.map(card => Math.abs(centerY(card) - middle))
    .reduce((nearest, distance, i, distances) => distance < distances[nearest] ? i : nearest, 0);
  if (index !== activeIndex) setActive(index);
}

gallery.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    syncActive();
  });
}, { passive: true });

gallery.addEventListener('keydown', event => {
  const onGridCard = gallery.dataset.layout === 'grid' && cards.includes(event.target);
  if ((event.target !== gallery && !onGridCard) || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
  const nextIndex = activeIndex + (event.key === 'ArrowUp' ? -1 : 1);
  if (!cards[nextIndex]) return;
  event.preventDefault();
  goToCard(nextIndex);
});

gallery.addEventListener('wheel', event => {
  if (gallery.dataset.layout !== 'vertical' || reducedMotion.matches || !event.cancelable
    || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
  const scroll = gallery.scrollTop;
  const atEdge = event.deltaY < 0 ? scroll <= 0 : scroll >= gallery.scrollHeight - gallery.clientHeight - 1;
  if (!glideFrame && atEdge) return;
  const multiplier = event.deltaMode === 1 ? 26 : event.deltaMode === 2 ? gallery.clientHeight : 1;
  const from = glideFrame && requestedCard === null ? glideTarget : scroll;
  event.preventDefault();
  gallery.classList.add('is-wheel-driven');
  glideTo(from + event.deltaY * multiplier * .83);
}, { passive: false });

gallery.addEventListener('pointerdown', event => {
  stopGlide();
  syncActive();
  if (event.pointerType === 'touch') gallery.classList.remove('is-wheel-driven');
}, { passive: true });

function updateGalleryTip() {
  galleryTip.textContent = gallery.dataset.layout === 'grid' ? copy.gridTip : copy.verticalTip;
}

function formatMusicTime(time) {
  if (!Number.isFinite(time) || time < 0) return '0:00';
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, '0');
  return minutes + ':' + seconds;
}

function updateMusicTimeline() {
  const duration = backgroundMusic.duration;
  const progress = Number.isFinite(duration) && duration > 0 ? backgroundMusic.currentTime / duration : 0;
  musicProgress.value = String(Math.round(progress * 1000));
  musicProgress.style.setProperty('--music-progress', (progress * 100) + '%');
  musicCurrentTime.textContent = formatMusicTime(backgroundMusic.currentTime);
  musicDuration.textContent = formatMusicTime(duration);
}

function updateMusicControls() {
  const playing = !backgroundMusic.paused;
  const playLabel = playing ? copy.musicPause : copy.musicPlay;
  musicStatus.textContent = musicUnavailable ? copy.musicUnavailable : '';
  musicPlayButton.textContent = playing ? 'Ⅱ' : '▶';
  musicPlayButton.setAttribute('aria-label', playLabel);
  musicPlayButton.setAttribute('aria-pressed', String(playing));
  musicDiscButton.setAttribute('aria-label', playLabel);
  musicPlayer.classList.toggle('is-playing', playing);
}

async function toggleBackgroundMusic() {
  if (!backgroundMusic.paused) {
    backgroundMusic.pause();
    return;
  }

  musicUnavailable = false;
  updateMusicControls();
  try {
    await backgroundMusic.play();
  } catch {
    musicUnavailable = true;
  }
  updateMusicControls();
}

musicPlayButton.addEventListener('click', toggleBackgroundMusic);
musicDiscButton.addEventListener('click', toggleBackgroundMusic);
backgroundMusic.volume = previousMusicVolume;
musicVolume.addEventListener('input', () => {
  backgroundMusic.volume = Number(musicVolume.value);
  if (backgroundMusic.volume > 0) previousMusicVolume = backgroundMusic.volume;
});
backgroundMusic.addEventListener('play', updateMusicControls);
backgroundMusic.addEventListener('pause', updateMusicControls);
backgroundMusic.addEventListener('ended', updateMusicControls);
backgroundMusic.addEventListener('timeupdate', updateMusicTimeline);
backgroundMusic.addEventListener('durationchange', updateMusicTimeline);
backgroundMusic.addEventListener('loadedmetadata', updateMusicTimeline);
backgroundMusic.addEventListener('error', () => {
  musicUnavailable = true;
  updateMusicControls();
});
musicProgress.addEventListener('input', () => {
  const duration = backgroundMusic.duration;
  if (!Number.isFinite(duration) || duration <= 0) return;
  const progress = Number(musicProgress.value) / 1000;
  musicProgress.style.setProperty('--music-progress', (progress * 100) + '%');
  musicCurrentTime.textContent = formatMusicTime(progress * duration);
});
musicProgress.addEventListener('change', () => {
  const duration = backgroundMusic.duration;
  if (Number.isFinite(duration) && duration > 0) {
    backgroundMusic.currentTime = Number(musicProgress.value) / 1000 * duration;
  }
});
updateMusicTimeline();

function applyLayout(layout) {
  stopGlide();
  gallery.classList.remove('is-wheel-driven');
  gallery.dataset.layout = layout;
  document.body.dataset.layout = layout;
  gallery.scrollTo(0, 0);
  updateGalleryTip();
  layoutButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layout === layout)));
  goToCard(activeIndex, { revealGrid: false, animate: false });
}

async function transition(pageChange = false) {
  if (transitioning) return;
  transitioning = true;

  const elements = pageChange ? [visibleView, siteHeader, siteFooter] : [visibleView];
  const outgoing = canAnimate() ? elements.filter(node => node.getClientRects().length).map(node =>
    node.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(20px)' }],
      { duration: 270, easing: 'cubic-bezier(.4,0,.65,1)', fill: 'forwards' })
  ) : [];
  if (outgoing.length) await Promise.allSettled(outgoing.map(animation => animation.finished));
  outgoing.forEach(animation => animation.cancel());

  const layout = pendingLayout;
  pendingLayout = null;
  if (location.hash !== renderedHash) {
    route();
  } else {
    if (visibleView === home && layout && layout !== gallery.dataset.layout) applyLayout(layout);
    if (outgoing.length) {
      reveal(visibleView);
      if (pageChange) {
        reveal(siteHeader);
        if (visibleView !== home) reveal(siteFooter, 120);
      }
    }
  }
  transitioning = false;
}

layoutButtons.forEach(button => {
  button.addEventListener('click', () => {
    const layout = button.dataset.layout;
    if (!transitioning && gallery.dataset.layout === layout) return;
    pendingLayout = layout;
    transition();
  });
});

previousButton.addEventListener('click', () => goToCard(activeIndex - 1));
nextButton.addEventListener('click', () => goToCard(activeIndex + 1));
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});

function renderCover(story) {
  const photos = element('div', 'detail-photos');
  photos.append(media(story.cover, story.tone, 'detail-cover', true));
  return photos;
}

function positionDefaultStickers(layer) {
  const cover = storyView.querySelector('.detail-cover');
  if (!cover) return;
  const coverBounds = cover.getBoundingClientRect();
  const layerBounds = layer.getBoundingClientRect();
  if (!coverBounds.width || !layerBounds.width) return;

  layer.querySelectorAll('.story-sticker').forEach((item, index) => {
    if (item.dataset.userMoved === 'true') return;
    const width = item.offsetWidth;
    const height = item.offsetHeight;
    const left = index === 0
      ? coverBounds.left - layerBounds.left + coverBounds.width * .04
      : coverBounds.right - layerBounds.left - width - coverBounds.width * .04;
    const top = coverBounds.bottom - layerBounds.top - height * .92;
    item.style.left = Math.max(0, left) + 'px';
    item.style.top = Math.max(0, top) + 'px';
    item.style.right = 'auto';
    item.style.bottom = 'auto';
    item.style.visibility = 'visible';
  });
}

window.addEventListener('resize', () => {
  const layer = storyView.querySelector('.sticker-layer');
  if (layer) positionDefaultStickers(layer);
});

function renderStickers(stickers) {
  const layer = element('div', 'sticker-layer');
  layer.setAttribute('aria-label', copy.stickerImages);
  stickers.forEach((sticker, index) => {
    const item = element('div', 'story-sticker');
    item.dataset.stickerIndex = String(index);
    item.dataset.reveal = '';
    item.style.visibility = 'hidden';
    item.tabIndex = 0;
    item.setAttribute('role', 'img');
    item.setAttribute('aria-label', localizedText(sticker.alt) || copy.stickerPlaceholder + ' ' + number(index + 1));
    item.setAttribute('aria-description', copy.stickerMoveHint);
    const src = sticker.src?.trim();
    if (src) {
      const image = element('img');
      image.src = src;
      image.alt = localizedText(sticker.alt);
      image.draggable = false;
      image.decoding = 'async';
      item.append(image);
    } else {
      const placeholder = element('span', 'sticker-placeholder', copy.stickerPlaceholder + ' ' + number(index + 1));
      placeholder.dataset.i18n = 'stickerPlaceholder';
      item.append(placeholder);
    }

    let pointerOffset = null;
    item.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      const bounds = item.getBoundingClientRect();
      pointerOffset = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      item.setPointerCapture(event.pointerId);
      item.classList.add('is-dragging');
      event.preventDefault();
    });
    item.addEventListener('pointermove', event => {
      if (!pointerOffset) return;
      const bounds = layer.getBoundingClientRect();
      const x = Math.max(0, Math.min(bounds.width - item.offsetWidth, event.clientX - bounds.left - pointerOffset.x));
      const y = Math.max(0, Math.min(bounds.height - item.offsetHeight, event.clientY - bounds.top - pointerOffset.y));
      item.style.left = x + 'px';
      item.style.top = y + 'px';
      item.style.right = 'auto';
      item.dataset.userMoved = 'true';
    });
    const endDrag = () => {
      pointerOffset = null;
      item.classList.remove('is-dragging');
    };
    item.addEventListener('pointerup', endDrag);
    item.addEventListener('pointercancel', endDrag);
    item.addEventListener('keydown', event => {
      const step = event.shiftKey ? 12 : 3;
      const offsets = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (!offsets[event.key]) return;
      event.preventDefault();
      const current = item.getBoundingClientRect();
      const bounds = layer.getBoundingClientRect();
      const [dx, dy] = offsets[event.key];
      item.style.left = Math.max(0, Math.min(bounds.width - item.offsetWidth, current.left - bounds.left + dx)) + 'px';
      item.style.top = Math.max(0, Math.min(bounds.height - item.offsetHeight, current.top - bounds.top + dy)) + 'px';
      item.style.right = 'auto';
      item.dataset.userMoved = 'true';
    });
    layer.append(item);
  });
  requestAnimationFrame(() => positionDefaultStickers(layer));
  return layer;
}

function appendAnnotatedAnswer(node, answer, annotations) {
  const matches = annotations
    .map(([text, style]) => ({ text, style, start: answer.indexOf(text) }))
    .filter(match => match.start >= 0)
    .sort((a, b) => a.start - b.start);
  const boundaries = [...new Set([0, answer.length, ...matches.flatMap(({ start, text }) => [start, start + text.length])])].sort((a, b) => a - b);
  for (let index = 0; index < boundaries.length - 1; index++) {
    const start = boundaries[index];
    const end = boundaries[index + 1];
    const text = answer.slice(start, end);
    const styles = [...new Set(matches.filter(match => match.start <= start && match.start + match.text.length >= end).map(match => match.style))];
    node.append(styles.length ? element('span', styles.map(style => style === 'circle' ? 'hand-circle' : 'text-highlight').join(' '), text) : document.createTextNode(text));
  }
}

function renderTranscript(questions, storyId, interviewIndex = 0) {
  const transcript = element('dl', 'interview-transcript');
  transcript.setAttribute('aria-live', 'polite');
  questions.forEach(({ question, answer }, questionIndex) => {
    const response = element('dd', answer ? '' : 'pending');
    if (answer) {
      appendAnnotatedAnswer(response, answer, interviewEmphasis[language]?.[storyId]?.[interviewIndex]?.[questionIndex] || []);
    } else {
      response.textContent = copy.answerPending;
    }
    transcript.append(element('dt', '', question), response);
  });
  return transcript;
}

function renderInterview(questions, storyId, interviewIndex) {
  const interview = element('section', 'interview');
  interview.append(element('h2', '', copy.interview), renderTranscript(questions, storyId, interviewIndex));
  return interview;
}

function renderInterviewChoices(interviews, storyId, interviewSection, selectedIndex) {
  const choices = element('div', 'interview-choices');
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', copy.selectInterview);
  const buttons = interviews.map((_, index) => {
    const button = element('button', 'interview-choice');
    button.type = 'button';
    button.lang = 'en';
    button.setAttribute('aria-label', index === 0 ? copy.interviewA : copy.interviewB);
    button.setAttribute('aria-pressed', String(index === selectedIndex));
    button.textContent = index === 0 ? copy.interviewA : copy.interviewB;
    button.addEventListener('click', () => {
      if (index === (selectedInterviewByStory[storyId] ?? 0)) return;
      selectedInterviewByStory[storyId] = index;
      buttons.forEach((choice, choiceIndex) => {
        choice.setAttribute('aria-pressed', String(choiceIndex === index));
        choice.disabled = true;
      });
      const unlockChoices = () => buttons.forEach(choice => { choice.disabled = false; });

      const current = interviewSection.querySelector('.interview-transcript');
      const next = renderTranscript(interviews[index], storyId, index);
      const finishSwap = () => {
        current.replaceWith(next);
        if (canAnimate()) {
          next.animate(
            [{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 420, easing: 'cubic-bezier(.2,.72,.25,1)' }
          ).finished.then(unlockChoices, unlockChoices);
        } else {
          unlockChoices();
        }
      };

      if (canAnimate()) {
        current.animate(
          [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(16px)' }],
          { duration: 280, easing: 'ease-in', fill: 'forwards' }
        ).finished.then(finishSwap, unlockChoices);
      } else {
        finishSwap();
      }
    });
    choices.append(button);
    return button;
  });
  return choices;
}

function renderParticipants(recordings) {
  const section = element('section', 'interview participant-list');
  const heading = element('h2', '', 'Participant');
  heading.lang = 'en';
  const participants = element('dl');
  for (const recording of recordings) {
    const name = localizedText(recording.name) || copy.participantName;
    const department = localizedText(recording.department) || copy.participantDepartment;
    const participant = element('dt', '', name + ', ' + department);
    participant.lang = language === 'ja' ? 'en' : language;
    participants.append(participant, element('dd', '', copy.participantThanks));
  }
  section.append(heading, participants);
  return section;
}

function recordingNotice(key) {
  const notice = element('p', 'recording-notice', copy[key]);
  notice.dataset.i18n = key;
  return notice;
}

function renderRecordings(recordings) {
  const list = element('div', 'recordings');
  const viewer = element('div', 'recording-viewer');
  viewer.hidden = true;
  viewer.setAttribute('aria-live', 'polite');
  let selectedIndex = null;
  let activePlayer = null;
  let transitionVersion = 0;
  const buttons = [];

  recordings.forEach((recording, index) => {
    const slot = element('div', 'recording');
    const button = element('button', 'cassette-button');
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', 'recording-viewer');
    button.dataset.reveal = '';
    const image = element('img', 'cassette-art');
    image.src = recording.artwork;
    image.alt = '';
    image.decoding = 'async';
    const caption = element('span', 'cassette-label');
    caption.id = 'recording-label-' + (index + 1);
    caption.textContent = localizedText(recording.name) || copy.participantName;
    button.append(image, caption);
    buttons.push(button);
    button.addEventListener('click', () => { void selectRecording(index, recording, caption); });
    slot.append(button);
    list.append(slot);
  });
  list.append(viewer);

  async function selectRecording(index, recording, caption) {
    const version = ++transitionVersion;
    const closeViewer = selectedIndex === index && !viewer.hidden;
    buttons.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(!closeViewer && buttonIndex === index)));

    const outgoing = viewer.firstElementChild;
    if (outgoing) {
      activePlayer?.pause();
      if (canAnimate()) {
        await outgoing.animate(
          [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(12px)' }],
          { duration: 220, easing: 'ease-in', fill: 'forwards' }
        ).finished.catch(() => {});
      }
      if (version !== transitionVersion) return;
      viewer.replaceChildren();
      activePlayer = null;
    }

    if (closeViewer) {
      selectedIndex = null;
      viewer.hidden = true;
      return;
    }

    selectedIndex = index;
    const panel = element('div', 'recording-panel');
    const videoSrc = recording.video?.trim();
    if (videoSrc) {
      const player = element('video', 'recording-video');
      player.controls = true;
      player.playsInline = true;
      player.preload = 'metadata';
      player.setAttribute('aria-labelledby', caption.id);
      player.addEventListener('play', () => backgroundMusic.pause());
      player.addEventListener('error', () => {
        if (activePlayer !== player) return;
        activePlayer = null;
        panel.replaceChildren(recordingNotice('recordingError'));
      }, { once: true });
      activePlayer = player;
      player.src = videoSrc;
      panel.append(player);
    } else {
      panel.append(recordingNotice('recordingPending'));
    }

    viewer.replaceChildren(panel);
    viewer.hidden = false;
    if (canAnimate()) {
      await panel.animate(
        [{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 360, easing: 'cubic-bezier(.2,.72,.25,1)' }
      ).finished.catch(() => {});
    }
    if (version === transitionVersion && activePlayer?.paused) activePlayer.play().catch(() => {});
  }

  return list;
}

function renderStory(index, existingRecordings = null) {
  const story = stories[index];
  const text = copy.stories[story.id];
  const back = element('a', 'back-link', copy.back);
  back.href = '#letter';

  const sidebar = element('div', 'story-sidebar');
  const header = element('header', 'story-heading');
  const heading = element('h1', '', story.title);
  heading.id = 'story-title';
  heading.lang = 'en';
  heading.tabIndex = -1;
  header.append(element('p', 'story-position', number(index + 1) + ' / ' + number(stories.length) + '　' + text.topic), heading);
  const interviewSets = story.recordings ? null : [
    text.questions,
    text.questionsB || text.questions.map(({ question }) => ({ question, answer: '' }))
  ];
  const selectedInterview = selectedInterviewByStory[story.id] ?? 0;
  const section = story.recordings ? renderParticipants(story.recordings) : renderInterview(interviewSets[selectedInterview], story.id, selectedInterview);
  header.append(element('p', 'story-intro', text.intro));
  if (interviewSets) section.prepend(renderInterviewChoices(interviewSets, story.id, section, selectedInterview));
  sidebar.append(header, back);

  const visuals = story.recordings ? existingRecordings || renderRecordings(story.recordings) : renderCover(story);
  if (story.recordings && existingRecordings) {
    existingRecordings.querySelectorAll('.cassette-label').forEach((caption, recordingIndex) => {
      caption.textContent = localizedText(story.recordings[recordingIndex]?.name) || copy.participantName;
    });
  }

  const nextStory = stories[index + 1];
  const next = element('a', 'next-story');
  next.href = nextStory ? storyHref(nextStory) : '#letter';
  const nextLabel = element('span', '', nextStory ? copy.nextCue : copy.backToList);
  if (nextStory) {
    const nextTitle = element('span', '', nextStory.title);
    nextTitle.lang = 'en';
    nextLabel.append(nextTitle);
  }
  next.append(nextLabel, decoration('', '↗'));
  const content = element('div', 'story-content');
  content.append(visuals, section, next);
  storyView.replaceChildren(sidebar, content);
  if (!story.recordings) storyView.append(renderStickers(story.stickers));
  storyView.querySelectorAll('h1, h2, p, dt, dd, a').forEach(node => { node.dataset.reveal = 'text'; });
  return heading;
}

function updatePageTitle() {
  const title = visibleView === home ? copy.homeTitle : visibleView === about ? copy.aboutTab : stories[openedStory].title;
  document.title = title + ' | Ps. U';
}

function readLanguage() {
  try {
    const stored = localStorage.getItem(languagePreference);
    if (Object.hasOwn(translations, stored)) return stored;
  } catch {
    // Browsers can disable storage for local HTML files.
  }
  return 'ko';
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = copy[node.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-label]').forEach(node => {
    node.setAttribute('aria-label', copy[node.dataset.i18nLabel]);
  });
  updateMusicControls();
  languageButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  cards.forEach((card, index) => {
    const story = stories[index];
    card.setAttribute('aria-label', copy.readStory(story.title));
    const image = card.querySelector('img');
    if (image) image.alt = localizedText(story.cover.alt);
  });
  updateGalleryTip();
  setActive(activeIndex);
  if (visibleView === storyView) {
    const scroll = window.scrollY;
    renderStory(openedStory, storyView.querySelector('.recordings'));
    window.scrollTo(0, scroll);
  }
  updatePageTitle();
}

function setLanguageMenu(open) {
  languageOptions.hidden = !open;
  languageToggle.setAttribute('aria-expanded', String(open));
}

languagePicker.hidden = false;
languageToggle.addEventListener('click', () => setLanguageMenu(languageOptions.hidden));
languageButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.language;
    if (language !== selected) {
      language = selected;
      copy = translations[language];
      applyLanguage();
      try {
        localStorage.setItem(languagePreference, language);
      } catch {
        // Switching languages still works for the current page.
      }
    }
    setLanguageMenu(false);
    languageToggle.focus();
  });
});
document.addEventListener('click', event => {
  if (!languageOptions.hidden && !languagePicker.contains(event.target)) setLanguageMenu(false);
});
languagePicker.addEventListener('focusout', event => {
  if (event.relatedTarget && !languagePicker.contains(event.relatedTarget)) setLanguageMenu(false);
});
languagePicker.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || languageOptions.hidden) return;
  event.preventDefault();
  setLanguageMenu(false);
  languageToggle.focus();
});

function route(initial = false) {
  const hash = location.hash;
  renderedHash = hash;
  const index = stories.findIndex(story => storyHref(story) === hash);
  const destination = index !== -1 ? storyView : hash === '#overview' ? about : home;
  const lastView = visibleView;
  const wasThanksPage = lastView === storyView && stories[openedStory]?.id === 'thanks-for';
  const enteringThanksPage = destination === storyView && stories[index]?.id === 'thanks-for';

  if (enteringThanksPage && !wasThanksPage) {
    resumeMusicAfterThanks = !backgroundMusic.paused;
    if (resumeMusicAfterThanks) backgroundMusic.pause();
  } else if (wasThanksPage && !enteringThanksPage) {
    const shouldResume = resumeMusicAfterThanks;
    resumeMusicAfterThanks = false;
    if (shouldResume) backgroundMusic.play().catch(() => {});
  }

  if (lastView === storyView) {
    storyView.querySelectorAll('video').forEach(video => video.pause());
  }

  if (lastView === home && destination !== home) {
    stopGlide();
    syncActive();
    homePosition = { gallery: gallery.scrollTop, page: window.scrollY };
  }
  let heading = destination.querySelector('h1');
  if (destination === storyView) {
    heading = renderStory(index);
    openedStory = index;
  }

  [home, storyView, about].forEach(view => { view.hidden = view !== destination; });
  visibleView = destination;
  document.body.dataset.view = destination.id;
  setLanguageMenu(false);
  homeLink.removeAttribute('aria-current');
  aboutLink.removeAttribute('aria-current');
  (destination === about ? aboutLink : homeLink).setAttribute('aria-current', destination === storyView ? 'location' : 'page');
  updatePageTitle();

  if (destination === home && lastView !== home) {
    gallery.scrollTop = homePosition.gallery;
    window.scrollTo(0, homePosition.page);
    const card = lastView === storyView ? cards[openedStory] : null;
    const cardBounds = card?.getBoundingClientRect();
    const galleryBounds = gallery.getBoundingClientRect();
    const cardVisible = cardBounds && cardBounds.left < galleryBounds.right && cardBounds.right > galleryBounds.left
      && cardBounds.top < galleryBounds.bottom && cardBounds.bottom > galleryBounds.top
      && cardBounds.top < window.innerHeight && cardBounds.bottom > 0;
    (cardVisible ? card : heading).focus({ preventScroll: true });
  } else if (destination !== home) {
    window.scrollTo(0, 0);
    if (!initial) heading.focus({ preventScroll: true });
  }

  if (document.body.classList.contains('has-intro')) return;
  reveal(siteHeader);
  reveal(destination, initial ? 65 : 0);
  if (destination !== home) reveal(siteFooter, 120);
}

introScreen.addEventListener('click', () => {
  if (introScreen.classList.contains('is-leaving')) return;
  introScreen.disabled = true;
  introScreen.classList.add('is-leaving');
  window.setTimeout(() => {
    introScreen.hidden = true;
    document.body.classList.remove('has-intro');
    history.replaceState(null, '', '#letter');
    route();
  }, reducedMotion.matches ? 0 : 900);
});

applyLanguage();
goToCard(activeIndex, { animate: false });
if (!location.hash) history.replaceState(null, '', '#letter');
history.scrollRestoration = 'manual';
route(true);
window.addEventListener('hashchange', () => {
  pendingLayout = null;
  transition(true);
});
