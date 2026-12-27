/* The pixel avatar, drawn in the browser from the same sprite file the
   server renders the SVG from (static/avatar/sprites.json).

   Nothing here fetches an image: a layer is a list of spans - (y, x0, x1,
   char) - and a char is a role, not a colour. That keeps the art data small
   and lets the picker and the server agree pixel for pixel. */
(function () {
  "use strict";

  var GRID = 32;
  var Y_OFFSET = 1;                 // one row of headroom above the tallest hat
  var FIXED = {
    o: "#2a1a10", w: "#fdf9f3", k: "#241a14",
    r: "#c2604f", t: "#fdf9f3", m: "#c9a24c"
  };

  function shade(hex, factor) {
    var raw = hex.replace("#", "");
    var out = "#";
    for (var i = 0; i < 3; i++) {
      var v = Math.round(parseInt(raw.substr(i * 2, 2), 16) * factor);
      out += ("0" + Math.max(0, Math.min(255, v)).toString(16)).slice(-2);
    }
    return out;
  }

  function indexByKey(slots) {
    var map = {};
    slots.forEach(function (slot) { map[slot.key] = slot; });
    return map;
  }

  function blank() {
    var grid = [];
    for (var y = 0; y < GRID; y++) {
      var row = [];
      for (var x = 0; x < GRID; x++) row.push(null);
      grid.push(row);
    }
    return grid;
  }

  function spansFor(slot, option) {
    var anchor = option.anchor || slot.anchor || [0, 0];
    var ax = anchor[0], ay = anchor[1];
    var spans = [];
    (option.px || []).forEach(function (px) {
      spans.push([px[0] + ay + Y_OFFSET, px[1] + ax, px[2] + ax, px[3]]);
      if (slot.mirror) {
        spans.push([px[0] + ay + Y_OFFSET,
                    GRID - 1 - (px[2] + ax), GRID - 1 - (px[1] + ax), px[3]]);
      }
    });
    return spans;
  }

  function fill(spans) {
    var layer = {};
    spans.forEach(function (span) {
      for (var x = span[1]; x <= span[2]; x++) {
        if (span[0] >= 0 && span[0] < GRID && x >= 0 && x < GRID) {
          layer[x + "," + span[0]] = span[3];
        }
      }
    });
    return layer;
  }

  function finish(layer, outline, shadeRight) {
    if (shadeRight) {
      Object.keys(layer).forEach(function (key) {
        var parts = key.split(",");
        var x = +parts[0], y = +parts[1];
        if (layer[key] === "p" && !layer[(x + 1) + "," + y]) layer[key] = "d";
      });
    }
    if (!outline) return layer;

    /* Flood the empty space from the border, so a hole inside a shape - the
       lens of a pair of glasses - stays see-through instead of filling in. */
    var outside = {}, stack = [];
    function push(x, y) {
      if (x < 0 || y < 0 || x >= GRID || y >= GRID) return;
      var key = x + "," + y;
      if (layer[key] || outside[key]) return;
      stack.push(key);
    }
    for (var i = 0; i < GRID; i++) { push(i, 0); push(i, GRID - 1); push(0, i); push(GRID - 1, i); }
    while (stack.length) {
      var key = stack.pop();
      if (outside[key] || layer[key]) continue;
      outside[key] = true;
      var parts = key.split(","), x = +parts[0], y = +parts[1];
      push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
    }

    var out = {};
    Object.keys(layer).forEach(function (k) { out[k] = layer[k]; });
    Object.keys(outside).forEach(function (k) {
      var parts = k.split(","), x = +parts[0], y = +parts[1];
      if (y >= GRID - 1) return;              // the shoulders are cropped
      var touching = layer[(x + 1) + "," + y] || layer[(x - 1) + "," + y] ||
                     layer[x + "," + (y + 1)] || layer[x + "," + (y - 1)];
      if (touching) out[k] = "o";
    });
    return out;
  }

  function paletteFor(slot, option, spec, slots) {
    var palette = {}, k;
    for (k in FIXED) palette[k] = FIXED[k];
    var primary = null;
    var source = slot.primary || option.primary;
    if (source && slots[source]) {
      var chosen = spec[source];
      slots[source].options.forEach(function (candidate) {
        if (candidate.id === chosen) primary = candidate.colour;
      });
    }
    if (!primary) primary = option.colour;
    if (primary) {
      palette.p = primary;
      palette.d = shade(primary, 0.80);
      palette.l = shade(primary, 1.16);
      palette.a = shade(primary, 1.55);
      palette.s = shade(primary, 0.62);
    }
    var extra = option.colours || {};
    for (k in extra) palette[k] = extra[k];
    return palette;
  }

  function compose(data, spec) {
    var grid = blank();
    var slots = indexByKey(data.slots);

    (data.order || []).forEach(function (key) {
      if (key === "base") {
        var base = data.base;
        var baseLayer = finish(fill(base.px.map(function (px) {
          return [px[0] + Y_OFFSET, px[1], px[2], px[3]];
        })), base.outline, base.shade);
        var skin = null;
        slots.skin.options.forEach(function (option) {
          if (option.id === spec.skin) skin = option.colour;
        });
        var skinPalette = { p: skin, d: shade(skin, 0.80) };
        Object.keys(baseLayer).forEach(function (k) {
          var colour = skinPalette[baseLayer[k]];
          if (!colour) return;
          var parts = k.split(",");
          grid[+parts[1]][+parts[0]] = colour;
        });
        return;
      }

      var slot = slots[key];
      if (!slot) return;
      var option = null;
      slot.options.forEach(function (candidate) {
        if (candidate.id === spec[key]) option = candidate;
      });
      if (!option) return;

      if (key === "background") {
        for (var y = 0; y < GRID; y++) {
          for (var x = 0; x < GRID; x++) grid[y][x] = option.colour;
        }
        return;
      }
      if (!option.px || !option.px.length) return;

      var layer = finish(fill(spansFor(slot, option)), slot.outline, slot.shade);
      var palette = paletteFor(slot, option, spec, slots);
      Object.keys(layer).forEach(function (k) {
        var colour = palette[layer[k]];
        if (!colour) return;
        var parts = k.split(",");
        grid[+parts[1]][+parts[0]] = colour;
      });
    });
    return grid;
  }

  function paint(canvas, grid) {
    if (!canvas) return;
    var off = document.createElement("canvas");
    off.width = GRID;
    off.height = GRID;
    var octx = off.getContext("2d");
    for (var y = 0; y < GRID; y++) {
      for (var x = 0; x < GRID; x++) {
        var colour = grid[y][x];
        if (!colour) continue;
        octx.fillStyle = colour;
        octx.fillRect(x, y, 1, 1);
      }
    }
    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
  }

  var cache = null;
  function load(url) {
    if (cache) return cache;
    cache = fetch(url, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("Could not load the avatar parts.");
        return res.json();
      });
    return cache;
  }

  function randomSpec(data) {
    var spec = {};
    data.slots.forEach(function (slot) {
      var total = 0;
      slot.options.forEach(function (option) { total += (option.weight || 1); });
      var pick = Math.random() * total;
      var chosen = slot.options[slot.options.length - 1];
      for (var i = 0; i < slot.options.length; i++) {
        pick -= (slot.options[i].weight || 1);
        if (pick < 0) { chosen = slot.options[i]; break; }
      }
      spec[slot.key] = chosen.id;
    });
    return spec;
  }

  window.PikoAvatar = {
    load: load,
    compose: compose,
    paint: paint,
    randomSpec: randomSpec,
    grid: GRID
  };
})();
