"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--surface-glass)] backdrop-blur-md transition-all duration-300 hover:bg-[var(--surface-glass-hover)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 cursor-pointer"
    >
      {/* Sun Icon (Rotates in / out on Light mode) */}
      <Sun
        className={`h-5 w-5 transition-all duration-400 ease-in-out ${
          isDark
            ? "rotate-90 scale-0 opacity-0 absolute"
            : "rotate-0 scale-100 opacity-100 text-amber-500"
        }`}
      />
      {/* Moon Icon (Rotates in / out on Dark mode) */}
      <Moon
        className={`h-5 w-5 transition-all duration-400 ease-in-out ${
          isDark
            ? "rotate-0 scale-100 opacity-100 text-[var(--accent-cyan)]"
            : "-rotate-90 scale-0 opacity-0 absolute"
        }`}
      />
    </button>
  );
}