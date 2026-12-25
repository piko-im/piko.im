// Clicking a stump opens the lesson as its own full-screen page.
//
// It used to open inside the dashboard's panel; the lesson is its own page now,
// with a Back to the map link. Before leaving, the map's scroll position is
// written down so the way back lands the reader where they were standing rather
// than at the top of the wood.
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
  var SCROLL_KEY = 'piko:map-scroll';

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
      event.preventDefault();
      event.stopPropagation();
      // Where the reader was standing, so Back to the map lands them there.
      try {
        sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
      } catch (err) {
        /* private mode: the map simply opens where it always does */
      }
      window.location.href = PLAYER;
    },
    true
  );
})();
