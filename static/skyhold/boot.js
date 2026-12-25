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

  /* ---------------------------------------------------------- account sheet */

  var sheet = document.getElementById("piko-sheet");
  var trigger = document.querySelector("[data-piko-menu]");

  function themeLabel() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    return dark ? "Light mode" : "Dark mode";
  }

  function syncThemeLabel() {
    var button = sheet && sheet.querySelector("[data-piko-theme]");
    if (button) button.textContent = themeLabel();
  }

  function closeSheet() {
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  }

  function toggleSheet() {
    if (!sheet) return;
    var open = sheet.hidden;
    sheet.hidden = !open;
    if (trigger) trigger.setAttribute("aria-expanded", open ? "true" : "false");
    syncThemeLabel();
  }

  document.addEventListener("click", function (event) {
    var target = event.target;

    if (target.closest("[data-piko-menu]")) {
      toggleSheet();
      return;
    }

    if (target.closest("[data-piko-theme]")) {
      var root = document.documentElement;
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("piko-theme", next);
      } catch (error) { /* private mode */ }
      syncThemeLabel();
      return;
    }

    if (sheet && !sheet.hidden && !target.closest("#piko-sheet")) closeSheet();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeSheet();
  });

  syncThemeLabel();
})();
