import { type FormEvent, useState } from "react";
import { type Account, sendMoney } from "../lib/api";
import { formatPaisa, parseTaka } from "../lib/money";
import { AccountSelect } from "./account-select";

type Props = { account: Account; accounts: Account[]; onDone: () => Promise<void> };
type Result = { ok: boolean; text: string };

export function SendForm({ account, accounts, onDone }: Props) {
  const others = accounts.filter((a) => a.id !== account.id);
  const [to, setTo] = useState(others[0]?.id ?? 0);
  const [amount, setAmount] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const paisa = parseTaka(amount);
    if (paisa === null) {
      setResult({ ok: false, text: "Enter an amount such as 250 or 250.50." });
      return;
    }
    setSending(true);
    setResult(null);
    try {
      // The API checks the rules. The form does not repeat them, so they cannot disagree.
      await sendMoney(account.id, to, paisa);
      const name = accounts.find((a) => a.id === to)?.name;
      setResult({ ok: true, text: `Sent ${formatPaisa(paisa)} to ${name}.` });
      setAmount("");
    } catch (error) {
      setResult({ ok: false, text: error instanceof Error ? error.message : "Something went wrong." });
    }
    // After an error too: if the answer got lost, the history shows whether the money moved.
    await onDone();
    setSending(false);
  }

  return (
    <form onSubmit={submit} noValidate className="@container rounded-md bg-sheet p-5 sm:p-8">
      <h2 className="mb-5 text-xl font-bold">Send money</h2>
      <div className="grid gap-5 @md:grid-cols-2">
        <div className="grid min-w-0 gap-1.5">
          <span aria-hidden>To</span>
          <AccountSelect label="To" accounts={others} value={to} onChange={setTo} className="w-full border-soft bg-white" />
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
            className="h-12 w-full rounded-md border border-soft bg-white px-3 text-lg tabular-nums"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={sending}
        className="mt-6 min-h-12 w-full cursor-pointer rounded-md bg-ink py-3 text-lg font-semibold text-white hover:bg-black disabled:cursor-default disabled:opacity-60"
      >
        {sending ? "Sending…" : "Send money"}
      </button>
      {/* Always on the page, so screen readers announce the text when it changes. */}
      <p id="send-result" role="status" className={`mt-4 min-h-7 font-medium ${result?.ok ? "text-gain" : "text-alert"}`}>
        {result?.text}
      </p>
    </form>
  );
}
