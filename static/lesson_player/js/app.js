import { parseLessonFile } from './frontmatter.js';
import { highlightPython } from './highlight.js';
import { createBridge, postToHost, readHostState } from './bridge.js';

const STORE_KEY = 'fallout-lessons.v1';
const RUN_TIMEOUT = 20000;
const SUBMIT_TIMEOUT = 30000;

const STUMPS = ['assets/wood/stumps/stump-1.webp', 'assets/wood/stumps/stump-2.webp', 'assets/wood/stumps/stump-3.webp'];
const STAR = 'assets/wood/stumps/star.webp';

const GRASS = [
  { i: 1, x: 3, y: 88, w: 34 }, { i: 3, x: 11, y: 76, w: 28 }, { i: 5, x: 6, y: 62, w: 24 },
  { i: 7, x: 18, y: 52, w: 22 }, { i: 9, x: 2, y: 44, w: 20 }, { i: 11, x: 15, y: 34, w: 18 },
  { i: 2, x: 92, y: 90, w: 36 }, { i: 4, x: 84, y: 78, w: 30 }, { i: 6, x: 95, y: 66, w: 26 },
  { i: 8, x: 80, y: 56, w: 24 }, { i: 10, x: 93, y: 48, w: 20 }, { i: 1, x: 86, y: 38, w: 18 },
  { i: 5, x: 48, y: 96, w: 30 }, { i: 8, x: 60, y: 84, w: 22 }, { i: 3, x: 40, y: 70, w: 20 },
  { i: 10, x: 55, y: 40, w: 16 }, { i: 2, x: 70, y: 30, w: 16 }, { i: 6, x: 30, y: 24, w: 14 },
];

const $ = (id) => document.getElementById(id);

const el = {
  wood: $('wood'),
  woodTitle: $('woodTitle'),
  woodSub: $('woodSub'),
  woodCount: $('woodCount'),
  woodFill: $('woodFill'),
  woodStumps: $('woodStumps'),
  woodPath: $('woodPath'),
  woodGrass: $('woodGrass'),
  woodContinue: $('woodContinue'),
  woodEntry: $('woodEntry'),
  woodEntryLabel: $('woodEntryLabel'),
  woodContinueLabel: $('woodContinueLabel'),
  app: $('app'),
  crumb: $('crumb'),
  lessonScroll: $('lessonScroll'),
  lessonTitle: $('lessonTitle'),
  hero: $('hero'),
  heroArt: $('heroArt'),
  heroLine: $('heroLine'),
  lessonBody: $('lessonBody'),
  progress: $('progress'),
  progressFill: $('progressFill'),
  editor: $('editor'),
  highlight: $('highlight'),
  gutter: $('gutter'),
  outputBody: $('outputBody'),
  outputStatus: $('outputStatus'),
  submitBtn: $('submitBtn'),
  submitLabel: $('submitLabel'),
  runBtn: $('runBtn'),
  solutionBtn: $('solutionBtn'),
  revertBtn: $('revertBtn'),
  clearOutBtn: $('clearOutBtn'),
  nextBtn: $('nextBtn'),
  woodBtn: $('woodBtn'),
  bookmarkBtn: $('bookmarkBtn'),
  shareBtn: $('shareBtn'),
  layoutBtn: $('layoutBtn'),
  resetBtn: $('resetBtn'),
  focusBtn: $('focusBtn'),
  gearBtn: $('gearBtn'),
  gearMenu: $('gearMenu'),
  fontValue: $('fontValue'),
  tabValue: $('tabValue'),
  toast: $('toast'),
};

const params = new URLSearchParams(location.search);
const EMBED = params.get('embed') === '1';

const state = {
  embed: EMBED,
  bridge: null,
  host: null,
  course: null,
  units: [],
  lessons: [],
  current: 0,
  lesson: null,
  worker: null,
  workerReady: false,
  pending: new Map(),
  sequence: 0,
  timer: null,
  busy: false,
  solutionOpen: false,
  layout: 'split',
};

let store = loadStore();

// ---------------------------------------------------------------- storage

function loadStore() {
  const empty = { completed: {}, bookmarks: {}, drafts: {}, submitted: {}, font: 15, tab: 4 };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    /* storage full or blocked; the page still works, it just forgets */
  }
}

// ---------------------------------------------------------------- helpers

const escapeHtml = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function toast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2800);
}

function setStatus(kind, label) {
  el.outputStatus.className = 'output-status' + (kind ? ' ' + kind : '');
  el.outputStatus.textContent = label || '';
  el.outputStatus.hidden = !label;
}

function setBusy(busy) {
  state.busy = busy;
  el.runBtn.disabled = busy;
  el.submitBtn.disabled = busy;
  el.solutionBtn.disabled = busy;
}

const unitDone = (unit) => unit.lessons.every((slug) => store.completed[slug]);
const lessonsDone = () => state.lessons.filter((lesson) => store.completed[lesson.slug]).length;

function currentUnitIndex() {
  const next = state.units.findIndex((unit) => !unitDone(unit));
  return next === -1 ? state.units.length - 1 : next;
}

function unitState(index) {
  const unit = state.units[index];
  if (unitDone(unit)) return 'done';
  if (index === currentUnitIndex()) return 'current';
  return index < currentUnitIndex() ? 'done' : 'locked';
}

// ---------------------------------------------------------------- boot

init();

async function init() {
  bindEvents();
  applyEditorSettings();
  ensureMarked();
  state.bridge = createBridge({ mode: 'local', store, onEvent: onBridgeEvent });
  if (state.embed) document.body.classList.add('embed');

  if (state.embed) {
    await startEmbedded();
    return;
  }

  const index = await fetchIndex();
  if (!index) return;
  renderWood();
  route();
}

// The course index is what the wood and the crumb are drawn from. It is one
// round trip, so nothing that can paint without it waits for it.
async function fetchIndex() {
  let index;
  try {
    const response = await fetch('content/index.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    index = await response.json();
  } catch {
    showBroken(
      'The lessons could not be loaded',
      'The lesson index is missing. Run <code>npm run build</code> and reload: the build writes ' +
        '<code>dist/content/index.json</code> from the markdown files in <code>content/lessons/</code>.'
    );
    return null;
  }

  state.course = index.course;
  state.units = index.units || [];
  state.lessons = index.lessons || [];

  if (!state.lessons.length) {
    showBroken(
      'No lessons yet',
      'Add a markdown file to <code>content/lessons/</code> and run <code>npm run build</code>. ' +
        'The README explains the front matter.'
    );
    return null;
  }

  document.title = state.course.title + ' · Fallout';
  return index;
}

// Embedded in piko the host already knows which lesson it opened, and it sends
// the lesson's own markdown with it. So the lesson paints on the first frame
// after the handshake, and the index - which only the crumb and the next button
// need - is fetched behind that paint instead of in front of it.
async function startEmbedded() {
  // The order matters: the host answers piko:ready with piko:init, so waiting
  // for the state before announcing deadlocks, the wait times out, and the
  // player opens the first lesson in its own content instead of the one the
  // reader is up to.
  postToHost({ type: 'piko:ready', mode: state.bridge.mode });
  const hostState = await waitForHostState(1800);
  if (hostState) applyHostState(hostState);

  const handed = hostState && hostState.lessonMarkdown;
  if (handed && hostState.currentLesson) {
    showHostLesson(hostState.currentLesson, handed);
    loadIndexAfterPaint();
    return;
  }

  const index = await fetchIndex();
  if (!index) return;
  const start =
    (hostState && hostState.currentLesson) ||
    (state.units[0] && state.units[0].lessons[0]) ||
    state.lessons[0].slug;
  openLesson(start);
  // A host that only answers once it has painted still gets through: take its
  // state and move to the lesson it names, unless it names the one already
  // open.
  if (!hostState) {
    window.addEventListener('message', function lateHostState(event) {
      const incoming = readHostState(event);
      if (!incoming) return;
      window.removeEventListener('message', lateHostState);
      applyHostState(incoming);
      const wanted = incoming.currentLesson;
      if (wanted && wanted !== start) openLesson(wanted);
    });
  }
}

// The lesson the host handed over, drawn without asking the server for it
// again. Everything it needs is in the markdown piko already rendered.
function showHostLesson(slug, markdown) {
  const parsed = parseLessonFile(markdown);
  const meta = (state.host && state.host.lesson) || {};
  state.lesson = {
    ...parsed.data,
    body: parsed.body,
    slug,
    file: slug + '.md',
    number: typeof meta.index === 'number' ? meta.index + 1 : parsed.data.order,
    count: typeof meta.count === 'number' ? meta.count : null,
  };
  state.current = state.lesson.number ? state.lesson.number - 1 : 0;
  state.solutionOpen = false;

  showPlayer();
  history.replaceState(null, '', '#/lesson/' + encodeURIComponent(slug));
  document.title = state.lesson.title + ' · ' + ((state.course && state.course.title) || 'Fallout');

  renderLesson();
  renderProgress();
  warmPython();
}

async function loadIndexAfterPaint() {
  await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  const index = await fetchIndex();
  if (index) renderChrome();
}

// The crumb and the next button, once the index has arrived.
function renderChrome() {
  const lesson = state.lesson;
  if (!lesson || !state.lessons.length) return;
  const position = state.lessons.findIndex((entry) => entry.slug === lesson.slug);
  if (position >= 0) state.current = position;
  renderCrumb(lesson);
  const isLast = state.current >= state.lessons.length - 1;
  el.nextBtn.disabled = isLast;
  el.nextBtn.title = isLast ? 'This is the last lesson' : 'Next lesson';
  renderProgress();
}

function renderCrumb(lesson) {
  const unit = state.units.find((entry) => entry.lessons.includes(lesson.slug));
  const within = unit ? unit.lessons.indexOf(lesson.slug) + 1 : 1;
  const inUnit = unit ? unit.lessons.length : 1;
  const title = unit ? unit.title : lesson.unitTitle || 'Lesson';
  const count = state.lessons.length || lesson.count || null;
  el.crumb.textContent =
    title + (inUnit > 1 ? ' · ' + within + ' of ' + inUnit : '') +
    ' · lesson ' + (lesson.number || 1) + (count ? ' of ' + count : '');
}

// The dashboard owns progress, so it hands it in rather than the player guessing.
function waitForHostState(timeout) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      window.removeEventListener('message', onMessage);
      resolve(null);
    }, timeout);
    function onMessage(event) {
      const incoming = readHostState(event);
      if (!incoming) return;
      clearTimeout(timer);
      window.removeEventListener('message', onMessage);
      resolve(incoming);
    }
    window.addEventListener('message', onMessage);
  });
}

function applyHostState(host) {
  state.host = host;
  // piko keeps the code the reader has typed, so it hands the saved copy in
  // with everything else. Used once, for the lesson it belongs to.
  state.hostCode = typeof host.code === 'string' ? host.code : '';
  state.hostLesson = host.currentLesson || null;
  const completed = Array.isArray(host.completedLessons)
    ? Object.fromEntries(host.completedLessons.map((slug) => [slug, true]))
    : host.completed || {};
  store.completed = { ...store.completed, ...completed };
  if (host.unitSlugs) state.unitSlugs = host.unitSlugs;
  state.bridge = createBridge({
    mode: 'piko',
    store,
    config: {
      csrfToken: host.csrfToken,
      completed,
      current: host.currentLesson || null,
      xp: host.xp,
      level: host.level,
      streakDays: host.streakDays,
    },
    onEvent: onBridgeEvent,
  });
}

function onBridgeEvent(event) {
  if (state.embed) postToHost({ type: 'piko:' + event.type, event });
}

function showBroken(title, html) {
  el.wood.hidden = false;
  el.app.hidden = true;
  el.woodTitle.textContent = title;
  el.woodSub.innerHTML = html;
}

function ensureMarked() {
  if (window.marked) return;
  const script = document.createElement('script');
  script.src = 'vendor/marked.min.js';
  script.onload = () => {
    if (state.lesson) renderLesson();
  };
  document.head.appendChild(script);
}

// ---------------------------------------------------------------- routing

function route() {
  const hash = location.hash;
  const match = /^#\/lesson\/(.+)$/.exec(hash);
  if (match) {
    openLesson(decodeURIComponent(match[1]), { updateHash: false });
    return;
  }
  showWood();
}

function showWood() {
  el.app.hidden = true;
  el.wood.hidden = false;
  document.title = state.course.title + ' · Fallout';
  renderWood();
  history.replaceState(null, '', '#/wood');
}

function showPlayer() {
  el.wood.hidden = true;
  el.app.hidden = false;
  if (state.embed) {
    // The shell holds its skeleton over this frame until the lesson is on the
    // screen, not merely on its way: two frames, so the first one is painted.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => postToHost({ type: 'piko:lesson-shown' }))
    );
  }
}

// ---------------------------------------------------------------- the wood

// The path starts at the left edge of the wood and runs forward, one unit after
// another, so the scene reads left to right: begin here, this is how far you have
// come, this is what is next.
function stumpPositions(count) {
  const spots = [];
  const startX = 12;
  const endX = 88;
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    const x = startX + (endX - startX) * t;
    const y = 84 - 22 * t + 3 * Math.sin(t * Math.PI * 2);
    const scale = 1 - 0.38 * t;
    spots.push({ x, y, scale });
  }
  return spots;
}

function renderWood() {
  const units = state.units;
  const current = currentUnitIndex();
  const positions = stumpPositions(units.length);

  el.woodTitle.textContent = state.course.title;
  el.woodSub.textContent = state.course.description || '';

  const doneUnits = units.filter(unitDone).length;
  el.woodCount.textContent = doneUnits + ' of ' + units.length + ' units done';
  el.woodFill.style.width = Math.round((doneUnits / Math.max(1, units.length)) * 100) + '%';

  // path through the nodes, starting below the first one
  const points = positions.map((spot) => ({ x: spot.x, y: spot.y + 1 }));
  const withLead = [{ x: -6, y: points[0].y + 7 }, ...points];
  let d = 'M ' + withLead[0].x + ' ' + withLead[0].y;
  for (let i = 1; i < withLead.length; i++) {
    const cur = withLead[i];
    const next = withLead[i + 1];
    if (!next) {
      d += ' L ' + cur.x + ' ' + cur.y;
      break;
    }
    d += ' Q ' + cur.x + ' ' + cur.y + ' ' + (cur.x + next.x) / 2 + ' ' + (cur.y + next.y) / 2;
  }
  el.woodPath.innerHTML =
    '<path d="' + d + '" fill="none" stroke="#e7cda6" stroke-width="52" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" opacity="0.95"/>' +
    '<path d="' + d + '" fill="none" stroke="#d3b389" stroke-width="4" stroke-linecap="round" stroke-dasharray="16 14" vector-effect="non-scaling-stroke" opacity="0.85"/>';

  el.woodGrass.innerHTML = GRASS.map(
    (blade) =>
      '<img src="assets/wood/grass/' + blade.i + '.svg" alt="" style="left:' + blade.x + '%;top:' + blade.y +
      '%;width:' + blade.w + 'px;transform:translate(-50%,-100%)">'
  ).join('');

  el.woodStumps.innerHTML = '';
  units.forEach((unit, index) => {
    const spot = positions[index];
    const status = unitState(index);
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'stump ' + status;
    node.style.left = spot.x + '%';
    node.style.top = spot.y + '%';
    node.style.setProperty('--s', String(spot.scale.toFixed(3)));
    node.style.zIndex = String(20 - index);

    const art = status === 'current' ? STAR : STUMPS[index % STUMPS.length];
    const statusLine =
      status === 'current' ? 'Continue here' : status === 'done' ? 'Done · open again' : 'Locked';
    node.setAttribute(
      'aria-label',
      'Unit ' + unit.position + ': ' + unit.title + (status === 'locked' ? ' (locked)' : '')
    );
    node.innerHTML =
      '<img src="' + art + '" alt="">' +
      '<span class="stump-tip">' + escapeHtml(unit.title) + '<small>' + statusLine + '</small></span>' +
      (status === 'done'
        ? '<span class="stump-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5 11-11"/></svg></span>'
        : '') +
      (status === 'locked'
        ? '<span class="stump-badge lock" aria-hidden="true"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>'
        : '');

    node.addEventListener('click', () => {
      if (status === 'locked') {
        const before = units[index - 1];
        toast('Locked. Finish "' + (before ? before.title : 'the unit before') + '" first.');
        return;
      }
      openUnit(index);
    });
    el.woodStumps.appendChild(node);
  });

  const entry = el.woodEntry;
  if (entry) {
    entry.style.left = positions[0].x + '%';
    entry.style.top = positions[0].y + 3 + '%';
    el.woodEntryLabel.textContent = current === 0 ? 'Continue here!' : 'Start here!';
  }

  const activeUnit = units[current];
  const finished = units.every(unitDone);
  el.woodContinueLabel.textContent = finished ? 'Start again' : 'Continue';
  el.woodContinue.disabled = !activeUnit;
  el.woodContinue.title = activeUnit ? 'Open ' + activeUnit.title : '';
}

function openUnit(index) {
  const unit = state.units[index];
  if (!unit) return;
  const next = unit.lessons.find((slug) => !store.completed[slug]) || unit.lessons[0];
  openLesson(next);
}

// ---------------------------------------------------------------- lessons

async function openLesson(slug, { updateHash = true } = {}) {
  const position = state.lessons.findIndex((lesson) => lesson.slug === slug);
  state.current = position < 0 ? 0 : position;
  const entry = state.lessons[state.current];

  let raw;
  try {
    const response = await fetch('content/lessons/' + entry.file, { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    raw = await response.text();
  } catch {
    showBroken(
      'This lesson could not be loaded',
      'The file <code>' + escapeHtml(entry.file) + '</code> is missing from the build.'
    );
    return;
  }

  const parsed = parseLessonFile(raw);
  state.lesson = { ...parsed.data, body: parsed.body, slug: entry.slug, file: entry.file, number: entry.number };
  state.solutionOpen = false;

  showPlayer();
  if (updateHash) history.replaceState(null, '', '#/lesson/' + encodeURIComponent(entry.slug));
  document.title = state.lesson.title + ' · ' + state.course.title;

  renderLesson();
  renderProgress();
  if (state.embed) warmPython();
}

function renderLesson() {
  const lesson = state.lesson;

  renderCrumb(lesson);

  el.lessonTitle.textContent = lesson.title || 'Untitled lesson';

  const heroLine = lesson.hero && lesson.hero.line;
  const heroImage = lesson.hero && lesson.hero.image;
  if (heroLine || heroImage) {
    el.hero.hidden = false;
    el.heroLine.textContent = heroLine || '';
    el.heroArt.innerHTML = heroImage
      ? '<img src="' + escapeHtml(heroImage) + '" alt="' + escapeHtml((lesson.hero && lesson.hero.alt) || '') + '">'
      : badgeMarkup(lesson);
  } else {
    el.hero.hidden = true;
  }

  el.lessonBody.innerHTML = renderMarkdown(lesson.body || '');

  const draft = store.drafts[lesson.slug];
  const hosted = state.hostCode && state.hostLesson === lesson.slug ? state.hostCode : null;
  if (hosted !== null) state.hostCode = null;
  el.editor.value = typeof draft === 'string' ? draft : hosted || lesson.starter || '';
  syncEditor();

  el.lessonScroll.scrollTop = 0;
  // The reader's own record of this lesson, from piko when the page is embedded:
  // a lesson they have already finished says Resubmit, a fresh one says Submit.
  const finished = Boolean(store.submitted[lesson.slug] || store.completed[lesson.slug]);
  el.submitLabel.textContent = finished ? 'Resubmit' : 'Submit';
  el.bookmarkBtn.classList.toggle('on', Boolean(store.bookmarks[lesson.slug]));
  el.bookmarkBtn.setAttribute('aria-pressed', String(Boolean(store.bookmarks[lesson.slug])));

  const isLast = state.current >= state.lessons.length - 1;
  el.nextBtn.disabled = isLast;
  el.nextBtn.title = isLast ? 'This is the last lesson' : 'Next lesson';

  setStatus('', '');
  if (state.workerReady) {
    showHint('Python is ready. Press Run to execute your code; Submit checks it against this lesson.');
  } else if (state.worker) {
    showHint('Python is starting. It takes a few seconds, and Run waits for it.');
  } else {
    showHint('Python starts in the background in a moment. Run waits for it.');
  }
}

// Python is the slow part of this page: about 10 MB from jsDelivr the first
// time. Start it once the lesson has painted, so it is ready before the reader
// has finished reading, instead of after they press Run.
let pythonWarmed = false;
function warmPython() {
  if (pythonWarmed || state.worker) return;
  pythonWarmed = true;
  const start = () => {
    if (!state.worker) ensureWorker(true);
  };
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(start, { timeout: 1200 });
  } else {
    setTimeout(start, 400);
  }
}

function badgeMarkup(lesson) {
  return (
    '<div class="hero-badge" aria-hidden="true"><span class="hero-badge-num">' +
    escapeHtml(String(lesson.number).padStart(2, '0')) +
    '</span><span class="hero-badge-tag">' +
    escapeHtml((state.course && state.course.short) || 'LESSON') +
    '</span></div>'
  );
}

function renderMarkdown(markdown) {
  const withChips = markdown.replace(/\[\[([^\]|]+?)(?:\|([a-z]+))?\]\]/g, (_, label, tone) => {
    const cls = 'kbd' + (tone ? ' ' + tone : '');
    return '<span class="' + cls + '">' + escapeHtml(label) + '</span>';
  });
  if (window.marked) return window.marked.parse(withChips, { gfm: true, breaks: false });
  return '<pre>' + escapeHtml(withChips) + '</pre>';
}

// ---------------------------------------------------------------- editor

function syncEditor() {
  const code = el.editor.value;
  el.highlight.innerHTML = highlightPython(code) + '\n';
  const lines = code.split('\n').length;
  let gutter = '';
  for (let n = 1; n <= lines; n++) gutter += n + '\n';
  el.gutter.textContent = gutter;
  syncScroll();
}

function syncScroll() {
  el.highlight.scrollTop = el.editor.scrollTop;
  el.highlight.scrollLeft = el.editor.scrollLeft;
  el.gutter.scrollTop = el.editor.scrollTop;
}

let saveTimer = null;
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    if (!state.lesson) return;
    store.drafts[state.lesson.slug] = el.editor.value;
    saveStore();
    // The browser copy is for this browser; this is the copy that follows the
    // reader to another machine.
    if (state.embed) {
      postToHost({ type: 'piko:code', lesson: state.lesson.slug, code: el.editor.value });
    }
  }, 400);
}

function applyEditorSettings() {
  const font = Number(store.font) || 15;
  const tab = Number(store.tab) || 4;
  document.documentElement.style.setProperty('--code-size', font + 'px');
  document.documentElement.style.setProperty('--tab', tab);
  el.fontValue.textContent = font;
  el.tabValue.textContent = tab;
}

function insertTab(event) {
  const { selectionStart, selectionEnd, value } = el.editor;
  const width = Number(store.tab) || 4;

  if (event.shiftKey) {
    const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
    const line = value.slice(lineStart, selectionStart);
    const trimmed = line.replace(new RegExp('^ {1,' + width + '}'), '');
    const removed = line.length - trimmed.length;
    if (!removed) return false;
    el.editor.value = value.slice(0, lineStart) + trimmed + value.slice(selectionStart);
    el.editor.selectionStart = el.editor.selectionEnd = selectionStart - removed;
  } else {
    const column = selectionStart - (value.lastIndexOf('\n', selectionStart - 1) + 1);
    const spaces = ' '.repeat(width - (column % width));
    el.editor.value = value.slice(0, selectionStart) + spaces + value.slice(selectionEnd);
    el.editor.selectionStart = el.editor.selectionEnd = selectionStart + spaces.length;
  }
  syncEditor();
  scheduleSave();
  return true;
}

// ---------------------------------------------------------------- python

function ensureWorker(warming) {
  if (state.worker) return;
  state.worker = new Worker('js/pyworker.js');
  state.worker.onmessage = onWorkerMessage;
  state.worker.onerror = () => {
    setStatus('fail', 'python failed');
    appendOutput('Python could not start in this browser. Reload the page and try again.\n', 'out-err');
    state.worker = null;
    state.workerReady = false;
    setBusy(false);
  };
  setStatus('wait', 'starting python');
  // Warmed before the reader asked, the lesson's own hint already says Python is
  // starting; only a press of Run needs the download spelled out.
  if (!warming) showHint('Starting Python. The first run downloads about 10 MB.');
  state.worker.postMessage({ type: 'boot' });
}

function onWorkerMessage(event) {
  const message = event.data || {};
  if (message.type === 'ready') {
    state.workerReady = true;
    setStatus('', '');
    showHint('Python ' + (message.version || '') + ' is ready. Press Run.');
    return;
  }
  if (message.type === 'fatal') {
    state.workerReady = false;
    setStatus('fail', 'python failed');
    appendOutput(message.message + '\n', 'out-err');
    setBusy(false);
    return;
  }
  if (message.type === 'result') {
    const resolve = state.pending.get(message.id);
    if (!resolve) return;
    state.pending.delete(message.id);
    clearTimeout(state.timer);
    resolve(message);
  }
}

function execInWorker(payload, timeout) {
  return new Promise((resolve) => {
    const id = ++state.sequence;
    state.pending.set(id, resolve);
    state.worker.postMessage({ type: 'exec', id, ...payload });
    state.timer = setTimeout(() => {
      state.pending.delete(id);
      restartWorker();
      resolve({
        timedOut: true,
        stdout: '',
        error:
          'Stopped after ' + Math.round(timeout / 1000) + ' seconds. Code that never finishes looks exactly like this. Python has been restarted.',
        checks: [],
      });
    }, timeout);
  });
}

function restartWorker() {
  if (state.worker) state.worker.terminate();
  state.worker = null;
  state.workerReady = false;
}

async function runLesson(mode) {
  if (state.busy) return;
  const lesson = state.lesson;
  if (!lesson) return;

  const code = el.editor.value;
  if (!code.trim()) {
    setStatus('fail', 'nothing to run');
    showHint('The editor is empty. Write some code, or press the reset arrow to restore the starter code.');
    return;
  }

  const checks = mode === 'submit' ? normalizeChecks(lesson.checks) : [];
  if (mode === 'submit' && !checks.length) {
    setStatus('fail', 'no checks');
    showHint(
      'This lesson has no checks in its front matter, so there is nothing to grade. Press Run instead, ' +
        'or add a <code>checks:</code> list to the lesson file.'
    );
    return;
  }

  setBusy(true);
  setStatus('run', mode === 'submit' ? 'checking' : 'running');
  showHint(mode === 'submit' ? 'Running your code, then the lesson checks.' : 'Running…');
  ensureWorker();

  const started = Date.now();
  while (!state.workerReady) {
    if (Date.now() - started > 60000) {
      setBusy(false);
      setStatus('fail', 'python did not start');
      showHint('Python did not start within a minute. Check your connection and reload.');
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
    if (!state.worker) ensureWorker();
  }

  const result = await execInWorker(
    { code, stdin: normalizeStdin(lesson.stdin), checks, mode },
    mode === 'submit' ? SUBMIT_TIMEOUT : RUN_TIMEOUT
  );

  setBusy(false);
  const outcome = renderResult(result, mode);
  if (mode === 'submit' && outcome.passed) await finishLesson(code);
}

// A pass is not progress until the owner of progress says so. In the demo that
// owner is this browser; embedded in piko it is piko's own routes.
async function finishLesson(code) {
  const lesson = state.lesson;
  const unit = state.units.find((entry) => entry.lessons.includes(lesson.slug));

  if (state.bridge.canJudge && lesson.problem) {
    setStatus('wait', 'sending to piko');
    const verdict = await state.bridge.submitCode({ problemSlug: lesson.problem, source: code });
    appendVerdict(verdict);
    if (!verdict.ok) {
      setStatus('fail', 'judge did not accept');
      return;
    }
  }

  const wasDone = state.units.length > 0 && state.units.every(unitDone);
  const outcome = await state.bridge.completeLesson({
    trackSlug: lesson.track || (state.course && state.course.track) || null,
    unitSlug: (unit && unit.slug) || null,
    lessonSlug: lesson.slug,
  });

  if (!outcome.ok) {
    setStatus('fail', 'not recorded');
    appendVerdict({
      ok: false,
      reason:
        outcome.reason === 'missing-ids'
          ? 'piko needs a track slug and a unit slug to record this lesson. Add "track:" to content/course.json and a unitTitle to the lesson.'
          : outcome.reason || 'progress was not recorded',
    });
    return;
  }

  store.completed[lesson.slug] = true;
  store.submitted[lesson.slug] = true;
  saveStore();
  el.submitLabel.textContent = 'Resubmit';
  renderProgress();

  const unitJustFinished = unit && unitDone(unit) && !wasDone;
  toast(
    outcome.source === 'piko'
      ? 'Recorded by piko. XP, the streak and the submissions page are piko\'s own records.'
      : unitJustFinished
        ? 'Unit done. Back to the wood for the next stump.'
        : 'Lesson passed'
  );
}

function appendVerdict(verdict) {
  const line = verdict.ok
    ? '\n<span class="out-ok">piko judge: accepted' +
      (verdict.submissionId ? ' \u00b7 submission ' + escapeHtml(String(verdict.submissionId)) : '') +
      '</span>'
    : '\n<span class="out-err">piko judge: not accepted \u00b7 ' +
      escapeHtml(String(verdict.reason || verdict.verdict || 'unknown')) +
      '</span>';
  el.outputBody.innerHTML += line;
}

function normalizeChecks(checks) {
  if (!Array.isArray(checks)) return [];
  return checks
    .filter((check) => check && typeof check === 'object')
    .map((check, index) => ({
      name: check.name || 'Check ' + (index + 1),
      kind: check.kind || 'python',
      value: check.value === undefined || check.value === null ? '' : String(check.value),
      code: check.code || '',
    }));
}

function normalizeStdin(stdin) {
  if (!stdin) return [];
  if (Array.isArray(stdin)) return stdin.map((line) => String(line));
  return String(stdin)
    .split('\n')
    .map((line) => line.replace(/\r$/, ''));
}

function renderResult(result, mode) {
  const chunks = [];

  if (mode === 'submit' && result.checks && result.checks.length) {
    const passed = result.checks.filter((check) => check.pass).length;
    const allPass = passed === result.checks.length && !result.error;

    for (const check of result.checks) {
      chunks.push(
        '<span class="out-check ' + (check.pass ? 'pass' : 'fail') +
          '"><span class="mark">' + (check.pass ? '✓' : '✗') + ' ' + escapeHtml(check.name) + '</span>' +
          (check.message ? '\n<span class="detail">' + escapeHtml(indent(check.message)) + '</span>' : '') +
          '</span>'
      );
    }
    chunks.push('');
    chunks.push(passed + ' of ' + result.checks.length + ' checks passed.');

    setStatus(allPass ? 'pass' : 'fail', allPass ? 'passed' : 'not yet');

    if (!allPass) {
      store.submitted[state.lesson.slug] = true;
      saveStore();
      el.submitLabel.textContent = 'Resubmit';
    }
  } else {
    setStatus(result.error ? 'fail' : 'pass', result.error ? 'error' : 'ran');
  }

  if (result.stdout) chunks.push(result.stdout.replace(/\s+$/, ''));
  if (result.error) chunks.push('<span class="out-err">' + escapeHtml(result.error) + '</span>');
  if (!chunks.length) chunks.push('<span class="out-dim">No output. The code ran without printing anything.</span>');

  el.outputBody.innerHTML = chunks.join('\n');
  el.outputBody.scrollTop = 0;
  return { passed: mode === 'submit' && result.checks ? result.checks.every((check) => check.pass) && !result.error : false };
}

const indent = (text) =>
  String(text)
    .split('\n')
    .map((line) => '    ' + line)
    .join('\n');

function showHint(html) {
  setStatus('', '');
  el.outputBody.innerHTML = '<span class="out-dim">' + html + '</span>';
}

function appendOutput(text, cls) {
  const span = document.createElement('span');
  if (cls) span.className = cls;
  span.textContent = text;
  el.outputBody.appendChild(span);
}

function showSolution() {
  const lesson = state.lesson;
  if (!lesson) return;
  if (state.solutionOpen) {
    state.solutionOpen = false;
    showHint('Press Run to execute your code. Submit checks it against this lesson.');
    return;
  }
  if (!lesson.solution) {
    setStatus('fail', 'no solution');
    showHint('This lesson has no <code>solution:</code> in its front matter.');
    return;
  }
  state.solutionOpen = true;
  setStatus('wait', 'solution');
  el.outputBody.innerHTML =
    '<span class="out-dim">Solution for this lesson. Nothing was changed in your editor.</span>\n\n' +
    escapeHtml(lesson.solution.trimEnd()) +
    '\n\n<span class="out-dim">Press Solution again to close it.</span>';
}

// ---------------------------------------------------------------- chrome

function renderProgress() {
  const total = state.lessons.length || 1;
  const percent = Math.round((lessonsDone() / total) * 100);
  el.progressFill.style.width = percent + '%';
  el.progress.setAttribute('aria-valuenow', String(percent));
}

function setLayout(layout) {
  el.app.classList.remove('layout-lesson', 'layout-code');
  if (layout === 'lesson') el.app.classList.add('layout-lesson');
  if (layout === 'code') el.app.classList.add('layout-code');
  el.layoutBtn.classList.toggle('on', layout !== 'split');
  el.layoutBtn.title =
    layout === 'split' ? 'Show only the lesson' : layout === 'lesson' ? 'Show only the code' : 'Show both again';
  state.layout = layout;
}

// ---------------------------------------------------------------- events

function bindEvents() {
  el.editor.addEventListener('input', () => {
    syncEditor();
    scheduleSave();
  });
  el.editor.addEventListener('scroll', syncScroll);
  el.editor.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      if (insertTab(event)) event.preventDefault();
      return;
    }
    const mod = event.metaKey || event.ctrlKey;
    if (mod && event.key === 'Enter') {
      event.preventDefault();
      runLesson(event.shiftKey ? 'submit' : 'run');
    }
  });

  el.runBtn.addEventListener('click', () => runLesson('run'));
  el.submitBtn.addEventListener('click', () => runLesson('submit'));
  el.solutionBtn.addEventListener('click', showSolution);

  el.revertBtn.addEventListener('click', () => {
    if (!state.lesson) return;
    el.editor.value = state.lesson.starter || '';
    syncEditor();
    store.drafts[state.lesson.slug] = el.editor.value;
    saveStore();
    toast('Starter code restored');
  });

  el.clearOutBtn.addEventListener('click', () => {
    state.solutionOpen = false;
    showHint('Press Run to execute your code. Submit checks it against this lesson.');
  });

  el.nextBtn.addEventListener('click', () => {
    if (state.current >= state.lessons.length - 1) return;
    openLesson(state.lessons[state.current + 1].slug);
  });

  el.woodBtn.addEventListener('click', showWood);
  el.woodContinue.addEventListener('click', () => openUnit(currentUnitIndex()));

  el.bookmarkBtn.addEventListener('click', () => {
    if (!state.lesson) return;
    const slug = state.lesson.slug;
    if (store.bookmarks[slug]) delete store.bookmarks[slug];
    else store.bookmarks[slug] = true;
    saveStore();
    el.bookmarkBtn.classList.toggle('on', Boolean(store.bookmarks[slug]));
    toast(store.bookmarks[slug] ? 'Bookmarked' : 'Bookmark removed');
  });

  el.shareBtn.addEventListener('click', async () => {
    if (!state.lesson) return;
    const url = location.origin + location.pathname + '#/lesson/' + encodeURIComponent(state.lesson.slug);
    try {
      await navigator.clipboard.writeText(url);
      toast('Link copied');
    } catch {
      history.replaceState(null, '', '#/lesson/' + encodeURIComponent(state.lesson.slug));
      toast('Link is in the address bar');
    }
  });

  el.layoutBtn.addEventListener('click', () => {
    setLayout(state.layout === 'split' ? 'lesson' : state.layout === 'lesson' ? 'code' : 'split');
  });

  el.resetBtn.addEventListener('click', () => {
    if (!state.lesson) return;
    const slug = state.lesson.slug;
    delete store.drafts[slug];
    delete store.completed[slug];
    delete store.submitted[slug];
    saveStore();
    openLesson(slug, { updateHash: false });
    renderProgress();
    toast('Lesson reset');
  });

  el.focusBtn.addEventListener('click', () => {
    setLayout(state.layout === 'lesson' ? 'split' : 'lesson');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!el.gearMenu.hidden) {
        el.gearMenu.hidden = true;
        return;
      }
      if (state.embed) {
        postToHost({ type: 'piko:close' });
        return;
      }
      if (!el.app.hidden) showWood();
      return;
    }
    const mod = event.metaKey || event.ctrlKey;
    if (mod && event.key === 'Enter' && document.activeElement !== el.editor) {
      event.preventDefault();
      runLesson(event.shiftKey ? 'submit' : 'run');
    }
  });

  el.gearBtn.addEventListener('click', () => {
    el.gearMenu.hidden = !el.gearMenu.hidden;
  });

  el.gearMenu.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.font) {
      store.font = Math.min(22, Math.max(12, (Number(store.font) || 15) + Number(button.dataset.font)));
      saveStore();
      applyEditorSettings();
      syncEditor();
    }
    if (button.dataset.tab) {
      store.tab = Math.min(8, Math.max(2, (Number(store.tab) || 4) + Number(button.dataset.tab)));
      saveStore();
      applyEditorSettings();
    }
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => {
    if (!el.wood.hidden) renderWood();
  });
}
