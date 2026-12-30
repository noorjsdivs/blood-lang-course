"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { type Account, getAccounts, getTransfers, type Transfer } from "../lib/api";
import { BalanceNote } from "./balance-note";
import { SendForm } from "./send-form";
import { TransferList } from "./transfer-list";

/** One account together with its own transfers, so the page never mixes two accounts. */
type View = { account: Account; accounts: Account[]; transfers: Transfer[] };

export function Dashboard() {
  const [view, setView] = useState<View | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const wanted = useRef<number | null>(null);
  const requests = useRef(0);

  /** Loads the account the person wants to see. Without an id: the same one again. */
  const load = useCallback(async (id?: number) => {
    if (id !== undefined) wanted.current = id;
    const request = ++requests.current;
    try {
      const accounts = await getAccounts();
      const account = accounts.find((a) => a.id === wanted.current) ?? accounts[0];
      if (!account) throw new Error("There are no accounts yet. Run: blood run wallet.seed.main");
      const transfers = await getTransfers(account.id);
      // If a newer request has started since, this answer is out of date.
      if (request !== requests.current) return;
      setView({ account, accounts, transfers });
      setProblem(null);
    } catch (error) {
      if (request === requests.current) setProblem(error instanceof Error ? error.message : "Something went wrong.");
    }
  }, []);

  useEffect(() => void load(), [load]);

  if (!view) {
    if (!problem) return <p className="text-soft">Loading the wallet…</p>;
    return (
      <div role="alert" className="rounded-lg border-2 border-alert bg-sheet p-6">
        <p className="mb-4 text-lg">{problem}</p>
        <button type="button" onClick={() => void load()} className="cursor-pointer rounded-md bg-ink px-5 py-2 text-white">
          Try again
        </button>
      </div>
    );
  }

  const { account, accounts, transfers } = view;
  return (
    // Phone: one column. Tablet: the note on top, then the form next to the history.
    // Laptop and larger: the note and the form on the left, the history on the right.
    <main className="grid items-start gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-[1.15fr_1fr] xl:grid-rows-[auto_1fr] xl:gap-x-14">
      <div className="min-w-0 md:col-span-2 xl:col-span-1">
        <BalanceNote account={account} accounts={accounts} onSwitch={load} />
      </div>
      <div className="min-w-0 xl:col-start-1">
        {/* The key gives every account its own empty form. */}
        <SendForm key={account.id} account={account} accounts={accounts} onDone={() => load()} />
      </div>
      <div className="min-w-0 xl:col-start-2 xl:row-span-2 xl:row-start-1">
        {problem && <p role="alert" className="mb-4 text-alert">{problem}</p>}
        <TransferList account={account} accounts={accounts} transfers={transfers} />
      </div>
    </main>
  );
}
