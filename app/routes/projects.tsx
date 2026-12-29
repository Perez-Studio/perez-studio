import { useSearchParams } from "react-router";
import { Band } from "~/components/Band";
import { PageIntro } from "~/components/PageIntro";
import { ProjectCard } from "~/components/ProjectCard";
import { ProjectFilters } from "~/components/ProjectFilters";
import { ProjectTiles } from "~/components/ProjectTiles";
import { filterProjects, projectsPage } from "~/content/projects";
import { pageMeta } from "~/lib/seo";
import type { Route } from "./+types/projects";

export const meta: Route.MetaFunction = ({ matches }) =>
  pageMeta({
    path: "/projects",
    title: projectsPage.title,
    description: projectsPage.description,
    matches,
  });

export default function Projects() {
  const [params] = useSearchParams();
  const { filter, shown } = filterProjects(params.get("kind"));
  return (
    <>
      <PageIntro title={projectsPage.title} line={projectsPage.lead}>
        <ProjectTiles />
      </PageIntro>
      <Band labelledBy="project-list">
        <h2 id="project-list" className="sr-only">
          {projectsPage.listLabel}
        </h2>
        <div className="stack">
          <ProjectFilters current={filter.label} />
          <p role="status" className="text-quiet text-[0.9375rem]">
            {projectsPage.count(shown.length)}
          </p>
          <ul className="stack">
            {shown.map((project, index) => (
              <li
                key={project.slug}
                className="tablet:grid-cols-[5rem_minmax(0,1fr)] desktop:grid-cols-[8.125rem_minmax(0,1fr)] grid gap-x-10 gap-y-4"
              >
                <span className="tablet:sticky tablet:top-21 self-start pt-0.5 text-[1.1875rem] font-semibold">
                  {project.year}
                </span>
                <ProjectCard project={project} size="list" first={index === 0} />
              </li>
            ))}
          </ul>
        </div>
      </Band>
    </>
  );
}
