// Class lists shared by several components. There is no class merging, so each
// one is complete and never sets anything twice.
const button =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 font-medium no-underline transition-[opacity,transform] duration-200 hover:opacity-86 active:scale-98";

export const buttonPrimary = `${button} bg-text text-page`;
export const buttonQuiet = `${button} bg-surface text-text`;

export const lead = "max-w-[42ch] text-lead text-quiet";
