import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { dark, light } from "../themes.js";

const ThemeContext = createContext(null);

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? dark : light;
}

function resolveTheme(mode) {
  if (mode === "dark") return dark;
  if (mode === "light") return light;
  return getSystemTheme();
}

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    return localStorage.getItem("tmt-theme") || "system";
  });

  const [theme, setTheme] = useState(() => resolveTheme(mode));

  const setMode = (next) => {
    setModeState(next);
    localStorage.setItem("tmt-theme", next);
    setTheme(resolveTheme(next));
  };

  // Keep system theme in sync if mode === 'system'
  useEffect(() => {
    if (mode !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => setTheme(getSystemTheme());
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [mode]);

  const value = useMemo(() => ({ theme, mode, setMode }), [theme, mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
