import type { Account, Transfer } from "../lib/api";
import { totalsFor } from "../lib/calc";
import { formatPaisa } from "../lib/money";
import { useCountUp } from "../lib/motion";
import { AccountSelect } from "./account-select";

type Props = { account: Account; accounts: Account[]; transfers: Transfer[]; onSwitch: (id: number) => void };

export function WalletSummary({ account, accounts, transfers, onSwitch }: Props) {
  const { sent, received } = totalsFor(account.id, transfers);
  return (
    <section aria-label="Wallet" className="@container">
      <div className="flex items-center gap-3 text-lg">
        <span className="shrink-0">Wallet of</span>
        <AccountSelect
          label="Wallet of"
          accounts={accounts}
          value={account.id}
          onChange={onSwitch}
          showBalance
          className="border-field bg-panel font-semibold"
        />
      </div>
      {/* The size follows the width of this column (cqi), so long balances still fit on a phone. */}
      <p className="mt-5 text-[clamp(2.25rem,15cqi,6.5rem)] leading-none font-semibold tracking-tight">
        <Money paisa={account.paisa} />
      </p>
      <dl className="mt-6 flex flex-wrap gap-x-12 gap-y-3">
        <div>
          <dt className="text-soft">Sent in total</dt>
          <dd className="text-2xl font-semibold"><Money paisa={sent} /></dd>
        </div>
        <div>
          <dt className="text-soft">Received in total</dt>
          <dd className="text-2xl font-semibold"><Money paisa={received} /></dd>
        </div>
      </dl>
    </section>
  );
}

/** Counts up or down when the amount changes. Screen readers only hear the final amount. */
function Money({ paisa }: { paisa: number }) {
  const shown = useCountUp(paisa);
  return (
    <>
      <span aria-hidden className="tabular-nums">{formatPaisa(shown)}</span>
      <span className="sr-only">{formatPaisa(paisa)}</span>
    </>
  );
}
