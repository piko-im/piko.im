// The wood opens on the node the reader is up to.
//
// The map is a very tall page and the current node, the star, sits wherever the
// reader's progress put it. The page brings the current unit's section to the
// top of the screen, which leaves the star up near the edge, so this keeps the
// star in the middle of the viewport while the page settles instead: on every
// frame of that settling it puts the star back in the middle, which also cancels
// the page's own smooth scroll rather than racing it. It is clamped to the map's
// own bounds, so a screen too small to scroll that far gets the closest position
// the page allows.
//
// It stops after a few seconds, or the moment the reader scrolls, and closing a
// panel is the panel's own business: it restores the position it saved.
(function () {
  var STAR = '/path/star.webp';
  var SETTLE_MS = 15000; // the map's art arrives late and moves the star under us
  var QUIET_MS = 800; // this long at the target and we are done

  var started = Date.now();
  var locked = false;
  var readerMoved = false;
  var atTargetSince = 0;

  function readerScrolled() {
    readerMoved = true;
    locked = true;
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
    var box = findStar();
    if (!box) return;

    var target = targetFor(box);
    var dx = Math.abs(window.scrollX - target.x);
    var dy = Math.abs(window.scrollY - target.y);

    if (dx <= 1 && dy <= 1) {
      if (!atTargetSince) atTargetSince = Date.now();
      if (Date.now() - atTargetSince >= QUIET_MS) locked = true;
      return;
    }
    atTargetSince = 0;

    // The map scrolls smoothly, so an ordinary scrollTo would glide there over a
    // second and leave the wood drifting into place. Put it there.
    var root = document.documentElement;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(target.x, target.y);
    root.style.scrollBehavior = previous;
  }

  // A timer rather than a frame callback: the correction has to keep happening
  // in a tab the reader is not looking at, where frames stop.
  function tick() {
    if (locked || Date.now() - started >= SETTLE_MS) {
      locked = true;
      clearInterval(timer);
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

    window.addEventListener('wheel', readerScrolled, { passive: true, once: true });
    window.addEventListener('touchstart', readerScrolled, { passive: true, once: true });
    window.addEventListener('keydown', readerScrolled, { once: true });

    timer = setInterval(tick, 50);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
