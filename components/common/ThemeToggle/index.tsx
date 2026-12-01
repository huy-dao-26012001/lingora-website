"use client";

import { memo, useEffect, useState } from "react";

import { MdOutlineLightMode, MdOutlineNightlight } from "react-icons/md";

// Utils
import { getStoredTheme } from "@/utils";

// Constants
import { Theme, THEME_STORAGE_KEY } from "@/constants";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>(Theme.Light);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const getTheme = (): Theme => {
      return getStoredTheme() ?? (mediaQuery.matches ? Theme.Dark : Theme.Light);
    };

    const applyTheme = (nextTheme: Theme) => {
      root.classList.toggle(Theme.Dark, nextTheme === Theme.Dark);
      setTheme(nextTheme);
    };

    applyTheme(getTheme());

    const handleSystemThemeChange = () => {
      if (getStoredTheme() === null) {
        applyTheme(mediaQuery.matches ? Theme.Dark : Theme.Light);
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  const handleToggleTheme = () => {
    const root = document.documentElement;
    const isCurrentlyDark = root.classList.contains(Theme.Dark);

    const nextTheme: Theme = isCurrentlyDark ? Theme.Light : Theme.Dark;

    root.classList.toggle(Theme.Dark, nextTheme === Theme.Dark);
    setTheme(nextTheme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch (error) {
      console.error("Unable to save the theme preference to localStorage.", error);
    }
  };

  return (
    <button
      type="button"
      aria-label={`Switch to ${theme === Theme.Dark ? Theme.Light : Theme.Dark} mode`}
      aria-pressed={theme === Theme.Dark}
      title={`Switch to ${theme === Theme.Dark ? Theme.Light : Theme.Dark} mode`}
      onClick={handleToggleTheme}
      className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors duration-200 hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:outline-none`}
    >
      {theme === Theme.Dark ? <MdOutlineNightlight /> : <MdOutlineLightMode />}
    </button>
  );
};

export default memo(ThemeToggle);
