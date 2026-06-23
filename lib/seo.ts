import type { Metadata } from "next";
import { site } from "@/content/site";

const defaultDescription =
  "Good Idea Solar partners with family farms to create long-term income through responsible solar development.";

export function createMetadata({
  title,
  description = defaultDescription,
  path = "",
  image = "/images/JSG_Sheep1.jpeg",
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = `${site.url}${path}`;
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      images: [{ url: image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
