import { type PointerEvent, useState } from "react";
import type { Account, Transfer } from "../lib/api";
import { balanceHistory } from "../lib/calc";
import { formatPaisa } from "../lib/money";
import { localTime } from "../lib/time";

type Props = { account: Account; transfers: Transfer[] };

/** The balance after each transfer. The history next to it has the same facts as text. */
export function BalanceChart({ account, transfers }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const points = balanceHistory(account, transfers);
  const last = points.length - 1;
  const top = Math.max(1, ...points.map((p) => p.paisa));

  // Both in percent of the drawing. The line starts at zero, so its height is honest.
  const x = (i: number) => (last === 0 ? 0 : (i / last) * 100);
  const y = (paisa: number) => 100 - (paisa / top) * 100;

  // Money moves all at once, so the line goes in steps and not in slopes.
  const line = points.map((p, i) => (i === 0 ? `M0 ${y(p.paisa)}` : `H${x(i)}V${y(p.paisa)}`)).join("");

  const shown = Math.min(picked ?? last, last);
  const point = points[shown];

  function pick(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const part = (event.clientX - box.left) / box.width;
    setPicked(Math.round(Math.min(1, Math.max(0, part)) * last));
  }

  return (
    <section aria-labelledby="chart" className="min-w-0">
      <h2 id="chart" className="mb-3 text-xl font-bold">Balance over time</h2>
      {last === 0 || !point ? (
        <p className="text-soft">The line starts with the first transfer.</p>
      ) : (
        <>
          <p className="min-h-14">
            <span className="block text-lg font-semibold tabular-nums">{formatPaisa(point.paisa)}</span>
            <span className="text-soft">{point.sentAt ? localTime(point.sentAt) : "Before these transfers"}</span>
          </p>
          <div
            role="img"
            aria-label={`From ${formatPaisa(points[0]?.paisa ?? 0)} to ${formatPaisa(account.paisa)} in ${last} ${last === 1 ? "transfer" : "transfers"}`}
            onPointerMove={pick}
            onPointerDown={pick}
            onPointerLeave={() => setPicked(null)}
            className="relative mt-3 h-56 touch-pan-y border-b border-field"
          >
            {/* A new key when a transfer arrives, so the line draws itself again. */}
            <svg key={account.paisa + transfers.length} viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full animate-[draw_1100ms_ease-out] overflow-visible">
              <path d={`${line}V100H0Z`} className="fill-ember/15" />
              <path d={line} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="2.5" className="stroke-ember" />
            </svg>
            {picked !== null && <span className="absolute inset-y-0 w-px bg-field" style={{ left: `${x(shown)}%` }} />}
            <span
              className="absolute size-3.5 -translate-1/2 rounded-full bg-ember ring-3 ring-page"
              style={{ left: `${x(shown)}%`, top: `${y(point.paisa)}%` }}
            />
          </div>
          <p className="mt-2 flex justify-between text-soft">
            <span>{last === 1 ? "Last transfer" : `Last ${last} transfers`}</span>
            <span className="tabular-nums">Highest {formatPaisa(top)}</span>
          </p>
        </>
      )}
    </section>
  );
}
