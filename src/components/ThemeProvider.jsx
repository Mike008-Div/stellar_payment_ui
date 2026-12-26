import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext({
  theme: "dark",
  setTheme: () => {},
});

/**
 * This is a custom hook to access current theme context.
 */
export function useTheme() {
  return useContext(ThemeContext);
}

/**
 * ThemeProvider wraps Stellar Payment UI components to enable dynamic light/dark
 * theming and custom CSS variable overrides.
 *
 * @param {"dark" | "light" | "auto"} [theme="dark"]
 * @param {object} [customTheme] - Optional CSS custom property overrides (e.g. { "--stellar-accent": "#8b5cf6" })
 */
export function ThemeProvider({
  children,
  theme = "dark",
  customTheme = {},
  className = "",
}) {
  const [activeTheme, setActiveTheme] = useState(theme);

  useEffect(() => {
    setActiveTheme(theme);
  }, [theme]);

  const value = useMemo(() => ({ theme: activeTheme, setTheme: setActiveTheme }), [activeTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <div
        data-stellar-theme={activeTheme}
        className={`stellar-ui-theme-root ${className}`.trim()}
        style={customTheme}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
