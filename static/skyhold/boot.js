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
