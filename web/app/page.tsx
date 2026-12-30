import { Dashboard } from "../components/dashboard";
import { SiteFooter } from "../components/site-footer";
import { ThemeToggle } from "../components/theme-toggle";

export default function Page() {
  return (
    // At least as tall as the screen, so the footer is never in the middle of it.
    <div className="mx-auto flex min-h-dvh max-w-[88rem] flex-col px-4 py-4 sm:px-8 sm:py-6">
      <header className="flex items-center justify-between gap-4 rounded-2xl bg-panel py-2 pr-2 pl-5">
        <h1 className="text-lg font-bold">Blood Wallet</h1>
        <ThemeToggle />
      </header>
      <Dashboard />
      <SiteFooter />
    </div>
  );
}
