import type { ReactNode } from "react";
import { Band } from "~/components/Band";
import { Icon } from "~/components/Icon";
import { NextProject } from "~/components/NextProject";
import { Photo } from "~/components/Photo";
import { ProjectEvidence } from "~/components/ProjectEvidence";
import { ProjectFacts } from "~/components/ProjectFacts";
import { StoryList } from "~/components/StoryList";
import { findProject, nextProject } from "~/content/projects";
import { pageMeta } from "~/lib/seo";
import { buttonPrimary, lead } from "~/styles/classes";
import type { Route } from "./+types/project";

export function loader({ params }: Route.LoaderArgs) {
  if (!findProject(params.slug)) throw new Response(null, { status: 404 });
  return null;
}

export const meta: Route.MetaFunction = ({ params, matches }) => {
  const project = findProject(params.slug);
  return project
    ? pageMeta({
        path: `/projects/${project.slug}`,
        title: project.name,
        description: `${project.line} ${project.tag}.`,
        share: project.slug,
        matches,
      })
    : [];
};

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = findProject(params.slug);
  if (!project) return null;
  const { cover, link } = project;
  const hasEvidence = project.numbers.length + project.features.length + project.gallery.length > 0;

  const parts: { key: string; content: ReactNode }[] = [
    {
      key: "title",
      content: (
        <div className="grid gap-4">
          <h1>{project.name}</h1>
          <p className={lead}>{project.line}</p>
          {link ? (
            <a href={link.href} className={`mt-2 justify-self-start ${buttonPrimary}`}>
              {link.label}
              <Icon name="open-link" />
            </a>
          ) : null}
        </div>
      ),
    },
    {
      key: "cover",
      content: (
        <div className="stack">
          <div className={`shot ${project.coverClass}`}>
            <Photo image={cover} alt={cover.alt} size="page" first />
          </div>
          <ProjectFacts project={project} />
        </div>
      ),
    },
    { key: "before", content: <StoryList stories={project.before} /> },
  ];
  if (hasEvidence) {
    parts.push({ key: "evidence", content: <ProjectEvidence project={project} /> });
  }
  if (project.after.length) {
    parts.push({ key: "after", content: <StoryList stories={project.after} /> });
  }

  return (
    <>
      <article>
        {parts.map(({ key, content }, index) => (
          <Band key={key} tone={index % 2 === 0 ? "gray" : "plain"}>
            {content}
          </Band>
        ))}
      </article>
      <NextProject project={nextProject(project)} />
    </>
  );
}
