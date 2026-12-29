import type { MetaDescriptor } from "react-router";
import { projects } from "~/content/projects";
import { site } from "~/content/site";

// Every page search engines should know.
export const PAGES = [
  "/",
  "/projects",
  ...projects.map((project) => `/projects/${project.slug}`),
  "/about",
  "/contact",
];

type Page = {
  path: string;
  // Home has none: its title is the site's name and tagline.
  title?: string;
  description: string;
  // A picture in public/share, without ".jpg".
  share?: string;
  matches: readonly unknown[];
};

function findSiteUrl(matches: readonly unknown[]): string {
  const root = matches[0] as { loaderData?: { siteUrl?: string } } | undefined;
  return root?.loaderData?.siteUrl ?? "";
}

export function pageMeta({
  path,
  title,
  description,
  share = "site",
  matches,
}: Page): MetaDescriptor[] {
  const siteUrl = findSiteUrl(matches);
  const url = siteUrl + path;
  const heading = title ?? `${site.name}. ${site.tagline}`;
  return [
    { title: title ? `${title} – ${site.name}` : heading },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: heading },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: `${siteUrl}/share/${share}.jpg` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: heading },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
