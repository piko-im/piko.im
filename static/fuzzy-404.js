/* Mounts FuzzyText on the 404 page.
 *
 * The component is the react-bits one, vendored unchanged and compiled to
 * static/vendor/fuzzy-text.js with the React this site already ships. Nothing
 * here draws anything itself: it only hands the component its text and a
 * container, and every setting stays on the component's own default.
 */
(function () {
  var host = document.getElementById("fuzzy-headline");
  var lib = window.__FuzzyText;
  if (!host || !lib) { return; }

  var text = host.getAttribute("data-text") || "";
  lib.createRoot(host).render(lib.createElement(lib.FuzzyText, null, text));
})();
