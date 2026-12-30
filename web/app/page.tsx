import { Dashboard } from "../components/dashboard";
import { ThemeToggle } from "../components/theme-toggle";

export default function Page() {
  return (
    <div className="mx-auto max-w-[88rem] px-4 py-4 sm:px-8 sm:py-6">
      <header className="flex items-center justify-between gap-4 rounded-2xl bg-panel py-2 pr-2 pl-5">
        <h1 className="text-lg font-bold">Blood Wallet</h1>
        <div className="flex items-center gap-5">
          <p className="hidden text-soft sm:block">Demo with fake money</p>
          <ThemeToggle />
        </div>
      </header>
      <Dashboard />
    </div>
  );
}
