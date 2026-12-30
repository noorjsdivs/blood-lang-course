"use client";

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
      className="min-h-11 cursor-pointer rounded-lg bg-raised px-4 font-medium transition-colors hover:bg-line"
    >
      {/* CSS shows the right one, so the server does not need to know the theme. */}
      <span className="light:hidden">Light theme</span>
      <span className="hidden light:inline">Dark theme</span>
    </button>
  );
}
