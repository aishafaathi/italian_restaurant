"use client";

import { useEffect, useSyncExternalStore } from "react";

const THEME_STORAGE_KEY = "casaItaliaTheme";
const THEME_EVENT = "casa-italia-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch {
    return false;
  }
}

function getServerThemeSnapshot() {
  return false;
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  function handleToggle() {
    const nextDark = !isDark;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="inline-flex items-center gap-3 cursor-pointer"
    >
      <span className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {isDark ? "NOTTE" : "GIORNO"}
      </span>
      <span className="relative inline-flex items-center w-11 h-6 rounded-full border border-light-outline/30 dark:border-dark-outline/40 bg-light-surface-container dark:bg-dark-surface-container transition-colors duration-theme-switch">
        <span
          className={`inline-block w-4 h-4 rounded-full bg-light-primary dark:bg-dark-primary transition-transform duration-toggle-slide ${
            isDark ? "translate-x-5" : "translate-x-1"
          }`}
        />
      </span>
    </button>
  );
}
