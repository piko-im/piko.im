/* Hero stickers: the six pixel characters scattered around the headline.
   Each one is a die-cut sticker drawn on its own canvas. The corner nearest
   the pointer folds back on hover (11% of the sticker) and further while it is
   pressed (25%), showing the sticker's grey back along a curled crease, then
   settles flat when the pointer leaves. Nothing is laid out by the browser, so
   a peel can never reflow the page or move the headline.
   Reduced motion: drawn once, flat, and no listeners. */
(function () {
  "use strict";

  var host = document.querySelector(".hero-stickers");
  if (!host) return;

  var HOVER = 0.11;        /* peelBackHoverPct */
  var ACTIVE = 0.25;       /* peelBackActivePct */
  var CURL = 20;           /* curlRadius, px */
  var BACK = "#d4d4d8";    /* backColor: the sticker's backing paper */

  var DESKTOP = [
    { name: "charmander", side: "left",  t: 0.04, off: 64, size: 144, rot: -9 },
    { name: "kirby",      side: "right", t: -0.04, off: 34, size: 96, rot: 11 },
    { name: "penguin",    side: "left",  t: 0.56, off: 34, size: 96, rot: 7 },
    { name: "bulbasaur",  side: "right", t: 0.44, off: 10, size: 144, rot: -6 },
    { name: "husky",      side: "above", t: 0.58, off: 22, size: 96, rot: -13 },
    { name: "star",       side: "below", t: 0.16, off: 22, size: 144, rot: 8 }
  ];

  /* a phone has no room beside the headline, so they sit in the space under it */
  var MOBILE = [
    { name: "kirby",      side: "below", t: 0.04, off: 10,  size: 96, rot: -10 },
    { name: "star",       side: "below", t: 0.68, off: 10,  size: 96, rot: 9 },
    { name: "charmander", side: "below", t: 0.22, off: 106, size: 96, rot: 8 },
    { name: "husky",      side: "below", t: 0.92, off: 106, size: 96, rot: -7 },
    { name: "penguin",    side: "below", t: 0.10, off: 202, size: 96, rot: 5 },
    { name: "bulbasaur",  side: "below", t: 0.74, off: 202, size: 96, rot: -5 }
  ];

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var base = (host.getAttribute("data-src") || "/static/stickers/");
  var items = [];
  var placed = [];
  var raf = 0;

  /* ---------- geometry helpers ---------- */

  function clipHalf(poly, nx, ny, d) {
    var out = [], i, a, b, da, db, t;
    for (i = 0; i < poly.length; i++) {
      a = poly[i];
      b = poly[(i + 1) % poly.length];
      da = nx * a[0] + ny * a[1] - d;
      db = nx * b[0] + ny * b[1] - d;
      if (da >= 0) out.push(a);
      if ((da >= 0) !== (db >= 0)) {
        t = da / (da - db);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    return out;
  }

  function path(ctx, poly) {
    ctx.beginPath();
    ctx.moveTo(poly[0][0], poly[0][1]);
    for (var i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1]);
    ctx.closePath();
  }

  function outline(img, w) {
    /* the box the artwork actually occupies: a die-cut sticker peels at its own
       edge, and most of these characters leave the canvas corners empty */
    var n = 64, cv = document.createElement("canvas");
    cv.width = cv.height = n;
    var c = cv.getContext("2d"), d, x, y, x0 = n, y0 = n, x1 = -1, y1 = -1;
    c.drawImage(img, 0, 0, n, n);
    try { d = c.getImageData(0, 0, n, n).data; } catch (e) { return { x0: 0, y0: 0, x1: w, y1: w }; }
    for (y = 0; y < n; y++) {
      for (x = 0; x < n; x++) {
        if (d[(y * n + x) * 4 + 3] > 24) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
      }
    }
    if (x1 < 0) return { x0: 0, y0: 0, x1: w, y1: w };
    var k = w / n;
    return { x0: x0 * k, y0: y0 * k, x1: (x1 + 1) * k, y1: (y1 + 1) * k };
  }

  function nearestCorner(bb, x, y) {
    var mx = (bb.x0 + bb.x1) / 2, my = (bb.y0 + bb.y1) / 2;
    var cx = x < mx ? bb.x0 : bb.x1, cy = y < my ? bb.y0 : bb.y1;
    var r = Math.SQRT1_2;
    return { c: [cx, cy], n: [x < mx ? r : -r, y < my ? r : -r] };
  }

  /* ---------- drawing ---------- */

  function render(st) {
    var W = st.size, ctx = st.ctx, img = st.img;
    var bb = st.bb;
    var a = st.peel * Math.min(bb.x1 - bb.x0, bb.y1 - bb.y0);

    ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, W);
    ctx.imageSmoothingEnabled = false;

    if (a < 0.8) { ctx.drawImage(img, 0, 0, W, W); return; }

    var geo = st.edge || nearestCorner(st.bb, W / 2, W / 2);
    var nx = geo.n[0], ny = geo.n[1];
    var d = nx * geo.c[0] + ny * geo.c[1] + a;   /* crease: n.X = d */
    var rect = [[0, 0], [W, 0], [W, W], [0, W]];
    var i, p, t, t2;

    /* front of the sticker, cut at the crease */
    var body = clipHalf(rect, nx, ny, d);
    if (body.length > 2) {
      ctx.save();
      path(ctx, body);
      ctx.clip();
      ctx.drawImage(img, 0, 0, W, W);
      ctx.restore();
    }

    /* the peeled corner, folded over onto the sticker: its back, mirrored */
    var folded = clipHalf(rect, -nx, -ny, -d);
    var flap = [];
    for (i = 0; i < folded.length; i++) {
      p = folded[i];
      t = nx * p[0] + ny * p[1];
      t2 = 2 * d - t;
      flap.push([p[0] + (t2 - t) * nx, p[1] + (t2 - t) * ny]);
    }
    flap = clipHalf(flap, nx, ny, d);

    if (flap.length > 2) {
      ctx.save();
      path(ctx, flap);
      ctx.clip();
      ctx.translate(d * nx, d * ny);
      ctx.transform(1 - 2 * nx * nx, -2 * nx * ny, -2 * nx * ny, 1 - 2 * ny * ny, 0, 0);
      ctx.translate(-d * nx, -d * ny);
      ctx.drawImage(img, 0, 0, W, W);
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      /* backing paper, with the print faintly showing through */
      ctx.globalCompositeOperation = "source-atop";
      ctx.globalAlpha = 0.94;
      ctx.fillStyle = BACK;
      ctx.fillRect(0, 0, W, W);
      ctx.globalAlpha = 1;
      /* the curl: bright along the crease, shading away toward the free edge */
      var span = 2 * a;
      var g = ctx.createLinearGradient(d * nx, d * ny, (d + span) * nx, (d + span) * ny);
      g.addColorStop(0, "rgba(46,44,64,.42)");
      g.addColorStop(Math.min(0.4, (CURL * 0.8) / Math.max(span, 1)), "rgba(255,255,255,.30)");
      g.addColorStop(0.75, "rgba(120,120,140,.10)");
      g.addColorStop(1, "rgba(40,40,60,.22)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, W);
      ctx.restore();
    }

    /* shadow the lifted corner throws onto the sticker under it */
    if (body.length > 2) {
      ctx.save();
      path(ctx, body);
      ctx.clip();
      ctx.globalCompositeOperation = "source-atop";
      var s0 = 2 * d, s1 = 2 * d + Math.max(12, a * 0.8);
      var sg = ctx.createLinearGradient(s0 * nx, s0 * ny, s1 * nx, s1 * ny);
      sg.addColorStop(0, "rgba(8,8,24,.34)");
      sg.addColorStop(1, "rgba(8,8,24,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, W, W);
      ctx.restore();
    }

    /* the crease: a dark seam with a lit edge just inside it */
    ctx.save();
    ctx.globalCompositeOperation = "source-atop";
    var e0 = d - 0.6, e1 = d + 2.0;
    var eg = ctx.createLinearGradient(e0 * nx, e0 * ny, e1 * nx, e1 * ny);
    eg.addColorStop(0, "rgba(12,10,30,.55)");
    eg.addColorStop(0.28, "rgba(12,10,30,.35)");
    eg.addColorStop(0.42, "rgba(255,255,255,.55)");
    eg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = eg;
    ctx.fillRect(0, 0, W, W);
    ctx.restore();
  }

  /* ---------- animation ---------- */

  function kick() {
    if (!raf) raf = window.requestAnimationFrame(step);
  }

  function step() {
    var busy = false;
    for (var i = 0; i < items.length; i++) {
      var st = items[i];
      if (!st.ready) continue;
      var diff = st.target - st.peel;
      if (Math.abs(diff) < 0.0015) {
        if (st.peel !== st.target) { st.peel = st.target; render(st); }
        continue;
      }
      st.peel += diff * 0.17;
      render(st);
      busy = true;
    }
    raf = busy ? window.requestAnimationFrame(step) : 0;
  }

  function aim(st, ev) {
    var r = st.cv.getBoundingClientRect();
    var dx = ev.clientX - (r.left + r.width / 2);
    var dy = ev.clientY - (r.top + r.height / 2);
    var t = -st.rot * Math.PI / 180;
    var lx = dx * Math.cos(t) - dy * Math.sin(t) + st.size / 2;
    var ly = dx * Math.sin(t) + dy * Math.cos(t) + st.size / 2;
    st.edge = nearestCorner(st.bb, lx, ly);
    if (st.peel > 0.002) kick();
  }

  function wire(st) {
    st.cv.addEventListener("pointerenter", function (ev) {
      st.hover = true;
      aim(st, ev);
      st.target = HOVER;
      kick();
    });
    st.cv.addEventListener("pointermove", function (ev) {
      st.hover = true;
      aim(st, ev);
      if (st.target < HOVER) { st.target = HOVER; kick(); }
    });
    st.cv.addEventListener("pointerdown", function (ev) {
      aim(st, ev);
      st.target = ACTIVE;
      kick();
    });
    var up = function () { st.target = st.hover ? HOVER : 0; kick(); };
    st.cv.addEventListener("pointerup", up);
    st.cv.addEventListener("pointercancel", up);
    st.cv.addEventListener("pointerleave", function () {
      st.hover = false;
      st.target = 0;
      kick();
    });
  }

  /* ---------- placement ---------- */

  function inkBox() {
    /* the three lines of the headline, measured where the letters are */
    var lines = document.querySelectorAll(".highlight3, .highlight1.line2, .highlight.line3");
    if (!lines.length) lines = document.querySelectorAll(".hero-inner h1");
    var o = host.getBoundingClientRect();
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, i, r;
    for (i = 0; i < lines.length; i++) {
      r = lines[i].getBoundingClientRect();
      if (!r.width) continue;
      if (r.left < x0) x0 = r.left;
      if (r.top < y0) y0 = r.top;
      if (r.right > x1) x1 = r.right;
      if (r.bottom > y1) y1 = r.bottom;
    }
    if (x1 < x0) return null;
    return { x: x0 - o.left, y: y0 - o.top, w: x1 - x0, h: y1 - y0 };
  }

  function heroBox() {
    /* .hero-inner has no height of its own, so bound the stickers by the hero */
    var o = host.getBoundingClientRect();
    var h = document.querySelector(".landing .hero") || host.parentElement;
    var r = h.getBoundingClientRect();
    return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
  }

  function hits(a, b) {
    return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  }

  function place() {
    var U = inkBox();
    if (!U) return;
    var H = heroBox();
    var cw = H.w, ch = H.h;
    var slots = cw < 760 ? MOBILE : DESKTOP;
    var keep = U.h > 0 ? { x: U.x - 10, y: U.y - 10, w: U.w + 20, h: U.h + 20 } : U;
    placed = [];

    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], w = s.size, x, y, step = 0, box, ok;
      do {
        if (s.side === "left") { x = U.x - s.off - w - step * 26; y = U.y + s.t * U.h - w / 2; }
        else if (s.side === "right") { x = U.x + U.w + s.off + step * 26; y = U.y + s.t * U.h - w / 2; }
        else if (s.side === "above") { x = U.x + s.t * U.w - w / 2; y = U.y - s.off - w - step * 26; }
        else { x = U.x + s.t * U.w - w / 2; y = U.y + U.h + s.off + step * 26; }
        x = Math.max(H.x + 6, Math.min(H.x + cw - w - 6, x));
        y = Math.max(H.y + 6, Math.min(H.y + ch - w - 6, y));
        box = { x: x, y: y, w: w, h: w };
        ok = !hits(box, keep);
        for (var j = 0; ok && j < placed.length; j++) if (hits(box, placed[j])) ok = false;
        step++;
      } while (!ok && step < 5);

      if (!ok) continue;
      placed.push(box);
      add(s, box);
    }
  }

  function add(s, box) {
    var cv = document.createElement("canvas");
    cv.className = "hero-sticker";
    cv.width = cv.height = Math.round(s.size * Math.min(window.devicePixelRatio || 1, 2));
    cv.style.width = cv.style.height = s.size + "px";
    cv.style.left = box.x + "px";
    cv.style.top = box.y + "px";
    cv.style.transform = "rotate(" + s.rot + "deg)";
    host.appendChild(cv);

    var st = {
      cv: cv, ctx: cv.getContext("2d"), size: s.size, rot: s.rot,
      dpr: cv.width / s.size, peel: 0, target: 0, hover: false,
      bb: { x0: 0, y0: 0, x1: s.size, y1: s.size }, edge: null, ready: false
    };
    items.push(st);

    var img = new Image();
    img.decoding = "async";
    img.onload = function () {
      st.img = img;
      st.bb = outline(img, s.size);
      st.edge = nearestCorner(st.bb, s.size / 2, s.size / 2);
      st.ready = true;
      render(st);
    };
    img.crossOrigin = "anonymous";
    img.src = base + s.name + ".png";
    if (!reduce.matches) wire(st);
  }

  var t = 0;
  function relayout() {
    window.clearTimeout(t);
    t = window.setTimeout(function () {
      host.textContent = "";
      items = [];
      place();
    }, 180);
  }

  function start() {
    if (!host.getBoundingClientRect().width) return;
    place();
  }

  /* the lines slide in with AOS; measure once that has settled */
  function later() { window.setTimeout(start, 900); }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(later);
  } else {
    window.addEventListener("load", later);
  }
  window.addEventListener("resize", relayout);
  window.addEventListener("orientationchange", relayout);
})();
