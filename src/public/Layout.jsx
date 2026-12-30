import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Moon, Sun, Menu, X, Terminal as TerminalIcon } from "lucide-react";
import { useDarkMode } from "../Context/DarkModeContext";
import { SocialLinks } from "./shared";
import { useCurrentYear } from "./usePortfolioDate";
import { usePortfolioMotion } from "./usePortfolioMotion";
import { META, SITE } from "../data/metadata";
const PortfolioTerminal = lazy(() => import("./Terminal"));
const links = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/about", "About"],
  ["/resume", "Resume"],
  ["/education", "Education"],
  ["/contact", "Contact"],
];
export function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const normalized = pathname.replace(/\/+$/, "") || "/";
    const canonical = META[normalized]
      ? normalized
      : normalized === "/home"
        ? "/"
        : null;
    const m = META[canonical] || {
      title: pathname.startsWith("/admin")
        ? "Portfolio Admin"
        : "Page not found | Aamir Saleem Lone",
      description: "Portfolio of Aamir Saleem Lone.",
    };
    document.title = m.title;
    const set = (selector, key, val) =>
      document.head.querySelector(selector)?.setAttribute(key, val);
    set('meta[name="description"]', "content", m.description);
    set('meta[property="og:title"]', "content", m.title);
    set('meta[property="og:description"]', "content", m.description);
    set('meta[property="og:url"]', "content", SITE + (canonical || "/"));
    set('meta[name="twitter:title"]', "content", m.title);
    set('meta[name="twitter:description"]', "content", m.description);
    set('link[rel="canonical"]', "href", SITE + (canonical || "/"));
    set(
      'meta[name="robots"]',
      "content",
      canonical ? "index, follow" : "noindex, follow",
    );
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
  const nav = () =>
    links.map(([path, label]) => (
      <NavLink
        key={path}
        to={path}
        end={path === "/"}
        onClick={() => setOpen(false)}
      >
        {label}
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
          <nav aria-label="Mobile primary">{nav()}</nav>
        </div>
      </dialog>
    </header>
  );
}
export function PublicLayout() {
  const year = useCurrentYear();
  const location = useLocation();
  const main = useRef(null);
  const initial = useRef(true);
  useEffect(() => {
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) anchor.scrollIntoView({ behavior: "instant" });
    else window.scrollTo(0, 0);
    if (!initial.current) main.current?.focus({ preventScroll: true });
    initial.current = false;
  }, [location.pathname]);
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
