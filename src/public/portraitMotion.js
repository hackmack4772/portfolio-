// The sheet contains 16 camera views in clockwise order, four per row.
// Keep the server-rendered front portrait visible until the sheet decodes.
export function mountPortraitMotion(lens) {
  if (navigator.connection?.saveData) return;
  const canvas = lens.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  const dial = lens.querySelector(".p-dial");
  const sheet = new Image();
  const size = canvas.width;
  let loaded = false;
  let disposed = false;
  let lastView = -1;
  let range, goal, progress;
  let frame = 0;
  let previousTime = 0;

  const position = () => Math.max(0, Math.min(1, window.scrollY / range));
  function render() {
    if (!loaded) return;
    const view = Math.round(progress * 16) % 16;
    if (view !== lastView) {
      const x = (view % 4) * size;
      const y = Math.floor(view / 4) * size;
      context.drawImage(sheet, x, y, size, size, 0, 0, size, size);
      lastView = view;
    }
    dial.style.transform = `rotate(${-progress * 125}deg)`;
    lens.style.scale = String(1 - progress * 0.46);
  }

  // Ease wheel steps and cap the turn rate on large scroll jumps. No idle loop.
  function tick(time) {
    frame = 0;
    const dt = previousTime ? Math.min(48, time - previousTime) : 16;
    previousTime = time;
    const step = (goal - progress) * (1 - Math.exp(-dt / 58));
    progress += Math.max(-dt / 430, Math.min(dt / 430, step));
    if (Math.abs(goal - progress) < 0.0005) {
      progress = goal;
      previousTime = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
    render();
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = previousTime = 0;
    range = Math.max(1, Math.round(lens.offsetWidth * 0.49));
    progress = goal = position();
    render();
  }
  function scroll() {
    const next = position();
    if (next === goal) return;
    goal = next;
    if (!frame) frame = requestAnimationFrame(tick);
  }

  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(sync) : null;
  sheet.fetchPriority = "low";
  sheet.src = "/cyber/aamir-360.webp";
  sheet.decode().then(() => {
    if (disposed || sheet.naturalWidth !== 4 * size || sheet.naturalHeight !== 4 * size) return;
    loaded = true;
    sync();
    resize?.observe(lens);
    if (!resize) window.addEventListener("resize", sync);
    window.addEventListener("scroll", scroll, { passive: true });
  }).catch(() => { /* The static image is the offline fallback. */ });

  return () => {
    disposed = true;
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", sync);
    resize?.disconnect();
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, size, size);
    dial.style.removeProperty("transform");
    lens.style.removeProperty("scale");
  };
}
