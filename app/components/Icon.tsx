import { type IconName, icons } from "./icon-shapes";

// Always decorative: the text beside it, or its link's name, carries the meaning.
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const shape = icons[name];
  return (
    <svg
      aria-hidden="true"
      className="flex-none"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      {"fill" in shape ? <path d={shape.fill} fill="currentColor" fillOpacity="0.12" /> : null}
      <path
        d={shape.line}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
