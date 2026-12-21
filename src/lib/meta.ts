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
  const images = [new URL(image || "/social", base).href];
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
