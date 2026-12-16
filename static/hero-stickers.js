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
    curlRadius: 12,
    finish: "gloss",
    backColor: "#d4d4d8",
    lightingIntensity: 0.5,
    shadowIntensity: 0.6,
    swing: 0.35,
    friction: 0.5,
    bounce: 0.35,
    followPointer: true
  };

  var DESKTOP = [
    { name: "charmander", side: "left",  t: -0.16, off: 64, size: 185, rot: -9 },
    { name: "kirby",      side: "right", t: -0.10, off: 62, size: 185, rot: 11 },
    { name: "penguin",    side: "left",  t: 0.50,  off: 34, size: 185, rot: 7 },
    { name: "bulbasaur",  side: "right", t: 0.58,  off: 62, size: 185, rot: -6 },
    { name: "husky",      side: "left",  t: 1.16,  off: 22, size: 185, rot: -13 },
    { name: "star",       side: "right", t: 1.24,  off: 62, size: 185, rot: 8 }
  ];

  var MOBILE = [
    { name: "kirby",      side: "below", t: 0.04, off: 10,  size: 96, rot: -10 },
    { name: "star",       side: "below", t: 0.68, off: 10,  size: 96, rot: 9 },
    { name: "charmander", side: "below", t: 0.22, off: 106, size: 96, rot: 8 },
    { name: "husky",      side: "below", t: 0.92, off: 106, size: 96, rot: -7 },
    { name: "penguin",    side: "below", t: 0.10, off: 202, size: 96, rot: 5 },
    { name: "bulbasaur",  side: "below", t: 0.74, off: 202, size: 96, rot: -5 }
  ];

  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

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
    for (var i = 0; i < lines.length; i++) {
      var r = lines[i].getBoundingClientRect();
      if (!r.width) continue;
      if (r.left < x0) x0 = r.left;
      if (r.top < y0) y0 = r.top;
      if (r.right > x1) x1 = r.right;
      if (r.bottom > y1) y1 = r.bottom;
    }
    if (x1 < x0) return null;
    return { x: x0 - o.left, y: y0 - o.top, w: x1 - x0, h: y1 - y0 };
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
        var bottom = U.y + U.h + slots[k].off + slots[k].size + 24;
        if (bottom > need) need = bottom;
      }
    }
    if (need > H.h) H = stage(need);
    if (!U) return null;
    var keep = { x: U.x - 10, y: U.y - 10, w: U.w + 20, h: U.h + 20 };
    var placed = [];
    var out = [];
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], w = s.size, x, y, step = 0, box, ok;
      do {
        if (s.side === "left") { x = U.x - s.off - w - step * 26; y = U.y + s.t * U.h - w / 2; }
        else if (s.side === "right") { x = U.x + U.w + s.off + step * 26; y = U.y + s.t * U.h - w / 2; }
        else if (s.side === "above") { x = U.x + s.t * U.w - w / 2; y = U.y - s.off - w - step * 26; }
        else { x = U.x + s.t * U.w - w / 2; y = U.y + U.h + s.off + step * 26; }
        x = Math.max(H.x + 6, Math.min(H.x + H.w - w - 6, x));
        var floor = Math.max(H.y + H.h - w - 6, U.y + U.h + s.off + w);
        y = Math.max(H.y + 6, Math.min(floor, y));
        box = { x: x, y: y, w: w, h: w };
        ok = !hits(box, keep);
        for (var j = 0; ok && j < placed.length; j++) if (hits(box, placed[j])) ok = false;
        step++;
      } while (!ok && step < 5);
      if (!ok) continue;
      placed.push(box);
      out.push({ spec: s, box: box });
    }
    return { H: H, items: out };
  }

  var root = null;

  function mount() {
    var layout = place();
    if (!layout || !layout.items.length) return;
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
        rotate: s.rot,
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
  }

  var timer = 0;
  function relayout() {
    window.clearTimeout(timer);
    timer = window.setTimeout(mount, 220);
  }

  function start() {
    mount();
    window.addEventListener("resize", relayout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    window.setTimeout(relayout, 900);
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
