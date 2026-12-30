import type { Account } from "../lib/api";
import { formatPaisa } from "../lib/money";
import { AccountSelect } from "./account-select";
import { Rosette } from "./rosette";

// Banknotes use a different ink for each value. Here, each account has its own.
const INKS = ["#1d4f7c", "#1c6650", "#6b3a68", "#7a4a1a"];

type Props = { account: Account; accounts: Account[]; onSwitch: (id: number) => void };

export function BalanceNote({ account, accounts, onSwitch }: Props) {
  const ink = INKS[(account.id - 1) % INKS.length];
  return (
    <section
      aria-label="Balance"
      style={{ backgroundColor: ink }}
      className="relative overflow-hidden rounded-md p-2.5 text-white transition-colors duration-500"
    >
      <Rosette seed={account.id} />
      <div className="@container relative border border-white/50 p-5 sm:px-8 sm:py-6 xl:py-8">
        <div className="flex items-center gap-3">
          <span className="shrink-0">Wallet of</span>
          <AccountSelect
            label="Wallet of"
            accounts={accounts}
            value={account.id}
            onChange={onSwitch}
            showBalance
            className="border-white/60 font-semibold focus-visible:outline-white data-open:bg-white/15"
          />
        </div>
        {/* The size follows the width of the note (cqi), so long balances still fit on a phone. */}
        <p className="mt-8 text-[clamp(1.75rem,13cqi,5rem)] leading-tight font-bold tabular-nums xl:mt-14">
          {formatPaisa(account.paisa)}
        </p>
        <p className="mt-1">Balance of account {account.id}</p>
      </div>
    </section>
  );
}
