import { Link } from "react-router";
import { filters, projectsPage } from "~/content/projects";
import { Icon } from "./Icon";

// Links rather than buttons, so a filtered list has its own address and works
// without JavaScript.
export function ProjectFilters({ current }: { current: string }) {
  return (
    <nav
      aria-label={projectsPage.filterLabel}
      className="bg-surface tablet:w-fit flex w-full rounded-[13px] p-1"
    >
      {filters.map((filter) => (
        <Link
          key={filter.label}
          to={filter.param ? `?kind=${filter.param}` : "."}
          preventScrollReset
          viewTransition
          aria-current={filter.label === current ? "true" : undefined}
          className="text-quiet hover:text-text aria-[current=true]:bg-selected aria-[current=true]:text-text aria-[current=true]:shadow-switch tablet:flex-row tablet:gap-2 tablet:py-0 tablet:pr-4.5 tablet:pl-3.75 tablet:text-base flex min-h-11 min-w-11 flex-auto flex-col items-center justify-center gap-1 rounded-[10px] px-0.5 pt-[9px] pb-[7px] text-[0.8125rem] leading-normal font-medium no-underline transition-colors duration-200"
        >
          <Icon name={filter.icon} />
          {filter.label}
        </Link>
      ))}
    </nav>
  );
}
