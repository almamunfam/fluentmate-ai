"use client";

import { useState } from "react";

/**
 * Light / dark toggle. The theme lives only in the browser (localStorage);
 * nothing is sent to a server. Dark is the default (approved visual
 * direction). The root layout's inline script applies the saved theme
 * before first paint so the page does not flash.
 */
export default function ThemeToggle() {
  // Lazy initializer reads the saved theme (the root layout's inline
  // script already applied the same value before first paint).
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    try {
      return localStorage.getItem("fluentmate-theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("fluentmate-theme", next);
    } catch {
      /* Storage unavailable — theme still applies for this visit. */
    }
    document.documentElement.classList.toggle("dark", next === "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      suppressHydrationWarning
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-200 dark:hover:bg-slate-700"
    >
      {theme === "dark" ? "Light mode" : "Dark mode"}
    </button>
  );
}
