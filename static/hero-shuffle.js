/* Shuffle reveal for the hero line: a vanilla port of the React Bits
   "Shuffle" text animation (reactbits.dev/c/text-animations/shuffle).
   Every letter cycles through interim glyphs and settles, odd letters
   first, each over its own duration.

   It runs once as soon as the line is in view, then replays every few
   seconds while the hero stays on screen, and the loop stops as soon as
   the hero scrolls away so nothing burns frames offscreen. */
(function () {
  "use strict";

  var el = document.getElementById("hero-shuffle");
  if (!el) return;

  var finalText = el.textContent.replace(/\s+/g, " ").trim();
  if (!finalText) return;

  // Respect reduced motion: leave the text exactly as it is.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  var LETTER_MS = 350;    // how long one letter shuffles for
  var STAGGER_MS = 30;    // delay between letters starting
  var SETTLE_MS = 3000;   // safety net: always end on the real text
  var REPEAT_MS = 7000;   // replay interval while the hero is on screen

  var running = false;
  var visible = false;
  var timer = null;

  function glyph() {
    return CHARSET.charAt(Math.floor(Math.random() * CHARSET.length));
  }

  function run() {
    if (running || !visible) return;
    running = true;

    // Lock the text box itself, not the line: the line is shrink-to-fit
    // around this span plus the trailing ".", so pinning the span's width
    // keeps the line, the centring and the pencil underline perfectly still
    // while glyphs swap. Locking the line instead makes the "." wrap.
    var box = el.getBoundingClientRect();
    var prev = {
      display: el.style.display,
      width: el.style.width,
      textAlign: el.style.textAlign,
      whiteSpace: el.style.whiteSpace
    };
    el.style.display = "inline-block";
    el.style.width = box.width + "px";
    el.style.textAlign = "center";
    el.style.whiteSpace = "nowrap";

    var chars = finalText.split("");
    var slots = [];
    for (var i = 0; i < chars.length; i++) {
      if (chars[i] !== " ") slots.push(i);
    }
    // "evenodd" order: odd letters first, then even ones.
    var order = slots.filter(function (i) { return i % 2 === 1; })
      .concat(slots.filter(function (i) { return i % 2 === 0; }));
    var startAt = {};
    order.forEach(function (idx, n) { startAt[idx] = n * STAGGER_MS; });

    var t0 = null;
    var finished = false;

    function settle() {
      if (finished) return;
      finished = true;
      el.textContent = finalText;  // plain text again, same text node
      el.style.display = prev.display;
      el.style.width = prev.width;
      el.style.textAlign = prev.textAlign;
      el.style.whiteSpace = prev.whiteSpace;
      running = false;
    }

    function frame(now) {
      if (finished) return;
      if (t0 === null) t0 = now;
      var t = now - t0;
      var done = true;
      var out = "";
      for (var i = 0; i < chars.length; i++) {
        var ch = chars[i];
        if (ch === " ") { out += " "; continue; }
        var start = startAt[i] || 0;
        if (t < start) { out += ch; done = false; continue; }
        if ((t - start) / LETTER_MS >= 1) { out += ch; continue; }
        out += glyph();
        done = false;
      }
      el.textContent = out;
      if (done) { settle(); return; }
      requestAnimationFrame(frame);
    }

    window.setTimeout(settle, SETTLE_MS);
    requestAnimationFrame(frame);
  }

  function startLoop() {
    if (timer) return;
    run();  // first run the moment the hero is in view
    timer = window.setInterval(function () {
      if (document.hidden) return;  // no work while the tab is in the background
      run();
    }, REPEAT_MS);
  }

  function stopLoop() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) startLoop();
        else stopLoop();
      });
    }, { threshold: 0.1, rootMargin: "-100px" });
    io.observe(el);
  } else {
    visible = true;
    startLoop();
  }
})();
