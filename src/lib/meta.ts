import type { Metadata } from "next";
import { demoMode, profile } from "@/content/profile";
import { words } from "@/content/labels";

export const base = profile.siteUrl ? new URL(profile.siteUrl) : new URL("http://localhost:3000");
export function pageMeta(
  title: string,
  path: string,
  description = words.description,
  image?: string,
): Metadata {
  const images = image
    ? [new URL(image, base).href]
    : [
        {
          url: new URL("/social", base).href,
          width: 1200,
          height: 630,
          alt: [profile.name, profile.roles[0]?.join(" ")].filter(Boolean).join(" — "),
        },
      ];
  return {
    title,
    description,
    metadataBase: base,
    alternates: { canonical: path },
    robots: demoMode || !profile.siteUrl ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      images,
      type: path.startsWith("/blogs/") ? "article" : "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
