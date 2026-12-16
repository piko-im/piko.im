/* The looping "Error 404" band on the 404 page. Mounts the real ReactBits
   CurvedLoop component, vendored verbatim from the react-bits registry and
   compiled once into static/vendor/curved-loop.js together with React. This
   file only picks the props: the loop runs itself, and the component already
   stops its own scroll when the visitor asks for reduced motion. */
(function () {
  "use strict";

  var host = document.querySelector(".nf-loop");
  if (!host) return;
  var lib = window.__CurvedLoop;
  if (!lib) return;

  var mountedNarrow = null;
  var root = null;

  function narrow() {
    return window.innerWidth < 760;
  }

  function mount() {
    var n = narrow();
    if (root && mountedNarrow === n) return;
    if (root) { try { root.unmount(); } catch (e) {} root = null; }
    mountedNarrow = n;
    root = lib.createRoot(host);
    /* The size is in the component's own 1440-wide coordinate space, so a
       phone needs a bigger number to land at the same apparent size. */
    root.render(
      lib.createElement(lib.CurvedLoop, {
        marqueeText: "Error 404",
        separator: "\u2022",
        speed: 1.6,
        curveAmount: 110,
        direction: "left",
        color: "rgba(236, 228, 218, 0.45)",
        fontSize: n ? 210 : 96,
        fontWeight: 600,
        edgeFade: 0.1,
        interactive: true,
        pauseOnHover: true
      })
    );
  }

  function start() {
    mount();
    window.addEventListener("resize", function () {
      if (narrow() !== mountedNarrow) mount();
    });
  }

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();
