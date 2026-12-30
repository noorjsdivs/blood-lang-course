import type { Metadata } from "next";
import { Anek_Bangla } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

// One family for everything. It has both Latin and Bangla letters, and the taka sign.
const anek = Anek_Bangla({ subsets: ["latin", "bengali"], variable: "--font-anek" });

export const metadata: Metadata = {
  title: "Blood Wallet",
  description: "A demo wallet with fake money, written in Blood and React.",
};

// Runs before the first paint, so the page never flashes in the wrong theme.
const SET_THEME = `
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  const light = saved ? saved === "light" : matchMedia("(prefers-color-scheme: light)").matches;
  document.documentElement.dataset.theme = light ? "light" : "dark";
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script changes <html> before React starts, so React must not complain about it.
    <html lang="en" className={anek.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `{${SET_THEME}}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
