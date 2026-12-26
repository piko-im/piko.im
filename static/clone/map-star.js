// The star stands on its own ground.
//
// Fallout's first node draws a stump and pins the star over it, so the reader's
// starting point looks like a tree with a star on top. Aryan wants the star
// alone in that spot: this hides the stump underneath it and touches nothing
// else. The star does not move, no other node's art changes, and the stump keeps
// its place in the layout so the rest of the wood does not shift.
(function () {
  var STAR = '/path/star.webp';
  var STUMPS = ['/path/1.webp', '/path/2.webp', '/path/3.webp'];

  function isStump(src) {
    for (var i = 0; i < STUMPS.length; i++) {
      if (src.indexOf(STUMPS[i]) !== -1) return true;
    }
    return false;
  }

  function hideStumpUnderStar() {
    var images = document.querySelectorAll('img');
    for (var i = 0; i < images.length; i++) {
      var star = images[i];
      if ((star.getAttribute('src') || '').indexOf(STAR) === -1) continue;
      // The one pinned over a node is the absolutely positioned star; the node
      // art it belongs to is its sibling.
      if (getComputedStyle(star).position !== 'absolute') continue;
      var holder = star.parentElement;
      if (!holder) continue;
      var siblings = holder.querySelectorAll('img');
      for (var j = 0; j < siblings.length; j++) {
        var stump = siblings[j];
        if (stump === star) continue;
        if (!isStump(stump.getAttribute('src') || '')) continue;
        if (stump.style.visibility !== 'hidden') stump.style.visibility = 'hidden';
      }
    }
  }

  // The map renders after this script loads and can re-render when progress
  // changes, so keep looking for a few seconds and watch for new nodes.
  var started = Date.now();
  var timer = setInterval(function () {
    hideStumpUnderStar();
    if (Date.now() - started > 20000) clearInterval(timer);
  }, 250);

  if (window.MutationObserver) {
    var root = document.getElementById('path-root');
    if (root) {
      new MutationObserver(hideStumpUnderStar).observe(root, {
        childList: true,
        subtree: true
      });
    }
  }

  window.addEventListener('resize', hideStumpUnderStar);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideStumpUnderStar);
  } else {
    hideStumpUnderStar();
  }
})();
