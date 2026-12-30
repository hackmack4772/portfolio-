import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { mergeProfile } from "../data/mergeProfile";
import {
  readCache,
  writeCache,
  clearCache,
  pruneOldVersions,
} from "../utils/portfolioCache";

const PortfolioDataContext = createContext(null);
export function PortfolioDataProvider({ children }) {
  const [data, setData] = useState(() => mergeProfile());
  const [refresh, setRefresh] = useState(0);
  const [error, setError] = useState(null);
  const refreshData = useCallback(() => {
    clearCache();
    setRefresh((n) => n + 1);
  }, []);
  useEffect(() => {
    pruneOldVersions();
    const cached = refresh ? null : readCache();
    if (cached) setData(mergeProfile(cached.data));
    if (cached?.fresh) return;
    try {
      if (
        !refresh &&
        Number(sessionStorage.getItem("portfolio:retryAfter")) > Date.now()
      )
        return;
    } catch {
      /* private mode */
    }
    if (!refresh && navigator.onLine === false) return;
    let active = true;
    let idleHandle;
    // Content is already renderable. Fetch after initial paint, not on the critical path.
    const load = async () => {
        try {
          const { fetchPortfolio } = await import("../data/fetchPortfolio");
          if (!active) return;
          const result = await fetchPortfolio();
          if (!active) return;
          // Never mark a partial/failed fetch fresh. Retain the last good fields.
          setData((previous) => mergeProfile({ ...previous, ...result.data }));
          if (result.complete) {
            writeCache(mergeProfile(result.data));
            setError(null);
          } else {
            setError(
              "Some live content is unavailable; displaying the saved portfolio.",
            );
            try {
              sessionStorage.setItem(
                "portfolio:retryAfter",
                String(Date.now() + 5 * 60 * 1000),
              );
            } catch {
              /* storage blocked */
            }
          }
        } catch {
          if (active) {
            setError(
              "Live content unavailable; displaying the saved portfolio.",
            );
            try {
              sessionStorage.setItem(
                "portfolio:retryAfter",
                String(Date.now() + 5 * 60 * 1000),
              );
            } catch {
              /* storage blocked */
            }
          }
        }
      };
    const timer = setTimeout(() => {
      if (refresh || !("requestIdleCallback" in window)) void load();
      else idleHandle = window.requestIdleCallback(() => void load(), { timeout: 3000 });
    }, refresh ? 0 : 3500);
    return () => {
      active = false;
      clearTimeout(timer);
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
    };
  }, [refresh]);
  const value = useMemo(
    () => ({
      ...data,
      loading: false,
      bootLogs: [],
      bootProgress: 100,
      error,
      refreshData,
    }),
    [data, error, refreshData],
  );
  return (
    <PortfolioDataContext.Provider value={value}>
      {children}
    </PortfolioDataContext.Provider>
  );
}
export function usePortfolio() {
  const value = useContext(PortfolioDataContext);
  if (!value) throw new Error("PortfolioDataProvider missing");
  return value;
}
