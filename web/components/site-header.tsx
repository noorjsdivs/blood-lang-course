"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const PAGES = [
  { name: "Wallet", path: "/" },
  { name: "Activity", path: "/activity" },
  { name: "Accounts", path: "/accounts" },
  { name: "Assistant", path: "/assistant" },
];

export function SiteHeader() {
  const here = usePathname();
  return (
    // On a phone the menu gets its own row, below the name and the theme button.
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-2xl bg-panel p-2">
      <Link href="/" className="inline-flex min-h-11 items-center rounded-lg px-3 text-lg font-bold">
        Blood Wallet
      </Link>
      <nav aria-label="Pages" className="order-last flex w-full flex-wrap justify-between sm:order-none sm:w-auto sm:grow sm:justify-start sm:gap-1">
        {PAGES.map(({ name, path }) => (
          <Link
            key={path}
            href={path}
            aria-current={here === path ? "page" : undefined}
            className="inline-flex min-h-11 items-center rounded-lg px-1.5 font-medium text-soft transition-colors hover:text-ink aria-[current=page]:bg-raised aria-[current=page]:text-ink sm:px-4"
          >
            {name}
          </Link>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
