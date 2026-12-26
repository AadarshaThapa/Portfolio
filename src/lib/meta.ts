import type { Metadata } from "next";
import { demoMode, profile } from "@/content/profile";
import { words } from "@/content/labels";

export const base = profile.siteUrl ? new URL(profile.siteUrl) : new URL("http://localhost:3000");

// Exported pages are served from directories on GitHub Pages.
export function pageUrl(path: string) {
  const url = new URL(path, base);
  if (process.env.STATIC_EXPORT === "true" && !url.pathname.endsWith("/")) url.pathname += "/";
  return url.href;
}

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
          url: new URL("/social.png", base).href,
          width: 1200,
          height: 630,
          alt: [profile.name, profile.roles[0]?.join(" ")].filter(Boolean).join(" — "),
        },
      ];
  const fullTitle =
    path === "/" || !profile.name || title.includes(profile.name) ? title : `${title} | ${profile.name}`;
  const canonical = pageUrl(path);
  return {
    title: fullTitle,
    description,
    metadataBase: base,
    alternates: { canonical },
    robots: demoMode || !profile.siteUrl ? { index: false, follow: false } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: profile.name,
      images,
      type: path.startsWith("/blogs/") ? "article" : "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
