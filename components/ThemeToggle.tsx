"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";
export const THEME_KEY = "jhondeser-theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  // Lee el tema que ya aplicó el script del <head>
  useEffect(() => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* almacenamiento no disponible: el cambio solo dura esta visita */
    }
  };

  const label = theme === "dark" ? "Noche" : "Día";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === "dark" ? "Cambiar a modo día" : "Cambiar a modo noche"}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        <svg className="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        </svg>
        <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 1v4M12 19v4M1 12h4M19 12h4M4.2 4.2l2.8 2.8M17 17l2.8 2.8M4.2 19.8 7 17M17 7l2.8-2.8" />
        </svg>
      </span>
      <span className="theme-toggle-label">{label}</span>
    </button>
  );
}
