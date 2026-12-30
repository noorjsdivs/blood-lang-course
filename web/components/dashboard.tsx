"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { type Account, getAccounts, getRequests, getTransfers, type MoneyRequest, type Transfer } from "../lib/api";
import { useLiveNews } from "../lib/live";
import { CoinStage } from "./coins/coin-stage";
import type { Flight } from "./coins/scene";
import { RequestList } from "./request-list";
import { SendForm } from "./send-form";
import { TransferList } from "./transfer-list";
import { WalletSummary } from "./wallet-summary";

/** One account together with its own transfers, so the page never mixes two accounts. */
type View = { account: Account; accounts: Account[]; transfers: Transfer[] };

export function Dashboard() {
  const [view, setView] = useState<View | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [open, setOpen] = useState<MoneyRequest[]>([]);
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
      const [transfers, waiting] = await Promise.all([getTransfers(account.id), getRequests()]);
      // If a newer request has started since, this answer is out of date.
      if (request !== requests.current) return;
      setView({ account, accounts, transfers });
      setOpen(waiting);
      setProblem(null);
    } catch (error) {
      if (request === requests.current) setProblem(error instanceof Error ? error.message : "Something went wrong.");
    }
  }, []);

  // Loads the wallet now, and again each time the live connection comes back.
  useEffect(() => void load(), [load]);
  useLiveNews(
    useCallback((t) => {
      setFlight({ key: t.id, from: t.from_id, to: t.to_id });
      void load();
    }, [load]),
    setOpen,
    useCallback(() => void load(), [load]),
  );

  if (!view) {
    if (!problem) return <p className="mt-10 text-soft">Loading the wallet…</p>;
    return (
      <div role="alert" className="mt-8 rounded-2xl border border-alert bg-panel p-6">
        <p className="mb-4 text-lg">{problem}</p>
        <button type="button" onClick={() => void load()} className="min-h-12 cursor-pointer rounded-xl bg-action px-6 font-semibold text-on-action">
          Try again
        </button>
      </div>
    );
  }

  const { account, accounts, transfers } = view;
  return (
    <main>
      <RequestList requests={open} accounts={accounts} onAnswered={setOpen} />
      {/* Phone: one column. Wide screens: the wallet and the form on the left, the coins on the right. */}
      <div className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr]">
        <WalletSummary account={account} accounts={accounts} transfers={transfers} onSwitch={load} />
        <div className="-my-2 min-w-0 h-[min(80vw,26rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-full lg:max-h-[40rem] lg:min-h-[28rem]">
          <CoinStage accounts={accounts} activeId={account.id} flight={flight} onPick={load} />
        </div>
        {/* The key gives every account its own empty form. */}
        <SendForm
          key={account.id}
          account={account}
          accounts={accounts}
          onDone={() => load()}
        />
        <div className="min-w-0 lg:col-span-2">
          {problem && <p role="alert" className="mb-4 text-alert">{problem}</p>}
          <TransferList account={account} accounts={accounts} transfers={transfers} />
        </div>
      </div>
    </main>
  );
}
