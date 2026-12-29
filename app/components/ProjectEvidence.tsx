import type { Project } from "~/content/projects";
import { Icon } from "./Icon";

// What the project shows for itself: results, features or pictures.
export function ProjectEvidence({ project }: { project: Project }) {
  const { numbers, features, gallery } = project;
  return (
    <div className="stack">
      {numbers.length ? (
        <ul className="tablet:grid-cols-3 grid gap-[clamp(1.5rem,3vw,2.5rem)]">
          {numbers.map((item) => (
            <li key={item.label} className="grid content-start gap-2">
              <Icon name={item.icon} size={32} />
              <span className="text-[clamp(2.75rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.045em]">
                {item.value}
              </span>
              <span className="text-quiet">{item.label}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {features.map((feature) => (
        <section
          key={feature.heading}
          className="group tablet:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] tablet:even:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] grid items-center gap-[clamp(1.25rem,4vw,4rem)]"
        >
          <div className="shot tablet:group-even:order-2">
            <img
              src={feature.image.src}
              width={feature.image.width}
              height={feature.image.height}
              alt={feature.image.alt}
              loading="lazy"
              className="w-full"
            />
          </div>
          <div className="grid gap-2.5">
            <Icon name={feature.icon} size={32} />
            <h2 className="text-[clamp(1.375rem,2.4vw,1.875rem)] tracking-[-0.025em]">
              {feature.heading}
            </h2>
            <p className="text-quiet">{feature.body}</p>
          </div>
        </section>
      ))}

      {gallery.length ? (
        <ul className="tablet:grid-cols-3 tablet:gap-[clamp(1.5rem,3vw,2.5rem)] grid grid-cols-2 gap-3.5">
          {gallery.map((image) => (
            <li key={image.src} className="bg-surface overflow-hidden rounded-[18px]">
              <img
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                loading="lazy"
                className="w-full"
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
