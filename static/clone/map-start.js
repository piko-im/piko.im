// The wood opens on the node the reader is up to.
//
// The map is a very tall page and the current node, the star, sits wherever the
// reader's progress put it. The page also scrolls itself, once, to bring the
// current unit's section to the top of the screen, which leaves the star up near
// the edge. That scroll lands whenever the map's art has finished arriving, so
// this keeps putting the star back in the middle of the viewport until the page
// stops moving: a timer for the settling, and a scroll listener for the page's
// own scroll whenever it happens to land.
//
// It is clamped to the map's own bounds, so a screen too small to scroll that far
// gets the closest position the page allows. It gives up the moment the reader
// scrolls, and after a while any scroll that is not ours counts as the reader's.
// Closing a panel is the panel's own business: it restores the position it saved.
(function () {
  var STAR = '/path/star.webp';
  var GRACE_MS = 15000; // the page's own scroll lands inside this
  var TICK_MS = 100;
  var RESTORE_HOLD_MS = 4000; // how long the reader's own position is defended
  // The page brings the node the reader is up to into view itself. Only take
  // the scroll if it has not done so by then.
  var CENTRE_AFTER_MS = 3000;

  var SCROLL_KEY = 'piko:map-scroll'; // written when a stump opens a lesson

  var started = Date.now();
  var graceUntil = started + GRACE_MS;
  var restoreY = null;
  // Where the reader was standing, held for a moment after the map lands: the
  // page scrolls itself to the current node once its art arrives, which would
  // otherwise drag them off their own position straight after coming back.
  var restoreTarget = null;
  var restoreUntil = 0;
  var locked = false;
  var readerMoved = false;
  var ours = false;

  function lock() {
    locked = true;
    if (timer) clearInterval(timer);
  }

  function readerScrolled() {
    readerMoved = true;
    restoreTarget = null;
    lock();
  }

  function scrollHard(y) {
    var root = document.documentElement;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    ours = true;
    window.scrollTo(0, y);
    root.style.scrollBehavior = previous;
    setTimeout(function () { ours = false; }, 150);
  }

  function findStar() {
    var images = document.querySelectorAll('img');
    for (var i = 0; i < images.length; i++) {
      var src = images[i].getAttribute('src') || '';
      if (src.indexOf(STAR) === -1) continue;
      var box = images[i].getBoundingClientRect();
      if (box.width && box.height) return box;
    }
    return null;
  }

  // Where the map has to sit for the star to be in the middle, as far as the
  // document allows.
  function targetFor(box) {
    var root = document.documentElement;
    var maxX = Math.max(0, root.scrollWidth - window.innerWidth);
    var maxY = Math.max(0, root.scrollHeight - window.innerHeight);
    var x = box.left + window.scrollX + box.width / 2 - window.innerWidth / 2;
    var y = box.top + window.scrollY + box.height / 2 - window.innerHeight / 2;
    return {
      x: Math.min(Math.max(x, 0), maxX),
      y: Math.min(Math.max(y, 0), maxY)
    };
  }

  function holdStar() {
    if (locked || readerMoved) return;

    // A reader coming back from a lesson gets their own position, not ours.
    if (restoreY !== null) {
      var reach = document.documentElement.scrollHeight - window.innerHeight;
      if (reach >= restoreY - 2) {
        restoreTarget = restoreY;
        restoreY = null;
        restoreUntil = Date.now() + RESTORE_HOLD_MS;
        scrollHard(restoreTarget);
      }
      return;
    }

    // Hold that position while the page settles, then let go for good.
    if (restoreTarget !== null) {
      if (Date.now() < restoreUntil) {
        if (Math.abs(window.scrollY - restoreTarget) > 2) scrollHard(restoreTarget);
        return;
      }
      restoreTarget = null;
      lock();
      return;
    }

    var box = findStar();
    if (!box) return;

    var target = targetFor(box);
    if (Math.abs(window.scrollX - target.x) <= 1 && Math.abs(window.scrollY - target.y) <= 1) return;

    // The map scrolls smoothly, so an ordinary scrollTo would glide there over a
    // second. Put it there, and remember that this scroll was ours.
    scrollHard(target.y);
    // One shot: from here the page owns the scroll.
    lock();
  }

  function onScroll() {
    if (locked || ours || readerMoved) return;
    // The page scrolled itself, so it has brought the node the reader is up to
    // into view. Stand down and leave that landing alone: re-applying our own
    // target here is the second move the reader sees a moment after the wood
    // settles.
    if (restoreTarget === null) {
      lock();
      return;
    }
    holdStar();
  }

  function tick() {
    if (locked || Date.now() > graceUntil) {
      lock();
      return;
    }
    // While the page still has time to scroll itself, wait for it.
    if (restoreY === null && restoreTarget === null &&
        Date.now() - started < CENTRE_AFTER_MS) {
      return;
    }
    holdStar();
  }

  var timer = null;

  function start() {
    // A panel already open owns the page and its scroll.
    if (document.getElementById('piko-panel-root')) return;
    // The position the browser would restore is not the one we want; the star is.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    // Coming back from a lesson: stand the reader where they left the wood,
    // rather than in the middle of it. The key is spent once used.
    try {
      var saved = sessionStorage.getItem(SCROLL_KEY);
      if (saved !== null) {
        sessionStorage.removeItem(SCROLL_KEY);
        var value = parseInt(saved, 10);
        if (!isNaN(value)) restoreY = value;
      }
    } catch (err) {
      /* private mode: nothing was saved, so nothing to restore */
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    // The Continue here bubble moves the reader to their node on purpose, so that
    // scroll is the reader's, not ours: stand down and let it land.
    window.addEventListener('piko:map-scroll', readerScrolled);
    window.addEventListener('wheel', readerScrolled, { passive: true, once: true });
    window.addEventListener('touchstart', readerScrolled, { passive: true, once: true });
    window.addEventListener('keydown', readerScrolled, { once: true });

    timer = setInterval(tick, TICK_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
