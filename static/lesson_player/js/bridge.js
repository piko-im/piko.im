// The seam between this player and piko.
//
// The player only ever talks to `bridge`. Two adapters implement the same shape:
//
//   local  everything stays in this browser. No XP, no streak, no submissions,
//          no server judging. This is what the standalone demo uses.
//   piko   the player is embedded in the dashboard and writes through piko's own
//          routes, so XP, streaks, submissions and progress are piko's records,
//          not ours.
//
// Nothing here invents progress. In piko mode the only two writes are piko's own
// endpoints; the values that come back are piko's answers.

const CSRF_HEADER = 'X-CSRF-Token';
const CSRF_FIELD = '_csrf';

export const PIKO_ROUTES = {
  // The lesson page, chrome-free, for a dashboard panel.
  lesson: (track, unit, lesson) =>
    '/learn/' + encodeURIComponent(track) + '/' + encodeURIComponent(unit) + '/' + encodeURIComponent(lesson) + '/?embed=1',
  // Writes LessonProgress, awards XP through progress.award_xp, touches the streak
  // and advances Enrollment.current_lesson. Form POST, CSRF required.
  complete: (track, unit, lesson) =>
    '/learn/' + encodeURIComponent(track) + '/' + encodeURIComponent(unit) + '/' + encodeURIComponent(lesson) + '/complete',
  // Piko's judge. JSON in, verdict out, creates the Submission row.
  submit: (problemSlug) => '/problems/' + encodeURIComponent(problemSlug) + '/submit',
  records: '/records/',
};

export function createBridge({ mode = 'local', store, config = {}, onEvent = () => {} } = {}) {
  return mode === 'piko' ? pikoAdapter(config, onEvent) : localAdapter(store, onEvent);
}

// ---------------------------------------------------------------- local

function localAdapter(store, onEvent) {
  return {
    mode: 'local',
    canJudge: false,
    // What the wood needs to draw itself.
    getState() {
      return { completed: { ...store.completed }, source: 'local' };
    },
    // A browser-only pass. It is real for this browser and for nothing else.
    async completeLesson({ unitSlug, lessonSlug }) {
      store.completed[lessonSlug] = true;
      onEvent({ type: 'lesson-complete', unitSlug, lessonSlug, xp: null, source: 'local' });
      return { ok: true, source: 'local', xp: null, streak: null };
    },
    // There is no judge without piko: the checks in the markdown are the whole grade.
    async submitCode() {
      return { ok: false, reason: 'no-judge' };
    },
  };
}

// ---------------------------------------------------------------- piko

function pikoAdapter(config, onEvent) {
  const csrf = () => config.csrfToken || readMeta('csrf-token');

  async function post(url, { json, form } = {}) {
    const headers = { Accept: 'application/json', [CSRF_HEADER]: csrf() };
    let body;
    if (json) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(json);
    } else {
      const data = new FormData();
      data.append(CSRF_FIELD, csrf());
      for (const [key, value] of Object.entries(form || {})) data.append(key, value);
      body = data;
    }
    const response = await fetch(url, { method: 'POST', credentials: 'include', headers, body });
    return response;
  }

  return {
    mode: 'piko',
    canJudge: true,

    getState() {
      return {
        completed: { ...(config.completed || {}) },
        current: config.current || null,
        xp: config.xp ?? null,
        level: config.level ?? null,
        streakDays: config.streakDays ?? null,
        source: 'piko',
      };
    },

    async completeLesson({ trackSlug, unitSlug, lessonSlug, quizAnswers }) {
      if (!trackSlug || !unitSlug || !lessonSlug) {
        return { ok: false, reason: 'missing-ids' };
      }
      try {
        const response = await post(PIKO_ROUTES.complete(trackSlug, unitSlug, lessonSlug), {
          form: quizAnswers || {},
        });
        // piko answers a form POST with a redirect to the lesson, so a redirect
        // that landed is the success signal. XP and the streak were written
        // server-side by award_xp; we never compute them.
        const ok = response.redirected;
        onEvent({ type: 'lesson-complete', trackSlug, unitSlug, lessonSlug, ok, source: 'piko' });
        return { ok, source: 'piko', xp: null, streak: null };
      } catch (error) {
        onEvent({ type: 'error', where: 'complete', message: String(error) });
        return { ok: false, reason: 'network' };
      }
    },

    async submitCode({ problemSlug, source, language = 'python' }) {
      if (!problemSlug) return { ok: false, reason: 'no-problem' };
      try {
        const response = await post(PIKO_ROUTES.submit(problemSlug), { json: { language, source } });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          onEvent({ type: 'error', where: 'submit', message: payload.error || response.statusText });
          return { ok: false, reason: payload.error || 'submit-failed' };
        }
        onEvent({ type: 'submission', problemSlug, payload });
        return {
          ok: payload.status === 'done',
          submissionId: payload.submission_id || null,
          verdict: payload.verdict || payload.status || null,
          payload,
        };
      } catch (error) {
        onEvent({ type: 'error', where: 'submit', message: String(error) });
        return { ok: false, reason: 'network' };
      }
    },
  };
}

// ---------------------------------------------------------------- host messages

// The dashboard hands its state in, so the player never guesses at it:
//   iframe.contentWindow.postMessage({ type: 'piko:init', state: {...} }, origin)
export function readHostState(event, allowedOrigin) {
  if (!event || !event.data || event.data.type !== 'piko:init') return null;
  if (allowedOrigin && event.origin !== allowedOrigin) return null;
  return event.data.state || {};
}

// And the player tells the dashboard what happened, so the wood can redraw the
// star and the HUD without the dashboard polling anything.
export function postToHost(message, targetOrigin = window.location.origin) {
  if (window.parent === window) return;
  window.parent.postMessage(message, targetOrigin);
}

function readMeta(name) {
  const tag = document.querySelector('meta[name="' + name + '"]');
  return tag ? tag.getAttribute('content') : '';
}
