/* Mounts FuzzyText on the 404 page.
 *
 * The component is the react-bits one, vendored unchanged and compiled to
 * static/vendor/fuzzy-text.js with the React this site already ships. Nothing
 * here draws anything itself: it hands the component its text and a container,
 * and every setting stays on the component's own default except the two the
 * phone layout needs (see below).
 *
 * One line does not fit a phone at a readable size: "You're off the map." at
 * 2.6rem measures 373px of text and the component pads 50px either side, so a
 * single canvas needs 473px. On a narrow screen the sentence is therefore set
 * on two lines, which is the same copy, and each line then fits 320px at
 * 2.6rem with room to spare.
 */
(function () {
  var host = document.getElementById("fuzzy-headline");
  var lib = window.__FuzzyText;
  if (!host || !lib) { return; }

  var wideText = host.getAttribute("data-text") || "";
  var narrowLines = (host.getAttribute("data-mobile-text") || wideText).split("|");
  var phone = window.matchMedia("(max-width: 600px)");
  var roots = [];

  function clear() {
    roots.forEach(function (root) {
      try { root.unmount(); } catch (error) { /* already gone */ }
    });
    roots = [];
    host.textContent = "";
  }

  function mount(target, text, props) {
    var root = lib.createRoot(target);
    root.render(lib.createElement(lib.FuzzyText, props, text));
    roots.push(root);
  }

  function draw() {
    clear();
    if (!phone.matches) {
      mount(host, wideText, null);
      return;
    }
    var stack = document.createElement("div");
    stack.className = "nf-fuzzy-lines";
    host.appendChild(stack);
    narrowLines.forEach(function (line) {
      var holder = document.createElement("div");
      holder.className = "nf-fuzzy-line";
      stack.appendChild(holder);
      mount(holder, line, { fontSize: "clamp(2.6rem, 12vw, 3rem)", fuzzRange: 16 });
    });
  }

  draw();
  if (phone.addEventListener) {
    phone.addEventListener("change", draw);
  } else if (phone.addListener) {
    phone.addListener(draw);
  }
})();
