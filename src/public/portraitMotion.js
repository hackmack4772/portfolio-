import { createRelief } from "./portraitRelief";

export function mountPortraitMotion(lens) {
  if (navigator.connection?.saveData) return;
  const photo = lens.querySelector("img");
  const dial = lens.querySelector(".p-dial");
  const hero = lens.closest(".p-hero");
  let relief, range, goal, progress;
  let targetX = 0, targetY = 0, x = 0, y = 0;
  let frame = 0, previousTime = 0;

  const position = () => Math.max(0, Math.min(1, window.scrollY / range));
  function render() {
    const turn = progress === 1 ? 0 : Math.PI * progress;
    // Only show views a few degrees from the source. The dial carries the full spin.
    const yaw = .145 * Math.sin(turn * 2) + .065 * x;
    const pitch = .045 * Math.sin(turn) - .045 * y;
    if (relief === undefined && (yaw || pitch) && photo.naturalWidth) {
      relief = createRelief(photo);
    }
    relief?.draw(yaw, pitch);
    dial.style.transform = `rotate(${-progress * 360}deg)`;
    lens.style.scale = String(1 - progress * 0.46);
  }

  // Ease wheel steps and cap the turn rate on large scroll jumps. No idle loop.
  function tick(time) {
    frame = 0;
    const dt = previousTime ? Math.min(48, time - previousTime) : 16;
    previousTime = time;
    const ease = (from, to) => {
      const step = (to - from) * (1 - Math.exp(-dt / 65));
      return Math.abs(to - from) < .0005 ? to : from + Math.max(-dt / 430, Math.min(dt / 430, step));
    };
    progress = ease(progress, goal);
    x = ease(x, targetX);
    y = ease(y, targetY);
    if (progress === goal && x === targetX && y === targetY) previousTime = 0;
    else frame = requestAnimationFrame(tick);
    render();
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = previousTime = 0;
    range = Math.max(1, Math.round(lens.offsetWidth * 0.49));
    progress = goal = position();
    x = targetX;
    y = targetY;
    render();
  }
  function scroll() {
    const next = position();
    if (next === goal) return;
    goal = next;
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function point(event) {
    [targetX, targetY] = event.detail || [0, 0];
    if (!frame) frame = requestAnimationFrame(tick);
  }

  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(sync) : null;
  sync();
  resize?.observe(lens);
  if (!resize) window.addEventListener("resize", sync);
  photo.addEventListener("load", sync);
  window.addEventListener("scroll", scroll, { passive: true });
  hero.addEventListener("portfolio:point", point);

  return () => {
    photo.removeEventListener("load", sync);
    hero.removeEventListener("portfolio:point", point);
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", sync);
    resize?.disconnect();
    cancelAnimationFrame(frame);
    relief?.dispose();
    dial.style.removeProperty("transform");
    lens.style.removeProperty("scale");
  };
}
