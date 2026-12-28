import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const detectSoftwareGl = (): boolean => {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
};

export function AboutCornerSculptures3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return undefined;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

    const canvas = renderer.domElement;
    canvas.className = 'block w-full h-full';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.set(0, 0, 12);
    camera.lookAt(0, 0, 0);

    // Studio Obsidian & Metallic Silver 3-Point Lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 6, 8);
    const rimCool = new THREE.DirectionalLight(0x9fb8d8, 1.3);
    rimCool.position.set(-7, 2, -4);
    const rimSage = new THREE.DirectionalLight(0x7ec4b2, 1.0);
    rimSage.position.set(6, -5, -3);
    const hemiLight = new THREE.HemisphereLight(0xe4e8f0, 0x090a0e, 0.55);
    scene.add(keyLight, rimCool, rimSage, hemiLight);

    // Obsidian Digital PBR Materials (dark obsidian glass + brushed metallic silver + subtle iridescent chrome rim)
    const obsidianChromeMat = new THREE.MeshPhysicalMaterial({
      color: 0x101218,
      metalness: 0.85,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.48,
      iridescenceIOR: 1.35,
      iridescenceThicknessRange: [180, 420]
    });

    const obsidianGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0d12,
      metalness: 0.25,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      iridescence: 0.38,
      iridescenceIOR: 1.4,
      iridescenceThicknessRange: [150, 360]
    });

    const silverEdgeMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6dbe4,
      metalness: 0.95,
      roughness: 0.18,
      clearcoat: 0.5,
      anisotropy: 0.75
    });

    const geometriesToDispose: THREE.BufferGeometry[] = [];

    // 1. TOP-LEFT: Beveled Crescent Arc (3-part composite)
    const crescentGroup = new THREE.Group();
    const crescentShape = new THREE.Shape();
    crescentShape.absarc(0, 0, 0.78, Math.PI * 0.28, Math.PI * 1.48, false);
    crescentShape.absarc(0.32, 0.16, 0.56, Math.PI * 1.38, Math.PI * 0.35, true);
    crescentShape.closePath();

    const crescentGeo = new THREE.ExtrudeGeometry(crescentShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.07,
      bevelSegments: 6,
      curveSegments: 36
    });
    crescentGeo.center();
    geometriesToDispose.push(crescentGeo);
    const crescentMesh = new THREE.Mesh(crescentGeo, obsidianGlassMat);

    const crescentTrimGeo = new THREE.TorusGeometry(0.74, 0.016, 12, 48, Math.PI * 1.05);
    geometriesToDispose.push(crescentTrimGeo);
    const crescentTrim = new THREE.Mesh(crescentTrimGeo, silverEdgeMat);
    crescentTrim.rotation.z = Math.PI * 0.32;
    crescentTrim.position.set(-0.04, 0, 0.16);

    const crescentOrbGeo = new THREE.OctahedronGeometry(0.11, 0);
    geometriesToDispose.push(crescentOrbGeo);
    const crescentOrb = new THREE.Mesh(crescentOrbGeo, silverEdgeMat);
    crescentOrb.position.set(0.35, 0.22, 0.05);

    crescentGroup.add(crescentMesh, crescentTrim, crescentOrb);
    crescentGroup.rotation.set(0.35, 0.45, -0.35);
    scene.add(crescentGroup);

    // 2. TOP-RIGHT: Architectural Studded Obsidian Cube (6-part composite)
    const cubeGroup = new THREE.Group();
    const blockShape = new THREE.Shape();
    const bw = 0.56;
    const br = 0.09;
    blockShape.moveTo(-bw + br, -bw);
    blockShape.lineTo(bw - br, -bw);
    blockShape.quadraticCurveTo(bw, -bw, bw, -bw + br);
    blockShape.lineTo(bw, bw - br);
    blockShape.quadraticCurveTo(bw, bw, bw - br, bw);
    blockShape.lineTo(-bw + br, bw);
    blockShape.quadraticCurveTo(-bw, bw, -bw, bw - br);
    blockShape.lineTo(-bw, -bw + br);
    blockShape.quadraticCurveTo(-bw, -bw, -bw + br, -bw);

    const blockGeo = new THREE.ExtrudeGeometry(blockShape, {
      depth: 0.68,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 5
    });
    blockGeo.center();
    blockGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(blockGeo);
    const blockMesh = new THREE.Mesh(blockGeo, obsidianGlassMat);

    const studGeo = new THREE.CylinderGeometry(0.15, 0.16, 0.14, 24);
    geometriesToDispose.push(studGeo);
    const studOffsets: [number, number][] = [
      [-0.25, -0.25],
      [0.25, -0.25],
      [-0.25, 0.25],
      [0.25, 0.25]
    ];
    cubeGroup.add(blockMesh);
    studOffsets.forEach(([sx, sz]) => {
      const stud = new THREE.Mesh(studGeo, obsidianChromeMat);
      stud.position.set(sx, 0.45, sz);
      cubeGroup.add(stud);
    });

    const collarFrameGeo = new THREE.TorusGeometry(0.62, 0.012, 10, 4);
    geometriesToDispose.push(collarFrameGeo);
    const collarFrame = new THREE.Mesh(collarFrameGeo, silverEdgeMat);
    collarFrame.rotation.x = Math.PI / 2;
    collarFrame.rotation.z = Math.PI / 4;
    collarFrame.position.y = -0.36;
    cubeGroup.add(collarFrame);

    cubeGroup.rotation.set(0.45, -0.62, 0.18);
    scene.add(cubeGroup);

    // 3. BOTTOM-LEFT: Minimalist Silver & Obsidian Emblem Medallion (5-part composite)
    const medallionGroup = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(0.76, 0.055, 22, 64);
    geometriesToDispose.push(outerRingGeo);
    const outerRing = new THREE.Mesh(outerRingGeo, obsidianChromeMat);

    const rimWireGeo = new THREE.TorusGeometry(0.81, 0.012, 12, 64);
    geometriesToDispose.push(rimWireGeo);
    const rimWire = new THREE.Mesh(rimWireGeo, silverEdgeMat);

    const eyeGeo = new THREE.CapsuleGeometry(0.055, 0.14, 8, 16);
    geometriesToDispose.push(eyeGeo);
    const leftEye = new THREE.Mesh(eyeGeo, silverEdgeMat);
    leftEye.position.set(-0.22, 0.18, 0.06);
    const rightEye = new THREE.Mesh(eyeGeo, silverEdgeMat);
    rightEye.position.set(0.22, 0.18, 0.06);

    const smileGeo = new THREE.TorusGeometry(0.36, 0.042, 16, 42, Math.PI * 0.82);
    geometriesToDispose.push(smileGeo);
    const smile = new THREE.Mesh(smileGeo, silverEdgeMat);
    smile.rotation.z = Math.PI * 1.09;
    smile.position.set(0, -0.04, 0.05);

    medallionGroup.add(outerRing, rimWire, leftEye, rightEye, smile);
    medallionGroup.rotation.set(-0.18, 0.42, -0.2);
    scene.add(medallionGroup);

    // 4. BOTTOM-RIGHT: Beveled 3D Cursor Arrow Prism (3-part composite)
    const cursorGroup = new THREE.Group();
    const cursorShape = new THREE.Shape();
    cursorShape.moveTo(0, 0.82);
    cursorShape.lineTo(-0.56, -0.44);
    cursorShape.lineTo(-0.14, -0.26);
    cursorShape.lineTo(-0.02, -0.78);
    cursorShape.lineTo(0.22, -0.72);
    cursorShape.lineTo(0.1, -0.2);
    cursorShape.lineTo(0.56, -0.18);
    cursorShape.closePath();

    const cursorBodyGeo = new THREE.ExtrudeGeometry(cursorShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 5
    });
    cursorBodyGeo.center();
    geometriesToDispose.push(cursorBodyGeo);
    const cursorBody = new THREE.Mesh(cursorBodyGeo, obsidianChromeMat);

    const cursorInnerGeo = new THREE.ExtrudeGeometry(cursorShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3
    });
    cursorInnerGeo.center();
    cursorInnerGeo.scale(0.68, 0.68, 1);
    geometriesToDispose.push(cursorInnerGeo);
    const cursorInner = new THREE.Mesh(cursorInnerGeo, silverEdgeMat);
    cursorInner.position.z = 0.12;

    const cursorPinGeo = new THREE.OctahedronGeometry(0.08, 0);
    geometriesToDispose.push(cursorPinGeo);
    const cursorPin = new THREE.Mesh(cursorPinGeo, silverEdgeMat);
    cursorPin.position.set(0, 0.08, -0.16);

    cursorGroup.add(cursorBody, cursorInner, cursorPin);
    cursorGroup.rotation.set(0.28, -0.45, 0.38);
    scene.add(cursorGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const basePositions = {
      tl: new THREE.Vector3(-4.2, 2.1, 0),
      tr: new THREE.Vector3(4.2, 2.05, 0),
      bl: new THREE.Vector3(-4.0, -2.05, 0),
      br: new THREE.Vector3(4.1, -2.0, 0)
    };

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let visible = true;
    let alive = true;
    let raf = 0;
    let softwareTimer = 0;
    let last = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!alive) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          softwareTimer = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          softwareTimer = window.setTimeout(cb, 80);
        }
      };
      softwareTimer = window.setTimeout(poll, 5);
    };

    const layoutCorners = (w: number, h: number) => {
      const aspect = w / h;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const halfH = Math.tan(vFovRad / 2) * camera.position.z;
      const halfW = halfH * aspect;

      const isCompact = w < 640;
      const isTablet = w >= 640 && w < 1024;
      const scale = isCompact ? 0.42 : isTablet ? 0.72 : 0.94;
      [crescentGroup, cubeGroup, medallionGroup, cursorGroup].forEach(g => g.scale.setScalar(scale));

      const xInset = isCompact ? halfW * 0.78 : isTablet ? halfW * 0.78 : Math.min(halfW * 0.78, 5.1);
      const yTop = isCompact ? halfH * 0.85 : halfH * 0.64;
      const yBottom = isCompact ? halfH * 0.85 : halfH * 0.64;

      basePositions.tl.set(-xInset, yTop, 0);
      basePositions.tr.set(xInset, yTop - 0.1, 0);
      basePositions.bl.set(-xInset * 0.94, -yBottom, 0);
      basePositions.br.set(xInset * 0.95, -yBottom + 0.08, 0);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive || !visible || document.hidden) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!reducedMotion) {
        elapsed += dt;
        pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 4, dt);
        pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 4, dt);
      }

      const px = pointer.x * 0.22;
      const py = pointer.y * 0.16;

      crescentGroup.position.set(
        basePositions.tl.x + px * 0.8,
        basePositions.tl.y + Math.sin(elapsed * 0.75) * 0.12 + py * 0.8,
        0
      );
      crescentGroup.rotation.y = 0.45 + Math.sin(elapsed * 0.45) * 0.18 + px * 0.7;
      crescentGroup.rotation.x = 0.35 + Math.cos(elapsed * 0.4) * 0.12 - py * 0.7;

      cubeGroup.position.set(
        basePositions.tr.x + px * 1.1,
        basePositions.tr.y + Math.sin(elapsed * 0.65 + 1.4) * 0.14 + py * 1.0,
        0
      );
      cubeGroup.rotation.y = -0.62 + elapsed * 0.14 + px * 0.8;
      cubeGroup.rotation.x = 0.45 + Math.sin(elapsed * 0.5) * 0.1 - py * 0.6;

      medallionGroup.position.set(
        basePositions.bl.x + px * 0.9,
        basePositions.bl.y + Math.sin(elapsed * 0.7 + 2.8) * 0.12 + py * 0.9,
        0
      );
      medallionGroup.rotation.y = 0.42 + Math.sin(elapsed * 0.55 + 1.1) * 0.22 + px * 0.7;
      medallionGroup.rotation.x = -0.18 + Math.cos(elapsed * 0.45) * 0.1 - py * 0.6;

      cursorGroup.position.set(
        basePositions.br.x + px * 1.15,
        basePositions.br.y + Math.sin(elapsed * 0.8 + 4.1) * 0.13 + py * 1.1,
        0
      );
      cursorGroup.rotation.y = -0.45 + Math.sin(elapsed * 0.5 + 2.2) * 0.2 + px * 0.8;
      cursorGroup.rotation.x = 0.28 + Math.cos(elapsed * 0.45 + 0.8) * 0.12 - py * 0.6;

      renderer.render(scene, camera);

      if (visible && !reducedMotion) {
        if (isSoftwareGl) afterDraw(() => tick(performance.now()));
        else raf = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (raf || softwareTimer || !visible || !alive) return;
      last = performance.now();
      if (reducedMotion) {
        tick(last);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      layoutCorners(w, h);
      const maxDpr = w < 768 ? 1.5 : 2;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(w, h, false);
      tick(performance.now());
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      pointer.targetX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(-((e.clientY - rect.top) / rect.height) * 2 + 1, -1, 1);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    intersectionObserver.observe(container);

    const onVisibility = () => {
      if (!document.hidden && visible) start();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    resize();
    start();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(softwareTimer);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      geometriesToDispose.forEach(g => g.dispose());
      [obsidianChromeMat, obsidianGlassMat, silverEdgeMat].forEach(m => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
