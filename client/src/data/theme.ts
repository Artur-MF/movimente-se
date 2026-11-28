export const themeStorageKey = "movimente-se-theme";
export const themeColors = { light: "#176B4A", dark: "#0B1512" } as const;

export const initializeTheme = `
(() => {
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  let theme = systemTheme;
  try {
    const saved = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (saved === "light" || saved === "dark") theme = saved;
  } catch {}
  document.documentElement.dataset.theme = theme;
})();
`;
