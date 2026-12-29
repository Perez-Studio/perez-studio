import { type Project, projectsPage } from "~/content/projects";
import { Icon } from "./Icon";

export function ProjectFacts({ project }: { project: Project }) {
  const facts = [
    { icon: "calendar" as const, label: projectsPage.yearLabel, value: String(project.year) },
    ...project.facts,
  ];
  return (
    <dl className="border-line grid grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-x-8 gap-y-5 border-t pt-6">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-quiet grid gap-2.5 text-[0.9375rem]">
            <Icon name={fact.icon} size={24} />
            {fact.label}
          </dt>
          <dd className="mt-0.5 font-medium">{fact.value}</dd>
        </div>
      ))}
      <div>
        <dt className="text-quiet grid gap-2.5 text-[0.9375rem]">
          <Icon name="tools" size={24} />
          {projectsPage.madeWithLabel}
        </dt>
        <dd className="mt-1.5 font-medium">
          <ul className="grid gap-2.5">
            {project.madeWith.map((tool) => (
              <li key={tool.name} className="flex items-center gap-2.5">
                <img
                  src={tool.image.src}
                  width="28"
                  height="28"
                  alt=""
                  className="ring-edge flex-none rounded-[24%] ring-1"
                />
                {tool.name}
              </li>
            ))}
          </ul>
        </dd>
      </div>
    </dl>
  );
}
