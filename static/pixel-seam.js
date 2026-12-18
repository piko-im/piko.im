/* Pixel seam: the React Bits "pixel transition" idea, ported to plain DOM.
   A grid of the hero's navy squares covers the join between the hero and the
   painting, then clears, so the painting is revealed in the page's own pixel
   language instead of fading in.

   Rules kept from the page it belongs to: it fires once, on scroll, never on
   load; it is decoration only (aria-hidden, no pointer); and with reduced
   motion it does not exist at all, leaving the CSS cross-fade as the only
   transition. */
(function () {
  "use strict";

  var host = document.querySelector(".pixel-seam");
  if (!host) return;

  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  if (reduce.matches) return;

  var COVER = 420;   /* one pixel's own travel, must match the CSS duration */
  var SPREAD = 320;  /* how far the per-pixel start times are spread */
  var HOLD = 9000;   /* TEMPORARY, for the capture: how long the covered state is held */

  var built = false;
  var fired = false;

  function build() {
    var w = host.getBoundingClientRect().width || window.innerWidth;
    var cols = Math.max(8, Math.round(w / 64));
    var rows = Math.max(3, Math.round(host.getBoundingClientRect().height / 64));
    host.style.setProperty("--pixel-cols", cols);
    host.textContent = "";
    var frag = document.createDocumentFragment();
    for (var i = 0; i < cols * rows; i++) {
      var px = document.createElement("span");
      /* a little tonal variation so the cover reads as the pixel field, not a
         flat rectangle; the hero's field is navy with lighter grains */
      var mix = Math.random() * 0.5;
      px.style.background = "rgb(" + Math.round(10 + mix * 18) + "," +
        Math.round(10 + mix * 20) + "," + Math.round(46 + mix * 34) + ")";
      frag.appendChild(px);
    }
    host.appendChild(frag);
    built = true;
  }

  function run() {
    if (fired || !built) return;
    fired = true;
    var px = host.children;
    var i;
    for (i = 0; i < px.length; i++) {
      px[i].style.transitionDelay = Math.round(Math.random() * SPREAD) + "ms";
      px[i].style.transform = "scale(1)";
    }
    window.setTimeout(function () {
      for (var k = 0; k < px.length; k++) {
        px[k].style.transitionDelay = Math.round(Math.random() * SPREAD) + "ms";
        px[k].style.transform = "scale(0)";
      }
      /* once the last pixel is gone the layer has nothing to do */
      window.setTimeout(function () { host.textContent = ""; }, COVER + SPREAD + 120);
    }, COVER + SPREAD + HOLD);
  }

  function start() {
    if (window.innerWidth < 1) return;
    build();
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { io.disconnect(); run(); return; }
      }
    }, { threshold: 0.12 });
    io.observe(host);
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
