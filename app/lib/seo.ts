import type { MetaDescriptor } from "react-router";
import { site } from "~/content/site";

export function pageMeta(page: { title: string; description: string }): MetaDescriptor[] {
  return [
    { title: `${page.title} – ${site.name}` },
    { name: "description", content: page.description },
  ];
}
