import { Link } from "react-router";
import { type Project, projects } from "~/content/projects";

// A staggered grid of rounded tiles, with the projects in four of them. Wide
// screens use the five columns; phones place every tile again in three rows,
// so that projects still read left to right. Positions live in art.css.
type Tile = { phone: string; project?: Project; delay?: string };

const e = (phone: string): Tile => ({ phone });
const p = (index: number, phone: string, delay: string): Tile => ({
  phone,
  project: projects[index],
  delay,
});

const columns: Tile[][] = [
  [e("r1 c1"), e("r1 c3"), e("r1 c4"), e("r1 c6"), e("r1 c7")],
  [e("r2 c1"), p(0, "r1 c2", "d1"), e("r2 c2"), e("r2 c3"), e("r2 c5")],
  [e("r2 c6"), e("r2 c7"), p(2, "r2 c4", "d3"), e("r3 c1"), e("r3 c2")],
  [e("r3 c4"), e("r3 c5"), e("r3 c6"), p(1, "r1 c5", "d2"), e("r3 c7")],
  [e("off"), p(3, "r3 c3", "d4"), e("off"), e("off"), e("off")],
];

export function ProjectTiles() {
  return (
    <div className="tiles">
      {columns.map((column) => (
        <div key={column.map((tile) => tile.phone).join()}>
          {column.map(({ phone, project, delay }, row) =>
            project ? (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                viewTransition
                aria-label={project.name}
                className={`tile ${phone} ${delay}`}
              >
                <img src={project.icon.src} width="120" height="120" alt="" />
              </Link>
            ) : (
              // biome-ignore lint/suspicious/noArrayIndexKey: a fixed layout that never reorders
              <span key={row} className={`tile ${phone}`} />
            ),
          )}
        </div>
      ))}
    </div>
  );
}
