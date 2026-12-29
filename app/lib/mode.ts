// Light, dark or auto. Auto follows the device and is never stored.
export const modes = ["light", "dark", "auto"] as const;
export type Mode = (typeof modes)[number];

export const MODE_PATH = "/mode";

const ONE_YEAR = 60 * 60 * 24 * 365;

// Browsers can't read CSS tokens in <meta name="theme-color">, so these repeat
// --page from tokens.css. A test keeps them the same.
export const THEME_COLOR = { light: "#ffffff", dark: "#0c0c0d" } as const;

export function parseMode(value: unknown): Mode {
  return value === "light" || value === "dark" ? value : "auto";
}

export function readMode(cookieHeader: string | null): Mode {
  const pair = cookieHeader?.split(";").find((part) => part.trim().startsWith("mode="));
  return parseMode(pair?.trim().slice("mode=".length));
}

// Set by the server because Safari forgets cookies set by scripts after a week.
export function modeCookie(mode: Mode, secure: boolean): string {
  const age = mode === "auto" ? 0 : ONE_YEAR;
  const value = mode === "auto" ? "" : mode;
  return `mode=${value}; Path=/; Max-Age=${age}; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`;
}
