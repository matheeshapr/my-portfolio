import * as THREE from 'three';

/** Glossy 3D shapes that float around the "About me" section. */
export function initShapes(canvas: HTMLCanvasElement): () => void {
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return () => {}; }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.z = 10;
  const sun = new THREE.DirectionalLight('#ffffff', 3);
  sun.position.set(3, 4, 5);
  scene.add(sun, new THREE.HemisphereLight('#ffd0b8', '#2a0a20', 2));
  const items = ([
    [new THREE.TorusKnotGeometry(0.55, 0.22, 100, 16), '#ff4a1f', -1, 0.6],
    [new THREE.IcosahedronGeometry(0.8), '#8a5cff', 1, 0.7],
    [new THREE.TorusGeometry(0.65, 0.3, 24, 60), '#ff4f9a', -1, -0.6],
    [new THREE.CapsuleGeometry(0.4, 0.8, 8, 24), '#ffb000', 1, -0.55]
  ] as const).map(([geo, color, side, y]) => {
    const mesh = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color, roughness: 0.2, metalness: 0.25, clearcoat: 1 }));
    scene.add(mesh);
    return { mesh, side, y };
  });
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const halfH = Math.tan(Math.PI / 8) * 10, halfW = halfH * camera.aspect;
    items.forEach(i => { i.mesh.position.set(i.side * (halfW - 1), i.y * halfH, 0); i.mesh.scale.setScalar(Math.min(1, camera.aspect)); });
    renderer.render(scene, camera);
  };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0, visible = false;
  const tick = (ms: number) => {
    items.forEach((i, n) => {
      i.mesh.rotation.set(ms / 2600 + n, ms / 1900, 0);
      i.mesh.position.z = Math.sin(ms / 900 + n * 2) * 0.5;
    });
    renderer.render(scene, camera);
    frame = visible && !still ? requestAnimationFrame(tick) : 0;
  };
  // draw only while the section is on screen
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(tick);
  });
  seen.observe(canvas);
  addEventListener('resize', resize);
  resize();
  return () => { seen.disconnect(); removeEventListener('resize', resize); cancelAnimationFrame(frame); renderer.dispose(); };
}
