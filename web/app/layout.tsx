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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={anek.variable}>
      <body>{children}</body>
    </html>
  );
}
