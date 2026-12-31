import type { ReactNode } from "react";

const tones = { plain: "", gray: "bg-surface" };
const spaces = {
  normal: "py-[clamp(3.5rem,7.5vw,6.5rem)]",
  slim: "py-[clamp(2rem,4vw,3rem)]",
  // Art stands on the bottom edge.
  art: "overflow-hidden pt-[clamp(2.5rem,4.4vw,3.75rem)]",
  none: "overflow-hidden",
};

// A full-width section. Neighbors alternate tones so they never blend together.
export function Band({
  tone = "plain",
  space = "normal",
  labelledBy,
  label,
  children,
}: {
  tone?: keyof typeof tones;
  space?: keyof typeof spaces;
  labelledBy?: string;
  label?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      aria-label={label}
      className={`${spaces[space]} ${tones[tone]}`}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}
