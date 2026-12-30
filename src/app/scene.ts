import * as THREE from 'three';

/** Full-page 3D background: a galaxy of particles and a floating wireframe core. */
export function initScene(canvas: HTMLCanvasElement): () => void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return () => {}; // no WebGL: the CSS background is still there
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 9;

  // spiral galaxy
  const count = innerWidth < 768 ? 1800 : 4500;
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const inner = new THREE.Color('#ffb08a'), outer = new THREE.Color('#ff3a10'), c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const r = 1.5 + Math.random() ** 1.6 * 12;
    const a = (i % 4) * (Math.PI / 2) + r * 0.45 + (Math.random() - 0.5) * 0.7;
    pos.set([Math.cos(a) * r, (Math.random() - 0.5) * 2.4, Math.sin(a) * r], i * 3);
    c.lerpColors(inner, outer, r / 13).toArray(col, i * 3);
  }
  const stars = new THREE.BufferGeometry();
  stars.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  stars.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const galaxy = new THREE.Points(stars, new THREE.PointsMaterial({
    size: 0.038, vertexColors: true, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  galaxy.rotation.x = 0.35;
  scene.add(galaxy);

  // wireframe core with two orbiting rings
  const wire = (g: THREE.BufferGeometry, color: string, opacity: number) =>
    new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity }));
  const core = new THREE.Group();
  const shell = wire(new THREE.IcosahedronGeometry(2.3, 1), '#ff5a2a', 0.28);
  const ringA = wire(new THREE.TorusGeometry(3.1, 0.015, 6, 120), '#ff8a5c', 0.6);
  const ringB = wire(new THREE.TorusGeometry(3.6, 0.01, 6, 120), '#ffb08a', 0.35);
  ringA.rotation.x = 1.25;
  ringB.rotation.set(1.7, 0.5, 0);
  core.add(shell, ringA, ringB);
  scene.add(core);

  let mx = 0, my = 0, scroll = 0, frame = 0;
  const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  const resize = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    if (still) renderer.render(scene, camera);
  };
  const clock = new THREE.Clock();
  const tick = () => {
    const t = clock.getElapsedTime();
    scroll += (scrollY / innerHeight - scroll) * 0.06;
    galaxy.rotation.y = t * 0.035 + scroll * 0.35;
    shell.rotation.set(t * 0.12 + scroll, t * 0.18, 0);
    ringA.rotation.z = t * 0.25;
    ringB.rotation.z = -t * 0.18;
    // the core drifts from side to side as the page scrolls
    core.position.x = Math.sin(scroll * 1.3) * -4;
    core.scale.setScalar(1 - Math.min(scroll, 1) * 0.35);
    camera.position.x += (mx * 2.4 - camera.position.x) * 0.04;
    camera.position.y += (-my * 1.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };

  addEventListener('resize', resize);
  resize();
  if (!still) {
    addEventListener('pointermove', move);
    tick();
  }
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener('resize', resize);
    removeEventListener('pointermove', move);
    scene.traverse(o => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (m.material as THREE.Material | undefined)?.dispose();
    });
    renderer.dispose();
  };
}
