import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { Moon, Sun, Menu, X, Terminal as TerminalIcon, Home, FolderKanban, UserRound, FileText, GraduationCap, Mail, ChevronRight } from "lucide-react";
import { useDarkMode } from "../Context/DarkModeContext";
import { SocialLinks } from "./shared";
import { useCurrentYear } from "./usePortfolioDate";
import { usePortfolioMotion, useRouteEntryMotion } from "./usePortfolioMotion";
import { getPageSEO } from "../data/metadata";
const PortfolioTerminal = lazy(() => import("./Terminal"));
const useClientLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const links = [
  ["/", "Home", Home],
  ["/projects", "Projects", FolderKanban],
  ["/about", "About", UserRound],
  ["/resume", "Resume", FileText],
  ["/education", "Education", GraduationCap],
  ["/contact", "Contact", Mail],
];
export function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getPageSEO(pathname);
    document.title = seo.title;
    document.head.querySelector('link[rel="canonical"]')?.setAttribute("href", seo.canonical);
    for (const [key, value] of Object.entries(seo.tags)) {
      const attribute = key.startsWith("og:") ? "property" : "name";
      document.head.querySelector(`meta[${attribute}="${key}"]`)?.setAttribute("content", value);
    }
    const structured = document.getElementById("route-structured-data");
    if (structured) structured.textContent = JSON.stringify(seo.schema);
  }, [pathname]);
  return null;
}
function Navigation() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [open, setOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const dialog = useRef(null);
  const location = useLocation();
  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
    } else if (dialog.current?.open) dialog.current.close();
  }, [open]);
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  const nav = (mobile = false) =>
    links.map(([path, label, Icon]) => (
      <NavLink
        key={path}
        to={path}
        end={path === "/"}
        onClick={() => {
          // Release native modal focus before the next route focuses its main content.
          if (dialog.current?.open) dialog.current.close();
          setOpen(false);
        }}
      >
        {mobile ? <><Icon size={20} aria-hidden="true"/><span>{label}</span><ChevronRight size={16} aria-hidden="true"/></> : label}
      </NavLink>
    ));
  return (
    <header className="p-header">
      <div className="p-container p-nav">
        <Link to="/" className="p-brand" aria-label="Hackmack home">
          <span className="p-brand-mark" aria-hidden="true">[ &gt;_</span>
          <span>HACK<span className="p-brand-secondary">MACK</span></span>
          <span className="p-brand-mark" aria-hidden="true">]</span>
        </Link>
        <nav className="p-desktop-nav" aria-label="Primary">
          {nav()}
        </nav>
        <div className="p-nav-actions">
          <button type="button" className="p-icon p-terminal-trigger" aria-label="Open portfolio terminal" onClick={() => setTerminalOpen(true)}>
            <TerminalIcon size={20}/><span>Terminal</span>
          </button>
          <button
            type="button"
            className="p-icon"
            onClick={toggleDarkMode}
            aria-label={
              isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            className="p-icon p-menu"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      {terminalOpen && <Suspense fallback={<p className="p-loading-terminal" role="status">Loading terminal…</p>}><PortfolioTerminal onClose={() => setTerminalOpen(false)}/></Suspense>}
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label="Navigation menu"
        onCancel={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) setOpen(false);
        }}
        className="p-mobile-dialog"
      >
        <div>
          <div className="p-mobile-dialog-head">
            <strong>Navigation</strong>
            <button
              type="button"
              className="p-icon"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X />
            </button>
          </div>
          <nav aria-label="Mobile primary">{nav(true)}</nav>
        </div>
      </dialog>
    </header>
  );
}
export function PublicLayout() {
  const year = useCurrentYear();
  const location = useLocation();
  const navigation = useNavigationType();
  const main = useRef(null);
  const previous = useRef(null);
  useClientLayoutEffect(() => {
    const before = previous.current;
    previous.current = location;
    // Server-rendered HTML cannot know a URL fragment. Set its layout hint
    // after hydration, before scrolling, so deep links use actual section sizes.
    const section = location.pathname === "/" && /^#(?:work|lab|journey|experience|stack|about)$/.test(location.hash)
      ? location.hash.slice(1) : null;
    if (section) main.current?.setAttribute("data-section-anchor", section);
    else main.current?.removeAttribute("data-section-anchor");
    if (before === location) return;
    const routeChanged = before && before.pathname !== location.pathname;
    // Filter changes don't move the viewport. Smooth only explicit same-page links,
    // not route resets, history restoration or the native keyboard skip link.
    if (before && !routeChanged && (!location.hash || location.hash === "#main-content")) return;
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor) {
      const smooth = before && !routeChanged && navigation !== "POP" &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      anchor.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
    } else if (!before || routeChanged) window.scrollTo({top:0,left:0,behavior:"instant"});
    if (routeChanged) main.current?.focus({ preventScroll: true });
  }, [location, navigation]);
  useRouteEntryMotion(main, location.pathname);
  usePortfolioMotion(main, location.pathname);
  return (
    <div className="portfolio-public">
      <a className="p-skip" href="#main-content">
        Skip to content
      </a>
      <Navigation />
      <main ref={main} tabIndex={-1} id="main-content">
        <Outlet />
      </main>
      <footer className="p-footer">
        <div className="p-container p-footer-inner">
          <div>
            <Link className="p-brand" to="/">
              hackmack<span className="p-accent">.</span>
            </Link>
            <p>© {year} Aamir Saleem Lone</p>
          </div>
          <SocialLinks extended />
        </div>
      </footer>
    </div>
  );
}
