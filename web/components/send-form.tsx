import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { type Account, ApiError, sendMoney } from "../lib/api";
import { type Attempt, nextAttempt } from "../lib/attempt";
import { previewSend } from "../lib/calc";
import { formatPaisa, parseTaka, toInput } from "../lib/money";
import { useRules } from "../lib/use-rules";
import { AccountSelect } from "./account-select";

type Props = { account: Account; accounts: Account[]; onDone: () => Promise<void> };
type Result = { ok: boolean; text: string };

export function SendForm({ account, accounts, onDone }: Props) {
  const others = accounts.filter((a) => a.id !== account.id);
  const [to, setTo] = useState(others[0]?.id ?? 0);
  const [amount, setAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  /** The transfer we have no clear answer for yet, if there is one. */
  const unanswered = useRef<Attempt | null>(null);

  const typed = parseTaka(amount);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const paisa = parseTaka(amount);
    if (paisa === null) {
      setResult({ ok: false, text: "Enter an amount such as 250 or 250.50." });
      return;
    }
    const attempt = nextAttempt(unanswered.current, to, paisa);
    unanswered.current = attempt;
    setSending(true);
    setResult(null);
    try {
      // The API checks the rules. The form does not repeat them, so they cannot disagree.
      await sendMoney(account.id, to, paisa, attempt.key);
      unanswered.current = null;
      const name = accounts.find((a) => a.id === to)?.name;
      setResult({ ok: true, text: `Sent ${formatPaisa(paisa)} to ${name}.` });
      setAmount("");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Something went wrong.";
      const refused = error instanceof ApiError && error.refused;
      if (refused) unanswered.current = null;
      setResult({ ok: false, text: refused ? text : `${text} You can safely press Send again: the money moves only once.` });
    }
    // After an error too: if the answer got lost, the history shows whether the money moved.
    await onDone();
    setSending(false);
  }

  return (
    <form onSubmit={submit} noValidate className="@container self-start rounded-2xl bg-panel p-5 sm:p-6">
      <h2 className="mb-3 text-xl font-bold">Send money</h2>
      <div className="grid gap-4 @sm:grid-cols-2">
        <div className="grid min-w-0 gap-1.5">
          <span aria-hidden>To</span>
          <AccountSelect label="To" accounts={others} value={to} onChange={setTo} className="w-full border-field bg-raised" />
        </div>
        <label className="grid min-w-0 gap-1.5">
          <span>Amount in taka</span>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            inputMode="decimal"
            autoComplete="off"
            placeholder="250.50"
            aria-invalid={result?.ok === false}
            aria-describedby="send-result"
            className="h-12 w-full rounded-xl border border-field bg-raised px-4 text-lg tabular-nums"
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[10000, 50000].map((paisa) => (
          <Quick key={paisa} onClick={() => setAmount(toInput(paisa))}>{formatPaisa(paisa).replace(".00", "")}</Quick>
        ))}
        <Quick onClick={() => setAmount(toInput(account.paisa))}>All of it</Quick>
        <p className="grow text-right tabular-nums"><Hint balance={account.paisa} paisa={typed} /></p>
      </div>
      <button
        type="submit"
        disabled={sending}
        className="mt-4 min-h-12 w-full cursor-pointer rounded-xl bg-action py-3 text-lg font-semibold text-on-action transition active:scale-[0.98] disabled:cursor-default disabled:opacity-60"
      >
        {sending ? "Sending…" : "Send money"}
      </button>
      {/* Always on the page, so screen readers announce the text when it changes. */}
      <p id="send-result" role="status" className={`mt-3 min-h-7 font-medium ${result?.ok ? "text-gain" : "text-alert"}`}>
        {result?.text}
      </p>
    </form>
  );
}

function Quick({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="min-h-11 cursor-pointer rounded-full bg-raised px-4 font-medium transition-colors hover:bg-line">
      {children}
    </button>
  );
}

/** Says what will be left, while the person is still typing. */
function Hint({ balance, paisa }: { balance: number; paisa: number | null }) {
  const rules = useRules();
  if (!paisa || !rules) return <span className="text-soft">Balance {formatPaisa(balance)}</span>;
  const preview = previewSend(rules, balance, paisa);
  if (preview.answer === "ok") return <span>{formatPaisa(preview.left)} left after this</span>;
  if (preview.answer === "invalid") return <span className="text-alert">The most is {formatPaisa(preview.most)}</span>;
  return <span className="text-alert">{formatPaisa(preview.missing)} too much</span>;
}
