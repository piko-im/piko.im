/* The page around the picker: mount it, save it, get out of the way. */
(function () {
  "use strict";

  var cfg = window.PIKO_AVATAR;
  var root = document.getElementById("avatar-root");
  if (!cfg || !root || !window.PikoAvatarPicker) return;

  var picker = PikoAvatarPicker.mount(root, { spritesUrl: cfg.spritesUrl, spec: cfg.spec });
  var go = document.getElementById("step-go");
  var later = document.getElementById("step-later");
  var shuffle = document.getElementById("step-shuffle");
  var error = document.getElementById("step-error");

  function post(url, body) {
    return fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": cfg.csrfToken
      },
      credentials: "same-origin",
      body: JSON.stringify(body || {})
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) throw new Error(data.error || "Could not save that. Try again.");
        return data;
      });
    });
  }

  function leave(data) {
    window.location.href = (data && data.redirect) || cfg.nextUrl;
  }

  go.addEventListener("click", function () {
    go.disabled = true;
    error.hidden = true;
    post(cfg.saveUrl, { avatar: picker.spec() })
      .then(leave)
      .catch(function (err) {
        error.textContent = err.message;
        error.hidden = false;
        go.disabled = false;
      });
  });

  later.addEventListener("click", function () {
    later.disabled = true;
    post(cfg.skipUrl, {}).then(leave).catch(function () { leave(null); });
  });

  shuffle.addEventListener("click", function () { picker.shuffle(); });
})();
