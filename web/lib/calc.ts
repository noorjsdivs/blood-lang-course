// All sums on this page. Everything is whole paisa, so there is no rounding.
import type { Account, Transfer } from "./api";
import type { Rules } from "./rules";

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

export type Point = { paisa: number; sentAt: string | null };

/**
 * The balance after each of the last transfers, oldest first. The first point is the balance before them.
 * We know today's balance, so we walk backwards and undo one transfer at a time.
 */
export function balanceHistory(account: Account, newestFirst: Transfer[], last = 30): Point[] {
  const points: Point[] = [];
  let paisa = account.paisa;
  for (const t of newestFirst.slice(0, last)) {
    points.push({ paisa, sentAt: t.sent_at });
    paisa += t.from_id === account.id ? t.paisa : -t.paisa;
  }
  points.push({ paisa, sentAt: null });
  return points.reverse();
}

export type Preview =
  | { answer: "ok"; left: number }
  | { answer: "invalid"; most: number }
  | { answer: "too much"; missing: number };

/** What the person sees while typing. The Blood rules decide, and this only does the sums. */
export function previewSend(rules: Rules, balance: number, paisa: number): Preview {
  const answer = rules.check(balance, paisa);
  if (answer === "ok") return { answer, left: balance - paisa };
  if (answer === "invalid") return { answer, most: rules.most };
  return { answer, missing: paisa - balance };
}
