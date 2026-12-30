/** 5005 becomes "৳50.05". Only for showing: we never do math on the result. */
export function formatPaisa(paisa: number): string {
  const taka = Math.floor(paisa / 100).toLocaleString("en-US");
  const rest = String(paisa % 100).padStart(2, "0");
  return `৳${taka}.${rest}`;
}

/**
 * Turns what a person typed, such as "250.5", into whole paisa: 25050.
 * Returns null if it is not an amount.
 *
 * We read the digits as text. `Number("1.15") * 100` is 114.99999999999999.
 */
export function parseTaka(text: string): number | null {
  const match = /^(\d{1,10})(?:\.(\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;
  const [, taka = "0", rest = ""] = match;
  return Number(taka) * 100 + Number(rest.padEnd(2, "0"));
}

/** 74950 becomes "749.50": the way a person would type it, for the form. */
export function toInput(paisa: number): string {
  return `${Math.floor(paisa / 100)}.${String(paisa % 100).padStart(2, "0")}`;
}
