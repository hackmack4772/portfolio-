import { useEffect, useRef, useState } from "react";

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
  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id));
    let frame = 0;
    let current = 0;
    const update = () => {
      frame = 0;
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      const line = Math.max(148, window.innerHeight * 0.31);
      const index = bottom ? sections.length - 1 :
        Math.max(0, sections.findLastIndex(section => section && section.getBoundingClientRect().top <= line));
      if (index !== current) {
        current = index;
        setActive(index);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
    observer?.observe(strip.current.parentElement);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <nav className="p-chapters" aria-label="On this page" ref={strip}>
      <div className="p-container p-chapter-inner">
        <div className="p-chapter-links" style={{ "--chapter": active }}>
          {chapters.map(([id, label], i) => (
            <a key={id} href={`#${id}`} aria-current={active === i ? "location" : undefined}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
