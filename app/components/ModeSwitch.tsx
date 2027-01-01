import { type ChangeEvent, useState } from "react";
import { useFetcher } from "react-router";
import { site } from "~/content/site";
import { MODE_PATH, type Mode, modes } from "~/lib/mode";
import { Icon } from "./Icon";

const modeIcons = { light: "light", dark: "dark", auto: "appearance" } as const;

// Three native radio buttons. The page changes at once, and the server keeps
// the choice in a cookie, so the next page load starts in the right mode.
// Without JavaScript the site follows the device and this stays hidden.
export function ModeSwitch({ mode, headingClass }: { mode: Mode; headingClass: string }) {
  const [chosen, setChosen] = useState(mode);
  const fetcher = useFetcher();

  function choose(event: ChangeEvent<HTMLInputElement>) {
    const next = modes.find((value) => value === event.currentTarget.value) ?? "auto";
    setChosen(next);
    if (next === "auto") delete document.documentElement.dataset.mode;
    else document.documentElement.dataset.mode = next;
    fetcher.submit({ mode: next }, { method: "post", action: MODE_PATH });
  }

  return (
    <fieldset className="noscript:hidden">
      <legend className={headingClass}>{site.footer.modeHeading}</legend>
      <div className="bg-well tablet:mt-1 flex w-fit rounded-[14px]">
        {modes.map((value) => (
          <label key={value} className="group relative block cursor-pointer p-1">
            <input
              type="radio"
              name="mode"
              value={value}
              checked={chosen === value}
              onChange={choose}
              autoComplete="off"
              className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
            />
            <span className="text-quiet group-hover:text-text peer-checked:bg-selected peer-checked:text-text peer-checked:shadow-switch peer-focus-visible:outline-focus pointer-events-none flex min-h-9 items-center justify-center gap-[7px] rounded-[10px] pr-[13px] pl-2.5 text-[0.9375rem] font-medium outline-offset-2 peer-focus-visible:outline-3 forced-colors:peer-checked:outline-2">
              <Icon name={modeIcons[value]} size={18} />
              {site.footer.modes[value]}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
