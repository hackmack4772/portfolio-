import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const chapters = [
  ["work", "Work"],
  ["lab", "Lab"],
  ["journey", "Story"],
  ["experience", "Experience"],
  ["stack", "Skills"],
  ["about", "Contact"],
];

// Native section links still work when hydration, motion or WebGL is unavailable.
export function Chapters() {
  const [active, setActive] = useState(0);
  const strip = useRef(null);
  const { hash } = useLocation();
  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id));
    let frame = 0;
    let current = -1;
    let positions;
    let documentHeight = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // Section coordinates stay fixed in document space between layout changes.
      if (!positions || !observer) {
        positions = sections.map(section => section ? section.getBoundingClientRect().top + y : Infinity);
        documentHeight = document.documentElement.scrollHeight;
      }
      const bottom = y + window.innerHeight >= documentHeight - 3;
      const line = Math.max(148, window.innerHeight * 0.31);
      const index = bottom ? sections.length - 1 :
        Math.max(0, positions.findLastIndex(top => top <= y + line));
      if (index !== current) {
        current = index;
        setActive(index);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const invalidate = () => {
      positions = null;
      schedule();
    };
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(invalidate) : null;
    // Include the hero and lazy sections even if their height changes cancel out.
    if (observer) {
      for (const child of strip.current.parentElement.children) observer.observe(child);
    }
    observer?.observe(strip.current.parentElement);
    observer?.observe(document.documentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [hash]);
  return (
    <nav className="p-chapters" aria-label="On this page" ref={strip}>
      <div className="p-container p-chapter-inner">
        <div className="p-chapter-links" style={{ "--chapter": active }}>
          {chapters.map(([id, label], i) => (
            <Link key={id} to={`#${id}`} aria-current={active === i ? "location" : undefined}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
