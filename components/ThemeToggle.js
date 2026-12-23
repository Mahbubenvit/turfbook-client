"use client";
import { useEffect, useState } from "react";

// dark / light mode বদলায়। পছন্দ localStorage-এ থাকে।
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* private mode-এ save না হলেও mode বদলে যায় */
    }
  }

  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}
      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white/10 text-lg transition hover:bg-white/20 active:scale-90">
      <span className={`absolute transition duration-300 ${dark ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 rotate-90 opacity-0"}`}>🌙</span>
      <span className={`absolute transition duration-300 ${dark ? "translate-y-6 -rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100"}`}>☀️</span>
    </button>
  );
}
