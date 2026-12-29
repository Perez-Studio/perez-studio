import { Link } from "react-router";
import { type Project, projectsPage } from "~/content/projects";
import { Icon } from "./Icon";

export function NextProject({ project }: { project: Project }) {
  // The arrow stays on the same line as the last word.
  const words = project.name.split(" ");
  const last = words.pop();
  return (
    <nav aria-label={projectsPage.nextLabel} className="py-[clamp(2rem,4vw,3rem)]">
      <div className="wrap">
        <Link
          to={`/projects/${project.slug}`}
          viewTransition
          className="group bg-surface tablet:flex-row tablet:items-center tablet:gap-10 flex flex-col-reverse items-start justify-between gap-6 rounded-[clamp(1.125rem,2.4vw,1.875rem)] p-[clamp(1.75rem,4.6vw,3.75rem)] no-underline focus-visible:rounded-[clamp(1.125rem,2.4vw,1.875rem)]"
        >
          <span className="grid min-w-0 gap-2.5 font-medium">
            <span>{projectsPage.nextLabel}</span>
            <span className="text-[clamp(1.875rem,4.6vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.035em]">
              {words.length ? `${words.join(" ")} ` : null}
              <span className="whitespace-nowrap">
                {last}
                <span className="ml-[0.28em] inline-block align-[-0.08em] transition-transform duration-250 group-hover:translate-x-1.5 [&_svg]:size-[0.72em]">
                  <Icon name="arrow-right" size={36} />
                </span>
              </span>
            </span>
            <span>{project.line}</span>
          </span>
          <span className="shadow-app ring-edge w-[clamp(5.25rem,13vw,10rem)] flex-none overflow-hidden rounded-[24%] ring-1 transition-transform duration-300 group-hover:-translate-y-1">
            <img
              src={project.icon.src}
              width={project.icon.width}
              height={project.icon.height}
              alt=""
              loading="lazy"
              className="aspect-square w-full scale-105 object-cover"
            />
          </span>
        </Link>
      </div>
    </nav>
  );
}
