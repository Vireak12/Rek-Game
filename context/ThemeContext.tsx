"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type BoardTheme = "wood" | "stone" | "emerald" | "royal";
export type BackgroundTheme = "cream" | "temple" | "dark";

type ThemeContextValue = {
  boardTheme: BoardTheme;
  backgroundTheme: BackgroundTheme;
  setBoardTheme: (theme: BoardTheme) => void;
  setBackgroundTheme: (theme: BackgroundTheme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [boardTheme, setBoardTheme] = useState<BoardTheme>("wood");
  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundTheme>("cream");
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const savedBoard = localStorage.getItem("rek-board-theme") as BoardTheme | null;
    const savedBackground = localStorage.getItem("rek-background-theme") as BackgroundTheme | null;
    if (savedBoard && ["wood", "stone", "emerald", "royal"].includes(savedBoard)) setBoardTheme(savedBoard);
    if (savedBackground && ["cream", "temple", "dark"].includes(savedBackground)) setBackgroundTheme(savedBackground);
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    localStorage.setItem("rek-board-theme", boardTheme);
    localStorage.setItem("rek-background-theme", backgroundTheme);
    document.documentElement.dataset.boardTheme = boardTheme;
    document.documentElement.dataset.backgroundTheme = backgroundTheme;
  }, [boardTheme, backgroundTheme, initialized]);

  const value = useMemo(
    () => ({ boardTheme, backgroundTheme, setBoardTheme, setBackgroundTheme }),
    [boardTheme, backgroundTheme],
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
