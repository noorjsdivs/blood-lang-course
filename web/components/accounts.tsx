"use client";

import Link from "next/link";
import { getAccounts } from "../lib/api";
import { useLive } from "../lib/use-live";
import { Money } from "./money";
import { NewAccountForm } from "./new-account-form";
import { PageState } from "./page-state";

export function Accounts() {
  const { data: accounts, problem, reload } = useLive(getAccounts);
  if (!accounts) return <PageState problem={problem} onRetry={reload} />;
  const total = accounts.reduce((sum, a) => sum + a.paisa, 0);
  return (
    <main className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section aria-label="All accounts">
        {problem && <p role="alert" className="mb-4 text-alert">{problem}</p>}
        <p className="mb-4 text-lg">
          {accounts.length} {accounts.length === 1 ? "account" : "accounts"}, <Money paisa={total} /> in total
        </p>
        <ul className="divide-y divide-line border-y border-line">
          {accounts.map((a) => (
            <li key={a.id}>
              <Link href={`/?account=${a.id}`} className="flex min-h-16 items-center justify-between gap-4 px-2 text-lg transition-colors hover:bg-panel">
                <span className="min-w-0 truncate font-medium underline decoration-soft underline-offset-4">{a.name}</span>
                <span className="shrink-0 font-semibold tabular-nums sm:text-xl"><Money paisa={a.paisa} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <NewAccountForm onOpened={reload} />
    </main>
  );
}
