import type { ReactNode } from "react";

const tones = { plain: "", gray: "bg-surface" };

// A full-width section. Neighbors alternate tones so they never blend together.
export function Band({
  tone = "plain",
  labelledBy,
  children,
}: {
  tone?: keyof typeof tones;
  labelledBy: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`py-[clamp(3.5rem,7.5vw,6.5rem)] ${tones[tone]}`}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}
