import { StreamingStudy } from "./public/StreamingStudy";
import { AccessStudy } from "./public/AccessStudy";
import { Recruiter } from "./public/Recruiter";
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { PublicLayout, RouteMeta } from "./public/Layout";
import {
  Home,
  About,
  Projects,
  Resume,
  Education,
  Contact,
  NotFound,
} from "./public/Pages";
import "./public/portfolio.css";
const Login = lazy(() => import("./admin/Login.jsx"));
const Dashboard = lazy(() => import("./admin/Dashboard.jsx"));
function AdminGate({ dashboard = false }) {
  const [state, setState] = useState({
    loading: true,
    user: null,
    error: false,
  });
  useEffect(() => {
    let active = true, generation = 0, unsub = () => {};
    Promise.all([import("firebase/auth"), import("./admin/utils/firebase")])
      .then(([{ onIdTokenChanged }, { auth }]) => {
        if (!active) return;
        unsub = onIdTokenChanged(auth, async (user) => {
          const current = ++generation;
          try {
            const token = user ? await user.getIdTokenResult() : null;
            if (active && generation === current) {
              setState({ loading: false, user, authorized: token?.claims.admin === true, error: false });
            }
          } catch {
            if (active && generation === current)
              setState({ loading: false, user: null, error: true });
          }
        }, () => active && setState({ loading: false, user: null, error: true }));
      })
      .catch(() => active && setState({ loading: false, user: null, error: true }));
    return () => {
      active = false;
      generation++;
      unsub();
    };
  }, []);
  if (state.loading)
    return (
      <p role="status" className="p-admin-status">
        Loading admin workspace…
      </p>
    );
  if (state.error)
    return (
      <div className="p-admin-status" role="alert">
        Admin service unavailable. <Link to="/">Back to portfolio</Link>
      </div>
    );
  if (state.user && !state.authorized)
    return (
      <main className="p-admin-status">
        <h1>Administrator access required</h1>
        <p>This account does not have the portfolio administrator role.</p>
        <button type="button" onClick={async () => {
          try {
            const { auth } = await import("./admin/utils/firebase");
            await auth.signOut();
          } catch {
            location.reload();
          }
        }}>Sign out</button>{" · "}<Link to="/">Back to portfolio</Link>
      </main>
    );
  return dashboard ? (
    state.user ? (
      <Dashboard user={state.user} />
    ) : (
      <Navigate to="/admin" replace />
    )
  ) : state.user ? (
    <Navigate to="/admin/dashboard" replace />
  ) : (
    <Login />
  );
}
export function PortfolioRoutes() {
  return (
    <>
      <RouteMeta />
      <Suspense
        fallback={
          <p role="status" className="p-admin-status">
            Loading…
          </p>
        }
      >
        <Routes>
          <Route path="/admin" element={<AdminGate />} />
          <Route path="/admin/dashboard/*" element={<AdminGate dashboard />} />
          <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/live-streaming" element={<StreamingStudy />} />
            <Route path="/api-access" element={<AccessStudy />} />
            <Route path="/recruiter" element={<Recruiter />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <PortfolioRoutes />
    </BrowserRouter>
  );
}
