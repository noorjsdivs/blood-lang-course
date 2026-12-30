type Props = { problem: string | null; onRetry: () => void };

/** What a page shows while it has nothing to show: "Loading", or what went wrong. */
export function PageState({ problem, onRetry }: Props) {
  if (!problem) return <p className="mt-10 text-soft">Loading…</p>;
  return (
    <div role="alert" className="mt-8 rounded-2xl border border-alert bg-panel p-6">
      <p className="mb-4 text-lg">{problem}</p>
      <button type="button" onClick={onRetry} className="min-h-12 cursor-pointer rounded-xl bg-action px-6 font-semibold text-on-action">
        Try again
      </button>
    </div>
  );
}
