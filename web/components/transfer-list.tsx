import { useState } from "react";
import type { Account, Transfer } from "../lib/api";
import { formatPaisa } from "../lib/money";
import { localTime } from "../lib/time";

const SHORT = 5;

type Props = { account: Account; accounts: Account[]; transfers: Transfer[] };

export function TransferList({ account, accounts, transfers }: Props) {
  const [all, setAll] = useState(false);
  const nameOf = (id: number) => accounts.find((a) => a.id === id)?.name ?? `account ${id}`;
  return (
    <section aria-labelledby="history">
      <h2 id="history" className="mb-3 text-xl font-bold">
        History
      </h2>
      {transfers.length === 0 ? (
        <p className="text-soft">No transfers yet. Send some money and it will show up here.</p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {(all ? transfers : transfers.slice(0, SHORT)).map((t) => {
            const sent = t.from_id === account.id;
            return (
              <li key={t.id} className="flex animate-[arrive_900ms_ease-out] items-baseline justify-between gap-4 px-2 py-4">
                <div className="min-w-0">
                  <p className="truncate text-lg font-medium">{sent ? `To ${nameOf(t.to_id)}` : `From ${nameOf(t.from_id)}`}</p>
                  <p className="text-soft">{localTime(t.sent_at)}</p>
                </div>
                <p className={`shrink-0 text-lg sm:text-xl font-semibold tabular-nums ${sent ? "" : "text-gain"}`}>
                  {sent ? "−" : "+"}
                  {formatPaisa(t.paisa)}
                </p>
              </li>
            );
          })}
        </ul>
      )}
      {transfers.length > SHORT && (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll(!all)}
          className="mt-3 min-h-11 cursor-pointer rounded-full bg-raised px-5 font-medium transition-colors hover:bg-line"
        >
          {all ? "Show fewer" : `Show all ${transfers.length}`}
        </button>
      )}
    </section>
  );
}
