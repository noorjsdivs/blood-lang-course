import { Dashboard } from "../components/dashboard";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
      <header className="mb-6 sm:mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h1 className="text-2xl font-bold">Blood Wallet</h1>
        <p className="text-soft">Demo with fake money</p>
      </header>
      <Dashboard />
    </div>
  );
}
