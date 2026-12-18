/* Hero stickers: mounts the real ReactBits StickerPeel component (vendored
   verbatim from the react-bits registry, compiled once into
   static/vendor/sticker-peel.js together with React) once per sticker, and
   places the six of them around the headline. The component does its own
   peel, curl, shading, drag, swing, toss and confine; this file only decides
   where each sticker starts. */
(function () {
  "use strict";

  var host = document.querySelector(".hero-stickers");
  if (!host) return;
  var lib = window.__StickerPeel;
  if (!lib) return;

  var PROPS = {
    width: 185,
    peelDirection: 66,
    peelBackHoverPct: 7,
    peelBackActivePct: 14,
    curlRadius: 24,
    finish: "gloss",
    backColor: "#d4d4d8",
    lightingIntensity: 0.5,
    shadowIntensity: 0.6,
    swing: 0.35,
    friction: 0.5,
    bounce: 0.35,
    followPointer: true
  };

  /* Three a side on an ellipse around the text block: the middle sticker sits
     furthest out and the top and bottom ones curl back in toward the text, so
     each side reads as a semi circle. Angles are degrees off the block's
     vertical centre; jitter is a few degrees of hand-placed tilt. */
  var DESKTOP = [
    { name: "charmander", side: "left",  a: -50, jitter: 5,  size: 100, gap: 16 },
    { name: "kirby",      side: "right", a: -50, jitter: -4, size: 100, gap: 16 },
    { name: "penguin",    side: "left",  a: 0,   jitter: -3, size: 100, gap: 14 },
    { name: "bulbasaur",  side: "right", a: 0,   jitter: 3,  size: 100, gap: 14 },
    { name: "husky",      side: "left",  a: 50,  jitter: 4,  size: 100, gap: 16 },
    { name: "star",       side: "right", a: 50,  jitter: -5, size: 100, gap: 16 }
  ];

  var MOBILE = [
    { name: "kirby",      side: "below", t: 0.04, off: 228, size: 100, rot: -10 },
    { name: "star",       side: "below", t: 0.68, off: 228, size: 100, rot: 9 },
    { name: "charmander", side: "below", t: 0.22, off: 346, size: 100, rot: 8 },
    { name: "husky",      side: "below", t: 0.92, off: 346, size: 100, rot: -7 },
    { name: "penguin",    side: "below", t: 0.10, off: 464, size: 100, rot: 5 },
    { name: "bulbasaur",  side: "below", t: 0.74, off: 464, size: 100, rot: -5 }
  ];

  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  /* Reduced motion: no drag, no hover peel. The component already drops drag
     through its draggable prop; this keeps the pointer off its hit layer as
     well, so a press cannot reach a sticker even if an instance is stale. */
  if (reduce.matches) {
    host.className += " hs-reduced";
    var guard = document.createElement("style");
    guard.textContent =
      ".hero-stickers.hs-reduced .sticker-peel-hit," +
      ".hero-stickers.hs-reduced .sticker-peel-canvas{pointer-events:none!important}";
    document.head.appendChild(guard);
  }

  function heroRect() {
    var hero = document.querySelector(".landing .hero") || host.parentElement;
    return hero.getBoundingClientRect();
  }

  /* make the stage exactly the hero box, tall enough for the rows below it */
  function navBottom() {
    var nav = document.querySelector(".nav") || document.querySelector("header") || document.querySelector(".landing nav");
    if (!nav) return 0;
    var r = nav.getBoundingClientRect();
    return r.height ? r.bottom : 0;
  }

  function stage(needed) {
    var r = heroRect();
    var box = host.offsetParent || document.body;
    var pr = box.getBoundingClientRect();
    /* keep the stage clear of the header nav so a tossed sticker cannot land on it */
    var top = Math.max(r.top, navBottom() + 6);
    var height = Math.max(Math.round(r.bottom - top), Math.ceil(needed || 0));
    host.style.left = Math.round(r.left - pr.left) + "px";
    host.style.top = Math.round(top - pr.top) + "px";
    host.style.width = Math.round(r.width) + "px";
    host.style.height = height + "px";
    return { x: 0, y: 0, w: Math.round(r.width), h: height };
  }

  function inkBox(H) {
    var lines = document.querySelectorAll(".highlight3, .highlight1.line2, .highlight.line3");
    if (!lines.length) lines = document.querySelectorAll(".hero-inner h1");
    var o = host.getBoundingClientRect();
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    var rects = [];
    for (var i = 0; i < lines.length; i++) {
      var r = lines[i].getBoundingClientRect();
      if (!r.width) continue;
      rects.push({ x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height });
      if (r.left < x0) x0 = r.left;
      if (r.top < y0) y0 = r.top;
      if (r.right > x1) x1 = r.right;
      if (r.bottom > y1) y1 = r.bottom;
    }
    if (x1 < x0) return null;
    return { x: x0 - o.left, y: y0 - o.top, w: x1 - x0, h: y1 - y0, lines: rects };
  }

  function hits(a, b) {
    return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  }

  function place() {
    var H = stage(0);
    var U = inkBox(H);
    var slots = H.w < 760 ? MOBILE : DESKTOP;
    var need = 0;
    for (var k = 0; k < slots.length; k++) {
      if (slots[k].side === "below") {
        var bottom = U.y + U.h + (slots[k].off || 0) + slots[k].size + 24;
        if (bottom > need) need = bottom;
      }
    }
    if (need > H.h) H = stage(need);
    if (!U) return null;
    /* the words themselves are the keep-out: one rect per line, so a sticker
       can sit in the empty corner beside a short line */
    var keep = [];
    for (var q = 0; q < U.lines.length; q++) {
      var ln = U.lines[q];
      keep.push({ x: ln.x - 10, y: ln.y - 10, w: ln.w + 20, h: ln.h + 20 });
    }
    var placed = [];
    var out = [];
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], w = s.size, x, y, step = 0, box, ok, rot = 0;
      var cx = U.x + U.w / 2, cy = U.y + U.h / 2;
      var off = s.off || 0;
      /* the ends of the arc sit just past the top and bottom of the block, so
         the vertical radius is set from the 50 degree slot */
      var ry = (U.h / 2 + w / 2 + s.gap + 12) / Math.sin((Math.PI * 50) / 180);
      do {
        if (s.side === "left" || s.side === "right") {
          var dir = s.side === "left" ? -1 : 1;
          var rx = U.w / 2 + s.gap + w / 2 + (Math.abs(s.a) > 1 ? 10 : 0) + step * 16;
          var rad = (s.a * Math.PI) / 180;
          x = cx + dir * rx * Math.cos(rad) - w / 2;
          y = cy + (ry + step * 10) * Math.sin(rad) - w / 2;
          /* tilt follows the arc, a fraction of it so the curve reads without
             laying the sticker on its side */
          rot = dir * s.a * 0.35 + s.jitter;
        } else if (s.side === "above") { x = U.x + s.t * U.w - w / 2; y = U.y - off - w - step * 26; }
        else { x = U.x + s.t * U.w - w / 2; y = U.y + U.h + off + step * 26; }
        x = Math.max(H.x + 6, Math.min(H.x + H.w - w - 6, x));
        var floor = Math.max(H.y + H.h - w - 6, U.y + U.h + off + w);
        y = Math.max(H.y + 6, Math.min(floor, y));
        box = { x: x, y: y, w: w, h: w };
        ok = true;
        for (var k2 = 0; ok && k2 < keep.length; k2++) if (hits(box, keep[k2])) ok = false;
        for (var j = 0; ok && j < placed.length; j++) if (hits(box, placed[j])) ok = false;
        step++;
      } while (!ok && step < 10);
      /* never drop a sticker: if nothing cleared, keep the last candidate,
         clamped inside the stage, so all six always mount */
      placed.push(box);
      out.push({ spec: s, box: box, rot: rot });
    }
    return { H: H, items: out };
  }

  var root = null;
  var lastKey = "";

  /* One entrance, on the first render only: each sticker starts translated
     off its own side of the viewport and settles into its slot. The stage is
     clipped while it runs so nothing can widen the document, and re-places,
     resizes and drags never replay it. */
  function entrance(layout) {
    if (reduce.matches) return;
    if (host.getAttribute("data-entered") === "1") return;
    host.setAttribute("data-entered", "1");
    var tries = 0;
    function go() {
    var nodes = host.children;
    /* React commits the children a frame or two after render */
    if (nodes.length < layout.items.length && tries++ < 120) { requestAnimationFrame(go); return; }
    var vw = window.innerWidth;
    var items = layout.items;
    var runs = [];
    var order = { left: 0, right: 0 };
    var sideOf = {};
    for (var i = 0; i < items.length; i++) sideOf[i] = items[i].spec.side;
    host.style.overflow = "hidden";
    var hostLeft = host.getBoundingClientRect().left;
    var midX = host.getBoundingClientRect().width / 2;
    for (var k = 0; k < nodes.length; k++) {
      var el = nodes[k];
      /* start from the slot geometry, not the live rect: the component may
         not have applied its own transform yet on this frame */
      var b = items[k] ? items[k].box : { x: 0, y: 0, w: 100 };
      var fromRight = b.x + b.w / 2 > midX;
      var start = fromRight ? vw - (hostLeft + b.x) + 24 : -(hostLeft + b.x + b.w + 24);
      var turn = order[fromRight ? "right" : "left"]++;
      var anim = el.animate(
        [{ translate: start + "px 0px" }, { translate: "0px 0px" }],
        { duration: 820, delay: turn * 90, easing: "cubic-bezier(.2, 1.06, .32, 1)", fill: "backwards" }
      );
      runs.push(anim);
    }
    var last = runs[runs.length - 1];
    var announced = false;
    function done() {
      host.style.overflow = "";
      /* The hero CTA waits for this: it is the last thing on the page to
         finish moving, so the button's entrance can start after it. */
      if (!announced) {
        announced = true;
        document.dispatchEvent(new CustomEvent("hero:stickers-settled"));
      }
    }
    if (last) last.onfinish = done;
    window.setTimeout(done, 820 + 3 * 90 + 200);
    }
    requestAnimationFrame(go);
  }


  /* Leaving: the entrance run backwards, once he is 30% down the page.

     Same travel, same 820ms, same 90ms stagger per side, and the easing is the
     entrance curve played in reverse, so the exit is the entrance undone rather
     than a second, different animation. Each sticker goes back out of its own
     side, and scrolling back above 18% brings them in again with the entrance
     run. The gap between 30% and 18% is deliberate: without it a finger resting
     at the threshold, or a rubber-band bounce, would flap them in and out.

     Nothing here runs on load, and nothing runs before the entrance has
     finished: the trigger waits for the data-entered flag the entrance sets.
     These are CSS transitions on the individual `translate` property, which the
     compositor owns, so the stickers keep moving smoothly on a phone; the
     component's own transforms live on `transform` and are left alone. */
  var IN_EASE = "cubic-bezier(.2, 1.06, .32, 1)";
  var OUT_EASE = "cubic-bezier(.68, -.06, .8, 1)"; /* IN_EASE, time-reversed */

  /* The same start offsets the entrance used, recomputed from the live layout
     so a resize between arriving and leaving cannot send one the wrong way. */
  function travel() {
    var layout = place();
    if (!layout || !layout.items.length) return null;
    var box = host.getBoundingClientRect();
    var midX = box.width / 2;
    var vw = window.innerWidth;
    var order = { left: 0, right: 0 };
    var out = [];
    for (var i = 0; i < layout.items.length; i++) {
      var b = layout.items[i].box;
      var fromRight = b.x + b.w / 2 > midX;
      var start = fromRight ? vw - (box.left + b.x) + 24 : -(box.left + b.x + b.w + 24);
      out.push({ start: start, delay: order[fromRight ? "right" : "left"]++ * 90 });
    }
    return out;
  }

  function run(away) {
    if (reduce.matches) return;
    if (host.getAttribute("data-entered") !== "1") return;
    /* the exit stores where each sticker left from; the return reuses it if
       the layout cannot be read at that moment, so they never get stranded */
    var paths = travel() || lastPaths;
    if (paths && away) lastPaths = paths;
    var nodes = host.children;
    if (!paths || !nodes.length) return;
    host.style.overflow = "hidden";
    var longest = 0;
    for (var k = 0; k < nodes.length && k < paths.length; k++) {
      var el = nodes[k], path = paths[k];
      /* put it on the side it is leaving from without animating that jump,
         then let it travel */
      el.style.transition = "none";
      el.style.translate = (away ? 0 : path.start) + "px 0px";
      void el.offsetWidth;
      el.style.transition = "translate 820ms " + (away ? OUT_EASE : IN_EASE) + " " + path.delay + "ms";
      el.style.translate = (away ? path.start : 0) + "px 0px";
      if (820 + path.delay > longest) longest = 820 + path.delay;
    }
    /* A browser that is not compositing these layers (a backgrounded tab, a
       sticker that is off-screen for the whole run) can leave the transition
       sitting at its first frame. The rest state is what matters, so once the
       run is over, anything that did not arrive is put there. */
    window.setTimeout(function () {
      for (var n = 0; n < nodes.length && n < paths.length; n++) {
        var want = away ? paths[n].start : 0;
        var got = parseFloat(getComputedStyle(nodes[n]).translate) || 0;
        if (Math.abs(got - want) > 1) {
          nodes[n].style.transition = "none";
          nodes[n].style.translate = want + "px 0px";
        }
      }
    }, longest + 140);
    window.setTimeout(function () {
      /* only the clipping comes off: the resting offset stays as an inline
         value so the next run starts from where this one ended */
      host.style.overflow = "";
    }, longest + 80);
  }

  var away = false;
  var queued = false;
  var lastPaths = null;
  function sync() {
    queued = false;
    if (reduce.matches) return;
    if (host.getAttribute("data-entered") !== "1") return;
    var p = window.scrollY / Math.max(1, window.innerHeight);
    if (!away && p >= 0.30) { away = true; run(true); }
    else if (away && p <= 0.18) { away = false; run(false); }
  }
  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(sync);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scrollend", onScroll);

  function key(layout) {
    if (!layout || !layout.items.length) return "";
    return layout.items.map(function (it) {
      var b = it.box;
      return it.spec.name + ":" + Math.round(b.x) + ":" + Math.round(b.y) + ":" + b.w;
    }).join("|");
  }

  function mount(force) {
    var layout = place();
    if (!layout || !layout.items.length) return false;
    var k = key(layout);
    if (!force && root && k === lastKey) return true;
    lastKey = k;
    var H = layout.H;
    if (root) { try { root.unmount(); } catch (e) {} root = null; }
    host.textContent = "";
    var base = host.getAttribute("data-src") || "/static/stickers/";
    var el = lib.createElement;
    var kids = layout.items.map(function (item) {
      var s = item.spec, b = item.box;
      return el(lib.StickerPeel, {
        key: s.name,
        imageSrc: base + s.name + ".png",
        width: s.size,
        rotate: item.rot === undefined ? (s.rot || 0) : item.rot,
        peelDirection: PROPS.peelDirection,
        peelBackHoverPct: PROPS.peelBackHoverPct,
        peelBackActivePct: PROPS.peelBackActivePct,
        curlRadius: PROPS.curlRadius,
        finish: PROPS.finish,
        backColor: PROPS.backColor,
        lightingIntensity: PROPS.lightingIntensity,
        shadowIntensity: PROPS.shadowIntensity,
        swing: PROPS.swing,
        friction: PROPS.friction,
        bounce: PROPS.bounce,
        followPointer: PROPS.followPointer,
        draggable: !reduce.matches,
        intro: !reduce.matches,
        initialPosition: {
          x: b.x + b.w / 2 - H.w / 2,
          y: b.y + b.h / 2 - H.h / 2
        }
      });
    });
    root = lib.createRoot(host);
    root.render(el(lib.Fragment, null, kids));
    entrance(layout);
    return true;
  }

  var timer = 0;
  var mountWidth = 0;
  /* Only a real viewport change re-places the group. Reflow of the headline
     (the shuffle rewrites its glyphs) must not drag the stickers around. */
  function relayout() {
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      if (Math.abs(window.innerWidth - mountWidth) <= 2) return;
      mount(false);
    }, 220);
  }

  /* The first painted frame has to already be the final position, so the
     stickers stay hidden until the headline stops moving and the fonts are
     in: no remount shift, no pop from a half-laid-out hero. */
  function start() {
    host.style.opacity = "0";
    var fontsReady = true;
    if (document.fonts && document.fonts.ready) {
      fontsReady = false;
      document.fonts.ready.then(function () { fontsReady = true; });
    }
    var tries = 0;
    var prev = "";
    var stable = 0;
    function attempt() {
      tries++;
      if (!fontsReady && tries < 200) { requestAnimationFrame(attempt); return; }
      var k = key(place());
      if (k && k === prev) stable++; else { stable = 0; prev = k; }
      if (stable >= 20 || tries >= 200) { commit(); return; }
      requestAnimationFrame(attempt);
    }
    function commit() {
      mountWidth = window.innerWidth;
      if (!mount(true)) return;
      host.style.transition = "opacity 180ms linear";
      host.style.opacity = "1";
      window.addEventListener("resize", relayout);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    }
    attempt();
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
