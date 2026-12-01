// Constants
import { Theme, THEME_STORAGE_KEY } from "@/constants";

export const themeInitScript = `
  (() => {
    let theme = null;

    try {
      theme = localStorage.getItem("${THEME_STORAGE_KEY}");
    } catch (error) {
      console.error("Unable to read the theme preference from localStorage.", error);
    }

    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    const isDark =
      theme === "dark" ||
      (theme !== "light" && systemDark);

    document.documentElement.classList.toggle("dark", isDark);
  })();
`;

export const getStoredTheme = (): Theme | null => {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    return savedTheme === Theme.Light || savedTheme === Theme.Dark ? savedTheme : null;
  } catch (error) {
    console.error("Unable to read the theme preference from localStorage.", error);
    return null;
  }
};
