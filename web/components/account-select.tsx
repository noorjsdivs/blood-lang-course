"use client";

import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import type { Account } from "../lib/api";
import { formatPaisa } from "../lib/money";

type Props = {
  label: string;
  accounts: Account[];
  value: number;
  onChange: (id: number) => void;
  /** Extra classes for the button, so it can sit on the note or in the form. */
  className: string;
  showBalance?: boolean;
};

/**
 * A dropdown of accounts. Headless UI does the hard parts: arrow keys, screen readers,
 * and opening upwards when there is no room below. Tailwind does the looks.
 */
export function AccountSelect({ label, accounts, value, onChange, className, showBalance = false }: Props) {
  const selected = accounts.find((a) => a.id === value);
  return (
    <Listbox value={value} onChange={onChange}>
      <ListboxButton
        aria-label={`${label}: ${selected?.name ?? "nobody"}`}
        className={`flex min-h-12 min-w-0 cursor-pointer items-center justify-between gap-3 rounded-md border px-3 text-left text-lg ${className}`}
      >
        <span className="truncate">{selected?.name ?? "Choose"}</span>
        <Chevron />
      </ListboxButton>
      <ListboxOptions
        anchor={{ to: "bottom start", gap: 6, padding: 12 }}
        className="z-10 max-h-80! w-max min-w-(--button-width) max-w-[calc(100vw-1.5rem)] rounded-md border border-soft bg-white p-1.5 text-ink shadow-xl shadow-ink/20 focus:outline-none"
      >
        {accounts.map((a) => (
          <ListboxOption
            key={a.id}
            value={a.id}
            className="flex min-h-12 cursor-pointer items-center justify-between gap-6 rounded px-3 text-lg select-none data-focus:bg-paper data-selected:font-bold"
          >
            <span className="truncate">{a.name}</span>
            {showBalance && <span className="shrink-0 tabular-nums">{formatPaisa(a.paisa)}</span>}
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  );
}

function Chevron() {
  return (
    <svg aria-hidden viewBox="0 0 12 8" className="w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 1.5 6 6.5 11 1.5" />
    </svg>
  );
}
