import type { ReactNode } from "react";
import { lead } from "~/styles/classes";
import { Band } from "./Band";

// The gray opening of Projects, About and Contact: a title, a line, and
// optional art on the right.
export function PageIntro({
  title,
  line,
  children,
}: {
  title: string;
  line: string;
  children?: ReactNode;
}) {
  const columns = children ? "tablet:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : "";
  // On phones the art sits right under the text.
  const bottom = children
    ? "pb-5 tablet:pb-[clamp(2.5rem,7vw,6rem)]"
    : "pb-[clamp(2.5rem,7vw,6rem)]";
  return (
    <Band tone="gray" space="none" labelledBy="page-title">
      <div className={`grid items-end gap-x-[clamp(1.25rem,4vw,3.5rem)] ${columns}`}>
        <div className={`grid gap-4.5 self-center pt-[clamp(2.5rem,7vw,6rem)] ${bottom}`}>
          <h1 id="page-title" className="text-[clamp(2.5rem,5.6vw,4.25rem)]">
            {title}
          </h1>
          <p className={lead}>{line}</p>
        </div>
        {children}
      </div>
    </Band>
  );
}
