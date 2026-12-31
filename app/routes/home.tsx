import { Link } from "react-router";
import { Band } from "~/components/Band";
import { DesignAndCode } from "~/components/DesignAndCode";
import { Icon } from "~/components/Icon";
import { ProjectCard } from "~/components/ProjectCard";
import { StoryRow } from "~/components/StoryRow";
import { WavingCharacter } from "~/components/WavingCharacter";
import { home } from "~/content/home";
import { images } from "~/content/images";
import { projects } from "~/content/projects";
import { site } from "~/content/site";
import { pageMeta } from "~/lib/seo";
import { buttonPrimary, buttonQuiet, buttonRaised, lead } from "~/styles/classes";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = ({ matches }) =>
  pageMeta({ path: "/", description: site.description, matches });

export default function Home() {
  const { halves } = home;
  return (
    <>
      <Band tone="gray" space="art" labelledBy="home-title">
        <div className="grid justify-items-center gap-5 pt-2 text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mb-3.5 w-[clamp(5rem,7.4vw,6rem)]"
          >
            <path className="intro-stem opacity-45" d="M24 15V85" />
            <path className="intro-chevron" d="M76 17L46 50L76 83" />
          </svg>
          <h1 id="home-title">{home.title}</h1>
          <p className={lead}>
            {home.lead[0]}
            <br />
            {home.lead[1]}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Link to="/projects" viewTransition className={buttonPrimary}>
              {home.work}
              <Icon name="arrow-right" />
            </Link>
            <Link to="/contact" viewTransition className={buttonRaised}>
              <Icon name="mail" />
              {home.contact}
            </Link>
          </div>
        </div>
        <WavingCharacter image={images.characterWave} alt={home.character} />
      </Band>

      <Band labelledBy="featured">
        <h2 id="featured" className="mb-[clamp(1.75rem,4vw,3rem)]">
          {home.featured}
        </h2>
        <div className="stack">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <ProjectCard key={project.slug} project={project} size="page" first={index === 0} />
            ))}
        </div>
        <div className="grid justify-items-center pt-[clamp(2rem,5vw,3.5rem)]">
          <Link to="/projects" viewTransition className={buttonQuiet}>
            {home.allProjects}
            <Icon name="arrow-right" />
          </Link>
        </div>
      </Band>

      <Band tone="gray" labelledBy="halves">
        <StoryRow heading={halves.heading} id="halves">
          <p className="text-[clamp(1.125rem,1.6vw,1.25rem)] leading-[1.55]">{halves.body}</p>
        </StoryRow>
        <div className="tablet:grid-cols-2 mt-[clamp(2rem,4.5vw,3.5rem)] grid gap-[clamp(1rem,2.4vw,1.75rem)]">
          <Link to="/about" viewTransition className="half" aria-label={halves.about}>
            <span aria-hidden="true">
              <DesignAndCode />
              {/* The title crosses from the light half to the dark one, so each half has a copy. */}
              <span className="half-title art-design-title">
                {halves.about}
                <Icon name="arrow-right" size={24} />
              </span>
              <span className="half-title art-editor-title">
                {halves.about}
                <Icon name="arrow-right" size={24} />
              </span>
            </span>
          </Link>
          <Link to="/about#experience" viewTransition className="half bg-raised">
            <span className="half-title">
              {halves.experience}
              <Icon name="arrow-right" size={24} />
            </span>
            <span className="tool-rows">
              {halves.toolRows.map((row) => (
                <span key={row[0]?.src}>
                  {row.map((image) => (
                    <img key={image.src} src={image.src} width="104" height="104" alt="" />
                  ))}
                </span>
              ))}
            </span>
          </Link>
        </div>
      </Band>
    </>
  );
}
