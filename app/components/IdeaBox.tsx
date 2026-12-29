import { Form } from "react-router";
import { ideaBox } from "~/content/home";
import { IDEA_LIMIT } from "~/lib/idea";
import { buttonPanel } from "~/styles/classes";
import { Icon } from "./Icon";
import { TypedIdeas } from "./TypedIdeas";

// Posts the visitor's words to the Contact page, which puts them in the email
// link. A POST keeps them out of the address bar and works without JavaScript.
export function IdeaBox() {
  return (
    <section aria-labelledby="idea-title" className="py-[clamp(3.5rem,7.5vw,6.5rem)]">
      <div className="wrap">
        <Form
          method="post"
          action="/contact"
          viewTransition
          className="bg-panel text-panel-text grid gap-[clamp(2rem,4vw,3.25rem)] rounded-[clamp(1.25rem,2.8vw,2.25rem)] px-[clamp(1.5rem,5vw,4.5rem)] py-[clamp(2.25rem,6vw,5rem)]"
        >
          <div className="flex flex-wrap items-baseline gap-x-[0.28em] gap-y-2 text-[clamp(2rem,5.4vw,4rem)] font-semibold tracking-[-0.03em]">
            <h2 id="idea-title" className="text-[1em]">
              <label htmlFor="idea">{ideaBox.label}</label>
            </h2>
            <div className="relative flex-[1_1_7.6em] leading-[1.2]">
              <input
                id="idea"
                name="idea"
                maxLength={IDEA_LIMIT}
                autoComplete="off"
                enterKeyHint="go"
                placeholder=" "
                aria-describedby="idea-help"
                className="peer border-panel-line caret-panel-ghost hover:border-panel-quiet focus:border-panel-text focus:shadow-field block w-full border-b-2 bg-transparent pb-[0.12em] transition-colors duration-200 outline-none"
              />
              <TypedIdeas />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <p id="idea-help" className="text-lead text-panel-quiet">
              {ideaBox.help}
            </p>
            <button type="submit" className={buttonPanel}>
              {ideaBox.button}
              <Icon name="arrow-right" />
            </button>
          </div>
        </Form>
      </div>
    </section>
  );
}
