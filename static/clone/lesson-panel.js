// The node the reader is on is the way into their lesson, and nothing else is.
//
// Fallout draws that node as the star while the reader has no progress and as
// a stump once they are past the first lesson, so this follows the node the
// "Continue here!" bubble belongs to rather than any one picture: whichever
// node carries the bubble opens the lesson, whether the reader clicks the node
// or the bubble itself. Every other node, and the journal link Fallout hangs on
// the current node, is left inert.
//
// The map's scroll position is written down before leaving, so the way back
// lands the reader where they were standing rather than at the top of the wood.
(function () {
  var PLAYER = '/learn/player/';
  var SCROLL_KEY = 'piko:map-scroll';
  var BUBBLE = 'Continue here!';

  function isMapArt(image) {
    return !!(image && (image.getAttribute('src') || '').indexOf('/path/') !== -1);
  }

  // The picture of the node the bubble sits over: the bubble is pinned just
  // above its node, so the node is the picture whose middle is closest under
  // the bubble's middle.
  function currentNode() {
    var best = null;
    var bestScore = Infinity;
    var tips = document.querySelectorAll('[role="tooltip"]');
    for (var i = 0; i < tips.length; i++) {
      if ((tips[i].textContent || '').indexOf(BUBBLE) === -1) continue;
      var box = tips[i].getBoundingClientRect();
      if (!box.width && !box.height) continue;
      var midX = box.left + box.width / 2;
      var images = document.querySelectorAll('img');
      for (var j = 0; j < images.length; j++) {
        var image = images[j];
        if (!isMapArt(image)) continue;
        var r = image.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        var gap = r.top - box.bottom;
        if (gap < -24) continue; // above the bubble: not its node
        var score = Math.abs(r.left + r.width / 2 - midX) + Math.abs(gap);
        if (score < bestScore) {
          bestScore = score;
          best = image;
        }
      }
    }
    return best;
  }

  function sameNode(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    var ra = a.getBoundingClientRect();
    var rb = b.getBoundingClientRect();
    var dx = Math.abs((ra.left + ra.width / 2) - (rb.left + rb.width / 2));
    var dy = Math.abs((ra.top + ra.height / 2) - (rb.top + rb.height / 2));
    return dx <= 24 && dy <= 24;
  }

  document.addEventListener(
    'click',
    function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var tip = target.closest('[role="tooltip"]');
      var onBubble = !!(tip && (tip.textContent || '').indexOf(BUBBLE) !== -1);
      var image = target.closest('img');
      var onNode = image && isMapArt(image) && sameNode(image, currentNode());

      if (!onBubble && !onNode) {
        // Every other node, and the link Fallout hangs on the current one,
        // does nothing at all.
        if (image && isMapArt(image)) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
        }
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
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
