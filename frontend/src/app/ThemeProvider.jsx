import { useLayoutEffect, useMemo } from "react";
import ThemeContext from "./ThemeContext.js";

export function ThemeProvider({ children }) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "light";
  }, []);

  const value = useMemo(
    () => ({
      theme: "light",
    }),
    [],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
