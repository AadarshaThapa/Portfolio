import type { MetadataRoute } from "next";
import { demoMode, profile } from "@/content/profile";
import { pageUrl } from "@/lib/meta";
import { projects } from "@/content/projects";
import { getPosts } from "@/lib/posts";
import { navigation, showcase } from "@/content/navigation";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (demoMode || !profile.siteUrl) return [];
  const paths = [
    "/",
    "/journey",
    "/privacy",
    ...[...navigation, ...showcase].map((n) => n.href).filter(Boolean),
    ...projects.filter((p) => !p.demo).map((p) => "/projects/" + p.slug),
    ...getPosts()
      .filter((p) => !p.demo)
      .map((p) => "/blogs/" + p.slug),
  ];
  return [...new Set(paths)].map((path) => ({ url: pageUrl(path) }));
}
