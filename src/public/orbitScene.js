import {
  BufferGeometry, Color, Group, IcosahedronGeometry, LineBasicMaterial, LineLoop,
  Mesh, MeshBasicMaterial, PerspectiveCamera, Points, PointsMaterial, Scene,
  Vector3, WebGLRenderer,
} from "three";

// Small, genuine 3D orbital sculpture, not a full-screen particle engine.
// One renderer per hero; it only draws when the camera/scene is moving.
export function mountOrbit(host, canvas, context) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 30);
  camera.position.set(0, 0, 6.8);
  const group = new Group();
  scene.add(group);
  const geometry = [];
  const materials = [];
  const ownGeometry = (g) => (geometry.push(g), g);
  const ownMaterial = (m) => (materials.push(m), m);
  const ring = (radius, color, opacity, x, y, z) => {
    const points = Array.from({ length: 96 }, (_, i) => {
      const angle = i * Math.PI * 2 / 96;
      return new Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    });
    const line = new LineLoop(ownGeometry(new BufferGeometry().setFromPoints(points)), ownMaterial(new LineBasicMaterial({ color, transparent: true, opacity })));
    line.rotation.set(x, y, z);
    group.add(line);
    return line;
  };
  ring(1.72, 0x65e9ff, 0.76, 0.30, 0.45, -0.24);
  ring(1.59, 0xa7a0ff, 0.65, 1.11, 0.42, 0.10);
  ring(1.46, 0x6cece7, 0.63, 0.12, 1.15, 0.70);
  const outer = ring(1.93, 0x6cece7, 0.24, 0.03, 0.05, 0);
  const core = new Mesh(ownGeometry(new IcosahedronGeometry(0.72, 0)), ownMaterial(new MeshBasicMaterial({ color: 0x97f6ff, wireframe: true, transparent: true, opacity: 0.8 })));
  group.add(core);
  const dots = new Points(ownGeometry(new BufferGeometry().setFromPoints(Array.from({ length: 24 }, (_, i) => {
    const phi = Math.PI * 2 * i / 24;
    return new Vector3(1.93 * Math.cos(phi), 1.93 * Math.sin(phi), 0);
  }))), ownMaterial(new PointsMaterial({ color: new Color(0x91effa), size: 0.039, transparent: true, opacity: 0.7 })));
  outer.add(dots);
  const satellites = new Points(ownGeometry(new BufferGeometry().setFromPoints([
    new Vector3(1.55, 0.54, 0.47), new Vector3(-0.70, 1.15, 0.75), new Vector3(0.72, -1.23, 0.65),
  ])), ownMaterial(new PointsMaterial({ color: 0xc2b3ff, size: 0.09, transparent: true, opacity: 0.9 })));
  group.add(satellites);

  let targetX = 0.22, targetY = -0.24, frame = 0;
  let visible = true, disposed = false, lost = false;
  group.rotation.set(targetX, targetY, 0.05);
  let previousTime = 0;
  function draw(time) {
    frame = 0;
    if (disposed || lost || !visible || document.hidden) return;
    const delta = previousTime ? Math.min(time - previousTime, 40) : 16;
    previousTime = time;
    const ease = 1 - Math.exp(-delta / 120);
    group.rotation.x += (targetX - group.rotation.x) * ease;
    group.rotation.y += (targetY - group.rotation.y) * ease;
    core.rotation.y = group.rotation.y * 0.65;
    core.rotation.z = -group.rotation.x * 0.75;
    renderer.render(scene, camera);
    if (Math.abs(targetX - group.rotation.x) + Math.abs(targetY - group.rotation.y) > 0.002) frame = requestAnimationFrame(draw);
    else previousTime = 0;
  }
  function schedule() {
    if (!frame && !disposed && !lost && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function stop() { if (frame) cancelAnimationFrame(frame); frame = 0; previousTime = 0; }
  function resize() {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  }
  function onVisibility() { if (document.hidden) stop(); else schedule(); }
  function onLost(event) {
    event.preventDefault();
    lost = true;
    stop();
    host.dataset.orbit = "fallback";
  }
  function onRestore() {
    lost = false;
    host.dataset.orbit = "webgl";
    schedule();
  }
  canvas.className = "p-orbit-canvas";
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestore);
  host.append(canvas);
  host.dataset.orbit = "webgl";
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule(); else stop();
  });
  intersection.observe(host);
  document.addEventListener("visibilitychange", onVisibility);
  resize();
  return {
    point(x, y) {
      targetX = 0.22 + y * 0.64;
      targetY = -0.24 + x * 0.85;
      schedule();
    },
    dispose() {
      disposed = true;
      stop();
      sizes.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestore);
      for (const item of geometry) item.dispose();
      for (const item of materials) item.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      host.dataset.orbit = "fallback";
    },
  };
}
