import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface NotFoundSculpture3DProps {
  className?: string;
}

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
 * Generates a high-contrast dark studio reflection environment with soft
 * overhead silver strip lights so the floating chrome sculpture bends crisp,
 * realistic liquid-metal reflections against the obsidian backdrop.
 */
function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep graphite studio dome base
    const base = ctx.createLinearGradient(0, 0, 0, 256);
    base.addColorStop(0.0, '#191d26');
    base.addColorStop(0.35, '#0b0d12');
    base.addColorStop(0.58, '#050608');
    base.addColorStop(1.0, '#12151d');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 256);

    // Primary overhead silver softbox
    const topBox = ctx.createLinearGradient(0, 14, 0, 62);
    topBox.addColorStop(0, 'rgba(255,255,255,0)');
    topBox.addColorStop(0.45, 'rgba(246,248,255,0.95)');
    topBox.addColorStop(1, 'rgba(210,218,232,0)');
    ctx.fillStyle = topBox;
    ctx.fillRect(60, 14, 392, 48);

    // Left vertical cool-silver rim strip
    const leftStrip = ctx.createLinearGradient(34, 0, 94, 0);
    leftStrip.addColorStop(0, 'rgba(210,218,235,0)');
    leftStrip.addColorStop(0.5, 'rgba(226,232,245,0.88)');
    leftStrip.addColorStop(1, 'rgba(210,218,235,0)');
    ctx.fillStyle = leftStrip;
    ctx.fillRect(34, 38, 60, 175);

    // Right subtle sage-silver accent rim strip (ties into portfolio accent)
    const rightStrip = ctx.createLinearGradient(392, 0, 466, 0);
    rightStrip.addColorStop(0, 'rgba(126,196,178,0)');
    rightStrip.addColorStop(0.45, 'rgba(176,220,210,0.68)');
    rightStrip.addColorStop(0.7, 'rgba(235,240,250,0.75)');
    rightStrip.addColorStop(1, 'rgba(200,210,225,0)');
    ctx.fillStyle = rightStrip;
    ctx.fillRect(392, 48, 74, 156);

    // Crisp horizon specular band for liquid-chrome bands
    const horizon = ctx.createLinearGradient(0, 118, 0, 142);
    horizon.addColorStop(0, 'rgba(255,255,255,0)');
    horizon.addColorStop(0.5, 'rgba(238,242,250,0.7)');
    horizon.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = horizon;
    ctx.fillRect(0, 118, 512, 24);

    // Soft graphite lower bounce light
    const lower = ctx.createRadialGradient(256, 224, 10, 256, 224, 190);
    lower.addColorStop(0, 'rgba(162,172,190,0.45)');
    lower.addColorStop(1, 'rgba(162,172,190,0)');
    ctx.fillStyle = lower;
    ctx.fillRect(0, 160, 512, 96);
  }

  const equirect = new THREE.CanvasTexture(canvas);
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.colorSpace = THREE.SRGBColorSpace;
  const envTarget = pmrem.fromEquirectangular(equirect);
  equirect.dispose();
  pmrem.dispose();

  return envTarget.texture;
}

export function NotFoundSculpture3D({ className = '' }: NotFoundSculpture3DProps) {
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
    renderer.toneMappingExposure = 1.14;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTexture = buildStudioEnvironment(renderer);
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 7.6);

    // Balanced studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdce2ee, 0x101319, 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcdd5e5, 1.45);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const sageRim = new THREE.DirectionalLight(0x9ed8c8, 0.65);
    sageRim.position.set(4, -3.5, -4);
    scene.add(sageRim);

    // Floating futuristic chrome sculpture assembly
    const assembly = new THREE.Group();

    const knotGeo = new THREE.TorusKnotGeometry(1.08, 0.23, isSoftwareGl ? 128 : 220, isSoftwareGl ? 24 : 40, 2, 3);
    const ringGeo = new THREE.TorusGeometry(1.88, 0.017, 18, 160);
    const innerRingGeo = new THREE.TorusGeometry(1.52, 0.01, 14, 128);
    const coreGeo = new THREE.IcosahedronGeometry(0.42, 4);

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6eaf2,
      metalness: 1.0,
      roughness: 0.07,
      clearcoat: 0.6,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      envMapIntensity: 1.28
    });

    const brushedRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9ced8,
      metalness: 0.96,
      roughness: 0.2,
      clearcoat: 0.25,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.1
    });

    const darkCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x161922,
      metalness: 0.92,
      roughness: 0.28,
      clearcoat: 0.45,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.0
    });

    const knotMesh = new THREE.Mesh(knotGeo, chromeMat);
    knotMesh.rotation.set(0.32, 0.22, -0.18);

    const outerRing = new THREE.Mesh(ringGeo, brushedRingMat);
    outerRing.rotation.set(1.12, 0.36, -0.25);

    const innerRing = new THREE.Mesh(innerRingGeo, brushedRingMat);
    innerRing.rotation.set(-0.92, 0.64, 0.2);

    const coreMesh = new THREE.Mesh(coreGeo, darkCoreMat);

    assembly.add(knotMesh, outerRing, innerRing, coreMesh);
    scene.add(assembly);

    const boundingRadius = 2.02;

    const updateSizeAndCamera = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      const maxDpr = width < 640 ? 1.5 : 2;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(width, height, false);

      const aspect = width / height;
      camera.aspect = aspect;

      // Guarantee generous padding on every orientation so orbital rings never clip
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      const minFov = Math.min(vFov, hFov);
      const distance = (boundingRadius * 1.18) / Math.sin(minFov / 2);

      camera.position.set(0, 0, Math.max(distance, 5.4));
      camera.updateProjectionMatrix();
    };

    updateSizeAndCamera();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Subtle pointer parallax (desktop fine-pointer only)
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

    const renderFrame = (dt: number) => {
      elapsed += dt;

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 2.8, dt);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 2.8, dt);

      assembly.position.y = Math.sin(elapsed * 0.65) * 0.1;
      assembly.rotation.y = elapsed * 0.18 + pointerCurrent.x * 0.28;
      assembly.rotation.x = Math.sin(elapsed * 0.34) * 0.08 + pointerCurrent.y * 0.18;

      outerRing.rotation.z = -0.25 - elapsed * 0.12;
      innerRing.rotation.z = 0.2 + elapsed * 0.16;

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed || document.hidden) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      renderFrame(dt);

      if (isSoftwareGl) {
        frameId = window.setTimeout(tick, 90);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (disposed || prefersReducedMotion || document.hidden) return;
      window.clearTimeout(frameId);
      cancelAnimationFrame(frameId);
      lastTime = performance.now();
      if (isSoftwareGl) {
        frameId = window.setTimeout(tick, 40);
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

    // Draw initial frame immediately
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

      knotGeo.dispose();
      ringGeo.dispose();
      innerRingGeo.dispose();
      coreGeo.dispose();
      chromeMat.dispose();
      brushedRingMat.dispose();
      darkCoreMat.dispose();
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
