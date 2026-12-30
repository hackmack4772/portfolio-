import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { DarkModeProvider } from "./Context/DarkModeContext";
import { PortfolioDataProvider } from "./Context/PortfolioDataContext";
class ErrorBoundary extends React.Component {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <main className="p-admin-status">
        <h1>Something went wrong</h1>
        <p>Please reload the portfolio.</p>
        <button type="button" onClick={() => window.location.reload()}>
          Reload
        </button>
      </main>
    ) : (
      this.props.children
    );
  }
}
const content = (
  <React.StrictMode>
    <ErrorBoundary>
        <PortfolioDataProvider>
          <DarkModeProvider>
            <App />
          </DarkModeProvider>
        </PortfolioDataProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
// Opt-in React Profiler for local engineering measurements only, never production.
const tree = import.meta.env.DEV && import.meta.env.VITE_PROFILE === "true" ? (
  <React.Profiler id="Portfolio" onRender={(id, phase, actualDuration, baseDuration) => {
    (window.__portfolioProfile ||= []).push({ id, phase, actualDuration, baseDuration });
  }}>{content}</React.Profiler>
) : content;
const root = document.getElementById("root");
if (root.dataset.prerenderRoute === location.pathname) hydrateRoot(root, tree);
else createRoot(root).render(tree);
