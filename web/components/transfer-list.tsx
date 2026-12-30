import type { Account, Transfer } from "../lib/api";
import { formatPaisa } from "../lib/money";

type Props = { account: Account; accounts: Account[]; transfers: Transfer[] };

export function TransferList({ account, accounts, transfers }: Props) {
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
          {transfers.map((t) => {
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
    </section>
  );
}

/** The API sends UTC, such as "2026-12-30 10:05:52". Show it in the person's own time zone. */
function localTime(utc: string): string {
  return new Date(`${utc.replace(" ", "T")}Z`).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}
