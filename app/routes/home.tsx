import { Band } from "~/components/Band";
import { site } from "~/content/site";
import type { Route } from "./+types/home";

export const meta: Route.MetaFunction = () => [
  { title: `${site.name}. ${site.tagline}` },
  { name: "description", content: site.description },
];

export default function Home() {
  return (
    <Band labelledBy="home-title">
      <h1 id="home-title">{site.tagline}</h1>
    </Band>
  );
}
