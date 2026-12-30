import { useEffect, useRef } from "react";

const CAPABLE = "(min-width: 1000px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";

// The CSS orbital artwork is the zero-JS fallback. Three is not part of the page's initial bundle.
export function HeroOrbit() {
  const slot = useRef(null);
  useEffect(() => {
    const host = slot.current;
    const hero = host?.closest(".p-hero");
    if (!host || !hero) return;
    const media = matchMedia(CAPABLE);
    const connection = navigator.connection;
    let stop = () => {};
    let generation = 0;
    function configure() {
      generation++;
      stop();
      host.dataset.orbit = "fallback";
      if (!media.matches || connection?.saveData) return;
      let scene;
      let loading = false;
      let idle = null;
      let point = null;
      const token = generation;
      const load = async () => {
        idle = null;
        let context;
        try {
          // Probe once before requesting the optional module; machines without hardware WebGL keep CSS.
          const canvas = document.createElement("canvas");
          context = canvas.getContext("webgl2", { alpha: true, antialias: true, failIfMajorPerformanceCaveat: true, powerPreference: "low-power" });
          if (!context) return;
          const { mountOrbit } = await import("./orbitScene");
          if (token !== generation || !host.isConnected) {
            context.getExtension("WEBGL_lose_context")?.loseContext();
            return;
          }
          scene = mountOrbit(host, canvas, context);
          if (scene && point) scene.point(...point);
        } catch {
          // Context creation/import failures must never break the portfolio.
          context?.getExtension("WEBGL_lose_context")?.loseContext();
          if (token === generation) host.dataset.orbit = "fallback";
        }
      };
      function move(e) {
        if (e.pointerType !== "mouse") return;
        const rect = hero.getBoundingClientRect();
        point = [Math.min(1, Math.max(-1, (e.clientX - rect.left) / rect.width * 2 - 1)), Math.min(1, Math.max(-1, (e.clientY - rect.top) / rect.height * 2 - 1))];
        if (scene) scene.point(...point);
        else if (!loading) {
          loading = true;
          // Load on real interaction and idle time, not on initial paint or when scrolling past.
          idle = "requestIdleCallback" in window ? requestIdleCallback(load, { timeout: 1200 }) : setTimeout(load, 150);
        }
      }
      function leave() {
        point = null;
        scene?.point(0, 0);
      }
      hero.addEventListener("pointermove", move, { passive: true });
      hero.addEventListener("pointerleave", leave, { passive: true });
      stop = () => {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", leave);
        if (idle !== null) {
          if ("cancelIdleCallback" in window) cancelIdleCallback(idle);
          else clearTimeout(idle);
        }
        scene?.dispose();
      };
    }
    configure();
    media.addEventListener("change", configure);
    connection?.addEventListener?.("change", configure);
    return () => {
      generation++;
      stop();
      media.removeEventListener("change", configure);
      connection?.removeEventListener?.("change", configure);
    };
  }, []);
  return (
    <div ref={slot} className="p-orbit-slot" data-orbit="fallback" aria-hidden="true">
      <div className="p-orbit-fallback">
        <i/><i/><i/><b/>
      </div>
    </div>
  );
}
