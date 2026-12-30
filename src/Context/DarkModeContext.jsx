import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePortfolio } from "./PortfolioDataContext";
const DarkModeContext = createContext(null);
const getPreference = () => {
  try {
    const value = localStorage.getItem("theme");
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
};
const systemDark = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;
export function DarkModeProvider({ children }) {
  const { colors } = usePortfolio();
  const [preference, setPreference] = useState(null);
  const [system, setSystem] = useState(false);
  const [ready, setReady] = useState(false);
  const isDarkMode = preference ? preference === "dark" : system;
  const setDarkMode = useCallback(
    (value) => setPreference(value ? "dark" : "light"),
    [],
  );
  const toggleDarkMode = useCallback(
    () => setPreference(isDarkMode ? "light" : "dark"),
    [isDarkMode],
  );
  useEffect(() => {
    setPreference(getPreference());
    setSystem(systemDark());
    setReady(true);
    const m = window.matchMedia("(prefers-color-scheme: dark)");
    const change = (e) => setSystem(e.matches);
    m.addEventListener("change", change);
    return () => m.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("light-mode", !isDarkMode);
    document.body.classList.toggle("light-mode", !isDarkMode);
    document.documentElement.style.colorScheme = isDarkMode ? "dark" : "light";
    if (preference)
      try {
        localStorage.setItem("theme", preference);
      } catch {
        /* private mode */
      }
  }, [isDarkMode, preference, ready]);
  useEffect(() => {
    if (!colors) return;
    const root = document.documentElement;
    const fields = isDarkMode
      ? {
          darkBg: "--bg-color",
          darkBgSecondary: "--bg-secondary",
          darkText: "--text-color",
          darkTextSecondary: "--text-secondary",
          darkBorder: "--border-color",
          darkCardBg: "--card-bg",
          darkNavbar: "--navbar-bg",
        }
      : {
          lightBg: "--bg-color",
          lightBgSecondary: "--bg-secondary",
          lightText: "--text-color",
          lightTextSecondary: "--text-secondary",
          lightBorder: "--border-color",
          lightCardBg: "--card-bg",
          lightNavbar: "--navbar-bg",
        };
    const pairs = {
      ...fields,
      primaryColor: "--primary-color",
      secondaryColor: "--secondary-color",
      accentColor: "--accent-color",
    };
    for (const [key, variable] of Object.entries(pairs)) {
      if (typeof colors[key] === "string" && CSS.supports("color", colors[key]))
        root.style.setProperty(variable, colors[key]);
    }
    return () =>
      Object.values(pairs).forEach((variable) =>
        root.style.removeProperty(variable),
      );
  }, [isDarkMode, colors]);
  const value = useMemo(
    () => ({ isDarkMode, toggleDarkMode, setDarkMode, colors }),
    [isDarkMode, toggleDarkMode, setDarkMode, colors],
  );
  return (
    <DarkModeContext.Provider value={value}>
      {children}
    </DarkModeContext.Provider>
  );
}
export const useDarkMode = () => useContext(DarkModeContext);
