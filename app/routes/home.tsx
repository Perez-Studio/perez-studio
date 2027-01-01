import { site } from "~/content/site";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () => [
  { title: `${site.name}. ${site.tagline}` },
  { name: "description", content: site.description },
];

export default function Home() {
  return (
    <main>
      <h1>{site.tagline}</h1>
    </main>
  );
}
