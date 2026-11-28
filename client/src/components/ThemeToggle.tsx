"use client";

import { useEffect, useSyncExternalStore } from "react";
import { themeColors, themeStorageKey } from "@/data/theme";

const themeChangeEvent = "movimente-se-theme-change";

function subscribe(listener: () => void) {
  window.addEventListener(themeChangeEvent, listener);
  return () => window.removeEventListener(themeChangeEvent, listener);
}

function darkThemeIsActive() {
  return document.documentElement.dataset.theme === "dark";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, darkThemeIsActive, () => false);
  const label = dark ? "Ativar tema claro" : "Ativar tema escuro";

  useEffect(() => {
    const color = darkThemeIsActive() ? themeColors.dark : themeColors.light;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  }, [dark]);

  function toggleTheme() {
    const next = darkThemeIsActive() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {
      // A preferência continua valendo durante a navegação atual.
    }
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  return (
    <button className={`theme-toggle ${className}`.trim()} type="button" aria-label={label}
      title={label} aria-pressed={dark} onClick={toggleTheme}>
      <span className="theme-toggle__icon theme-toggle__sun" aria-hidden="true">☀</span>
      <span className="theme-toggle__icon theme-toggle__moon" aria-hidden="true">◐</span>
    </button>
  );
}
