// All sums on this page. Everything is whole paisa, so there is no rounding.
import type { Transfer } from "./api";

export type Totals = { sent: number; received: number };

/** What this account sent and received in all its transfers. */
export function totalsFor(accountId: number, transfers: Transfer[]): Totals {
  let sent = 0;
  let received = 0;
  for (const t of transfers) {
    if (t.from_id === accountId) sent += t.paisa;
    if (t.to_id === accountId) received += t.paisa;
  }
  return { sent, received };
}

export type Preview = { ok: true; left: number } | { ok: false; missing: number };

/** What would be left after sending, or how much is missing. Only a hint: the API decides. */
export function previewSend(balance: number, paisa: number): Preview {
  return paisa <= balance ? { ok: true, left: balance - paisa } : { ok: false, missing: paisa - balance };
}
