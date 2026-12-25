// Clicking a stump opens the lesson player in the dashboard's own panel.
//
// The panel itself is not built here: the path's bundle already owns it, and it
// is the thing every rail button opens. All this does is hand that panel a URL
// when a stump is clicked, instead of the dead link Fallout's node has today.
// Closing the panel is the bundle's own close: it restores the map's scroll
// position, so the reader lands back where they were standing.
(function () {
  // The art is served at the site root, the way their app serves it: the
  // stumps are /path/1.webp and friends, not /fallout/path/1.webp.
  var STUMP_IMAGES = [
    '/path/1.webp',
    '/path/2.webp',
    '/path/3.webp',
    '/path/star.webp',
  ];
  var PLAYER = '/learn/player/';

  function stumpFor(target) {
    if (!target || !target.closest) return null;
    var image = target.closest('img');
    if (image) {
      var src = image.getAttribute('src') || '';
      for (var i = 0; i < STUMP_IMAGES.length; i++) {
        if (src.indexOf(STUMP_IMAGES[i]) !== -1) return image;
      }
    }
    return null;
  }

  document.addEventListener(
    'click',
    function (event) {
      // The EXPLORE board and everything else keep whatever they do today.
      if (!stumpFor(event.target)) return;
      var open = window.__pikoOpenPanel;
      // No panel on this page: leave the click alone rather than swallow it.
      if (typeof open !== 'function') return;
      event.preventDefault();
      event.stopPropagation();
      open(PLAYER);
    },
    true
  );
})();
