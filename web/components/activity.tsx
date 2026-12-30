"use client";

import { getAccounts, getAllTransfers } from "../lib/api";
import { formatPaisa } from "../lib/money";
import { localTime } from "../lib/time";
import { useLive } from "../lib/use-live";
import { Money } from "./money";
import { PageState } from "./page-state";

const load = async () => {
  const [accounts, transfers] = await Promise.all([getAccounts(), getAllTransfers()]);
  return { names: new Map(accounts.map((a) => [a.id, a.name])), transfers };
};

export function Activity() {
  const { data, problem, reload } = useLive(load);
  if (!data) return <PageState problem={problem} onRetry={reload} />;
  const { names, transfers } = data;
  const total = transfers.reduce((sum, t) => sum + t.paisa, 0);
  return (
    <main>
      {problem && <p role="alert" className="mb-4 text-alert">{problem}</p>}
      {transfers.length === 0 ? (
        <p className="text-lg">No transfers yet. Send some money from the wallet and it will show up here.</p>
      ) : (
        <>
          <p className="mb-4 text-lg">
            {transfers.length} {transfers.length === 1 ? "transfer" : "transfers"}, <Money paisa={total} /> in total
          </p>
          <ul className="divide-y divide-line border-y border-line">
            {transfers.map((t) => (
              <li key={t.id} className="flex animate-[arrive_900ms_ease-out] items-baseline justify-between gap-4 px-2 py-4">
                <div className="min-w-0">
                  <p className="text-lg font-medium wrap-anywhere">
                    {names.get(t.from_id) ?? `Account ${t.from_id}`} to {names.get(t.to_id) ?? `account ${t.to_id}`}
                  </p>
                  <p className="text-soft">{localTime(t.sent_at)}</p>
                </div>
                <p className="shrink-0 text-lg font-semibold tabular-nums sm:text-xl">{formatPaisa(t.paisa)}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
