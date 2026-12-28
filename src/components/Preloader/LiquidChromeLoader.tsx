import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Real-time 3D liquid-chrome fragment shader driven by a domed typography heightfield.
// Computes domain-warped FBM liquid morphing, analytic surface normals, studio softbox
// environment reflections, Fresnel silver rims, and crisp obsidian mirror contrast.
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uHeightTex;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uTextAspect; // (canvasAspect / texAspect) fit control
  uniform float uMotion;

  // Compact hash & smooth value noise for fluid organic morphing
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  // Domain-warped displacement so letters continuously melt and ripple like mercury
  vec2 warpUv(vec2 uv, float t) {
    vec2 p = vec2(uv.x * 3.8, uv.y * 2.2);
    float drift = t * 0.24 * uMotion;

    float qx = fbm(p + vec2(drift, -drift * 0.65));
    float qy = fbm(p + vec2(4.3 - drift * 0.55, 2.1 + drift * 0.85));

    float rx = fbm(p * 1.35 + vec2(qx * 2.1 + drift * 0.7, qy * 1.6 - drift * 0.4));
    float ry = fbm(p * 1.35 + vec2(qy * 2.0 - drift * 0.5, qx * 1.8 + drift * 0.9));

    // Stronger liquid distortion around mid/lower edges for melted chrome look
    float lowerMelt = smoothstep(0.68, 0.14, uv.y);
    float ampX = mix(0.011, 0.022, lowerMelt);
    float ampY = mix(0.022, 0.048, lowerMelt);

    vec2 offset = vec2((rx - 0.5) * ampX, (ry - 0.5) * ampY);

    // Subtle slow vertical mercury sag wave across the word
    float sag = sin(uv.x * 16.0 - t * 0.85 * uMotion) * 0.0085 * lowerMelt;
    sag += sin(uv.x * 29.0 + t * 0.55 * uMotion) * 0.0045 * lowerMelt;
    offset.y += sag;

    return uv + offset;
  }

  float sampleRaw(vec2 uv, float t) {
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
    vec2 wUv = warpUv(uv, t);
    float h = texture2D(uHeightTex, wUv).r;

    // Gentle living surface ripple across molten chrome faces
    float ripple = fbm(vec2(uv.x * 7.5 + t * 0.22 * uMotion, uv.y * 4.5 - t * 0.18 * uMotion));
    float liquidBias = (ripple - 0.48) * 0.11;
    return clamp(h + liquidBias * smoothstep(0.05, 0.45, h), 0.0, 1.0);
  }

  // Sculpted pillow profile turning blurred heightmap into rounded liquid-chrome volume
  float profile(float h) {
    float x = clamp((h - 0.26) / 0.62, 0.0, 1.0);
    return sqrt(clamp(1.0 - (1.0 - x) * (1.0 - x), 0.0, 1.0));
  }

  // High-contrast studio environment reflection for authentic liquid mercury chrome
  vec3 studioEnvironment(vec3 r, float t) {
    // Slow studio softbox rotation for living reflections
    float sweep = sin(t * 0.38 * uMotion) * 0.28;
    float a = atan(r.y, r.x) + sweep;
    float elev = r.y;

    // Deep liquid obsidian base
    vec3 col = vec3(0.015, 0.017, 0.022);

    // Primary overhead studio softbox strip (blinding crisp silver highlight)
    float topBox = smoothstep(0.28, 0.88, elev);
    col += vec3(0.96, 0.97, 1.0) * pow(topBox, 2.2) * 1.15;

    // Diagonal curved specular ribbon sweeping across metal curves
    float rib1 = exp(-pow((r.x * 0.62 + r.y * 0.78 - 0.34 - sweep * 0.4) * 5.6, 2.0));
    float rib2 = exp(-pow((r.x * -0.58 + r.y * 0.82 + 0.18 + sweep * 0.3) * 6.8, 2.0));
    col += vec3(0.92, 0.94, 0.98) * rib1 * 0.85;
    col += vec3(0.76, 0.80, 0.88) * rib2 * 0.55;

    // Sharp horizon mirror band (classic chrome reflection horizon line)
    float horizonDip = smoothstep(0.0, 0.14, abs(elev + 0.06));
    col *= mix(0.18, 1.0, horizonDip);

    float horizonFlash = exp(-pow((elev - 0.04) * 14.0, 2.0));
    col += vec3(0.88, 0.90, 0.95) * horizonFlash * (0.55 + 0.35 * cos(a * 2.0));

    // Lower silver bounce reflector so bottom drips catch gleaming curves
    float lowerBounce = exp(-pow((elev + 0.52) * 4.2, 2.0));
    col += vec3(0.46, 0.49, 0.56) * lowerBounce;

    // Subtle crisp metallic band ripple inside reflection
    float band = sin(r.x * 7.5 + r.y * 9.0 + t * 0.45 * uMotion);
    col += vec3(0.22, 0.24, 0.28) * pow(max(0.0, band), 6.0);

    // Whisper of cool studio silver-slate tint near grazing angles
    col = mix(col, col * vec3(0.94, 0.97, 1.0), 0.35);

    return clamp(col, 0.0, 1.35);
  }

  void main() {
    vec2 centered = vUv - 0.5;
    vec2 texUv = centered * uTextAspect + 0.5;

    float hC = sampleRaw(texUv, uTime);

    // Crisp molten liquid silhouette edge (tight threshold produces shiny metaball pooling)
    float alpha = smoothstep(0.275, 0.325, hC);

    // Subtle pure-black studio aura/reflection right beneath molten drips
    float underGlow = 0.0;
    if (alpha < 0.02) {
      vec2 glowUv = vec2(texUv.x, texUv.y + 0.055);
      float gH = sampleRaw(glowUv, uTime);
      underGlow = smoothstep(0.2, 0.85, gH) * 0.075 * smoothstep(0.05, 0.55, texUv.y);
      gl_FragColor = vec4(vec3(0.78, 0.82, 0.90) * underGlow, 1.0);
      return;
    }

    // Analytic central-difference normal from the sculpted liquid heightfield
    float eps = 0.0028;
    float hL = profile(sampleRaw(texUv - vec2(eps, 0.0), uTime));
    float hR = profile(sampleRaw(texUv + vec2(eps, 0.0), uTime));
    float hD = profile(sampleRaw(texUv - vec2(0.0, eps * 1.45), uTime));
    float hU = profile(sampleRaw(texUv + vec2(0.0, eps * 1.45), uTime));

    vec3 normal = normalize(vec3((hL - hR) * 4.9, (hD - hU) * 4.9, 0.52));

    // View vector with subtle perspective curvature across the word
    vec3 viewDir = normalize(vec3(centered.x * 0.35, centered.y * 0.25, 1.0));
    vec3 reflDir = reflect(-viewDir, normal);

    // Sample high-contrast chrome studio environment
    vec3 chrome = studioEnvironment(reflDir, uTime);

    // Fresnel rim lighting for thick wet-silver silhouettes
    float ndotv = max(dot(normal, viewDir), 0.0);
    float fresnel = pow(1.0 - ndotv, 3.2);
    chrome = mix(chrome, vec3(0.95, 0.96, 1.0), fresnel * 0.62);

    // Razor-sharp moving studio specular glints
    vec3 light1 = normalize(vec3(-0.38 + sin(uTime * 0.5 * uMotion) * 0.35, 0.72, 0.62));
    vec3 light2 = normalize(vec3(0.55 - cos(uTime * 0.42 * uMotion) * 0.28, -0.45, 0.68));
    vec3 half1 = normalize(light1 + viewDir);
    vec3 half2 = normalize(light2 + viewDir);

    float spec1 = pow(max(dot(normal, half1), 0.0), 72.0);
    float spec2 = pow(max(dot(normal, half2), 0.0), 42.0);
    chrome += vec3(1.0, 1.0, 1.0) * spec1 * 1.15;
    chrome += vec3(0.84, 0.88, 0.95) * spec2 * 0.55;

    // Self-shadowing deep creases around inner counters & troughs
    float cavity = smoothstep(0.28, 0.72, hC);
    chrome *= mix(0.22, 1.0, cavity);

    // Subtle filmic tone curve for luxurious mirror-metal contrast
    chrome = chrome / (chrome + vec3(0.55));
    chrome = pow(max(chrome, 0.0), vec3(0.92)) * 1.38;
    chrome = clamp(chrome, 0.0, 1.0);

    // Anti-aliased composite directly onto pure #000000 background
    vec3 finalColor = chrome * alpha;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function createTypographyHeightmap(): HTMLCanvasElement {
  const width = 1536;
  const height = 512;

  // Sharp base silhouette with bold sculpted lettering + subtle melted mercury drip lobes
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = width;
  baseCanvas.height = height;
  const bCtx = baseCanvas.getContext('2d');
  if (!bCtx) return baseCanvas;

  bCtx.fillStyle = '#000000';
  bCtx.fillRect(0, 0, width, height);

  bCtx.save();
  bCtx.fillStyle = '#ffffff';
  bCtx.strokeStyle = '#ffffff';
  bCtx.lineJoin = 'round';
  bCtx.lineCap = 'round';
  bCtx.textAlign = 'center';
  bCtx.textBaseline = 'middle';

  // Wide heavy editorial-grotesk proportions for rich, pool-like liquid reflections
  const fontSize = 236;
  bCtx.font = `800 ${fontSize}px "Plus Jakarta Sans", "Inter", "Helvetica Neue", Arial, sans-serif`;

  const letters = ['L', 'O', 'A', 'D', 'I', 'N', 'G'];
  const spacing = 186;
  const startX = width / 2 - ((letters.length - 1) * spacing) / 2;
  const centerY = height / 2 - 12;

  // Slight organic tilt/stretch offsets for melted liquid-sculpture personality
  const yOffsets = [4, -5, 6, -3, 5, -6, 3];
  const scalesY = [1.05, 1.08, 1.06, 1.09, 1.04, 1.07, 1.1];
  const scalesX = [1.02, 1.05, 1.04, 1.03, 1.16, 1.02, 1.06];

  letters.forEach((char, idx) => {
    const x = startX + idx * spacing;
    const y = centerY + yOffsets[idx];
    bCtx.save();
    bCtx.translate(x, y);
    bCtx.scale(scalesX[idx], scalesY[idx]);
    // Thick molten stroke softens tight corners into liquid pillows
    bCtx.lineWidth = 22;
    bCtx.strokeText(char, 0, 0);
    bCtx.fillText(char, 0, 0);
    bCtx.restore();
  });

  // Subtle organic molten drips clinging under select strokes (evoking heavy poured chrome)
  const drips: Array<{ x: number; y: number; rx: number; ry: number; drop: number }> = [
    { x: startX - 34, y: centerY + 102, rx: 14, ry: 22, drop: 38 },
    { x: startX + spacing * 1 + 14, y: centerY + 98, rx: 16, ry: 26, drop: 48 },
    { x: startX + spacing * 2 + 54, y: centerY + 102, rx: 13, ry: 20, drop: 34 },
    { x: startX + spacing * 3 - 42, y: centerY + 100, rx: 15, ry: 28, drop: 52 },
    { x: startX + spacing * 4 + 2, y: centerY + 102, rx: 12, ry: 18, drop: 28 },
    { x: startX + spacing * 5 - 50, y: centerY + 98, rx: 15, ry: 24, drop: 42 },
    { x: startX + spacing * 6 + 38, y: centerY + 102, rx: 16, ry: 29, drop: 54 }
  ];

  for (const drip of drips) {
    // Tapered neck connecting letter to hanging mercury bead
    bCtx.beginPath();
    bCtx.moveTo(drip.x - drip.rx * 0.85, drip.y - 12);
    bCtx.quadraticCurveTo(drip.x - drip.rx * 0.35, drip.y + drip.drop * 0.55, drip.x - drip.rx * 0.55, drip.y + drip.drop);
    bCtx.quadraticCurveTo(drip.x, drip.y + drip.drop + drip.ry * 0.72, drip.x + drip.rx * 0.55, drip.y + drip.drop);
    bCtx.quadraticCurveTo(drip.x + drip.rx * 0.35, drip.y + drip.drop * 0.55, drip.x + drip.rx * 0.85, drip.y - 12);
    bCtx.closePath();
    bCtx.fill();

    // Rounded liquid bead at tip
    bCtx.beginPath();
    bCtx.ellipse(drip.x, drip.y + drip.drop + 2, drip.rx * 0.66, drip.ry * 0.58, 0, 0, Math.PI * 2);
    bCtx.fill();
  }

  bCtx.restore();

  // Combine 3 blur radii into a smooth domed 3D heightfield for glossy rounded chrome normals
  const outCanvas = document.createElement('canvas');
  outCanvas.width = width;
  outCanvas.height = height;
  const oCtx = outCanvas.getContext('2d');
  if (!oCtx) return baseCanvas;

  oCtx.fillStyle = '#000000';
  oCtx.fillRect(0, 0, width, height);

  const supportsFilter = typeof oCtx.filter === 'string';
  if (supportsFilter) {
    oCtx.globalCompositeOperation = 'lighter';

    oCtx.filter = 'blur(26px)';
    oCtx.globalAlpha = 0.44;
    oCtx.drawImage(baseCanvas, 0, 0);

    oCtx.filter = 'blur(12px)';
    oCtx.globalAlpha = 0.4;
    oCtx.drawImage(baseCanvas, 0, 0);

    oCtx.filter = 'blur(4.5px)';
    oCtx.globalAlpha = 0.36;
    oCtx.drawImage(baseCanvas, 0, 0);

    oCtx.filter = 'none';
    oCtx.globalAlpha = 1;
    oCtx.globalCompositeOperation = 'source-over';
  } else {
    oCtx.drawImage(baseCanvas, 0, 0);
  }

  return outCanvas;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

// Track initial page load strictly once per browser document session
let initialLoadCompleted = false;

interface LiquidChromeLoaderProps {
  routeReady: boolean;
}

export function LiquidChromeLoader({ routeReady }: LiquidChromeLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!initialLoadCompleted);
  const [progress, setProgress] = useState(initialLoadCompleted ? 1 : 0.24);
  const [webglFailed, setWebglFailed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const docLoadedRef = useRef(
    typeof document !== 'undefined' ? document.readyState === 'complete' : true
  );
  const fontsReadyRef = useRef(false);
  const routeReadyRef = useRef(routeReady);
  routeReadyRef.current = routeReady;

  // Connect strictly to real website readiness (zero artificial waiting delay)
  useEffect(() => {
    if (!visible) return;

    let cancelled = false;
    let exitRaf: number | null = null;

    const evaluateReadiness = () => {
      if (cancelled) return;

      const checks = [docLoadedRef.current, fontsReadyRef.current, routeReadyRef.current];
      const doneCount = checks.filter(Boolean).length;
      const realProgress = doneCount / checks.length;
      setProgress((prev) => Math.max(prev, realProgress));

      if (docLoadedRef.current && fontsReadyRef.current && routeReadyRef.current) {
        initialLoadCompleted = true;
        // Let the progress bar paint at 100% on the current frame, then immediately dismiss
        exitRaf = requestAnimationFrame(() => {
          if (!cancelled) setVisible(false);
        });
      }
    };

    const handleWindowLoad = () => {
      docLoadedRef.current = true;
      evaluateReadiness();
    };

    if (document.readyState === 'complete') {
      docLoadedRef.current = true;
    } else {
      window.addEventListener('load', handleWindowLoad, { once: true });
    }

    // Wait for fonts to prevent hero layout shifts; race with a safety fallback so offline/blocked CDNs never stall
    const fontSafetyTimer = window.setTimeout(() => {
      fontsReadyRef.current = true;
      evaluateReadiness();
    }, 3200);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(
        () => {
          window.clearTimeout(fontSafetyTimer);
          fontsReadyRef.current = true;
          evaluateReadiness();
        },
        () => {
          window.clearTimeout(fontSafetyTimer);
          fontsReadyRef.current = true;
          evaluateReadiness();
        }
      );
    } else {
      window.clearTimeout(fontSafetyTimer);
      fontsReadyRef.current = true;
    }

    evaluateReadiness();

    return () => {
      cancelled = true;
      window.clearTimeout(fontSafetyTimer);
      if (exitRaf !== null) cancelAnimationFrame(exitRaf);
      window.removeEventListener('load', handleWindowLoad);
    };
  }, [visible, routeReady]);

  // Prevent background scrolling while the initial loader covers the viewport
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Lightweight zero-dependency WebGL liquid-chrome shader renderer
  useEffect(() => {
    if (!visible || webglFailed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uHeightTex = gl.getUniformLocation(program, 'uHeightTex');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uTextAspect = gl.getUniformLocation(program, 'uTextAspect');
    const uMotion = gl.getUniformLocation(program, 'uMotion');

    const heightCanvas = createTypographyHeightmap();
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, heightCanvas);
    gl.uniform1i(uHeightTex, 0);
    gl.uniform1f(uMotion, prefersReducedMotion ? 0.0 : 1.0);

    const TEX_ASPECT = 1536 / 512; // 3.0
    let rafId = 0;
    let alive = true;
    const startTime = performance.now();

    const resize = () => {
      if (!gl || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);

      // Fit full "LOADING" chrome wordmark comfortably across desktop, tablet, and mobile
      const canvasAspect = width / height;
      if (canvasAspect >= TEX_ASPECT) {
        gl.uniform2f(uTextAspect, canvasAspect / TEX_ASPECT, 1.0);
      } else {
        gl.uniform2f(uTextAspect, 1.0, TEX_ASPECT / canvasAspect);
      }
    };

    const draw = (now: number) => {
      if (!alive || !gl) return;
      const elapsed = (now - startTime) * 0.001;
      gl.uniform1f(uTime, elapsed);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();
    rafId = requestAnimationFrame(draw);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (gl) {
        gl.deleteTexture(texture);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vert);
        gl.deleteShader(frag);
      }
    };
  }, [visible, webglFailed, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="liquid-chrome-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Mariyam Babbar portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.16 : 0.58,
              ease: [0.22, 1, 0.36, 1]
            }
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden select-none"
        >
          {/* Pure black composition centered tightly around 3D liquid-chrome typography */}
          <div className="relative flex w-full max-w-[1160px] flex-col items-center justify-center px-5 sm:px-10">
            {!webglFailed ? (
              <div className="relative w-full aspect-[3/1] max-h-[42svh]">
                <canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  className="block h-full w-full"
                />
                <span className="sr-only">Loading</span>
              </div>
            ) : (
              /* Crisp zero-WebGL SVG liquid-chrome fallback */
              <div className="relative flex w-full items-center justify-center py-8 sm:py-12">
                <svg
                  viewBox="0 0 1000 220"
                  className="w-full max-w-[900px] h-auto"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="fallback-chrome" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="32%" stopColor="#d9dee9" />
                      <stop offset="48%" stopColor="#1b1e26" />
                      <stop offset="60%" stopColor="#eef2fa" />
                      <stop offset="86%" stopColor="#8f97a8" />
                      <stop offset="100%" stopColor="#262a34" />
                    </linearGradient>
                    <filter id="fallback-liquid" x="-5%" y="-20%" width="110%" height="140%">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.012 0.045"
                        numOctaves="2"
                        seed="7"
                        result="noise"
                      />
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="noise"
                        scale="12"
                        xChannelSelector="R"
                        yChannelSelector="G"
                      />
                    </filter>
                  </defs>
                  <text
                    x="500"
                    y="128"
                    textAnchor="middle"
                    fill="url(#fallback-chrome)"
                    filter="url(#fallback-liquid)"
                    fontSize="148"
                    fontWeight="800"
                    letterSpacing="0.08em"
                    fontFamily="'Plus Jakarta Sans', Arial, sans-serif"
                  >
                    LOADING
                  </text>
                </svg>
                <span className="sr-only">Loading</span>
              </div>
            )}

            {/* Minimal Portfolio Identity + Thin Silver Loading Indicator */}
            <div className="mt-4 sm:mt-6 flex flex-col items-center gap-3.5">
              <p className="font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.4em] text-[#a6aebc]">
                MARIYAM BABBAR
              </p>

              <div
                aria-hidden="true"
                className="relative h-px w-36 sm:w-44 overflow-hidden bg-white/[0.14]"
              >
                <motion.div
                  initial={{ scaleX: 0.16 }}
                  animate={{ scaleX: Math.min(Math.max(progress, 0.16), 1) }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 origin-left bg-[linear-gradient(90deg,rgba(162,169,184,0.45)_0%,#dfe4ef_65%,#ffffff_100%)]"
                />
                {!prefersReducedMotion && (
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '220%' }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.55,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.85)_50%,transparent_100%)]"
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
