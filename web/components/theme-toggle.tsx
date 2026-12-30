"use client";

import type { ReactNode } from "react";

/** Switches between the dark and light theme, and remembers the choice. */
export function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private windows can refuse to store it. The theme still changes.
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-11 cursor-pointer place-items-center rounded-lg bg-raised transition-colors hover:bg-line"
    >
      {/* CSS shows the right one, so the server does not need to know the theme. */}
      <span className="light:hidden">
        <Icon label="Switch to the light theme">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5" />
        </Icon>
      </span>
      <span className="hidden light:inline">
        <Icon label="Switch to the dark theme">
          <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7Z" />
        </Icon>
      </span>
    </button>
  );
}

/** The label is for screen readers, and shows up when the mouse rests on the icon. */
function Icon({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg role="img" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <title>{label}</title>
      {children}
    </svg>
  );
}
