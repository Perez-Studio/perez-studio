import type { ReactNode } from "react";

type Entry = { name: string; years?: string; detail: string; mark: ReactNode };

// Rows with a small picture, a name, the years and a line of detail.
export function EntryList({ entries, small = false }: { entries: Entry[]; small?: boolean }) {
  const columns = small
    ? "grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4.5"
    : "grid-cols-[3rem_minmax(0,1fr)_auto] gap-x-3.5 tablet:grid-cols-[3.5rem_minmax(0,1fr)_auto] tablet:gap-x-4.5";
  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.name} className={`border-line grid gap-y-0.5 border-t py-5 ${columns}`}>
          <span className={small ? "" : "row-span-2"}>{entry.mark}</span>
          <h3 className="text-[1em] leading-normal font-semibold tracking-normal">{entry.name}</h3>
          {entry.years ? <span className="text-quiet">{entry.years}</span> : null}
          <p className="text-quiet col-start-2 -col-end-1 mt-1">{entry.detail}</p>
        </li>
      ))}
    </ul>
  );
}
