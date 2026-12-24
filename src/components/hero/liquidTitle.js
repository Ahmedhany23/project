import { getDeviceTier } from "../../perf/deviceProfile";

// Liquid / shader title effect (plain WebGL, no extra packages).
//
// How it works: the real <h1> stays in the page (SEO, screen readers, text
// selection). This module paints that text into a 2D canvas, uploads it as a
// texture, and a fragment shader bends it like liquid: slow noise flow, ripples
// that follow the pointer, and a small RGB split. If anything fails or the
// device is slow, everything is removed and the normal text shows again.

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
uniform sampler2D uTex;
uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform vec2  uVel;
uniform float uPower;
varying vec2  vUv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.,0.)), f.x),
             mix(hash(i + vec2(0.,1.)), hash(i + vec2(1.,1.)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i = 0; i < 2; i++){ v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = vUv;
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);

  // 1) slow liquid flow, always on
  vec2 q = uv * asp * 2.2;
  vec2 flow = vec2(fbm(q + uTime * 0.12), fbm(q + 5.2 - uTime * 0.10)) - 0.5;
  vec2 disp = flow * 0.010;

  // 2) pointer: rings + drag, strongest near the pointer
  vec2 d = (uv - uMouse) * asp;
  float dist = length(d);
  float inf = exp(-dist * dist * 9.0) * uPower;
  disp += normalize(d + 1e-4) * sin(dist * 26.0 - uTime * 4.0) * 0.016 * inf;
  disp += uVel * 0.06 * inf;

  // 3) RGB split that grows with the distortion
  float ca = 0.0015 + inf * 0.012;
  vec4 r = texture2D(uTex, uv + disp + vec2( ca, 0.0));
  vec4 g = texture2D(uTex, uv + disp);
  vec4 b = texture2D(uTex, uv + disp - vec2( ca, 0.0));

  float a = (r.a + g.a + b.a) / 3.0;
  vec3 col = vec3(r.r, g.g, b.b);

  // 4) soft green sheen around the pointer
  col += vec3(1.0, 0.55, 0.25) * inf * 0.22 * a;
  col = min(col, vec3(a));

  gl_FragColor = vec4(col, a);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s) || "shader error");
  }
  return s;
}

const BAD_RENDERER_RE =
  /SwiftShader|llvmpipe|Intel.*(HD|UHD) Graphics [2-6]|Mali-[GT][0-9]|Adreno [3-5]/i;

export function canRunLiquid() {
  if (typeof window === "undefined") return false;
  if (window.__perfDowngrade) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator;
  if (nav.connection && nav.connection.saveData) return false;
  if (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 900) return false;
  if (getDeviceTier() === "low") return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return false;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) return false;
  if ((window.devicePixelRatio || 1) >= 2 && window.screen.width < 1600) return false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "");
      if (BAD_RENDERER_RE.test(renderer)) {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return false;
      }
    }
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

// Returns a cleanup function.
export function mountLiquidTitle(h1) {
  const forced = new URLSearchParams(window.location.search).get("liquid") === "1";
  const dpr = Math.min(window.devicePixelRatio || 1, 0.75); // capped for low pixel count
  const MAX_CANVAS_W = 1100;
  const PAD = 28; // px of extra room around the text so ripples are not cut

  const canvas = document.createElement("canvas");
  canvas.className = "hero__liquid";
  canvas.setAttribute("aria-hidden", "true");
  h1.appendChild(canvas);

  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) {
    canvas.remove();
    return () => {};
  }

  let raf = 0;
  let dead = false;
  let visible = true;
  let resizeTimer = 0;
  let themeObserver = { disconnect: () => {} }; // replaced after setup

  function destroy() {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVis);
    io.disconnect();
    ro.disconnect();
    themeObserver.disconnect();
    h1.classList.remove("is-liquid");
    canvas.remove();
  }

  try {
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = {};
    ["uTex", "uRes", "uTime", "uMouse", "uVel", "uPower"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.uniform1i(U.uTex, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const text = document.createElement("canvas");
    const tctx = text.getContext("2d");

    // Paint the h1's text, character by character, where the browser put it
    function paintText() {
      h1.classList.remove("is-liquid"); // read the real colors
      const box = h1.getBoundingClientRect();
      const rawW = (box.width + PAD * 2) * dpr;
      const rawH = (box.height + PAD * 2) * dpr;
      const scale = rawW > MAX_CANVAS_W ? MAX_CANVAS_W / rawW : 1;
      const effDpr = dpr * scale;
      const w = Math.max(1, Math.round(rawW * scale));
      const h = Math.max(1, Math.round(rawH * scale));
      text.width = w;
      text.height = h;
      canvas.width = w;
      canvas.height = h;
      canvas.style.cssText = `left:${-PAD}px;top:${-PAD}px;width:${box.width + PAD * 2}px;height:${box.height + PAD * 2}px`;
      tctx.setTransform(effDpr, 0, 0, effDpr, 0, 0);
      tctx.clearRect(0, 0, w, h);

      const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let node;
      while ((node = walker.nextNode())) {
        const str = node.nodeValue;
        if (!str.trim()) continue;
        const cs = getComputedStyle(node.parentElement);
        tctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        tctx.fillStyle = cs.color;
        tctx.textBaseline = "alphabetic";
        const size = parseFloat(cs.fontSize);
        for (let i = 0; i < str.length; i++) {
          const ch = str[i];
          if (ch === " ") continue;
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const r = range.getBoundingClientRect();
          if (!r.width) continue;
          const asc = tctx.measureText(ch).fontBoundingBoxAscent || size * 0.95;
          tctx.fillText(ch, r.left - box.left + PAD, r.top - box.top + PAD + asc);
        }
      }

      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, text);
      gl.viewport(0, 0, w, h);
      gl.uniform2f(U.uRes, w, h);
      h1.classList.add("is-liquid"); // hide DOM text, show canvas
    }

    // Pointer (smoothed). Without a pointer a "ghost" path keeps it alive.
    const mouse = { x: 0.3, y: 0.5, tx: 0.3, ty: 0.5, vx: 0, vy: 0, power: 0, lastMove: 0 };
    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      mouse.lastMove = performance.now();
    }
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => !dead && paintText(), 180);
    }
    function onVis() {
      visible = !document.hidden;
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting && !document.hidden), { threshold: 0 });
    io.observe(h1);
    const ro = new ResizeObserver(onResize);
    ro.observe(h1);

    // Re-paint the texture whenever the theme class on <body> changes so the
    // text color updates immediately without requiring a page reload.
    const themeObserver = new MutationObserver(() => {
      if (!dead) paintText();
    });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      destroy();
    });

    paintText();

    // Frame loop with a speed guard: under about 28 fps => drop back to plain text
    let last = performance.now();
    let slow = 0;
    let frames = 0;
    let lastDraw = 0;
    const t0 = last;
    function frame(now) {
      if (dead) return;
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(now - last, 100);
      last = now;
      frames++;
      if (!forced && frames > 20) {
        slow += dt > 36 ? 1 : -1;
        slow = Math.max(0, slow);
        if (slow > 12) {
          window.__perfDowngrade = true;
          document.documentElement.dataset.perf = "low";
          document.dispatchEvent(new CustomEvent("perf:downgrade"));
          return destroy();
        }
      }

      if (now - lastDraw < 33) return; // cap at 30 fps
      const t = (now - t0) / 1000;
      const idle = now - mouse.lastMove > 1800;
      // Resting: draw at about 12 fps (the slow wave does not need more)
      if (idle && mouse.power < 0.05 && now - lastDraw < 80) return;
      lastDraw = now;
      if (idle) {
        mouse.tx = 0.5 + Math.cos(t * 0.35) * 0.34;
        mouse.ty = 0.5 + Math.sin(t * 0.5) * 0.22;
      }
      const px = mouse.x;
      const py = mouse.y;
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      mouse.vx += ((mouse.x - px) * 30 - mouse.vx) * 0.2;
      mouse.vy += ((mouse.y - py) * 30 - mouse.vy) * 0.2;
      const target = idle ? 0.12 : 1;
      mouse.power += (target - mouse.power) * 0.06;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(U.uTime, t);
      gl.uniform2f(U.uMouse, mouse.x, mouse.y);
      gl.uniform2f(U.uVel, mouse.vx, mouse.vy);
      gl.uniform1f(U.uPower, mouse.power);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    raf = requestAnimationFrame(frame);
  } catch (err) {
    destroy();
    return () => {};
  }

  return destroy;
}
