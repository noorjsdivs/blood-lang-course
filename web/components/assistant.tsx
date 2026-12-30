"use client";

import { getAccounts, getAllRequests, type MoneyRequest } from "../lib/api";
import { formatPaisa } from "../lib/money";
import { localTime } from "../lib/time";
import { useLive } from "../lib/use-live";
import { PageState } from "./page-state";
import { RequestList } from "./request-list";

const load = async () => {
  const [accounts, requests] = await Promise.all([getAccounts(), getAllRequests()]);
  return { accounts, requests };
};

/** The same words as in wallet/request.blood. "sending" still needs an answer, see there. */
const isOpen = (r: MoneyRequest) => r.status === "waiting" || r.status === "sending";
const STATUS: Record<string, { text: string; color: string }> = {
  approved: { text: "Approved", color: "text-gain" },
  declined: { text: "Declined", color: "text-alert" },
  refused: { text: "Not possible", color: "text-alert" },
};

export function Assistant() {
  const { data, problem, reload } = useLive(load);
  if (!data) return <PageState problem={problem} onRetry={reload} />;
  const { accounts, requests } = data;
  const nameOf = (id: number) => accounts.find((a) => a.id === id)?.name ?? `account ${id}`;
  const answered = requests.filter((r) => !isOpen(r));
  return (
    <main className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div>
        {problem && <p role="alert" className="mb-4 text-alert">{problem}</p>}
        <h2 className="text-xl font-bold">Waiting for you</h2>
        {answered.length === requests.length && <p className="mt-3 text-soft">Nothing right now.</p>}
        {/* The list comes newest first. The oldest question should be answered first. */}
        <RequestList requests={requests.filter(isOpen).reverse()} accounts={accounts} onAnswered={() => void reload()} />

        <h2 className="mt-10 mb-3 text-xl font-bold">Answered</h2>
        {answered.length === 0 ? (
          <p className="text-soft">Your answers will show up here.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {answered.map((r) => (
              <li key={r.id} className="flex items-baseline justify-between gap-4 px-2 py-4">
                <div className="min-w-0">
                  <p className="text-lg font-medium wrap-anywhere">
                    {formatPaisa(r.paisa)} from {nameOf(r.from_id)} to {nameOf(r.to_id)}
                  </p>
                  <p className="text-soft wrap-anywhere">“{r.reason}”</p>
                  <p className="text-soft">Asked on {localTime(r.asked_at)}</p>
                </div>
                <p className={`shrink-0 text-lg font-semibold ${STATUS[r.status]?.color ?? ""}`}>{STATUS[r.status]?.text ?? r.status}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <section className="self-start rounded-2xl bg-panel p-5 sm:p-6">
        <h2 className="text-xl font-bold">What it can do</h2>
        <ul className="mt-3 grid list-disc gap-1.5 pl-5">
          <li>See accounts and balances</li>
          <li>See transfers</li>
          <li>Ask you to approve a transfer</li>
          <li>Check what you answered</li>
        </ul>
        <p className="mt-4">It has no tool that moves money.</p>
        <h2 className="mt-8 text-xl font-bold">Connect it</h2>
        <p className="mt-3">Start Claude Code in the project folder and allow the server “blood-wallet”. Then say what you need, for example:</p>
        <p className="mt-3 rounded-xl bg-raised p-4">Maya owes Leo 250 taka for dinner. Please send it.</p>
      </section>
    </main>
  );
}
