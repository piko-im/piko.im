/* Hover shuffle for the hero line.

   The line is split into per-letter boxes whose widths are measured from the
   plain text first, so the line keeps exactly the spacing it had and nothing
   reflows while letters cycle. Hovering a letter scrambles that letter and
   its immediate neighbours (two either side, five letters at most); letters
   that leave the radius settle straight back to their real character.

   Reduced motion and touch devices skip it entirely and keep plain text. */
(function () {
  "use strict";

  var el = document.getElementById("hero-shuffle");
  if (!el) return;

  var plain = el.textContent.replace(/\s+/g, " ").trim();
  if (!plain) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  var RADIUS = 2;    // letters either side of the one under the pointer
  var TICK_MS = 70;  // how often the active letters swap glyph

  var chars = [];    // { node, real, space, active }
  var spans = [];
  var rafId = null;
  var lastTick = 0;

  function glyph() {
    return CHARSET.charAt(Math.floor(Math.random() * CHARSET.length));
  }

  function anyActive() {
    for (var i = 0; i < chars.length; i++) {
      if (chars[i].active) return true;
    }
    return false;
  }

  function tick(now) {
    rafId = null;
    if (!anyActive()) return;
    if (now - lastTick >= TICK_MS) {
      lastTick = now;
      for (var i = 0; i < chars.length; i++) {
        if (chars[i].active) chars[i].node.textContent = glyph();
      }
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (rafId === null) rafId = window.requestAnimationFrame(tick);
  }

  function nearest(clientX) {
    var best = -1;
    var bestDistance = Infinity;
    for (var i = 0; i < spans.length; i++) {
      var rect = spans[i].getBoundingClientRect();
      var distance = Math.abs(clientX - (rect.left + rect.width / 2));
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    }
    return best;
  }

  function update(clientX) {
    var focus = nearest(clientX);
    for (var i = 0; i < chars.length; i++) {
      var c = chars[i];
      var inRange = !c.space && focus >= 0 && Math.abs(i - focus) <= RADIUS;
      if (inRange && !c.active) {
        c.active = true;
        start();
      } else if (!inRange && c.active) {
        c.active = false;
        c.node.textContent = c.real;  // settle back on leaving the radius
      }
    }
  }

  function settleAll() {
    for (var i = 0; i < chars.length; i++) {
      if (chars[i].active) {
        chars[i].active = false;
        chars[i].node.textContent = chars[i].real;
      }
    }
  }

  function split() {
    var textNode = null;
    for (var i = 0; i < el.childNodes.length; i++) {
      var node = el.childNodes[i];
      if (node.nodeType === 3 && node.textContent.trim()) { textNode = node; break; }
    }
    if (!textNode) return;

    // Measure every character's advance in the plain text first: those widths
    // become fixed letter boxes, so swapping glyphs cannot move the line.
    var widths = [];
    var range = document.createRange();
    for (var i = 0; i < plain.length; i++) {
      range.setStart(textNode, i);
      range.setEnd(textNode, i + 1);
      widths.push(range.getBoundingClientRect().width);
    }

    var frag = document.createDocumentFragment();
    chars = [];
    spans = [];
    for (var j = 0; j < plain.length; j++) {
      var ch = plain.charAt(j);
      var span = document.createElement("span");
      span.className = "hero-char";
      span.style.width = widths[j].toFixed(2) + "px";
      if (ch !== " ") span.textContent = ch;
      frag.appendChild(span);
      spans.push(span);
      chars.push({ node: span, real: ch, space: ch === " ", active: false });
    }
    el.replaceChild(frag, textNode);
    el.style.whiteSpace = "nowrap";

    el.addEventListener("pointermove", function (event) { update(event.clientX); });
    el.addEventListener("pointerleave", settleAll);

    // The fixed letter boxes do not change when the web font swaps in, so the
    // browser can keep the fallback paint of the early letters. Nudge the line
    // once so every letter is repainted in the real face.
    el.style.opacity = "0.999";
    requestAnimationFrame(function () { el.style.opacity = ""; });
  }

  // Wait for the web font before measuring, otherwise the widths come from the
  // fallback face and the letters would sit at the wrong spacing.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(split);
  } else {
    split();
  }
})();
