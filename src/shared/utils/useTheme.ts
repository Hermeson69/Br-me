import { createContext, useContext } from "react";
import type { Theme } from "./useBackdropTheme";

type ThemeState = { theme: Theme; setTheme: (theme: Theme) => void };

export const ThemeContext = createContext<ThemeState>({ theme: "dark", setTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);
