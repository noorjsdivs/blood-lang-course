/** One transfer the person wants to make. The key tells the API which requests belong together. */
export type Attempt = { to: number; paisa: number; key: string };

/**
 * Pressing Send again after a lost answer is the same transfer, so it keeps its key.
 * A different receiver or amount is a new transfer, with a new key.
 */
export function nextAttempt(unanswered: Attempt | null, to: number, paisa: number): Attempt {
  if (unanswered && unanswered.to === to && unanswered.paisa === paisa) return unanswered;
  return { to, paisa, key: crypto.randomUUID() };
}
