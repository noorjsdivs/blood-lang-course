import { useState } from "react";
import { type Account, answerRequest, ApiError, getRequests, type MoneyRequest } from "../lib/api";
import { formatPaisa } from "../lib/money";

type Props = { requests: MoneyRequest[]; accounts: Account[]; onAnswered: (open: MoneyRequest[]) => void };

/** What the AI assistant asks for. Nothing happens until a person presses a button. */
export function RequestList({ requests, accounts, onAnswered }: Props) {
  const [busy, setBusy] = useState<number | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const nameOf = (id: number) => accounts.find((a) => a.id === id)?.name ?? `account ${id}`;

  async function answer(id: number, approve: boolean) {
    setBusy(id);
    setProblem(null);
    try {
      onAnswered(await answerRequest(id, approve));
    } catch (error) {
      const text = error instanceof Error ? error.message : "Something went wrong.";
      const refused = error instanceof ApiError && error.refused;
      setProblem(refused ? text : `${text} You can safely answer again: the money moves only once.`);
      // A refused request is closed now, so ask what is still open.
      if (refused) await getRequests().then(onAnswered, () => {});
    }
    setBusy(null);
  }

  return (
    // Always on the page, so screen readers announce a new request.
    <section aria-label="Requests from the assistant" aria-live="polite" className="mt-5 grid gap-3 empty:hidden">
      {requests.map((r) => (
        <article key={r.id} className="flex animate-[arrive_900ms_ease-out] flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-field bg-panel p-5">
          <div className="min-w-0 grow basis-72">
            <h2 className="text-xl font-bold">
              Your assistant wants to send {formatPaisa(r.paisa)} from {nameOf(r.from_id)} to {nameOf(r.to_id)}
            </h2>
            <p className="mt-1 text-soft wrap-anywhere">It says: “{r.reason}”</p>
          </div>
          <div className="flex grow gap-3 sm:grow-0">
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => void answer(r.id, false)}
              className="min-h-12 grow cursor-pointer rounded-xl bg-raised px-6 font-semibold transition-colors hover:bg-line disabled:cursor-default disabled:opacity-60"
            >
              Decline
            </button>
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => void answer(r.id, true)}
              className="min-h-12 grow cursor-pointer rounded-xl bg-action px-6 font-semibold text-on-action transition active:scale-[0.98] disabled:cursor-default disabled:opacity-60"
            >
              Approve
            </button>
          </div>
        </article>
      ))}
      {problem && <p role="alert" className="text-alert">{problem}</p>}
    </section>
  );
}
