/* Kirby on the 404, stuck over the looping "Error 404" band. Same vendored
   StickerPeel component and same props as the hero stickers, so the peel,
   curl, shading and toss are the same shader. This file only decides where
   he sits and how big he is; the text keeps scrolling underneath him.

   The stage is a sibling of the band, not a child: the CurvedLoop text is a
   React root rendered into .nf-loop and a root render clears its container,
   so anything mounted inside it would be wiped. Instead we mirror the hero's
   approach and pin an absolutely positioned layer over the band's own box. */
(function () {
  "use strict";

  var band = document.querySelector(".nf-loop");
  if (!band) return;
  var lib = window.__StickerPeel;
  if (!lib) return;

  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

  if (reduce.matches) {
    var guard = document.createElement("style");
    guard.textContent =
      ".nf-sticker .sticker-peel-hit,.nf-sticker .sticker-peel-canvas{pointer-events:none!important}";
    document.head.appendChild(guard);
  }

  var stage = document.createElement("div");
  stage.className = "nf-sticker";
  var anchor = band.parentElement || document.body;
  anchor.appendChild(stage);

  var root = null;
  var mounted = "";

  /* Pin the layer over the band's box so the sticker's own coordinates are
     fractions of the band at any width. */
  function frame() {
    var r = band.getBoundingClientRect();
    var box = stage.offsetParent || document.body;
    var pr = box.getBoundingClientRect();
    stage.style.left = Math.round(r.left - pr.left) + "px";
    stage.style.top = Math.round(r.top - pr.top) + "px";
    stage.style.width = Math.round(r.width) + "px";
    stage.style.height = Math.round(r.height) + "px";
    return { w: Math.round(r.width), h: Math.round(r.height) };
  }

  function mount() {
    var b = frame();
    if (!b.w || !b.h) return;
    var narrow = b.w < 760;
    var size = narrow ? 118 : 168;
    var key = b.w + "x" + b.h + ":" + size;
    if (root && mounted === key) return;
    mounted = key;
    if (root) { try { root.unmount(); } catch (e) {} root = null; }
    root = lib.createRoot(stage);
    root.render(
      lib.createElement(lib.StickerPeel, {
        imageSrc: "/static/stickers/kirby.png",
        width: size,
        rotate: 21,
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
        followPointer: true,
        draggable: !reduce.matches,
        intro: !reduce.matches,
        initialPosition: {
          x: (narrow ? 0.24 : 0.26) * b.w - b.w / 2,
          y: (narrow ? 0.5 : 0.5) * b.h - b.h / 2
        }
      })
    );
  }

  /* The band has no height until the loop has drawn itself, so wait for it
     rather than measuring a zero-height box on the first frame. */
  function start() {
    var tries = 0;
    (function wait() {
      if (band.getBoundingClientRect().height || tries++ > 180) { mount(); return; }
      requestAnimationFrame(wait);
    })();
    window.addEventListener("resize", mount);
    if (typeof ResizeObserver !== "undefined") {
      var seen = "";
      new ResizeObserver(function () {
        var r = band.getBoundingClientRect();
        var k = Math.round(r.width) + "x" + Math.round(r.height);
        if (k !== seen) { seen = k; mount(); }
      }).observe(band);
    }
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
