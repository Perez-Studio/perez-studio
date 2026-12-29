import { type RefObject, useEffect, useState } from "react";
import { contact } from "~/content/contact";
import { buttonPrimary } from "~/styles/classes";
import { Icon } from "./Icon";

type State = "ready" | "copied" | "selected";

const faces = {
  ready: { icon: "copy-file", text: contact.copy, status: "" },
  copied: { icon: "checkmark", text: contact.copied, status: contact.copiedStatus },
  selected: { icon: "copy-file", text: contact.selected, status: contact.selectedStatus },
} as const;

// Copies the address. If the browser refuses, it selects the address on the
// page instead, ready to copy by hand.
export function CopyEmail({ address }: { address: RefObject<HTMLElement | null> }) {
  const [state, setState] = useState<State>("ready");

  useEffect(() => {
    if (state === "ready") return;
    const timer = setTimeout(() => setState("ready"), 2200);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setState("copied");
    } catch {
      if (address.current) getSelection()?.selectAllChildren(address.current);
      setState("selected");
    }
  }

  const face = faces[state];
  return (
    <div className="noscript:hidden">
      <button type="button" onClick={copy} className={buttonPrimary}>
        <Icon name={face.icon} />
        {face.text}
      </button>
      <span role="status" className="sr-only">
        {face.status}
      </span>
    </div>
  );
}
