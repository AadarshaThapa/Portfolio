"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { words } from "@/content/labels";

type Theme = "paper" | "champagne";
type Settings = { motion: boolean; theme: Theme; toggleMotion: () => void; toggleTheme: () => void };
const Context = createContext<Settings>({
  motion: false,
  theme: "paper",
  toggleMotion: () => {},
  toggleTheme: () => {},
});
export const usePreferences = () => useContext(Context);

function set(key: "motion" | "theme", value: string) {
  document.documentElement.dataset[key] = value;
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export function Preferences({ children }: { children: ReactNode }) {
  const [motion, changeMotion] = useState(false);
  const [theme, changeTheme] = useState<Theme>("paper");
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      const data = document.documentElement.dataset;
      changeMotion(data.motion === "on");
      changeTheme(data.theme === "champagne" ? "champagne" : "paper");
    }
    function update() {
      try {
        if (localStorage.getItem("motion")) return;
      } catch {}
      document.documentElement.dataset.motion = media.matches ? "off" : "on";
      sync();
    }
    sync();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function toggleTheme() {
    const next = theme === "paper" ? "champagne" : "paper";
    set("theme", next);
    changeTheme(next);
  }
  function toggleMotion() {
    set("motion", motion ? "off" : "on");
    changeMotion(!motion);
  }
  return (
    <Context.Provider value={{ motion, theme, toggleTheme, toggleMotion }}>
      {children}
      <ThemeSwitch />
    </Context.Provider>
  );
}
export function ThemeSwitch({ inMenu = false }: { inMenu?: boolean }) {
  const { theme, toggleTheme } = usePreferences();
  const label = words.switchTo + " " + (theme === "paper" ? words.champagne : words.paper);
  return (
    <button
      className={inMenu ? "theme-toggle" : "theme-toggle fixed-toggle"}
      role="switch"
      aria-checked={theme === "champagne"}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <span />
    </button>
  );
}

export function MotionSwitch() {
  const { motion, toggleMotion } = usePreferences();
  return (
    <button className="motion-toggle caps" role="switch" aria-checked={motion} onClick={toggleMotion}>
      {words.motion}
      <span />
    </button>
  );
}
