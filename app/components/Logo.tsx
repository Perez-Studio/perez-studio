import { Link } from "react-router";
import { site } from "~/content/site";

const styles = {
  header: {
    link: "mr-auto -ml-3 gap-2.5 px-3 text-[0.9375rem] tracking-[-0.01em]",
    name: "sr-only tablet:not-sr-only",
    size: 24,
  },
  footer: { link: "-mt-2.5 gap-3 text-xl tracking-[-0.02em]", name: "", size: 32 },
};

// The K mark, whose stem blinks like a text cursor on hover, and the name.
export function Logo({ place }: { place: keyof typeof styles }) {
  const style = styles[place];
  return (
    <Link
      to="/"
      className={`group text-text inline-flex min-h-11 min-w-11 items-center font-semibold no-underline ${style.link}`}
    >
      <svg
        aria-hidden="true"
        width={style.size}
        height={style.size}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path className="group-hover:animate-blink opacity-45" d="M24 15V85" />
        <path d="M76 17L46 50L76 83" />
      </svg>
      <span className={style.name}>{site.name}</span>
    </Link>
  );
}
