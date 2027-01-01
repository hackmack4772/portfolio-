import { useEffect, useLayoutEffect, useRef } from "react";
import { mountPortraitMotion } from "./portraitMotion";

const REVEALS = ".p-hero-terminal-wrap, .p-section-heading, .p-project, .p-skill-grid > .p-card, .p-timeline-entry, .p-education-grid > .p-card, .p-sci-frame, .p-map, .p-callout, .p-about-grid, .p-lab, .p-study-page > section:last-child";
const INTERACTIVE = ".p-button, .p-project, .p-skill-grid > .p-card, .p-education-grid > .p-card, .p-proof > div, .p-sci-frame, .p-hero";
const clamp = (n) => Math.min(1, Math.max(-1, n));
const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Read the same motion scale as CSS once, not on every event or frame.
function timing(element, token, fallback) {
  const style = getComputedStyle(element);
  const value = style.getPropertyValue(token).trim();
  // Production CSS may normalize 240ms to .24s.
  const duration = parseFloat(value) * (value.endsWith("ms") ? 1 : value.endsWith("s") ? 1000 : 1);
  return {
    duration: Number.isFinite(duration) && duration > 0 ? duration : fallback,
    easing: style.getPropertyValue("--p-motion-ease").trim() || "cubic-bezier(.22,.78,.2,1)",
  };
}

// No animation on initial paint or hash/filter changes. Move only the heading,
// never the scrolling document, sticky header, controls or focus target.
export function useRouteEntryMotion(mainRef, route) {
  const previous = useRef(route);
  useClientLayoutEffect(() => {
    if (previous.current === route) return;
    previous.current = route;
    const main = mainRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = main?.querySelector(".p-hero-copy,.p-page-heading,.p-recruiter-header,.p-study-page > header") || main?.querySelector("h1");
    if (reduced.matches || !target?.animate || target.contains(document.activeElement)) return;
    const animation = target.animate([{ translate: "0 5px" }, { translate: "0 0" }], timing(main, "--p-motion-standard", 240));
    const cancel = () => animation.cancel();
    const preference = () => { if (reduced.matches) cancel(); };
    target.addEventListener("focusin", cancel);
    target.addEventListener("pointerdown", cancel, { passive: true });
    reduced.addEventListener("change", preference);
    return () => {
      cancel();
      target.removeEventListener("focusin", cancel);
      target.removeEventListener("pointerdown", cancel);
      reduced.removeEventListener("change", preference);
    };
  }, [mainRef, route]);
}

// Progressive enhancement: all content is visible without JS, WebGL or animation.
export function usePortfolioMotion(mainRef, route) {
  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let clean = () => {};
    function configure() {
      clean();
      if (reduced.matches) return;
      const lens = main.querySelector(".p-lens");
      const stopPortrait = lens && mountPortraitMotion(lens);
      const tracked = new WeakSet();
      const sampled = new WeakSet();
      const running = new Map();
      const revealTiming = timing(main, "--p-motion-reveal", 320);
      let observer;
      let mutation;
      let active = null;
      let frame = 0;
      let recheckPointer = false;
      let x = 0, y = 0;
      // Reveal only content initially below the fold; do not hide LCP or keyboard targets.
      if ("IntersectionObserver" in window && Element.prototype.animate) {
        observer = new IntersectionObserver((entries) => {
          // Use observer snapshots so single-column cards never wait for a previous row.
          const rows = new Map();
          for (const entry of entries) {
            const item = entry.target;
            const initialSample = !sampled.has(item);
            sampled.add(item);
            if (!entry.isIntersecting || entry.intersectionRatio < 0.1) continue;
            observer.unobserve(item);
            // First samples describe the already-visible content, without a forced layout read.
            if (initialSample) continue;
            item.dataset.revealed = "true";
            if (item.contains(document.activeElement)) continue;
            let delay = 0;
            if (pointer.matches && item.classList.contains("p-card")) {
              const row = Math.round(entry.boundingClientRect.top);
              const group = item.parentElement;
              const previous = rows.get(group);
              if (previous?.row === row) delay = Math.min(previous.delay + 32, 64);
              rows.set(group, { row, delay });
            }
            // Preserve hit targets and text contrast while the surrounding artwork enters.
            const interactive = item.querySelector("a,button,input,select,textarea,summary");
            const animation = item.animate(
              [{ opacity: interactive ? 0.97 : 0.94, translate: interactive ? "0 0" : "0 6px" },
               { opacity: 1, translate: "0 0" }],
              { ...revealTiming, delay, fill: "backwards" },
            );
            running.set(item, animation);
            animation.onfinish = animation.oncancel = () => running.delete(item);
          }
        }, { threshold: 0.12 });
        const track = (item) => {
          if (tracked.has(item)) return;
          tracked.add(item);
          observer.observe(item);
        };
        const scan = (node) => {
          if (node.matches?.(REVEALS)) track(node);
          for (const item of node.querySelectorAll?.(REVEALS) || []) track(item);
        };
        scan(main);
        // Filter results and CMS updates may mount new cards; only scan added subtrees.
        mutation = new MutationObserver((records) => {
          for (const record of records) for (const node of record.addedNodes) {
            if (node.nodeType === Node.ELEMENT_NODE) scan(node);
          }
        });
        mutation.observe(main, { childList: true, subtree: true });
      }
      const focus = (event) => {
        for (const [item, animation] of running) {
          if (item.contains(event.target)) animation.cancel();
        }
      };
      function reset() {
        if (!active) return;
        if (active.classList.contains("p-hero")) active.dispatchEvent(new CustomEvent("portfolio:point", { detail: null }));
        active.classList.remove("p-pointer-active");
        for (const prop of ["--p-mx", "--p-my", "--p-rx", "--p-ry", "--p-shift-x", "--p-shift-y"]) active.style.removeProperty(prop);
        active = null;
      }
      const paint = () => {
        frame = 0;
        const hitTest = recheckPointer || active?.classList.contains("p-button");
        recheckPointer = false;
        if (!active || !active.isConnected) { reset(); return; }
        if (hitTest && !active.contains(document.elementFromPoint(x, y))) {
          reset();
          return;
        }
        const rect = active.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dx = clamp(((x - rect.left) / rect.width) * 2 - 1);
        const dy = clamp(((y - rect.top) / rect.height) * 2 - 1);
        active.style.setProperty("--p-mx", `${(dx + 1) * 50}%`);
        active.style.setProperty("--p-my", `${(dy + 1) * 50}%`);
        active.style.setProperty("--p-rx", `${-dy * 1.5}deg`);
        active.style.setProperty("--p-ry", `${dx * 1.5}deg`);
        active.style.setProperty("--p-shift-x", `${dx * -5}px`);
        active.style.setProperty("--p-shift-y", `${dy * -3.5}px`);
        active.classList.add("p-pointer-active");
        if (active.classList.contains("p-hero")) {
          active.dispatchEvent(new CustomEvent("portfolio:point", { detail: [dx, dy] }));
        }
      };
      const move = (event) => {
        if (event.pointerType !== "mouse" || !pointer.matches) return;
        const next = event.target.closest?.(INTERACTIVE);
        if (active !== next) {
          reset();
          active = next || null;
        }
        if (!active) return;
        x = event.clientX;
        y = event.clientY;
        if (!frame) frame = requestAnimationFrame(paint);
      };
      const leave = () => {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        recheckPointer = false;
        reset();
      };
      const scroll = () => {
        // Firefox can deliver a delayed scroll event after the pointer lands.
        // Preserve the interaction if the same target is still beneath it;
        // otherwise clear the effect on the next coordinated animation frame.
        if (!active) return;
        recheckPointer = true;
        if (!frame) frame = requestAnimationFrame(paint);
      };
      const visibility = () => { if (document.hidden) leave(); };
      main.addEventListener("focusin", focus);
      main.addEventListener("pointerdown", focus, { passive: true });
      main.addEventListener("pointermove", move, { passive: true });
      main.addEventListener("pointerleave", leave, { passive: true });
      window.addEventListener("scroll", scroll, { passive: true });
      document.addEventListener("visibilitychange", visibility);
      clean = () => {
        stopPortrait?.();
        observer?.disconnect();
        mutation?.disconnect();
        for (const animation of running.values()) animation.cancel();
        main.removeEventListener("focusin", focus);
        main.removeEventListener("pointerdown", focus);
        main.removeEventListener("pointermove", move);
        main.removeEventListener("pointerleave", leave);
        window.removeEventListener("scroll", scroll);
        document.removeEventListener("visibilitychange", visibility);
        leave();
      };
    }
    configure();
    reduced.addEventListener("change", configure);
    pointer.addEventListener("change", configure);
    return () => {
      clean();
      reduced.removeEventListener("change", configure);
      pointer.removeEventListener("change", configure);
    };
  }, [mainRef, route]);
}
