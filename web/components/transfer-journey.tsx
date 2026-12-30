import { type CSSProperties, useEffect, useRef, useState } from "react";
import type { Account, Transfer } from "../lib/api";
import { formatPaisa } from "../lib/money";

const STEPS = [
  { title: "You press Send", text: "The form already knows the rules, because Blood runs in your browser too." },
  { title: "The API checks again", text: "A browser can be changed by anyone, so the server never trusts it." },
  { title: "Both balances change", text: "In one database transaction: everything is saved, or nothing is." },
  { title: "The key is saved too", text: "If the answer gets lost, sending again does not pay twice." },
  { title: "Every window hears it", text: "The server tells all open pages, and the coins fly." },
];
const STEP_SECONDS = 0.8;

type Props = { latest: Transfer | null; accounts: Account[] };

/** What happens to a transfer, slowed down. It plays when you scroll to it, and for each real transfer. */
export function TransferJourney({ latest, accounts }: Props) {
  const section = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [again, setAgain] = useState(0);
  const nameOf = (id: number) => accounts.find((a) => a.id === id)?.name ?? `account ${id}`;

  useEffect(() => {
    if (!section.current) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setSeen(true);
        watcher.disconnect();
      },
      { threshold: 0.4 },
    );
    watcher.observe(section.current);
    return () => watcher.disconnect();
  }, []);

  const wait = (seconds: number) => ({ animationDelay: `${seconds}s` }) satisfies CSSProperties;

  return (
    <section ref={section} aria-labelledby="journey" className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h2 id="journey" className="text-3xl font-semibold tracking-tight sm:text-4xl">How a transfer travels</h2>
          <p className="mt-2 text-lg text-soft">
            {latest
              ? `The last one: ${formatPaisa(latest.paisa)} from ${nameOf(latest.from_id)} to ${nameOf(latest.to_id)}, slowed down.`
              : "Slowed down, so you can watch. Send some money and it plays again."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAgain(again + 1)}
          className="min-h-12 cursor-pointer rounded-xl bg-raised px-6 font-semibold transition-colors hover:bg-line"
        >
          Play again
        </button>
      </div>

      {/* A new key starts all animations from the beginning. */}
      <ol key={`${seen}-${again}-${latest?.id ?? 0}`} className={`mt-10 grid lg:grid-cols-5 ${seen ? "" : "invisible"}`}>
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-8 last:pb-0 lg:block lg:pr-6 lg:pb-0">
            {/* The line to the next step: down on a phone, to the right on a wide screen. */}
            {i < STEPS.length - 1 && (
              <span aria-hidden className="absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 bg-line lg:top-6 lg:right-0 lg:bottom-auto lg:left-12 lg:h-0.5 lg:w-auto lg:translate-x-0">
                <span
                  className="block size-full origin-top bg-ember [animation:fill-y_800ms_linear_both] lg:origin-left lg:[animation-name:fill-x]"
                  style={wait(i * STEP_SECONDS + 0.2)}
                />
              </span>
            )}
            <span
              className="grid size-12 animate-[light-up_350ms_ease-out_both] place-items-center rounded-full border-2 border-ember bg-ember text-xl font-bold text-page"
              style={wait(i * STEP_SECONDS)}
            >
              {i + 1}
            </span>
            <div className="lg:mt-5">
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-1 text-soft">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
