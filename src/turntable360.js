/**
 * CHROMA LUXE — Real Studio 360° Drag-to-Spin Turntable Engine
 * - Uses 100% real studio-shot WebP frame sequences (turntable + open-brush drip)
 * - WebGL selective chameleon color shader shifts ONLY the crimson lacquer glass
 *   while preserving pure black caps, white specular glass glints, and gold collars!
 * - Smooth drag inertia, touch support, seamless 360° modulo loop, and 2K photo toggle.
 */

function hexToRgb01(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function rgbToHsv(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
    if (h < 0) h += 1;
  }
  const s = max === 0 ? 0 : d / max;
  return [h, s, max];
}

export function initTurntable360(canvas, initialShade, onModeChange) {
  const gl = canvas.getContext('webgl', { antialias: true, preserveDrawingBuffer: false });
  if (!gl) {
    console.error('WebGL unavailable for 360 turntable shader');
    return null;
  }

  // Selective Chameleon Recolor Shader (preserves black cap, white glass highlights & warm gold!)
  const vsSrc = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision mediump float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uTexSize;
    uniform vec2 uCanvasSize;
    uniform float uTargetHue;
    uniform float uTargetSat;
    uniform float uTargetValScale;
    uniform float uShiftAmount;   // 0.0 = exact original No.01 ruby, 1.0 = shifted shade
    uniform float uExposure;
    uniform vec3 uRimTint;
    uniform float uRimStrength;

    vec3 rgb2hsv(vec3 c) {
      vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
      vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
      vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
      float d = q.x - min(q.w, q.y);
      float e = 1.0e-10;
      return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
    }

    vec3 hsv2rgb(vec3 c) {
      vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
      vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
      return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
    }

    void main() {
      // Aspect-preserving "contain/cover-smart" UV mapping centered on bottle
      float imgAspect = uTexSize.x / max(uTexSize.y, 1.0);
      float viewAspect = uCanvasSize.x / max(uCanvasSize.y, 1.0);
      vec2 uv = vUv;
      if (viewAspect > imgAspect) {
        float scale = viewAspect / imgAspect;
        uv.x = (uv.x - 0.5) * scale + 0.5;
      } else {
        float scale = imgAspect / viewAspect;
        uv.y = (uv.y - 0.5) * scale + 0.5;
      }
      // Subtle 1.06 zoom to frame bottle heroically
      uv = (uv - 0.5) / 1.06 + 0.5;

      vec3 col = vec3(0.02, 0.02, 0.03);
      if (uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0) {
        col = texture2D(uTex, uv).rgb;
      }

      // Selective ruby-crimson/magenta lacquer mask
      // Source ruby bottle sits near hue 0.90..1.0 or 0.0..0.03 with high saturation
      vec3 hsv = rgb2hsv(col);
      float distToRuby = min(abs(hsv.x - 0.95), min(abs(hsv.x + 0.05), abs(hsv.x - 1.0)));
      float hueMask = 1.0 - smoothstep(0.075, 0.145, distToRuby);
      float satMask = smoothstep(0.24, 0.44, hsv.y);
      float valMask = smoothstep(0.07, 0.18, hsv.z);
      // Protect warm gold collar & label (lower hue around 0.08..0.16)
      float goldProtect = 1.0 - (1.0 - smoothstep(0.03, 0.08, abs(hsv.x - 0.11))) * smoothstep(0.2, 0.5, hsv.y);
      float lacquerMask = clamp(hueMask * satMask * valMask * goldProtect * uShiftAmount, 0.0, 1.0);

      // Compute shifted jewel lacquer preserving real glass shading & white highlights
      float hueOffset = hsv.x - 0.95;
      if (hueOffset < -0.5) hueOffset += 1.0;
      float newH = fract(uTargetHue + hueOffset * 0.32);
      float newS = mix(hsv.y, clamp(hsv.y * uTargetSat, 0.0, 1.0), 0.78);
      float newV = clamp(hsv.z * uTargetValScale, 0.0, 1.0);
      vec3 shifted = hsv2rgb(vec3(newH, newS, newV));
      col = mix(col, shifted, lacquerMask);

      // Subtle studio rim glow aura around bottle edges
      float edgeDist = length((vUv - vec2(0.5, 0.52)) * vec2(1.0, 1.2));
      float bgLuma = dot(col, vec3(0.299, 0.587, 0.114));
      float darkBgMask = 1.0 - smoothstep(0.03, 0.14, bgLuma);
      col += uRimTint * (exp(-edgeDist * edgeDist * 4.2) * uRimStrength * darkBgMask);

      // Subtle exposure / contrast polish
      col = clamp(col * uExposure, 0.0, 1.0);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader error:', gl.getShaderInfoLog(sh));
    }
    return sh;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uTex = gl.getUniformLocation(prog, 'uTex');
  const uTexSize = gl.getUniformLocation(prog, 'uTexSize');
  const uCanvasSize = gl.getUniformLocation(prog, 'uCanvasSize');
  const uTargetHue = gl.getUniformLocation(prog, 'uTargetHue');
  const uTargetSat = gl.getUniformLocation(prog, 'uTargetSat');
  const uTargetValScale = gl.getUniformLocation(prog, 'uTargetValScale');
  const uShiftAmount = gl.getUniformLocation(prog, 'uShiftAmount');
  const uExposure = gl.getUniformLocation(prog, 'uExposure');
  const uRimTint = gl.getUniformLocation(prog, 'uRimTint');
  const uRimStrength = gl.getUniformLocation(prog, 'uRimStrength');

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  // State
  let spinFrames = [];
  let dripFrames = [];
  let shadePhotoMap = new Map();
  let mode = 'spin'; // 'spin' | 'drip' | 'photo'
  let currentShade = initialShade;

  // Spin physics
  let spinPos = 0.0;        // continuous float frame index
  let spinVelocity = 0.0;   // momentum
  let autoSpin = true;
  let isDragging = false;
  let lastPointerX = 0;

  // Open-brush drip animation
  let isOpened = false;
  let dripPos = 0.0;

  // Smooth shade uniform lerping
  function shadeParams(shade) {
    if (shade.id === 'nail-1') {
      return { h: 0.95, s: 1.0, v: 1.0, shift: 0.0 };
    }
    const [r, g, b] = hexToRgb01(shade.c1);
    const [h, s, v] = rgbToHsv(r, g, b);
    // Obsidian hologram needs desaturated smoky gunmetal look
    if (shade.id === 'nail-8') {
      return { h: 0.72, s: 0.34, v: 0.62, shift: 1.0 };
    }
    // Molten gold slightly brighter
    if (shade.id === 'nail-4') {
      return { h: 0.11, s: 0.92, v: 1.32, shift: 1.0 };
    }
    // Rose quartz soft luminous
    if (shade.id === 'nail-5') {
      return { h: 0.92, s: 0.68, v: 1.25, shift: 1.0 };
    }
    return { h, s: Math.min(1.25, Math.max(0.75, s * 1.08)), v: Math.min(1.25, Math.max(0.88, v * 1.15)), shift: 1.0 };
  }

  let targetP = shadeParams(initialShade);
  let curH = targetP.h;
  let curS = targetP.s;
  let curV = targetP.v;
  let curShift = targetP.shift;
  let curRim = hexToRgb01(initialShade.c3);
  let targetRim = hexToRgb01(initialShade.c3);

  let lightingMode = 'obsidian';
  let lastUploadedImg = null;
  let activeTexW = 1280;
  let activeTexH = 720;

  // Load sequences cleanly
  async function loadSequence(manifestUrl, targetArr) {
    try {
      const res = await fetch(manifestUrl, { cache: 'no-store' });
      if (!res.ok) return 0;
      const manifest = await res.json();
      if (!manifest?.frames?.length) return 0;
      manifest.frames.forEach((src, i) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        targetArr[i] = img;
      });
      return manifest.frames.length;
    } catch (_) {
      return 0;
    }
  }

  // Fallback hero frame guarantees instant non-blank paint
  const fallbackImg = new Image();
  fallbackImg.src = './images/hero/hero_start.webp';

  Promise.all([
    loadSequence('./turntable/manifest.json', spinFrames),
    loadSequence('./frames/manifest.json', dripFrames)
  ]).then(([spinCount, dripCount]) => {
    if (spinCount === 0 && dripCount > 0) {
      // Fallback: if turntable frames missing, show drip frames seamlessly
      spinFrames = dripFrames;
    }
  });

  function getShadePhoto(shade) {
    if (!shadePhotoMap.has(shade.id)) {
      const im = new Image();
      im.decoding = 'async';
      im.src = shade.image;
      shadePhotoMap.set(shade.id, im);
    }
    return shadePhotoMap.get(shade.id);
  }

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor((parent.clientWidth || 640) * dpr);
    const h = Math.floor((parent.clientHeight || 480) * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }
  resize();
  window.addEventListener('resize', resize);

  // Pointer & touch drag controls
  function onDown(e) {
    if (mode !== 'spin') return;
    isDragging = true;
    lastPointerX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    spinVelocity = 0;
    autoSpin = false;
    onModeChange?.({ autoSpin: false });
  }

  function onMove(e) {
    if (!isDragging || mode !== 'spin') return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? lastPointerX;
    const dx = x - lastPointerX;
    lastPointerX = x;
    // Full drag across ~480px spins 1 full 360° revolution!
    const framesPerPx = Math.max(0.25, (spinFrames.length || 120) / 480);
    spinPos -= dx * framesPerPx;
    spinVelocity = -dx * framesPerPx * 0.85;
  }

  function onUp() {
    isDragging = false;
  }

  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  canvas.addEventListener('touchstart', onDown, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('touchend', onUp);

  let lastTime = performance.now();

  function pickReadyFrame(arr, idx) {
    const n = arr.length;
    if (n === 0) return fallbackImg.complete && fallbackImg.naturalWidth ? fallbackImg : null;
    const wrapped = ((Math.round(idx) % n) + n) % n;
    const candidate = arr[wrapped];
    if (candidate && candidate.complete && candidate.naturalWidth) return candidate;
    for (let d = 1; d < 12; d++) {
      const l = arr[((wrapped - d) % n + n) % n];
      if (l && l.complete && l.naturalWidth) return l;
      const r = arr[(wrapped + d) % n];
      if (r && r.complete && r.naturalWidth) return r;
    }
    return fallbackImg.complete && fallbackImg.naturalWidth ? fallbackImg : null;
  }

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;

    // 1. Update frame playback state
    let imgToShow = null;
    if (mode === 'photo') {
      const photo = getShadePhoto(currentShade);
      if (photo && photo.complete && photo.naturalWidth) {
        imgToShow = photo;
      } else {
        imgToShow = pickReadyFrame(spinFrames, 0);
      }
    } else if (mode === 'drip') {
      const n = Math.max(1, dripFrames.length);
      const targetDrip = isOpened ? n - 1 : 0;
      const speed = isOpened ? 42 : 52;
      if (Math.abs(targetDrip - dripPos) > 0.5) {
        dripPos += Math.sign(targetDrip - dripPos) * Math.min(Math.abs(targetDrip - dripPos), dt * speed);
      } else {
        dripPos = targetDrip;
        if (!isOpened) {
          mode = 'spin';
          onModeChange?.({ mode: 'spin', opened: false });
        }
      }
      imgToShow = pickReadyFrame(dripFrames, dripPos);
    } else {
      // Smooth 360° turntable spin + momentum damping
      if (autoSpin && !isDragging && spinFrames.length > 1) {
        spinPos += dt * 22; // gentle luxury showroom speed (~6.5s / 360°)
      } else if (!isDragging) {
        spinPos += spinVelocity;
        spinVelocity *= Math.pow(0.04, dt);
        if (Math.abs(spinVelocity) < 0.005) spinVelocity = 0;
      }
      imgToShow = pickReadyFrame(spinFrames, spinPos);
    }

    // 2. Smooth chameleon shade uniform lerping
    const lerpSpeed = Math.min(1, dt * 6.5);
    let dh = targetP.h - curH;
    if (dh > 0.5) dh -= 1;
    if (dh < -0.5) dh += 1;
    curH = (curH + dh * lerpSpeed + 1) % 1;
    curS += (targetP.s - curS) * lerpSpeed;
    curV += (targetP.v - curV) * lerpSpeed;
    curShift += (targetP.shift - curShift) * lerpSpeed;
    for (let i = 0; i < 3; i++) curRim[i] += (targetRim[i] - curRim[i]) * lerpSpeed;

    // 3. Upload texture only when frame changes
    if (imgToShow && imgToShow.complete && imgToShow.naturalWidth && imgToShow !== lastUploadedImg) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgToShow);
      lastUploadedImg = imgToShow;
      activeTexW = imgToShow.naturalWidth;
      activeTexH = imgToShow.naturalHeight;
    }

    // 4. Lighting grade presets
    let exposure = 1.04;
    let rimStr = 0.14;
    if (lightingMode === 'neon') {
      exposure = 1.08;
      rimStr = 0.34;
    } else if (lightingMode === 'gold') {
      exposure = 1.1;
      rimStr = 0.24;
    }

    // In dedicated 2K photo mode, show exact un-tinted photograph (exact No. XX label!)
    const effectiveShift = mode === 'photo' ? 0.0 : curShift;

    gl.uniform1i(uTex, 0);
    gl.uniform2f(uTexSize, activeTexW, activeTexH);
    gl.uniform2f(uCanvasSize, canvas.width, canvas.height);
    gl.uniform1f(uTargetHue, curH);
    gl.uniform1f(uTargetSat, curS);
    gl.uniform1f(uTargetValScale, curV);
    gl.uniform1f(uShiftAmount, effectiveShift);
    gl.uniform1f(uExposure, exposure);
    gl.uniform3f(uRimTint, lightingMode === 'gold' ? 0.85 : curRim[0], lightingMode === 'gold' ? 0.68 : curRim[1], lightingMode === 'gold' ? 0.32 : curRim[2]);
    gl.uniform1f(uRimStrength, rimStr);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  requestAnimationFrame(animate);

  return {
    setShade(shade) {
      currentShade = shade;
      targetP = shadeParams(shade);
      targetRim = hexToRgb01(shade.c3);
      if (mode === 'photo') {
        getShadePhoto(shade);
      }
    },
    setOpened(open) {
      isOpened = open;
      if (open) {
        mode = 'drip';
        autoSpin = false;
      } else if (mode === 'drip') {
        // Animate smoothly back closed to frame 0
      } else {
        mode = 'spin';
      }
    },
    setPhotoMode(on) {
      if (on) {
        isOpened = false;
        mode = 'photo';
        getShadePhoto(currentShade);
      } else {
        mode = 'spin';
      }
    },
    setAutoRotate(val) {
      autoSpin = val;
      if (val) {
        isOpened = false;
        mode = 'spin';
      }
    },
    setLighting(lmode) {
      lightingMode = lmode;
    },
    resetCamera() {
      spinPos = 0;
      spinVelocity = 0;
      isOpened = false;
      mode = 'spin';
      autoSpin = true;
    }
  };
}
