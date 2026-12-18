/*!
 * piko landing hand-off.
 *
 * Runs the peel transition on the landing page's own hero, then hands off to
 * the demo flow. It wraps the existing CTA; it never rebuilds or replaces the
 * hero. One file, no dependencies, canvas 2D.
 *
 * Markup it needs:
 *   <link rel="stylesheet" href="/landing/piko-enter.css">
 *   <script defer src="/landing/piko-enter.js"></script>
 *   ...on the existing CTA, unchanged except for one attribute:
 *   <a class="hero-demo" data-demo-url="https://piko-onboarding.vercel.app/?step=win">Try it out</a>
 *
 * The script binds [data-piko-enter] and a.hero-demo, reads data-demo-url
 * (falling back to the default below), and never touches the hero's markup,
 * layout, gradient-ascii canvas or hero-shuffle text.
 */
(function () {
  'use strict';

  var DEFAULT_URL = 'https://piko-onboarding.vercel.app/?step=win';
  var CREAM = [246, 239, 232];
  var NAVY = [10, 10, 46];
  var BROWN = [119, 67, 29];
  var running = false;

  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function ink(p) {
    var k = Math.min(1, Math.max(0, (p - 0.55) / 0.2));
    var e = k * k * (3 - 2 * k);
    return 'rgb(' + Math.round(CREAM[0] + (NAVY[0] - CREAM[0]) * e) + ',' +
      Math.round(CREAM[1] + (NAVY[1] - CREAM[1]) * e) + ',' +
      Math.round(CREAM[2] + (NAVY[2] - CREAM[2]) * e) + ')';
  }

  function layer(cls) {
    var c = document.createElement('canvas');
    c.className = 'piko-enter-canvas ' + cls;
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = window.innerWidth;
    var h = window.innerHeight;
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { el: c, ctx: ctx, w: w, h: h };
  }

  // The swell: nothing before 40ms, a quarter of the way out by 120ms, so the
  // tap is answered in the first frame instead of after a dead beat.
  function progress(elapsed, duration) {
    if (elapsed <= 40) return 0;
    if (elapsed <= 120) {
      var k = (elapsed - 40) / 80;
      return 0.25 * (1 - (1 - k) * (1 - k));
    }
    var t = Math.min(1, (elapsed - 120) / Math.max(1, duration - 120));
    return 0.25 + 0.75 * (1 - Math.pow(1 - t, 3));
  }

  function sparks(origin) {
    var s = layer('piko-enter-sparks');
    var phone = window.innerWidth < 761;
    var count = phone ? 4 : 6;
    var now = performance.now();
    var list = [];
    for (var i = 0; i < count; i++) {
      var angle = -Math.PI * (0.15 + (0.7 * (i + 0.5)) / count) + (Math.random() - 0.5) * 0.25;
      var speed = (phone ? 450 : 570) + Math.random() * 260;
      list.push({
        x: origin.x, y: origin.y, px: origin.x, py: origin.y,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        born: now, life: 520 + Math.random() * 180
      });
    }
    var last = now;
    function tick(t) {
      var dt = Math.min(40, t - last) / 1000;
      last = t;
      s.ctx.clearRect(0, 0, s.w, s.h);
      s.ctx.strokeStyle = 'rgb(' + BROWN.join(',') + ')';
      s.ctx.lineCap = 'round';
      var alive = 0;
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        var age = (t - p.born) / p.life;
        if (age >= 1) continue;
        alive++;
        p.vx *= 1 - 1.6 * dt;
        p.vy += 900 * dt;
        p.px = p.x; p.py = p.y;
        p.x += p.vx * dt; p.y += p.vy * dt;
        s.ctx.globalAlpha = 0.9 * (1 - age * age);
        s.ctx.lineWidth = 2.2 * (1 - age * 0.5);
        s.ctx.beginPath();
        s.ctx.moveTo(p.px, p.py);
        s.ctx.lineTo(p.x, p.y);
        s.ctx.stroke();
      }
      s.ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(tick);
      else s.el.remove();
    }
    requestAnimationFrame(tick);
  }

  function peel(origin, url) {
    var phone = window.innerWidth < 761;
    var duration = phone ? 320 : 380;
    var spacing = phone ? 24 : 15;
    var sheet = layer('');
    var dotMax = spacing * 0.78;
    var dots = [];
    var maxD = 0;
    for (var y = spacing / 2; y < sheet.h + spacing; y += spacing) {
      for (var x = spacing / 2; x < sheet.w + spacing; x += spacing) {
        var d = Math.hypot(x - origin.x, y - origin.y);
        dots.push({ x: x, y: y, d: d });
        if (d > maxD) maxD = d;
      }
    }
    function draw(p) {
      var ctx = sheet.ctx;
      ctx.clearRect(0, 0, sheet.w, sheet.h);
      ctx.fillStyle = ink(p);
      ctx.beginPath();
      var front = p * (maxD + dotMax * 2);
      for (var i = 0; i < dots.length; i++) {
        var dot = dots[i];
        var local = (front - dot.d) / dotMax;
        if (local <= 0) continue;
        var r = (local > 1 ? 1 : local) * dotMax;
        ctx.moveTo(dot.x + r, dot.y);
        ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    var start = performance.now();
    function frame(now) {
      var elapsed = now - start;
      var p = progress(elapsed, duration);
      if (elapsed < 120) p = Math.round(p * 12) / 12;
      draw(p);
      if (p < 1) { requestAnimationFrame(frame); return; }
      window.location.assign(url);
    }
    draw(0);
    requestAnimationFrame(frame);
  }

  function go(el, event) {
    if (running) return;
    running = true;
    var url = el.getAttribute('data-demo-url') ||
      el.getAttribute('data-piko-enter-url') || DEFAULT_URL;
    document.documentElement.setAttribute('data-piko-entering', '1');
    if (reduced()) { window.location.assign(url); return; }
    var rect = el.getBoundingClientRect();
    var origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    if (event && typeof event.clientX === 'number' && (event.clientX || event.clientY)) {
      origin = { x: event.clientX, y: event.clientY };
    }
    sparks(origin);
    peel(origin, url);
  }

  function bind() {
    var targets = document.querySelectorAll('[data-piko-enter], a.hero-demo');
    for (var i = 0; i < targets.length; i++) {
      (function (el) {
        el.addEventListener('click', function (event) {
          // let modified clicks keep their normal behaviour
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
          event.preventDefault();
          go(el, event);
        });
      })(targets[i]);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  window.pikoEnter = { url: DEFAULT_URL, run: function (url) { go(document.body, null); if (url) DEFAULT_URL = url; } };
})();
