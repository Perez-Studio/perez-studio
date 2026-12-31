import { useRef } from "react";
import { Band } from "~/components/Band";
import { CharacterPicture } from "~/components/CharacterPicture";
import { CopyEmail } from "~/components/CopyEmail";
import { PageIntro } from "~/components/PageIntro";
import { contact } from "~/content/contact";
import { images } from "~/content/images";
import { cleanIdea, mailLink } from "~/lib/idea";
import { pageMeta } from "~/lib/seo";
import { lead } from "~/styles/classes";
import type { Route } from "./+types/contact";

export const meta: Route.MetaFunction = ({ matches }) =>
  pageMeta({
    path: "/contact",
    matches,
    title: contact.pageTitle,
    description: contact.description,
  });

// The "I'm building" box posts here. Nothing is stored or logged; the words
// only come back as part of the email link.
export async function action({ request }: Route.ActionArgs) {
  return { idea: cleanIdea((await request.formData()).get("idea")) };
}

export default function Contact({ actionData }: Route.ComponentProps) {
  const address = useRef<HTMLAnchorElement>(null);
  const idea = actionData?.idea ?? "";
  return (
    <>
      <PageIntro title={contact.title} line={contact.lead}>
        <CharacterPicture image={images.characterCall} alt={contact.character} />
      </PageIntro>
      <Band label={contact.emailLabel}>
        <div className="@container grid justify-items-start gap-[clamp(1.25rem,2.6vw,2rem)]">
          {/* Sized by the column, so the address always fits on one line. */}
          <a
            ref={address}
            href={mailLink(idea)}
            className="decoration-line min-h-11 text-[9.7cqi] leading-[1.2] font-semibold tracking-[-0.04em] whitespace-nowrap underline decoration-[0.05em] underline-offset-[0.16em] transition-[text-decoration-color] duration-200 hover:decoration-current"
          >
            {contact.email}
          </a>
          {idea ? <p className={`wrap-anywhere ${lead}`}>{contact.note(idea)}</p> : null}
          <CopyEmail address={address} />
        </div>
      </Band>
    </>
  );
}
