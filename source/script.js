// 사진을 source/assets/에 넣고 src에 'assets/파일이름.jpg'를 입력하세요.
// cover는 홈과 상세 페이지 상단에 표시됩니다. stickers는 인터뷰 위에 겹쳐지는 이미지 슬롯입니다.
// Thanks for의 각 영상은 recordings의 video에 경로를 넣습니다.
const stories = [
  {
    id: 'past',
    title: 'Past',
    tone: '#d7d1c6',
    cover: { src: 'assets/학교사진1.png', alt: '홈사진1' },
    stickers: [{ src: 'assets/학교사진5.png', alt: '스티커1' }, { src: 'assets/학교사진6.png', alt: '스티커2' }]
  },
  {
    id: 'present',
    title: 'Present',
    tone: '#d9d9d1',
    cover: { src: 'assets/학교사진2.png', alt: '홈사진2' },
    stickers: [{ src: 'assets/학교사진7.png', alt: '스티커3' }, { src: 'assets/학교사진8.png', alt: '스티커4' }]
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
      { artwork: 'assets/cassette-ink-1.webp', video: '', name: '', department: '' },
      { artwork: 'assets/cassette-ink-2.webp', video: '', name: '', department: '' }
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
let renderedHash;
let pendingLayout = null;
let transitioning = false;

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

function renderStickers(stickers) {
  const layer = element('div', 'sticker-layer');
  layer.setAttribute('aria-label', copy.stickerImages);
  stickers.forEach((sticker, index) => {
    const item = element('div', 'story-sticker');
    item.dataset.stickerIndex = String(index);
    item.dataset.reveal = '';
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
    });
    layer.append(item);
  });
  return layer;
}

function renderInterview(questions) {
  const interview = element('section', 'interview');
  const transcript = element('dl');
  questions.forEach(({ question, answer }) => {
    transcript.append(element('dt', '', question), element('dd', answer ? '' : 'pending', answer || copy.answerPending));
  });
  interview.append(element('h2', '', copy.interview), transcript);
  return interview;
}

function renderParticipants(recordings) {
  const section = element('section', 'interview participant-list');
  const heading = element('h2', '', 'Participant');
  heading.lang = 'en';
  const participants = element('dl');
  for (const recording of recordings) {
    const name = localizedText(recording.name) || copy.participantName;
    const department = localizedText(recording.department) || copy.participantDepartment;
    participants.append(element('dt', '', name + ', ' + department),
      element('dd', '', copy.participantThanks));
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
  recordings.forEach((recording, index) => {
    const slot = element('div', 'recording');
    const videoSrc = recording.video?.trim();
    const button = element('button', 'cassette-button');
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');
    button.dataset.reveal = '';
    const image = element('img', 'cassette-art');
    image.src = recording.artwork;
    image.alt = '';
    image.decoding = 'async';
    const label = element('span', '', copy.recording);
    label.dataset.i18n = 'recording';
    const caption = element('span', 'cassette-label');
    caption.id = 'recording-label-' + (index + 1);
    caption.append(label, ' ' + number(index + 1));
    button.append(image, caption);

    const panel = element('div', 'recording-panel');
    panel.id = 'recording-' + (index + 1);
    panel.hidden = true;
    button.setAttribute('aria-controls', panel.id);
    let player;
    button.addEventListener('click', () => {
      const expanded = panel.hidden;
      if (expanded && videoSrc && !player) {
        player = element('video', 'recording-video');
        player.controls = true;
        player.playsInline = true;
        player.preload = 'metadata';
        player.setAttribute('aria-labelledby', caption.id);
        player.addEventListener('error', () => {
          player = null;
          panel.replaceChildren(recordingNotice('recordingError'));
        }, { once: true });
        panel.replaceChildren(player);
        player.src = videoSrc;
      } else if (expanded && !panel.firstChild) {
        panel.append(recordingNotice('recordingPending'));
      }
      if (!expanded) player?.pause();
      panel.hidden = !expanded;
      button.setAttribute('aria-expanded', String(expanded));
    });
    slot.append(button, panel);
    list.append(slot);
  });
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
  header.append(element('p', 'story-position', number(index + 1) + ' / ' + number(stories.length) + '　' + text.topic),
    heading, element('p', 'story-intro', text.intro));
  sidebar.append(header, back);

  const visuals = story.recordings ? existingRecordings || renderRecordings(story.recordings) : renderCover(story);
  const section = story.recordings ? renderParticipants(story.recordings) : renderInterview(text.questions);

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
