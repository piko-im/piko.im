/* piko's bootstrap for the Skyhold Isles dashboard.
 *
 * The block shipped as a React component that mounted an iframe and lazily
 * pulled `three` in when the card scrolled into view. The dashboard is the
 * whole page, so the frame is gone: the game document is this page, three
 * comes from the same pinned version the library builds against, and it starts
 * as soon as the page is interactive.
 */

(function () {
  "use strict";

  var PIKO = window.PIKO || {};
  var THREE_VERSION = "0.181.2";
  var THREE_URL = "https://unpkg.com/three@" + THREE_VERSION + "/build/three.module.js";

  window.SKYHOLD_NAME = String(PIKO.name || "Captain").slice(0, 14);

  // The raid loop parks itself while the card is off screen. Here it never is.
  window.skyholdVisible = true;

  function hasWebGL2() {
    try {
      return !!document.createElement("canvas").getContext("webgl2");
    } catch (error) {
      return false;
    }
  }

  function notice(text) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = text;
    toast.className = "show";
  }

  function start() {
    if (!hasWebGL2()) {
      notice("This dashboard needs WebGL 2. Turn on hardware acceleration and reload.");
      return;
    }
    import(THREE_URL).then(function (engine) {
      if (typeof window.startSkyhold !== "function") {
        throw new Error("game script missing");
      }
      window.startSkyhold(engine);
    }).catch(function () {
      notice("The island could not start. Reload the page, and if it stays like this, tell us.");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  /* Coming back to this page from Profile or Settings is usually a back
     button, and Chrome serves that from its cache with the WebGL context
     already gone, so the island comes back as an empty sky. A reload is the
     one thing that reliably gives it a live canvas again. */
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) window.location.reload();
  });

  var view = document.getElementById("view");
  if (view) {
    view.addEventListener("webglcontextlost", function (event) {
      event.preventDefault();
      window.location.reload();
    });
  }

  /* Arriving from signup, the flow's handover plays here: a grid of pixels in
     piko's colours that clears off the island. Skipped for anyone who asked
     their system for less motion. */
  function handover() {
    if (!/[?&]welcome=1/.test(window.location.search)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var canvas = document.getElementById("piko-handover");
    if (!canvas) return;

    var root = getComputedStyle(document.documentElement);
    var cream = (root.getPropertyValue("--p-surface-2") || "#fdf5ec").trim();
    var brown = (root.getPropertyValue("--p-brand") || "#77431d").trim();

    var ctx = canvas.getContext("2d");
    var cells = [];
    var size = 0;

    function build() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(innerWidth * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      size = Math.max(18, Math.round(innerWidth / 34));
      cells = [];
      for (var y = 0; y < innerHeight; y += size) {
        for (var x = 0; x < innerWidth; x += size) {
          cells.push({ x: x, y: y, out: 0.15 + Math.random() * 0.55,
                       dark: Math.random() < 0.22 });
        }
      }
      cells.sort(function (a, b) { return a.out - b.out; });
    }

    function paint(progress) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      var shown = 0;
      for (var i = 0; i < cells.length; i++) {
        var cell = cells[i];
        if (progress > cell.out) continue;
        ctx.fillStyle = cell.dark ? brown : cream;
        ctx.fillRect(cell.x, cell.y, size, size);
        shown++;
      }
      return shown;
    }

    canvas.hidden = false;
    build();
    var start = performance.now();
    var duration = 900;

    function frame(now) {
      var progress = Math.min(1, (now - start) / duration);
      if (paint(progress) === 0) {
        canvas.hidden = true;
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    window.addEventListener("resize", function () { if (!canvas.hidden) build(); });
  }

  handover();

  /* The theme switch lives in the Settings dialog, next to the account rows.
     The dialog is rebuilt on every open, so its label is set there; this only
     has to flip the theme and remember the choice. */
  document.addEventListener("click", function (event) {
    var toggle = event.target.closest("[data-piko-theme]");
    if (!toggle) return;

    var root = document.documentElement;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("piko-theme", next);
    } catch (error) { /* private mode */ }
    toggle.textContent = next === "dark" ? "Light mode" : "Dark mode";
  });
})();
