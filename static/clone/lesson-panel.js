// Every node on the wood is a lesson, and the lesson a node belongs to is the
// one its index names.
//
// Fallout draws the map as one repeated strip of nodes and gives each node an
// index and nothing else, so piko hands the page the track in order
// (path_clone.html writes it into #piko-map-lessons) and reads each node's index
// back off the node itself: the map keeps it in the component's props, which is
// the only place the strip records which node is which. Node n is lesson n.
//
// A node opens a lesson only when that index names one the reader has already
// reached. Every node still ahead of them, and any node past the last lesson,
// stays inert, and the reader's own node says so rather than opening a guess.
//
// The "Continue here!" bubble also takes the reader to their node before it opens
// anything: while that node is off the screen the map pins the bubble to the
// bottom of the page, and a tap there scrolls them to it instead of opening a
// lesson they cannot see.
//
// The map's scroll position is written down before leaving, so the way back
// lands the reader where they were standing rather than at the top of the wood.
(function () {
  var PLAYER = '/learn/player/';
  var SCROLL_KEY = 'piko:map-scroll';
  var BUBBLE = 'Continue here!';
  var NO_LESSON = 'No lesson here yet';
  // How far past the edge of the screen the node's middle counts as far away.
  var INSET = 8;

  function isMapArt(image) {
    return !!(image && (image.getAttribute('src') || '').indexOf('/path/') !== -1);
  }

  // What the page was handed: the track in order, and the node the reader is up to.
  function readLessons() {
    var tag = document.getElementById('piko-map-lessons');
    if (!tag) return null;
    try {
      var data = JSON.parse(tag.textContent || '{}');
      if (!data || !Array.isArray(data.slugs)) return null;
      return { slugs: data.slugs, active: Number(data.active) || 0 };
    } catch (err) {
      return null;
    }
  }

  // The box the map gives the index to. A node's own art sits in a div.relative,
  // and that sits either in the node's clickable box or in the link Fallout hangs
  // on the node the reader is up to.
  function holderOf(image) {
    var relative = image.parentElement;
    var wrap = relative && relative.parentElement;
    if (!wrap || !wrap.closest) return null;
    return wrap.closest('div.cursor-pointer');
  }

  // One entry per node, in document order.
  function nodeHolders() {
    var images = document.querySelectorAll('img');
    var holders = [];
    for (var i = 0; i < images.length; i++) {
      if (!isMapArt(images[i])) continue;
      var holder = holderOf(images[i]);
      if (!holder || holders.indexOf(holder) !== -1) continue;
      holders.push(holder);
    }
    return holders;
  }

  // The node's index, from the props the map draws it with. This is the map's own
  // number, so it cannot drift from the strip the reader is looking at.
  function nodeIndex(holder) {
    if (!holder) return null;
    var keys = Object.keys(holder);
    var fiber = null;
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].indexOf('__reactFiber$') === 0 ||
          keys[i].indexOf('__reactInternalInstance$') === 0) {
        fiber = holder[keys[i]];
        break;
      }
    }
    for (var step = 0; fiber && step < 40; step++) {
      var props = fiber.memoizedProps;
      if (props && typeof props === 'object' && typeof props.index === 'number' &&
          props.hasProjects !== undefined && props.journalEntryCount !== undefined) {
        return props.index;
      }
      fiber = fiber.return;
    }
    return null;
  }

  // The map renders a hidden copy of the wood as well as the live one, so a node
  // the reader can see is preferred when both copies carry the same index.
  function isShown(node) {
    var box = node.getBoundingClientRect();
    if (!box.width || !box.height) return false;
    var style = window.getComputedStyle(node);
    return style.visibility !== 'hidden' && style.display !== 'none';
  }

  // The node the reader is up to: the one the map pins the bubble over. piko knows
  // its index, so it is found by index rather than by guessing from where the
  // bubble happens to sit - the bubble moves to the bottom of the screen when the
  // node is far away.
  function nodeAt(holders, index) {
    var hidden = -1;
    for (var i = 0; i < holders.length; i++) {
      if (nodeIndex(holders[i]) !== index) continue;
      var box = holders[i].getBoundingClientRect();
      if (!box.width || !box.height) continue;
      if (isShown(holders[i])) return i;
      if (hidden === -1) hidden = i;
    }
    return hidden;
  }

  function bubbleTip() {
    var tips = document.querySelectorAll('[role="tooltip"]');
    for (var t = 0; t < tips.length; t++) {
      if (isBubbleTip(tips[t])) return tips[t];
    }
    return null;
  }

  function isBubbleTip(tip) {
    var text = (tip && tip.textContent) || '';
    return text.indexOf(BUBBLE) !== -1 || text.indexOf(NO_LESSON) !== -1;
  }

  // The label is a text node beside the bubble's arrow, so only the words change.
  function relabel(tip, words) {
    if (!tip) return;
    for (var i = tip.childNodes.length - 1; i >= 0; i--) {
      var node = tip.childNodes[i];
      if (node.nodeType === 3 && (node.nodeValue || '').replace(/\s/g, '')) {
        node.nodeValue = words;
        return;
      }
    }
  }

  function farAway(node) {
    var box = node.getBoundingClientRect();
    var middle = box.top + box.height / 2;
    return middle < INSET || middle > window.innerHeight - INSET;
  }

  function bringToNode(node) {
    var box = node.getBoundingClientRect();
    var root = document.documentElement;
    var reach = Math.max(0, root.scrollHeight - window.innerHeight);
    var y = box.top + window.scrollY + box.height / 2 - window.innerHeight / 2;
    // The map defends its own position for a few seconds after a lesson. Tell it
    // this move is the reader's, so the two do not fight over the scroll.
    try {
      window.dispatchEvent(new CustomEvent('piko:map-scroll'));
    } catch (err) {
      /* an old browser: the scroll below still lands */
    }
    window.scrollTo({ top: Math.min(Math.max(y, 0), reach), behavior: 'smooth' });
  }

  function open(slug) {
    try {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    } catch (err) {
      /* private mode: the map simply opens where it always does */
    }
    window.location.href = PLAYER + '?lesson=' + encodeURIComponent(slug);
  }

  // A node past the last lesson is not a lesson: say so instead of opening a
  // guess. Only the reader's own node carries a bubble, so it is the one that can
  // be named.
  function nameTheDeadNode() {
    var data = readLessons();
    if (!data || data.active < data.slugs.length) return;
    var tip = bubbleTip();
    if (tip && (tip.textContent || '').indexOf(NO_LESSON) === -1) relabel(tip, NO_LESSON);
  }

  // The node already knows which lesson it opens, so the page for that lesson is
  // fetched while the pointer is still on the node: the click then has an answer
  // waiting instead of starting a page load from nothing.
  var prefetched = {};
  function prefetchPlayer(slug) {
    if (!slug || prefetched[slug]) return;
    prefetched[slug] = true;
    var link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'document';
    link.href = PLAYER + '?lesson=' + encodeURIComponent(slug);
    document.head.appendChild(link);
  }

  // The lesson this node opens, or null for a node that opens nothing.
  function lessonAt(target) {
    var image = target.closest('img');
    if (!image || !isMapArt(image)) return null;
    var data = readLessons();
    if (!data || !data.slugs.length) return null;
    var holders = nodeHolders();
    for (var i = 0; i < holders.length; i++) {
      if (!holders[i].contains(target)) continue;
      var index = nodeIndex(holders[i]);
      if (index === null || index < 0 || index >= data.slugs.length) return null;
      if (index > data.active) return null; // still locked: nothing to fetch
      return data.slugs[index];
    }
    return null;
  }

  function prefetchUnder(target) {
    if (!target || !target.closest) return;
    prefetchPlayer(lessonAt(target));
  }

  document.addEventListener('pointerover', function (event) { prefetchUnder(event.target); }, true);
  document.addEventListener('pointerdown', function (event) { prefetchUnder(event.target); }, true);

  document.addEventListener(
    'click',
    function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var tip = target.closest('[role="tooltip"]');
      var onBubble = isBubbleTip(tip);
      var holders = nodeHolders();
      var holder = -1;
      for (var i = 0; i < holders.length; i++) {
        if (holders[i].contains(target)) {
          holder = i;
          break;
        }
      }
      var image = target.closest('img');

      if (!onBubble && holder === -1) {
        // Every other node, the board and the rest of the map's art do nothing at
        // all: a node is a lesson, and there is no lesson here.
        if (image && isMapArt(image)) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
        }
        return;
      }

      // Fallout would scroll the strip or open its own journal from here; this
      // click is a lesson, or it is nothing.
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      var data = readLessons();
      if (!data || !data.slugs.length) return;
      var node = holder === -1 ? nodeAt(holders, data.active) : holder;
      if (node === -1) return;
      var index = nodeIndex(holders[node]);
      if (index === null) return;

      if (index < 0 || index >= data.slugs.length) {
        relabel(tip || bubbleTip(), NO_LESSON);
        return;
      }
      if (index > data.active) return; // still locked: not the reader's yet
      if (onBubble && farAway(holders[node])) {
        bringToNode(holders[node]);
        return;
      }
      open(data.slugs[index]);
    },
    true
  );

  // The bubble only appears once the map has drawn itself, and it is named the
  // moment it does. A finished track is the only case that needs this, so it costs
  // nothing the rest of the time.
  var started = Date.now();
  var timer = setInterval(function () {
    nameTheDeadNode();
    if (Date.now() - started > 20000) clearInterval(timer);
  }, 500);
})();
