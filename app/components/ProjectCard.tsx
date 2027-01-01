import { Link } from "react-router";
import type { Project } from "~/content/projects";

export function ProjectCard({ project, first = false }: { project: Project; first?: boolean }) {
  const { cover } = project;
  return (
    <Link to={`/projects/${project.slug}`} viewTransition className="group block no-underline">
      <div className={`shot ${project.coverClass}`}>
        <img
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt={cover.alt}
          loading={first ? "eager" : "lazy"}
          className="w-full transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.018] group-focus-visible:scale-[1.018]"
        />
      </div>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 px-1 pt-4">
        <span className="font-semibold">{project.name}</span>
        <span className="text-quiet group-hover:text-text transition-colors duration-200">
          {project.tag}
        </span>
      </div>
    </Link>
  );
}
