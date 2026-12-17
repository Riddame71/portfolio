import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Page-level metadata. Next.js merges `openGraph`/`twitter` shallowly, so each
 * page supplies the complete objects instead of relying on the root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : site.title;
  const desc = description ?? site.description;
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      title: fullTitle,
      description: desc,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
    },
  };
}
