/* Hero stickers: a port of the ReactBits StickerPeel effect (DavidHDev/react-bits,
   src/content/Animations/StickerPeel). Each sticker is a WebGL2 mesh of the
   artwork; the corner nearest the pointer folds back along a real curl of
   radius 20px, 11% of the sticker on hover and 25% while pressed, with the
   sticker's own grey back, the light following the pointer and a soft shadow
   under the lifted part. The springs, the fold geometry, the shading and the
   shadow pass are the component's own maths, not an approximation.
   Placement is measured around the headline, so a sticker can never sit on the
   words or change the layout. Reduced motion: drawn flat once, no listeners. */
(function () {
  "use strict";

  var host = document.querySelector(".hero-stickers");
  if (!host) return;

  var HOVER = 0.07;        /* peelBackHoverPct 7 */
  var ACTIVE = 0.14;       /* peelBackActivePct 14 */
  var CURL = 12;           /* curlRadius 12 */
  var BACK = "#d4d4d8";    /* backColor */
  var GRID = 96;
  var PAD = 0.18;
  var MAX_TEXTURE = 1024;
  var MASK_SIZE = 96;
  var LIGHT_HEIGHT = 260;
  var FRICTION = 0.5;
  var BOUNCE = 0.35;
  var SWING = 0.35;        /* swing */
  var DIRECTION = 66 * Math.PI / 180;  /* peelDirection 66 */
  var FOLLOW_POINTER = true;
  var stack = 1;

  var DESKTOP = [
    { name: "charmander", side: "left",  t: 0.04, off: 64, size: 185, rot: -9 },
    { name: "kirby",      side: "right", t: -0.04, off: 34, size: 185, rot: 11 },
    { name: "penguin",    side: "left",  t: 0.56, off: 34, size: 185, rot: 7 },
    { name: "bulbasaur",  side: "right", t: 0.44, off: 10, size: 185, rot: -6 },
    { name: "husky",      side: "above", t: 0.58, off: 22, size: 185, rot: -13 },
    { name: "star",       side: "below", t: 0.16, off: 22, size: 185, rot: 8 }
  ];

  /* a phone has no room beside the headline, so they sit in the space under it */
  var MOBILE = [
    { name: "kirby",      side: "below", t: 0.04, off: 10,  size: 96, rot: -10 },
    { name: "star",       side: "below", t: 0.68, off: 10,  size: 96, rot: 9 },
    { name: "charmander", side: "below", t: 0.22, off: 106, size: 96, rot: 8 },
    { name: "husky",      side: "below", t: 0.92, off: 106, size: 96, rot: -7 },
    { name: "penguin",    side: "below", t: 0.10, off: 202, size: 96, rot: 5 },
    { name: "bulbasaur",  side: "below", t: 0.74, off: 202, size: 96, rot: -5 }
  ];

  var VERTEX = `#version 300 es
in vec2 aGrid;
uniform vec2 uCanvas;
uniform vec2 uMesh;
uniform vec2 uCenter;
uniform vec2 uDir;
uniform float uFold;
uniform float uRadius;
uniform float uAngle;
uniform float uScale;
uniform float uLift;
uniform int uPass;
uniform vec2 uShadowOffset;
uniform vec2 uShadowSlope;
out vec2 vUv;
out float vFold;
out vec3 vNormal;
out vec3 vPos;
out float vHeight;
out float vCurl;
const float PI = 3.14159265;

void main() {
  vec2 local = (aGrid - 0.5) * uMesh;
  float s = dot(local, uDir);
  float d = uFold - s;
  vec3 normal = vec3(0.0, 0.0, 1.0);
  float z = 0.0;
  vec2 p = local;
  if (d > 0.0) {
    float theta = d / uRadius;
    float along = uFold + d - PI * uRadius;
    z = 2.0 * uRadius;
    normal = vec3(0.0, 0.0, -1.0);
    if (theta < PI) {
      along = uFold - uRadius * sin(theta);
      z = uRadius * (1.0 - cos(theta));
      normal = vec3(uDir * sin(theta), cos(theta));
    }
    p += (along - s) * uDir;
  }
  float c = cos(uAngle);
  float sn = sin(uAngle);
  vec2 turned = vec2(c * p.x - sn * p.y, sn * p.x + c * p.y) * uScale;
  vNormal = vec3(c * normal.x - sn * normal.y, sn * normal.x + c * normal.y, normal.z);
  vUv = aGrid;
  vFold = d;
  vCurl = z * uScale;
  float height = z * uScale + uLift;
  vec2 screen = uCenter + turned;
  float depth = 0.0;
  if (uPass == 0 || uPass == 2) {
    vHeight = uPass == 0 ? height : z * uScale;
    screen += uShadowOffset + uShadowSlope * vHeight;
  } else {
    vHeight = height;
    depth = clamp(-height / 1000.0, -1.0, 1.0);
  }
  vPos = vec3(uCenter + turned, height);
  gl_Position = vec4(screen.x / uCanvas.x * 2.0 - 1.0, 1.0 - screen.y / uCanvas.y * 2.0, depth, 1.0);
}`;

  var FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uImage;
uniform int uPass;
uniform int uFinish;
uniform vec3 uBack;
uniform vec3 uLight;
uniform float uShine;
uniform float uShadow;
uniform float uTexel;
uniform float uLod;
uniform float uRadius;
uniform vec2 uGlint;
in vec2 vUv;
in float vFold;
in vec3 vNormal;
in vec3 vPos;
in float vHeight;
in float vCurl;
out vec4 outColor;

void main() {
  if (uPass == 0) {
    float alpha;
    if (vFold > 0.0) {
      alpha = textureLod(uImage, vUv, log2(max(1.5 * uTexel, 1.0))).a * (1.0 - smoothstep(0.0, uRadius, vCurl));
    } else {
      alpha = textureLod(uImage, vUv, log2(max((1.2 + vHeight * 0.55) * uTexel, 1.0))).a;
    }
    outColor = vec4(0.0, 0.0, 0.0, alpha * uShadow / (1.0 + vHeight * 0.03));
    return;
  }
  if (uPass == 2) {
    if (vFold <= 0.0) discard;
    float alpha = textureLod(uImage, vUv, log2(max(uTexel, 1.0))).a * smoothstep(0.0, uRadius, vCurl);
    outColor = vec4(alpha);
    return;
  }
  if (uPass == 1 && vFold > 0.0) discard;
  if (uPass == 3 && vFold <= 0.0) discard;
  vec4 art = textureLod(uImage, vUv, uLod);
  if (art.a < 0.004) discard;
  bool front = vNormal.z >= 0.0;
  vec3 n = normalize(front ? vNormal : -vNormal);
  vec3 toLight = normalize(uLight - vPos);
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float diffuse = max(dot(n, toLight), 0.0);
  float nh = max(dot(n, halfway), 0.0);
  vec3 key = normalize(vec3(-0.45, -0.6, 0.66));
  float shade = clamp(0.5 + 0.25 * dot(n, key) / key.z + 0.25 * n.z, 0.5, front ? 1.0 : 1.08);
  if (uPass == 1) shade = 1.0;
  vec3 color;
  if (!front) {
    float grain = fract(sin(dot(floor(vUv * 700.0), vec2(12.9898, 78.233))) * 43758.5453) * 0.06 - 0.03;
    color = uBack * (0.7 + 0.3 * diffuse + grain) * art.a + vec3(pow(nh, 24.0) * 0.2 * uShine) * art.a;
  } else {
    color = art.rgb * (0.86 + 0.16 * diffuse) + vec3(pow(nh, 220.0) * 0.4 + pow(nh, 24.0) * 0.03) * uShine * art.a;
  }
  float bend = uPass == 3 ? smoothstep(0.0, uRadius * 0.6, vCurl) : 0.0;
  float glare = pow(max(dot(n, normalize(key + vec3(0.0, 0.0, 1.0))), 0.0), 28.0) * bend * (0.18 + 0.3 * uShine);
  outColor = vec4(min(color * shade + vec3(glare) * art.a, vec3(art.a)), art.a);
}`;

  var POST_VERTEX = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

  var POST_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
uniform float uSigma;
uniform float uStrength;
uniform int uMode;
in vec2 vUv;
out vec4 outColor;

void main() {
  if (uMode == 1) {
    outColor = vec4(0.0, 0.0, 0.0, texture(uSource, vUv).a * uStrength);
    return;
  }
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -8; i <= 8; i++) {
    float offset = float(i);
    float weight = exp(-0.5 * offset * offset / (uSigma * uSigma));
    sum += texture(uSource, vUv + uStep * offset) * weight;
    total += weight;
  }
  outColor = sum / total;
}`;

  /* ---------- small helpers ---------- */

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function wrapAngle(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }

  function spring(state, key, target, frequency, damping, dt) {
    var omega = 2 * Math.PI * frequency;
    var velocity = key + "V";
    state[velocity] += (omega * omega * (target - state[key]) - 2 * damping * omega * state[velocity]) * dt;
    state[key] += state[velocity] * dt;
  }

  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  function link(gl, vertexSource, fragmentSource) {
    var vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    var fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    var program = gl.createProgram();
    if (!vertex || !fragment || !program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.bindAttribLocation(program, 0, "aGrid");
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return null; }
    var uniforms = {};
    var count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < count; i++) {
      var info = gl.getActiveUniform(program, i);
      if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    return { program: program, uniforms: uniforms };
  }

  function convexHull(points) {
    var sorted = points.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    if (sorted.length < 3) return sorted;
    function cross(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lower = [];
    sorted.forEach(function (point) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0) lower.pop();
      lower.push(point);
    });
    var upper = [];
    for (var i = sorted.length - 1; i >= 0; i--) {
      var point = sorted[i];
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0) upper.pop();
      upper.push(point);
    }
    return lower.slice(0, -1).concat(upper.slice(0, -1));
  }

  var probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  var colorCache = {};
  function parseColor(value) {
    var key = String(value);
    if (colorCache[key]) return colorCache[key];
    var rgb = [0.83, 0.83, 0.85];
    if (probe) {
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = "#d4d4d8";
      probe.fillStyle = key;
      probe.fillRect(0, 0, 1, 1);
      var d = probe.getImageData(0, 0, 1, 1).data;
      rgb = [d[0] / 255, d[1] / 255, d[2] / 255];
    }
    colorCache[key] = rgb;
    return rgb;
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var base = host.getAttribute("data-src") || "/static/stickers/";
  var items = [];
  var placed = [];

  /* ---------- one sticker ---------- */

  function Sticker(spec, box) {
    var self = this;
    var root = document.createElement("div");
    root.className = "hero-sticker";
    var canvas = document.createElement("canvas");
    canvas.className = "hero-sticker-canvas";
    canvas.setAttribute("aria-hidden", "true");
    var hit = document.createElement("div");
    hit.className = "hero-sticker-hit";
    root.appendChild(canvas);
    root.appendChild(hit);
    host.appendChild(root);

    var gl = canvas.getContext("webgl2", {
      alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: false
    });
    if (!gl) { root.style.display = "none"; return; }
    var program = link(gl, VERTEX, FRAGMENT);
    var post = link(gl, POST_VERTEX, POST_FRAGMENT);
    if (!program || !post) { root.style.display = "none"; return; }
    var u = program.uniforms;
    var pu = post.uniforms;

    var w = spec.size;
    var h = spec.size;
    var angle = spec.rot * Math.PI / 180;
    var size = Math.ceil(Math.hypot(w, h) * 1.16 + 2 * (36 + CURL));
    var ratio = Math.min(window.devicePixelRatio || 1, 2);

    root.style.width = size + "px";
    root.style.height = size + "px";
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
    hit.style.width = w + "px";
    hit.style.height = h + "px";
    hit.style.transform = "translate(-50%, -50%) rotate(" + angle + "rad)";

    var center = size / 2;
    var artCenter = { x: box.x + w / 2, y: box.y + h / 2 };

    var targets = [0, 1].map(function () {
      var texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var buffer = gl.createFramebuffer();
      return { texture: texture, buffer: buffer, width: 0, height: 0 };
    });

    function sizeTargets() {
      var tw = Math.max(1, Math.round(size / 2));
      targets.forEach(function (target) {
        if (target.width === tw && target.height === tw) return;
        target.width = tw;
        target.height = tw;
        gl.bindTexture(gl.TEXTURE_2D, target.texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, tw, tw, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.buffer);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target.texture, 0);
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    var vertices = new Float32Array((GRID + 1) * (GRID + 1) * 2);
    for (var y = 0; y <= GRID; y++) {
      for (var x = 0; x <= GRID; x++) {
        var i = (y * (GRID + 1) + x) * 2;
        vertices[i] = x / GRID;
        vertices[i + 1] = y / GRID;
      }
    }
    var indices = new Uint16Array(GRID * GRID * 6);
    var cursor = 0;
    for (var yy = 0; yy < GRID; yy++) {
      for (var xx = 0; xx < GRID; xx++) {
        var a = yy * (GRID + 1) + xx;
        var b = a + 1;
        var c = a + GRID + 1;
        var d = c + 1;
        indices.set([a, b, d, a, d, c], cursor);
        cursor += 6;
      }
    }
    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    var vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    var texture = gl.createTexture();
    var scratch = document.createElement("canvas");
    var scratchContext = scratch.getContext("2d", { willReadFrequently: true });
    var sticker = { ready: false, aspect: 1, meshX: 1, meshY: 1, texel: 1, mask: null, maskW: 1, maskH: 1, hull: [] };
    var state = {
      x: artCenter.x, y: artCenter.y, vx: 0, vy: 0,
      swing: 0, swingV: 0,
      peel: 0, peelV: 0, lift: 0, liftV: 0,
      dir: 0, hover: false, press: null, intro: 0,
      local: { x: 0, y: 0 },
      pivotV: { x: 0, y: 0 },
      pointer: { x: 0, y: 0, inside: false },
      light: { x: artCenter.x - w * 0.45, y: artCenter.y - h * 0.9, z: LIGHT_HEIGHT * 1.6 }
    };
    if (!reduce.matches) {
      state.lift = 1.5;
      state.peel = 0.3;
      state.swing = 0.1;
    } else {
      state.intro = 1;
    }

    function height() { return w * sticker.aspect; }

    function extentAlong(dx, dy) {
      var hh = height();
      if (!sticker.hull.length) {
        var half = (Math.abs(dx) * w + Math.abs(dy) * hh) / 2;
        return [-half, half];
      }
      var min = Infinity, max = -Infinity;
      sticker.hull.forEach(function (p) {
        var value = p[0] * w * dx + p[1] * hh * dy;
        if (value < min) min = value;
        if (value > max) max = value;
      });
      return [min, max];
    }

    function toLocal(point) {
      var dx = point.x - artCenter.x;
      var dy = point.y - artCenter.y;
      return {
        x: Math.cos(-angle) * dx - Math.sin(-angle) * dy,
        y: Math.sin(-angle) * dx + Math.cos(-angle) * dy
      };
    }

    function solid(local) {
      if (!sticker.mask) return false;
      var mx = Math.floor((local.x / w + 0.5) * sticker.maskW);
      var my = Math.floor((local.y / height() + 0.5) * sticker.maskH);
      if (mx < 0 || my < 0 || mx >= sticker.maskW || my >= sticker.maskH) return false;
      return sticker.mask[my * sticker.maskW + mx] > 100;
    }

    function bounds() {
      var o = host.getBoundingClientRect();
      var hero = document.querySelector(".landing .hero") || host.parentElement;
      var r = hero.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: Math.max(1, r.width), h: Math.max(1, r.height) };
    }

    function reach() {
      var grow = 1 + 0.07 * Math.max(0, state.lift);
      var a = spec.rot * Math.PI / 180 + state.swing;
      var halfW = (w / 2) * grow;
      var halfH = (height() / 2) * grow;
      var c = Math.abs(Math.cos(a));
      var sn = Math.abs(Math.sin(a));
      return { x: halfW * c + halfH * sn, y: halfW * sn + halfH * c };
    }

    function confine() {
      var half = reach();
      var b = bounds();
      var minX = b.x + Math.min(half.x, b.w / 2);
      var maxX = b.x + Math.max(b.w - half.x, b.w / 2);
      var minY = b.y + Math.min(half.y, b.h / 2);
      var maxY = b.y + Math.max(b.h - half.y, b.h / 2);
      if (state.x < minX) { state.x = minX; if (state.vx < 0) state.vx = -state.vx * BOUNCE; }
      else if (state.x > maxX) { state.x = maxX; if (state.vx > 0) state.vx = -state.vx * BOUNCE; }
      if (state.y < minY) { state.y = minY; if (state.vy < 0) state.vy = -state.vy * BOUNCE; }
      else if (state.y > maxY) { state.y = maxY; if (state.vy > 0) state.vy = -state.vy * BOUNCE; }
    }

    function draw() {
      root.style.transform = "translate3d(" + (state.x - center) + "px," + (state.y - center) + "px,0)";
      artCenter.x = state.x;
      artCenter.y = state.y;
      var angle = spec.rot * Math.PI / 180 + state.swing;
      var scale = 1 + 0.07 * Math.max(0, state.lift);
      hit.style.transform = "translate(-50%, -50%) rotate(" + angle + "rad) scale(" + scale + ")";
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clearDepth(1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!sticker.ready) return;
      var hh = height();
      var dx = -Math.sin(state.dir);
      var dy = Math.cos(state.dir);
      var ext = extentAlong(dx, dy);
      var peel = clamp(state.peel, 0, 1);
      var fold = ext[0] + peel * (ext[1] - ext[0]);
      var count = GRID * GRID * 6;
      var peeled = peel > 0.001;
      gl.useProgram(program.program);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(u.uImage, 0);
      gl.uniform2f(u.uCanvas, size, size);
      gl.uniform2f(u.uMesh, w * sticker.meshX, hh * sticker.meshY);
      gl.uniform2f(u.uCenter, center, center);
      gl.uniform2f(u.uDir, dx, dy);
      gl.uniform1f(u.uFold, fold);
      gl.uniform1f(u.uRadius, CURL);
      gl.uniform1f(u.uAngle, angle);
      gl.uniform1f(u.uScale, scale);
      gl.uniform1f(u.uLift, Math.max(0, state.lift) * 26);
      gl.uniform2f(u.uShadowOffset, 1.2, 2.4);
      gl.uniform2f(u.uShadowSlope, 0.28, 0.55);
      gl.uniform1i(u.uFinish, 0);
      gl.uniform3fv(u.uBack, parseColor(BACK));
      gl.uniform3f(u.uLight, state.light.x - (state.x - center), state.light.y - (state.y - center), state.light.z);
      gl.uniform1f(u.uShine, 0.5);
      gl.uniform1f(u.uShadow, 0.6 * 0.55);
      gl.uniform1f(u.uTexel, sticker.texel / (w * sticker.meshX));
      gl.uniform1f(u.uLod, Math.max(0, Math.log2(sticker.texel / (w * sticker.meshX * ratio))));
      var glint = toLocal(state.light);
      gl.uniform2f(u.uGlint, glint.x / (w * sticker.meshX) + 0.5, glint.y / (hh * sticker.meshY) + 0.5);
      gl.disable(gl.DEPTH_TEST);
      if (peeled) {
        sizeTargets();
        var first = targets[0], second = targets[1];
        gl.bindFramebuffer(gl.FRAMEBUFFER, first.buffer);
        gl.viewport(0, 0, first.width, first.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.disable(gl.BLEND);
        gl.uniform1i(u.uPass, 2);
        gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
        gl.useProgram(post.program);
        gl.uniform1i(pu.uSource, 1);
        gl.uniform1i(pu.uMode, 0);
        gl.uniform1f(pu.uSigma, Math.min(4, (2.5 + CURL * 0.15) / 2));
        gl.activeTexture(gl.TEXTURE1);
        gl.bindFramebuffer(gl.FRAMEBUFFER, second.buffer);
        gl.bindTexture(gl.TEXTURE_2D, first.texture);
        gl.uniform2f(pu.uStep, 1 / first.width, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, first.buffer);
        gl.bindTexture(gl.TEXTURE_2D, second.texture);
        gl.uniform2f(pu.uStep, 0, 1 / first.height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(program.program);
        gl.activeTexture(gl.TEXTURE0);
      }
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1i(u.uPass, 0);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
      gl.uniform1i(u.uPass, 1);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
      if (peeled) {
        gl.useProgram(post.program);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, targets[0].texture);
        gl.uniform1i(pu.uMode, 1);
        gl.uniform1f(pu.uStrength, 0.6 * 0.6);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.useProgram(program.program);
        gl.activeTexture(gl.TEXTURE0);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LESS);
        gl.uniform1i(u.uPass, 3);
        gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
        gl.disable(gl.DEPTH_TEST);
      }
    }

    var raf = 0;
    var last = 0;
    var visible = true;

    function frame(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      var dt = last ? clamp((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
      last = now;
      var hh = height();
      if (state.intro < 1 && sticker.ready) state.intro = Math.min(1, state.intro + dt / 1.1);
      var introHold = state.intro < 0.2;
      var press = state.press;
      var drag = press && press.moving ? press : null;
      if (drag) {
        var target = drag.pointer;
        var prev = drag.pivot;
        var smoothing = 1 - Math.exp(-dt / 0.045);
        var vx = state.pivotV.x + ((target.x - prev.x) / dt - state.pivotV.x) * smoothing;
        var vy = state.pivotV.y + ((target.y - prev.y) / dt - state.pivotV.y) * smoothing;
        var ax = (vx - state.pivotV.x) / dt;
        var ay = (vy - state.pivotV.y) / dt;
        state.pivotV.x = vx;
        state.pivotV.y = vy;
        drag.pivot = { x: target.x, y: target.y };
        var swung = spec.rot * Math.PI / 180 + state.swing;
        var rx = -(Math.cos(swung) * drag.grab.x - Math.sin(swung) * drag.grab.y);
        var ry = -(Math.sin(swung) * drag.grab.x + Math.cos(swung) * drag.grab.y);
        var inertia = (w * w + hh * hh) / 12 + rx * rx + ry * ry;
        var torque = (rx * -clamp(ay, -24000, 24000) - ry * -clamp(ax, -24000, 24000)) / inertia;
        var omega = 2 * Math.PI * 1.5;
        state.swingV += (torque * 1.1 * SWING - omega * omega * state.swing - 2 * 0.45 * omega * state.swingV) * dt;
        state.swing = clamp(state.swing + state.swingV * dt, -1.2, 1.2);
        var turned = spec.rot * Math.PI / 180 + state.swing;
        var grip = 1 + 0.07 * Math.max(0, state.lift);
        state.x = target.x - (Math.cos(turned) * drag.grab.x - Math.sin(turned) * drag.grab.y) * grip;
        state.y = target.y - (Math.sin(turned) * drag.grab.x + Math.cos(turned) * drag.grab.y) * grip;
        confine();
      } else {
        spring(state, "swing", 0, 1.4, 0.32, dt);
        var decay = Math.exp(-dt * (1.5 + 9 * FRICTION));
        state.vx *= decay;
        state.vy *= decay;
        if (Math.hypot(state.vx, state.vy) < 4) { state.vx = 0; state.vy = 0; }
        state.x += state.vx * dt;
        state.y += state.vy * dt;
        confine();
      }
      var peelTarget = introHold ? 0.3 : press ? ACTIVE : state.hover ? HOVER : 0;
      spring(state, "peel", peelTarget, press || state.hover ? 3 : 3.6, press || state.hover ? 0.7 : 0.62, dt);
      spring(state, "lift", drag ? 1 : 0, 3.2, 0.55, dt);
      var dirTarget = DIRECTION;
      if (press && Math.hypot(press.grab.x, press.grab.y) > Math.min(w, hh) * 0.12) {
        dirTarget = Math.atan2(press.grab.x, -press.grab.y);
      } else if (FOLLOW_POINTER && state.hover && Math.hypot(state.local.x, state.local.y) > Math.min(w, hh) * 0.12) {
        dirTarget = Math.atan2(state.local.x, -state.local.y);
      }
      if (!introHold) state.dir += wrapAngle(dirTarget - state.dir) * (1 - Math.exp(-dt / 0.12));
      var lightTarget = state.pointer.inside
        ? { x: state.pointer.x, y: state.pointer.y, z: LIGHT_HEIGHT }
        : { x: state.x - w * 0.45, y: state.y - hh * 0.9, z: LIGHT_HEIGHT * 1.6 };
      var follow = 1 - Math.exp(-dt / 0.08);
      state.light.x += (lightTarget.x - state.light.x) * follow;
      state.light.y += (lightTarget.y - state.light.y) * follow;
      state.light.z += (lightTarget.z - state.light.z) * follow;
      canvas.style.opacity = String(clamp(state.intro / 0.12, 0, 1));
      draw();
      var moving =
        (state.intro < 1 && sticker.ready) ||
        !!press ||
        Math.abs(state.peel - peelTarget) > 0.0005 ||
        Math.abs(state.peelV) > 0.0005 ||
        Math.abs(state.lift - (drag ? 1 : 0)) > 0.0005 ||
        Math.abs(state.liftV) > 0.0005 ||
        Math.abs(state.swing) > 0.0005 ||
        Math.abs(state.swingV) > 0.0005 ||
        state.vx !== 0 ||
        state.vy !== 0 ||
        Math.abs(wrapAngle(dirTarget - state.dir)) > 0.002 ||
        Math.hypot(lightTarget.x - state.light.x, lightTarget.y - state.light.y, lightTarget.z - state.light.z) > 0.5;
      if (moving) raf = window.requestAnimationFrame(frame);
      else last = 0;
    }

    function wake() {
      if (!raf && visible && !document.hidden) raf = window.requestAnimationFrame(frame);
    }

    function toParent(event) {
      var rect = host.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    function updateHover(event) {
      state.local = toLocal(toParent(event));
      var over = solid(state.local);
      if (over !== state.hover) state.hover = over;
      hit.style.cursor = over ? (state.press ? "grabbing" : "grab") : "";
    }

    var img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = function () {
      var iw = img.naturalWidth || 1;
      var ih = img.naturalHeight || 1;
      var fit = Math.min(1, MAX_TEXTURE / (Math.max(iw, ih) * (1 + 2 * PAD)));
      var tw = Math.max(1, Math.round(iw * fit));
      var th = Math.max(1, Math.round(ih * fit));
      var padX = Math.round(tw * PAD);
      var padY = Math.round(th * PAD);
      scratch.width = tw + padX * 2;
      scratch.height = th + padY * 2;
      scratchContext.clearRect(0, 0, scratch.width, scratch.height);
      scratchContext.drawImage(img, padX, padY, tw, th);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scratch);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      sticker.aspect = ih / iw;
      sticker.meshX = scratch.width / tw;
      sticker.meshY = scratch.height / th;
      sticker.texel = scratch.width;
      var maskW = Math.max(8, Math.round(MASK_SIZE * Math.min(1, iw / ih)));
      var maskH = Math.max(8, Math.round(MASK_SIZE * Math.min(1, ih / iw)));
      scratch.width = maskW;
      scratch.height = maskH;
      scratchContext.clearRect(0, 0, maskW, maskH);
      scratchContext.drawImage(img, 0, 0, maskW, maskH);
      var pixels;
      try { pixels = scratchContext.getImageData(0, 0, maskW, maskH).data; }
      catch (e) { pixels = null; }
      if (pixels) {
        var mask = new Uint8Array(maskW * maskH).fill(255);
        var queue = [];
        var visit = function (x, y) {
          var i = y * maskW + x;
          if (mask[i] === 0 || pixels[i * 4 + 3] > 100) return;
          mask[i] = 0;
          queue.push(i);
        };
        for (var x2 = 0; x2 < maskW; x2++) { visit(x2, 0); visit(x2, maskH - 1); }
        for (var y2 = 0; y2 < maskH; y2++) { visit(0, y2); visit(maskW - 1, y2); }
        while (queue.length) {
          var i2 = queue.pop();
          var mx = i2 % maskW;
          var my = (i2 - mx) / maskW;
          if (mx > 0) visit(mx - 1, my);
          if (mx < maskW - 1) visit(mx + 1, my);
          if (my > 0) visit(mx, my - 1);
          if (my < maskH - 1) visit(mx, my + 1);
        }
        var points = [];
        for (var y3 = 0; y3 < maskH; y3++) {
          for (var x3 = 0; x3 < maskW; x3++) {
            if (pixels[(y3 * maskW + x3) * 4 + 3] > 127) points.push([(x3 + 0.5) / maskW - 0.5, (y3 + 0.5) / maskH - 0.5]);
          }
        }
        sticker.mask = mask;
        sticker.maskW = maskW;
        sticker.maskH = maskH;
        sticker.hull = convexHull(points);
      }
      sticker.ready = true;
      draw();
      if (!reduce.matches) wake();
    };
    img.src = base + spec.name + ".png";

    function onRelease(event) {
      var press = state.press;
      if (!press || press.id !== event.pointerId) return;
      state.press = null;
      try { if (hit.hasPointerCapture && hit.hasPointerCapture(event.pointerId)) hit.releasePointerCapture(event.pointerId); } catch (err) {}
      var now = performance.now();
      var recent = press.samples.filter(function (sample) { return now - sample.t < 90; });
      if (press.moving && recent.length > 1) {
        var a = recent[0];
        var b = recent[recent.length - 1];
        var span = Math.max(b.t - a.t, 16) / 1000;
        var speed = 2600;
        state.vx = clamp((b.x - a.x) / span, -speed, speed);
        state.vy = clamp((b.y - a.y) / span, -speed, speed);
      }
      updateHover(event);
      if (event.pointerType !== "mouse") state.hover = false;
      wake();
    }

    if (!reduce.matches) {
      hit.addEventListener("pointermove", function (event) {
        var press = state.press;
        if (!press) {
          updateHover(event);
        } else if (press.id === event.pointerId) {
          var point = toParent(event);
          press.pointer = point;
          if (!press.moving && Math.hypot(point.x - press.origin.x, point.y - press.origin.y) > 3) {
            press.moving = true;
          }
          press.samples.push({ x: point.x, y: point.y, t: performance.now() });
          if (press.samples.length > 8) press.samples.shift();
        }
        wake();
      });
      hit.addEventListener("pointerleave", function () {
        if (state.press) return;
        state.hover = false;
        hit.style.cursor = "";
        wake();
      });
      hit.addEventListener("pointerdown", function (event) {
        if (event.button !== 0 || !sticker.ready) return;
        updateHover(event);
        if (!state.hover) return;
        var point = toParent(event);
        state.press = { id: event.pointerId, grab: toLocal(point), origin: point, pointer: point, pivot: point, moving: false, samples: [] };
        state.pivotV = { x: 0, y: 0 };
        state.vx = 0;
        state.vy = 0;
        try { if (hit.setPointerCapture) hit.setPointerCapture(event.pointerId); } catch (err) {}
        hit.style.cursor = "grabbing";
        stack += 1;
        root.style.zIndex = String(stack);
        event.preventDefault();
        wake();
      });
      hit.addEventListener("pointerup", onRelease);
      hit.addEventListener("pointercancel", onRelease);
      window.addEventListener("pointermove", function (event) {
        var pt = toParent(event);
        var b = bounds();
        state.pointer.x = pt.x;
        state.pointer.y = pt.y;
        state.pointer.inside = pt.x >= b.x && pt.y >= b.y && pt.x <= b.x + b.w && pt.y <= b.y + b.h;
        wake();
      }, { passive: true });
      document.documentElement.addEventListener("pointerleave", function () {
        state.pointer.inside = false;
        wake();
      });
      document.addEventListener("visibilitychange", function () { last = 0; wake(); });
    }

    var observer = new IntersectionObserver(function (entries) {
      visible = entries.some(function (entry) { return entry.isIntersecting; });
      if (visible) { last = 0; wake(); }
    });
    observer.observe(root);

    items.push({ spec: spec, root: root, canvas: canvas, state: state });
  }

  /* ---------- placement ---------- */

  function inkBox() {
    var lines = document.querySelectorAll(".highlight3, .highlight1.line2, .highlight.line3");
    if (!lines.length) lines = document.querySelectorAll(".hero-inner h1");
    var o = host.getBoundingClientRect();
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (var i = 0; i < lines.length; i++) {
      var r = lines[i].getBoundingClientRect();
      if (!r.width) continue;
      if (r.left < x0) x0 = r.left;
      if (r.top < y0) y0 = r.top;
      if (r.right > x1) x1 = r.right;
      if (r.bottom > y1) y1 = r.bottom;
    }
    if (x1 < x0) return null;
    return { x: x0 - o.left, y: y0 - o.top, w: x1 - x0, h: y1 - y0 };
  }

  function heroBox() {
    var o = host.getBoundingClientRect();
    var hero = document.querySelector(".landing .hero") || host.parentElement;
    var r = hero.getBoundingClientRect();
    return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
  }

  function hits(a, b) {
    return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  }

  function place() {
    var U = inkBox();
    if (!U) return;
    var H = heroBox();
    var slots = H.w < 760 ? MOBILE : DESKTOP;
    var keep = { x: U.x - 10, y: U.y - 10, w: U.w + 20, h: U.h + 20 };
    placed = [];

    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], w = s.size, x, y, step = 0, box, ok;
      do {
        if (s.side === "left") { x = U.x - s.off - w - step * 26; y = U.y + s.t * U.h - w / 2; }
        else if (s.side === "right") { x = U.x + U.w + s.off + step * 26; y = U.y + s.t * U.h - w / 2; }
        else if (s.side === "above") { x = U.x + s.t * U.w - w / 2; y = U.y - s.off - w - step * 26; }
        else { x = U.x + s.t * U.w - w / 2; y = U.y + U.h + s.off + step * 26; }
        x = Math.max(H.x + 6, Math.min(H.x + H.w - w - 6, x));
        y = Math.max(H.y + 6, Math.min(H.y + H.h - w - 6, y));
        box = { x: x, y: y, w: w, h: w };
        ok = !hits(box, keep);
        for (var j = 0; ok && j < placed.length; j++) if (hits(box, placed[j])) ok = false;
        step++;
      } while (!ok && step < 5);
      if (!ok) continue;
      placed.push(box);
      new Sticker(s, box);
    }
  }

  var timer = 0;
  function relayout() {
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      host.textContent = "";
      items = [];
      place();
    }, 200);
  }

  function start() {
    if (!host.getBoundingClientRect().width) return;
    place();
  }

  /* the lines slide in with AOS; measure once that has settled */
  function later() { window.setTimeout(start, 900); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  else window.addEventListener("load", later);
  window.addEventListener("resize", relayout);
  window.addEventListener("orientationchange", relayout);
})();
