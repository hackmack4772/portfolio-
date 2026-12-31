// A single 4x4 sheet runs clockwise from the front through both profiles.
// Keep the higher-resolution front portrait for first paint and both endpoints.
export function mountPortraitMotion(lens) {
  if (navigator.connection?.saveData) return;
  const host = lens.querySelector(".p-portrait-turn");
  const dial = lens.querySelector(".p-dial");
  const sheet = new Image();
  sheet.className = "p-turn-sheet";
  sheet.alt = "";
  sheet.fetchPriority = "low";
  let range, goal, progress;
  let disposed = false;
  let view = 0;
  let frame = 0, previousTime = 0;

  const position = () => Math.max(0, Math.min(1, window.scrollY / range));
  function render() {
    const next = Math.round(progress * 16) % 16;
    if (next !== view) {
      view = next;
      if (view) {
        sheet.style.transform = `translate(${-(view % 4) * 25}%, ${-Math.floor(view / 4) * 25}%)`;
        host.dataset.view = String(view);
      } else {
        delete host.dataset.view;
      }
    }
    dial.style.transform = `rotate(${-progress * 360}deg)`;
    lens.style.scale = String(1 - progress * 0.46);
  }

  // Ease the dial continuously and cap travel so a wheel jump cannot skip views.
  function tick(time) {
    frame = 0;
    const dt = previousTime ? Math.min(40, time - previousTime) : 16;
    previousTime = time;
    const step = (goal - progress) * (1 - Math.exp(-dt / 65));
    progress += Math.max(-dt / 650, Math.min(dt / 650, step));
    if (Math.abs(goal - progress) < .0005) {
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
  sheet.src = "/cyber/aamir-turn.webp";
  sheet.decode().then(() => {
    if (disposed || sheet.naturalWidth !== sheet.naturalHeight || !sheet.naturalWidth) return;
    host.append(sheet);
    sync();
    resize?.observe(lens);
    if (!resize) window.addEventListener("resize", sync);
    window.addEventListener("scroll", scroll, { passive: true });
  }).catch(() => { /* The front portrait remains visible when the sheet is offline. */ });

  return () => {
    disposed = true;
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", sync);
    resize?.disconnect();
    cancelAnimationFrame(frame);
    sheet.remove();
    delete host.dataset.view;
    dial.style.removeProperty("transform");
    lens.style.removeProperty("scale");
  };
}
