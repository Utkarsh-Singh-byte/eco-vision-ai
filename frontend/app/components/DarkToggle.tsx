"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function DarkToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-3 rounded-full bg-white/20 dark:bg-black/40 backdrop-blur-md border border-gray-200 dark:border-gray-800 shadow-lg hover:scale-105 transition-all"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}