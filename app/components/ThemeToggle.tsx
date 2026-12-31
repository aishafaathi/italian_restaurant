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
      className="group inline-flex items-center gap-3 cursor-pointer py-1 transition-opacity duration-button-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary dark:focus-visible:outline-dark-secondary disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-button-hover group-enabled:group-hover:text-light-primary dark:group-enabled:group-hover:text-dark-primary group-enabled:group-active:text-light-primary-hover dark:group-enabled:group-active:text-dark-secondary-light">
        {isDark ? "NOTTE" : "GIORNO"}
      </span>
      <span className="relative inline-flex items-center w-11 h-6 rounded-full border border-light-outline/30 dark:border-dark-outline/40 bg-light-surface-container dark:bg-dark-surface-container transition-colors duration-button-hover group-enabled:group-hover:border-light-primary dark:group-enabled:group-hover:border-dark-primary group-enabled:group-active:bg-light-surface-container-high dark:group-enabled:group-active:bg-dark-surface-container-high">
        <span
          className={`inline-block w-4 h-4 rounded-full bg-light-primary dark:bg-dark-primary transition-transform duration-toggle-slide ${
            isDark ? "translate-x-5" : "translate-x-1"
          }`}
        />
      </span>
    </button>
  );
}
