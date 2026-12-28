import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ChromeRibbon3DProps {
  className?: string;
}

// Pre-allocated scratch vectors/quaternions kept outside the frame loop
const _p = new THREE.Vector3();
const _pPrev = new THREE.Vector3();
const _pNext = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _binormal = new THREE.Vector3();
const _rotAxis = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _worldUp = new THREE.Vector3(0, 1, 0);
const _side = new THREE.Vector3();
const _thick = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

/**
 * Evaluates a smooth closed sculptural trefoil-derived loop whose crossings
 * have generous Z clearance so a wide ribbon glides cleanly past itself.
 */
function sampleRibbonCenterline(t: number, out: THREE.Vector3): THREE.Vector3 {
  const x = (Math.sin(t) + 2.0 * Math.sin(2.0 * t)) * 0.56;
  const y = (Math.cos(t) - 2.0 * Math.cos(2.0 * t)) * 0.62;
  const z = -Math.sin(3.0 * t) * 0.78;
  return out.set(x, y, z);
}

/**
 * Builds a seamless, closed twisted chrome ribbon BufferGeometry with a
 * softly crowned, rounded-bevel cross-section for liquid metallic highlights.
 */
function createSculpturalRibbonGeometry(): THREE.BufferGeometry {
  const uSegments = 360;
  const vSegments = 32;
  const ribbonHalfWidth = 0.255;
  const maxHalfThick = 0.052;
  const edgeRadius = 0.022;

  // 1. Sample closed centerline & compute tangents
  const centers: THREE.Vector3[] = [];
  const tangents: THREE.Vector3[] = [];
  const eps = 1e-4;

  for (let i = 0; i < uSegments; i++) {
    const t = (i / uSegments) * Math.PI * 2;
    const c = sampleRibbonCenterline(t, new THREE.Vector3());
    centers.push(c);

    sampleRibbonCenterline(t - eps, _pPrev);
    sampleRibbonCenterline(t + eps, _pNext);
    tangents.push(_pNext.clone().sub(_pPrev).normalize());
  }

  // 2. Parallel-transport frame around the closed loop
  const normals: THREE.Vector3[] = new Array(uSegments);
  const initialNormal = new THREE.Vector3().crossVectors(tangents[0], _worldUp);
  if (initialNormal.lengthSq() < 1e-5) {
    initialNormal.set(1, 0, 0);
  }
  initialNormal.normalize();
  normals[0] = initialNormal;

  for (let i = 1; i < uSegments; i++) {
    const prevT = tangents[i - 1];
    const currT = tangents[i];
    _rotAxis.crossVectors(prevT, currT);
    const dot = THREE.MathUtils.clamp(prevT.dot(currT), -1, 1);
    const n = normals[i - 1].clone();
    if (_rotAxis.lengthSq() > 1e-10) {
      _rotAxis.normalize();
      _quat.setFromAxisAngle(_rotAxis, Math.acos(dot));
      n.applyQuaternion(_quat);
    }
    // Re-orthonormalize against current tangent
    n.addScaledVector(currT, -n.dot(currT)).normalize();
    normals[i] = n;
  }

  // Measure holonomy angle to close the loop seamlessly without a crease
  const lastT = tangents[uSegments - 1];
  const firstT = tangents[0];
  _rotAxis.crossVectors(lastT, firstT);
  const wrapDot = THREE.MathUtils.clamp(lastT.dot(firstT), -1, 1);
  const wrappedNormal = normals[uSegments - 1].clone();
  if (_rotAxis.lengthSq() > 1e-10) {
    _rotAxis.normalize();
    _quat.setFromAxisAngle(_rotAxis, Math.acos(wrapDot));
    wrappedNormal.applyQuaternion(_quat);
  }
  wrappedNormal.addScaledVector(firstT, -wrappedNormal.dot(firstT)).normalize();

  const b0 = new THREE.Vector3().crossVectors(firstT, normals[0]).normalize();
  const holonomy = Math.atan2(wrappedNormal.dot(b0), wrappedNormal.dot(normals[0]));
  // Add an intentional full helical twist (+2π) for graceful flowing folds
  const totalTwist = -holonomy + Math.PI * 2;

  // 3. Build rounded crowned stadium cross-section in local (x=width, y=thickness)
  const profileX: number[] = [];
  const profileY: number[] = [];

  for (let j = 0; j <= vSegments; j++) {
    const phi = (j / vSegments) * Math.PI * 2;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);

    // Superellipse + subtle convex crown yields smooth curved specular bands
    const signX = cosPhi >= 0 ? 1 : -1;
    const signY = sinPhi >= 0 ? 1 : -1;
    const sx = signX * Math.pow(Math.abs(cosPhi), 0.42);
    const sy = signY * Math.pow(Math.abs(sinPhi), 0.88);

    const xVal = sx * ribbonHalfWidth;
    const crown = 1.0 - 0.34 * sx * sx;
    const yVal = sy * (edgeRadius + (maxHalfThick - edgeRadius) * crown);

    profileX.push(xVal);
    profileY.push(yVal);
  }

  // 4. Sweep cross-section into indexed BufferGeometry
  const stride = vSegments + 1;
  const ringCount = uSegments + 1;
  const positions = new Float32Array(ringCount * stride * 3);
  const uvs = new Float32Array(ringCount * stride * 2);
  const indices: number[] = [];

  for (let i = 0; i <= uSegments; i++) {
    const uIdx = i % uSegments;
    const s = i / uSegments;
    const center = centers[uIdx];
    const tVec = tangents[uIdx];

    // Apply distributed twist angle so seam matches identically at i=0 and i=uSegments
    const twistAngle = s * totalTwist + Math.sin(s * Math.PI * 2 * 2) * 0.28;
    _normal.copy(normals[uIdx]);
    _binormal.crossVectors(tVec, _normal).normalize();

    const cosA = Math.cos(twistAngle);
    const sinA = Math.sin(twistAngle);
    _side.copy(_normal).multiplyScalar(cosA).addScaledVector(_binormal, sinA).normalize();
    _thick.crossVectors(tVec, _side).normalize();

    // Subtle organic ribbon-width breathing along the sculptural curves
    const widthScale = 1.0 + 0.16 * Math.sin(s * Math.PI * 2 * 3 + 0.4);

    for (let j = 0; j <= vSegments; j++) {
      const px = profileX[j] * widthScale;
      const py = profileY[j];
      _p.copy(center).addScaledVector(_side, px).addScaledVector(_thick, py);

      const vIndex = i * stride + j;
      positions[vIndex * 3] = _p.x;
      positions[vIndex * 3 + 1] = _p.y;
      positions[vIndex * 3 + 2] = _p.z;

      uvs[vIndex * 2] = s * 6;
      uvs[vIndex * 2 + 1] = j / vSegments;
    }
  }

  for (let i = 0; i < uSegments; i++) {
    for (let j = 0; j < vSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.center();
  return geometry;
}

/**
 * Generates a high-contrast photographic dark-studio environment map with
 * crisp elongated silver softboxes and dark negative-fill bands so chrome
 * renders with realistic dark-to-white sweeping reflections.
 */
function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c0e13);

  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];

  const addPanel = (
    w: number,
    h: number,
    colorHex: number,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const col = new THREE.Color(colorHex).multiplyScalar(intensity);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    envScene.add(mesh);
    disposableGeos.push(geo);
    disposableMats.push(mat);
  };

  // Large overhead cool-white key softbox
  addPanel(14, 4.2, 0xffffff, 4.2, [2, 9.5, 5]);
  // Secondary diagonal strip softbox (creates sweeping liquid highlights)
  addPanel(18, 1.8, 0xe8ecf5, 3.6, [-7.5, 5.2, 6.2]);
  // Crisp right-side vertical studio rim strip
  addPanel(2.4, 15, 0xf5f7fc, 3.8, [9.5, 1.2, 1.5]);
  // Back-left cool silver edge kicker
  addPanel(3.2, 14, 0xc7cfdf, 2.9, [-9.0, 0.5, -5.0]);
  // Soft lower bounce card so undersides stay dimensional silver instead of pure black
  addPanel(16, 6, 0x9aa3b5, 1.45, [0, -8.5, 4]);
  // Fine horizontal front horizon strip
  addPanel(18, 1.1, 0xffffff, 2.6, [0, 1.8, 10.5]);
  // Subtle dark graphite negative-fill walls for rich contrast bands
  addPanel(10, 10, 0x161920, 1.0, [-10.5, -1, 2]);
  addPanel(12, 6, 0x1f242e, 1.0, [4, -4, -9.5]);
  // Overhead deep back ring highlight
  addPanel(11, 2.4, 0xd8dfec, 2.5, [1.5, 6.5, -8.5]);

  const rt = pmrem.fromScene(envScene, 0.018);

  disposableGeos.forEach((g) => g.dispose());
  disposableMats.forEach((m) => m.dispose());
  pmrem.dispose();

  return rt.texture;
}

export function ChromeRibbon3D({ className = '' }: ChromeRibbon3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = buildStudioEnvironment(renderer);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 8.2);

    // Balanced studio lighting rig alongside the high-contrast reflection map
    const hemiLight = new THREE.HemisphereLight(0xdce2ee, 0x161920, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcdd5e5, 1.5);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const lowFill = new THREE.DirectionalLight(0x8e96a8, 0.6);
    lowFill.position.set(2, -5, 4);
    scene.add(lowFill);

    // Sculptural chrome ribbon hero group
    const sculptureGroup = new THREE.Group();
    const ribbonGeo = createSculpturalRibbonGeometry();

    // Compute bounding sphere to frame identically on desktop, tablet, and narrow mobile
    ribbonGeo.computeBoundingSphere();
    const boundingRadius = ribbonGeo.boundingSphere ? ribbonGeo.boundingSphere.radius : 2.15;

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6eaf2,
      metalness: 1.0,
      roughness: 0.065,
      clearcoat: 0.55,
      clearcoatRoughness: 0.045,
      reflectivity: 1.0,
      envMapIntensity: 1.25
    });

    const ribbonMesh = new THREE.Mesh(ribbonGeo, chromeMat);
    // Starting sculptural orientation matching an editorial floating loop
    sculptureGroup.rotation.set(0.32, -0.46, -0.18);
    sculptureGroup.add(ribbonMesh);
    scene.add(sculptureGroup);

    const updateSizeAndCamera = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      const maxDpr = width < 640 ? 1.5 : 2;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(width, height, false);

      const aspect = width / height;
      camera.aspect = aspect;

      // Fit the entire rotating bounding sphere comfortably with clean margin on all edges
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      const minFov = Math.min(vFov, hFov);
      const distance = (boundingRadius * 1.24) / Math.sin(minFov / 2);

      camera.position.set(0, 0, Math.max(distance, 5.2));
      camera.updateProjectionMatrix();
    };

    updateSizeAndCamera();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Cursor state for subtle interactive parallax
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType === 'touch') return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const baseRotX = 0.32;
    const baseRotY = -0.46;
    const baseRotZ = -0.18;

    const renderFrame = (dt: number) => {
      elapsed += dt;

      // Smooth damped cursor response
      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 3.0, dt);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 3.0, dt);

      // Slow continuous sculptural rotation + subtle organic sway
      const autoYaw = elapsed * 0.24;
      const swayX = Math.sin(elapsed * 0.36) * 0.14;
      const swayZ = Math.cos(elapsed * 0.28) * 0.08;

      sculptureGroup.rotation.y = baseRotY + autoYaw + pointerCurrent.x * 0.34;
      sculptureGroup.rotation.x = baseRotX + swayX + pointerCurrent.y * 0.24;
      sculptureGroup.rotation.z = baseRotZ + swayZ - pointerCurrent.x * 0.06;

      sculptureGroup.position.x = pointerCurrent.x * 0.12;
      sculptureGroup.position.y = Math.sin(elapsed * 0.55) * 0.06 - pointerCurrent.y * 0.09;

      renderer.render(scene, camera);
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed || document.hidden) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      renderFrame(dt);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
        return;
      }
      if (disposed || document.hidden) return;
      window.clearTimeout(frameId);
      cancelAnimationFrame(frameId);
      lastTime = performance.now();
      if (isSoftwareGl) {
        tick();
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(frameId);
        cancelAnimationFrame(frameId);
      } else {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed) return;
      updateSizeAndCamera();
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    // Draw initial frame immediately and begin motion if permitted
    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      disposed = true;
      window.clearTimeout(frameId);
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      ribbonGeo.dispose();
      chromeMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`select-none pointer-events-none ${className}`}
    />
  );
}
