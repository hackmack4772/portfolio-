// Preserve the pose sequence at 30+ Hz. With sparse callbacks, catch up to
// real scroll progress instead of replaying a backlog of missed frames.
export function advanceTurn(current, target, deltaMs, sinceScrollMs) {
  if (sinceScrollMs >= 800) return target;
  const limit = deltaMs / 650;
  const step = (target - current) * (1 - Math.exp(-deltaMs / 65));
  const next = current + Math.max(-limit, Math.min(limit, step));
  return Math.abs(target - next) < 0.0005 ? target : next;
}

// Only the approved 3x3 portrait is used. Mirror its seven intermediate
// frames on the far side of the turn to preserve the same face and haircut.
export function mountPortraitMotion(lens) {
  if (navigator.connection?.saveData) return;
  const host = lens.querySelector(".p-portrait-turn");
  const dial = lens.querySelector(".p-dial");
  const image = host.querySelector("img");
  let range, goal, progress;
  let view = 0;
  let frame = 0, previousTime = 0, lastScroll = 0;

  const position = () => Math.max(0, Math.min(1, window.scrollY / range));
  function render() {
    const next = Math.round(progress * 16) % 16;
    if (next !== view) {
      view = next;
      const cell = view <= 8 ? view : 16 - view;
      image.style.transform = `translate(${-(cell % 3) * 100 / 3}%, ${-Math.floor(cell / 3) * 100 / 3}%)`;
      host.classList.toggle("p-show-left", view > 8);
      if (view) host.dataset.view = String(view);
      else delete host.dataset.view;
    }
    dial.style.transform = `rotate(${-progress * 360}deg)`;
    lens.style.scale = String(1 - progress * 0.46);
  }

  function tick(time) {
    frame = 0;
    const dt = Math.max(0, time - previousTime);
    previousTime = Math.max(previousTime, time);
    progress = advanceTurn(progress, goal, dt, time - lastScroll);
    render();
    if (progress !== goal) frame = requestAnimationFrame(tick);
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
    lastScroll = performance.now();
    if (!frame) {
      previousTime = lastScroll;
      frame = requestAnimationFrame(tick);
    }
  }

  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(sync) : null;
  sync();
  resize?.observe(lens);
  if (!resize) window.addEventListener("resize", sync);
  window.addEventListener("scroll", scroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", sync);
    resize?.disconnect();
    cancelAnimationFrame(frame);
    delete host.dataset.view;
    image.style.removeProperty("transform");
    host.classList.remove("p-show-left");
    dial.style.removeProperty("transform");
    lens.style.removeProperty("scale");
  };
}
