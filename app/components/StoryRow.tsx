import type { ReactNode } from "react";

// A heading on the left with its text on the right; stacked on phones.
export function StoryRow({
  heading,
  id,
  aside,
  children,
}: {
  heading: string;
  id?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="tablet:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] grid gap-x-[clamp(1.5rem,5vw,5rem)] gap-y-4.5">
      <div className="grid content-start justify-items-start gap-5.5">
        <h2 id={id}>{heading}</h2>
        {aside}
      </div>
      <div className="grid content-start gap-4.5">{children}</div>
    </div>
  );
}
