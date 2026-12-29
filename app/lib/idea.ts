import { contact } from "~/content/contact";

export const IDEA_LIMIT = 120;

// The visitor's words, tidied to sit inside a sentence.
export function cleanIdea(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, IDEA_LIMIT)
    .replace(/[.!\s]+$/, "");
}

export function mailLink(idea: string): string {
  const address = `mailto:${contact.email}`;
  return idea ? `${address}?body=${encodeURIComponent(contact.emailStart(idea))}` : address;
}
