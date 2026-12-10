// 사진을 source/assets/에 넣고 src에 'assets/파일이름.jpg'를 입력하세요.
// cover는 홈과 상세 상단, photos는 상세 화면 하단에 표시됩니다.
const stories = [
  {
    id: 'first-semester',
    title: 'Past',
    tone: '#d7d1c6',
    cover: { src: '', alt: '' },
    photos: [{ src: '', alt: '' }, { src: '', alt: '' }]
  },
  {
    id: 'in-class',
    title: 'Present',
    tone: '#d9d9d1',
    cover: { src: '', alt: '' },
    photos: [{ src: '', alt: '' }, { src: '', alt: '' }]
  },
  {
    id: 'daily-life',
    title: 'Future',
    tone: '#d0cfc7',
    cover: { src: '', alt: '' },
    photos: [{ src: '', alt: '' }, { src: '', alt: '' }]
  },
  {
    id: 'looking-ahead',
    title: 'Thanks for',
    tone: '#ded8d1',
    cover: { src: '', alt: '' },
    photos: [{ src: '', alt: '' }, { src: '', alt: '' }]
  }
];

const home = document.querySelector('#home');
const storyView = document.querySelector('#story');
const about = document.querySelector('#about');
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
  if (reducedMotion.matches) return;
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
  return '#story/' + story.id;
}

function number(value) {
  return String(value).padStart(2, '0');
}

function imageAlt(photo) {
  return typeof photo.alt === 'string' ? photo.alt : photo.alt?.[language] ?? photo.alt?.ko ?? '';
}

function media(photo, tone, className, eager = false) {
  const panel = element('div', className ? 'media ' + className : 'media');
  panel.dataset.reveal = '';
  panel.style.setProperty('--tone', tone);

  function showPlaceholder(missing = false) {
    const label = element('span', 'media-empty');
    label.dataset.reveal = 'text';
    label.dataset.i18n = missing ? 'imageError' : 'imagePending';
    label.textContent = copy[label.dataset.i18n];
    panel.classList.add('is-empty');
    panel.replaceChildren(label);
  }

  if (!photo.src.trim()) {
    showPlaceholder();
    return panel;
  }

  const image = element('img');
  image.alt = imageAlt(photo);
  image.loading = eager ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.addEventListener('error', () => showPlaceholder(true), { once: true });
  panel.append(image);
  image.src = photo.src;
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
  card.setAttribute('aria-label', copy.readStory(story.title));
  const label = element('div', 'card-label');
  label.dataset.reveal = 'text';
  const cardTitle = element('span', 'card-title', story.title);
  cardTitle.lang = 'en';
  label.append(cardTitle, decoration('card-number', number(index + 1)));
  card.append(media(story.cover, story.tone, '', index === 0), label);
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
  cancelAnimationFrame(glideFrame);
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
  if (event.target !== gallery || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
  event.preventDefault();
  goToCard(activeIndex + (event.key === 'ArrowUp' ? -1 : 1));
});

gallery.addEventListener('wheel', event => {
  if (gallery.dataset.layout !== 'vertical' || reducedMotion.matches || !event.cancelable
    || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
  const multiplier = event.deltaMode === 1 ? 26 : event.deltaMode === 2 ? gallery.clientHeight : 1;
  const from = glideFrame && requestedCard === null ? glideTarget : gallery.scrollTop;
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
  const outgoing = reducedMotion.matches ? [] : elements.filter(node => node.getClientRects().length).map(node =>
    node.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(20px)' }],
      { duration: 270, easing: 'cubic-bezier(.4,0,.65,1)', fill: 'forwards' })
  );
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

function renderStory(index) {
  const story = stories[index];
  const text = copy.stories[story.id];
  const back = element('a', 'back-link', copy.back);
  back.href = '#';

  const sidebar = element('div', 'story-sidebar');
  const header = element('header', 'story-heading');
  const heading = element('h1', '', story.title);
  heading.id = 'story-title';
  heading.lang = 'en';
  heading.tabIndex = -1;
  header.append(element('p', 'story-position', number(index + 1) + ' / ' + number(stories.length) + '　' + text.topic),
    heading, element('p', 'story-intro', text.intro));
  sidebar.append(header, back);

  const interview = element('section', 'interview');
  const transcript = element('dl');
  text.questions.forEach(({ question, answer }) => {
    transcript.append(element('dt', '', question), element('dd', answer ? '' : 'pending', answer || copy.answerPending));
  });
  interview.append(element('h2', '', copy.interview), transcript);

  const photos = element('div', 'detail-photos');
  photos.append(media(story.cover, story.tone, 'detail-cover', true));
  story.photos.forEach(photo => photos.append(media(photo, story.tone)));

  const nextStory = stories[index + 1];
  const next = element('a', 'next-story');
  next.href = nextStory ? storyHref(nextStory) : '#';
  const nextLabel = element('span', '', nextStory ? copy.nextCue : copy.backToList);
  if (nextStory) {
    const nextTitle = element('span', '', nextStory.title);
    nextTitle.lang = 'en';
    nextLabel.append(nextTitle);
  }
  next.append(nextLabel, decoration('', '↗'));
  const content = element('div', 'story-content');
  content.append(photos, interview, next);
  storyView.replaceChildren(sidebar, content);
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
    if (image) image.alt = imageAlt(story.cover);
  });
  updateGalleryTip();
  setActive(activeIndex);
  if (visibleView === storyView) {
    const scroll = window.scrollY;
    renderStory(openedStory);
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
  const destination = index !== -1 ? storyView : hash === '#about' ? about : home;
  const lastView = visibleView;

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

  reveal(siteHeader);
  reveal(destination, initial ? 65 : 0);
  if (destination !== home) reveal(siteFooter, 120);
}

applyLanguage();
goToCard(activeIndex, { animate: false });
history.scrollRestoration = 'manual';
route(true);
window.addEventListener('hashchange', () => {
  pendingLayout = null;
  transition(true);
});
