/* The avatar picker, as a thing you can mount anywhere.

   It draws the layered sprite from static/avatar/sprites.json and gives you
   eleven steppers. The page around it owns the buttons and the saving; this
   only knows how to make a face and read it back. */
(function () {
  "use strict";

  var GRID = 32;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function mount(root, options) {
    var spec = {};
    var key;
    for (key in (options.spec || {})) spec[key] = options.spec[key];

    var maker = el("div", "avatar-maker");
    var stage = el("div", "avatar-stage");
    var canvas = document.createElement("canvas");
    canvas.className = "avatar-canvas";
    canvas.width = 320;            // 32 x 10, whole blocks at any density
    canvas.height = 320;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Your avatar");
    stage.appendChild(canvas);
    maker.appendChild(stage);

    var rows = el("div", "avatar-rows");
    maker.appendChild(rows);
    root.appendChild(maker);

    var refresh = [];
    var parts = null;

    function redraw() {
      if (!parts) return;
      PikoAvatar.paint(canvas, PikoAvatar.compose(parts, spec));
      stage.classList.remove("is-changed");
      void stage.offsetWidth;
      stage.classList.add("is-changed");
      if (options.onChange) options.onChange(spec);
    }

    function rowFor(slot) {
      var row = el("div", "avatar-row");
      row.tabIndex = 0;
      row.setAttribute("role", "group");
      var label = el("span", "avatar-row__label", slot.label);
      label.id = "avatar-part-" + slot.key;
      row.setAttribute("aria-labelledby", label.id);
      var stepper = el("div", "avatar-stepper");
      var value = el("span", "avatar-value");
      value.setAttribute("aria-live", "polite");
      var prev = el("button", "avatar-step", "\u2039");
      var next = el("button", "avatar-step", "\u203a");
      [prev, next].forEach(function (button) { button.type = "button"; });
      prev.setAttribute("aria-label", "Previous " + slot.label.toLowerCase());
      next.setAttribute("aria-label", "Next " + slot.label.toLowerCase());
      stepper.appendChild(prev);
      stepper.appendChild(value);
      stepper.appendChild(next);
      row.appendChild(label);
      row.appendChild(stepper);

      function show() {
        slot.options.forEach(function (option) {
          if (option.id === spec[slot.key]) value.textContent = option.label;
        });
      }

      function move(by) {
        var ids = slot.options.map(function (option) { return option.id; });
        var at = ids.indexOf(spec[slot.key]);
        at = (at + by + ids.length) % ids.length;
        spec[slot.key] = ids[at];
        show();
        redraw();
      }

      prev.addEventListener("click", function () { move(-1); });
      next.addEventListener("click", function () { move(1); });
      row.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
          event.preventDefault();
          move(-1);
        } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
          event.preventDefault();
          move(1);
        }
      });

      show();
      refresh.push(show);
      return row;
    }

    PikoAvatar.load(options.spritesUrl).then(function (data) {
      parts = data;
      rows.innerHTML = "";
      data.slots.forEach(function (slot) { rows.appendChild(rowFor(slot)); });
      redraw();
    }).catch(function (err) {
      rows.innerHTML = "";
      rows.appendChild(el("p", "avatar-error", err.message));
    });

    return {
      spec: function () { return spec; },
      shuffle: function () {
        if (!parts) return;
        var fresh = PikoAvatar.randomSpec(parts);
        for (var part in fresh) spec[part] = fresh[part];
        refresh.forEach(function (show) { show(); });
        redraw();
      }
    };
  }

  window.PikoAvatarPicker = { mount: mount, grid: GRID };
})();
