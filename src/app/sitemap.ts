import type { MetadataRoute } from "next";
import { demoMode, profile } from "@/content/profile";
import { pageUrl } from "@/lib/meta";
import { projects } from "@/content/projects";
import { getPosts } from "@/lib/posts";
import { navigation } from "@/content/navigation";
import { certifications } from "@/content/certifications";
import { creations } from "@/content/creations";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (demoMode || !profile.siteUrl) return [];
  const paths = [
    "/",
    ...(profile.journey.length ? ["/journey"] : []),
    ...(certifications.length ? ["/certifications"] : []),
    ...(creations.length ? ["/creations"] : []),
    "/privacy",
    ...navigation.map((n) => n.href),
    ...projects.filter((p) => !p.demo).map((p) => "/projects/" + p.slug),
    ...getPosts()
      .filter((p) => !p.demo)
      .map((p) => "/blogs/" + p.slug),
  ];
  return [...new Set(paths)].map((path) => ({ url: pageUrl(path) }));
}
