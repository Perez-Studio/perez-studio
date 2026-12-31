import { Band } from "~/components/Band";
import { CharacterPicture } from "~/components/CharacterPicture";
import { EntryList } from "~/components/EntryList";
import { Icon } from "~/components/Icon";
import { PageIntro } from "~/components/PageIntro";
import { Photo } from "~/components/Photo";
import { StoryRow } from "~/components/StoryRow";
import { Toolkit } from "~/components/Toolkit";
import { about } from "~/content/about";
import { images } from "~/content/images";
import { pageMeta } from "~/lib/seo";
import type { Route } from "./+types/about";

export const meta: Route.MetaFunction = ({ matches }) =>
  pageMeta({ path: "/about", matches, title: about.pageTitle, description: about.description });

const mark = "size-12 rounded-[24%] shadow-logo ring-1 ring-edge tablet:size-14";

export default function About() {
  const { story, experience, education, places, values } = about;
  return (
    <>
      <PageIntro title={about.title} line={about.lead}>
        <CharacterPicture image={images.characterLaptop} alt={about.character} />
      </PageIntro>

      <Band labelledBy="story">
        <StoryRow heading={story.heading} id="story">
          {story.body.map((text) => (
            <p key={text} className="text-[clamp(1.125rem,1.6vw,1.25rem)] leading-[1.55]">
              {text}
            </p>
          ))}
        </StoryRow>
      </Band>

      <Band tone="gray" label={about.background}>
        <div className="stack">
          <StoryRow
            heading={experience.heading}
            id="experience"
            aside={
              <a
                href={experience.link.href}
                className="decoration-quiet inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-1 underline-offset-4 hover:decoration-current"
              >
                {experience.link.label}
                <Icon name="open-link" size={18} />
              </a>
            }
          >
            <EntryList
              entries={experience.jobs.map(({ logo, ...job }) => ({
                ...job,
                mark: (
                  <img
                    src={logo.src}
                    width="56"
                    height="56"
                    alt=""
                    loading="lazy"
                    className={mark}
                  />
                ),
              }))}
            />
          </StoryRow>
          <StoryRow heading={education.heading}>
            <EntryList
              entries={education.entries.map(({ icon, ...entry }) => ({
                ...entry,
                mark: (
                  <span className={`bg-raised grid place-items-center ${mark}`}>
                    <Icon name={icon} size={28} />
                  </span>
                ),
              }))}
            />
          </StoryRow>
          <div>
            <h2 className="mb-[clamp(1.75rem,4vw,3rem)]">{about.toolkit}</h2>
            <Toolkit />
          </div>
        </div>
      </Band>

      <Band labelledBy="places">
        <h2 id="places" className="mb-[clamp(1.75rem,4vw,3rem)]">
          {places.heading}
        </h2>
        <ul className="tablet:grid-cols-3 grid gap-[clamp(1.5rem,3vw,2.5rem)]">
          {places.list.map((place) => (
            <li key={place.name}>
              <Photo
                image={place.image}
                alt={place.image.alt}
                size="third"
                className="mb-3.5 rounded-[18px]"
              />
              <h3>{place.name}</h3>
              <p className="text-quiet leading-[1.35]">{place.years}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="gray" labelledBy="values">
        <StoryRow heading={values.heading} id="values">
          <EntryList
            small
            entries={values.list.map(({ icon, ...value }) => ({
              ...value,
              mark: <Icon name={icon} size={28} />,
            }))}
          />
        </StoryRow>
      </Band>
    </>
  );
}
