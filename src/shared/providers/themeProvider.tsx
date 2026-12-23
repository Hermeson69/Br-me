import { useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import type { Theme } from "@/shared/utils/useBackdropTheme";
import { ThemeContext } from "@/shared/utils/useTheme";

const STORAGE_KEY = "brume:theme";

const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark",
  );

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      setTheme: (next: Theme) => {
        localStorage.setItem(STORAGE_KEY, next);
        setTheme(next);
      },
    }),
    [theme],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
};

export default ThemeProvider;
