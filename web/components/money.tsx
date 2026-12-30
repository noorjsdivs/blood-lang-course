import { formatPaisa } from "../lib/money";
import { useCountUp } from "../lib/motion";

/** Counts up or down when the amount changes. Screen readers only hear the final amount. */
export function Money({ paisa }: { paisa: number }) {
  const shown = useCountUp(paisa);
  return (
    <>
      <span aria-hidden className="tabular-nums">{formatPaisa(shown)}</span>
      <span className="sr-only">{formatPaisa(paisa)}</span>
    </>
  );
}
