"use client";

import { memo, useEffect, useState } from "react";

// Icons
import { MdOutlineLightMode, MdOutlineNightlight } from "react-icons/md";

// Utils
import { getStoredTheme } from "@/utils";

// Constants
import { Sizes, Theme, THEME_STORAGE_KEY, Variants } from "@/constants";

// Components
import Button from "../Button";
import type { SiteMessages } from "@/i18n/messages";

interface IThemeToggleProps {
  messages: SiteMessages["theme"];
}

const ThemeToggle = ({ messages }: IThemeToggleProps) => {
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
    <Button
      iconOnly
      type="button"
      aria-label={theme === Theme.Dark ? messages.switchToLight : messages.switchToDark}
      title={theme === Theme.Dark ? messages.switchToLight : messages.switchToDark}
      aria-pressed={theme === Theme.Dark}
      variants={Variants.Surface}
      sizes={Sizes.Small}
      leftIcon={
        theme === Theme.Dark ? (
          <MdOutlineNightlight className="h-4 w-4 text-primary" />
        ) : (
          <MdOutlineLightMode className="h-4 w-4 text-primary" />
        )
      }
      onClick={handleToggleTheme}
    />
  );
};

export default memo(ThemeToggle);
