import { toolkit } from "~/content/tools";

// styles/toolkit.css sets the columns for each width.
export function Toolkit() {
  return (
    <div className="@container/toolkit">
      <ul className="toolkit text-quiet grid grid-cols-3 gap-x-1 gap-y-[clamp(1.375rem,3vw,2.25rem)] text-center text-[0.8125rem] leading-[1.3]">
        {toolkit.map((tool) => (
          <li key={tool.name} className="grid content-start justify-items-center gap-3">
            <img
              src={tool.image.src}
              width="100"
              height="100"
              alt=""
              loading="lazy"
              className="shadow-icon ring-edge h-auto w-[clamp(70px,78%,100px)] rounded-[24%] ring-1"
            />
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
