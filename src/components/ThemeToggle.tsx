"use client";

import { PillIcon } from "@/components/icons";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

/* Red pill or blue pill. In the Matrix (dark), the blue pill takes you
   back to the Construct (light). In the Construct, the red pill wakes
   you up. */
export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Red pill or blue pill?"
      className="theme-toggle flex h-9 w-9 items-center justify-center rounded-full border border-line transition hover:border-clay"
    >
      <span className="theme-toggle-sun text-[#5b8cff]">
        <PillIcon className="h-4 w-4" />
      </span>
      <span className="theme-toggle-moon text-[#e0473f]">
        <PillIcon className="h-4 w-4" />
      </span>
    </button>
  );
}
