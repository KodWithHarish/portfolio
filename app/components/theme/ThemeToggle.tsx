"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    const storedTheme = window.localStorage.getItem("theme");
    if (storedTheme === "dark" || storedTheme === "light") return storedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const isDark = theme === "dark";

  const toggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    setTheme(nextTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle dark and light mode"
      className={`relative inline-flex h-7 w-14 items-center rounded-full border transition-colors ${
        isDark
          ? "border-slate-600 bg-slate-800"
          : "border-slate-300 bg-slate-100"
      }`}
    >
      <span
        className={`absolute left-1 text-xs transition-opacity ${
          isDark ? "text-slate-400 opacity-40" : "text-amber-500 opacity-100"
        }`}
      >
        ☀
      </span>
      <span
        className={`absolute right-1 text-xs transition-opacity ${
          isDark ? "text-slate-200 opacity-100" : "text-slate-500 opacity-45"
        }`}
      >
        ☾
      </span>
      <span
        className={`absolute top-[3px] left-[3px] h-5 w-5 rounded-full shadow-md transition-all duration-300 ease-out ${
          isDark ? "translate-x-7 bg-cyan-300" : "bg-amber-400"
        }`}
      />
    </button>
  );
}
