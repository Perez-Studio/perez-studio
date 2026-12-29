import { createContext, type RouterContext } from "react-router";

// Context keys match by identity, but server.ts loads this file from source
// while the server build bundles its own copy. A registered symbol on
// globalThis makes both copies share one key.
const key = Symbol.for("perez-studio.context.nonce");
const registry = globalThis as typeof globalThis & {
  [key]?: RouterContext<string | null>;
};
registry[key] ??= createContext<string | null>(null);

// Per-request CSP nonce for React Router's inline scripts. Null in the dev
// server, which sends no CSP.
export const nonceContext = registry[key];
