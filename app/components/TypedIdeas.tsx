import { useEffect, useRef, useState } from "react";
import { ideaBox } from "~/content/home";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// The logo's cursor types a few ideas over the empty field, then rests on the
// last. It stays still for people who prefer less motion, and CSS hides it as
// soon as the field is in use.
export function TypedIdeas() {
  const box = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(ideaBox.ideas[0]);
  const [resting, setResting] = useState(false);

  useEffect(() => {
    const element = box.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Each run gets a number; a newer run, or leaving the screen, ends it.
    let run = 0;

    async function type() {
      const mine = ++run;
      const stopped = () => mine !== run;
      setResting(false);
      for (const [index, idea] of ideaBox.ideas.entries()) {
        for (let end = 1; end <= idea.length; end++) {
          if (stopped()) return;
          setText(idea.slice(0, end));
          await wait(65);
        }
        if (index === ideaBox.ideas.length - 1) break;
        await wait(1100);
        for (let end = idea.length - 1; end >= 0; end--) {
          if (stopped()) return;
          setText(idea.slice(0, end));
          await wait(28);
        }
        await wait(250);
      }
      if (!stopped()) setResting(true);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) type();
        else run++;
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      run++;
      observer.disconnect();
    };
  }, []);

  return (
    <span
      ref={box}
      aria-hidden="true"
      className="text-panel-ghost pointer-events-none absolute inset-x-0 top-0 flex items-center whitespace-nowrap peer-focus:hidden peer-[:not(:placeholder-shown)]:hidden"
    >
      {text}
      <span
        className={`ml-[0.08em] h-[0.9em] w-[0.1em] flex-none rounded-full bg-current ${resting ? "animate-rest" : ""}`}
      />
    </span>
  );
}
