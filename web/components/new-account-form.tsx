import { type FormEvent, useState } from "react";
import { ApiError, createAccount } from "../lib/api";
import { formatPaisa, parseTaka } from "../lib/money";

const FIELD = "h-12 w-full rounded-xl border border-field bg-raised px-4 text-lg";

export function NewAccountForm({ onOpened }: { onOpened: () => Promise<void> }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const paisa = parseTaka(amount);
    if (paisa === null) {
      setResult({ ok: false, text: "Enter an opening balance such as 500, or 0." });
      return;
    }
    setBusy(true);
    setResult(null);
    try {
      const made = await createAccount(name, paisa);
      setResult({ ok: true, text: `${made.name} has an account with ${formatPaisa(made.paisa)}.` });
      setName("");
      setAmount("");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Something went wrong.";
      const refused = error instanceof ApiError && error.refused;
      // There is no key here, unlike with transfers, so trying again could open a second account.
      setResult({ ok: false, text: refused ? text : `${text} Look at the list before you try again.` });
    }
    await onOpened();
    setBusy(false);
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 self-start rounded-2xl bg-panel p-5 sm:p-6">
      <h2 className="text-xl font-bold">Open an account</h2>
      <label className="grid gap-1.5">
        <span>Name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} autoComplete="off" className={FIELD} />
      </label>
      <label className="grid gap-1.5">
        <span>Opening balance in taka</span>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" autoComplete="off" placeholder="500" className={`${FIELD} tabular-nums`} />
      </label>
      <button
        type="submit"
        disabled={busy}
        className="min-h-12 cursor-pointer rounded-xl bg-action py-3 text-lg font-semibold text-on-action transition active:scale-[0.98] disabled:cursor-default disabled:opacity-60"
      >
        {busy ? "Opening…" : "Open account"}
      </button>
      <p role="status" className={`min-h-7 font-medium wrap-anywhere ${result?.ok ? "text-gain" : "text-alert"}`}>{result?.text}</p>
    </form>
  );
}
