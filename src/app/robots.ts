import type { MetadataRoute } from "next";
import { demoMode, profile } from "@/content/profile";
import { base } from "@/lib/meta";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (demoMode || !profile.siteUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", base).href };
}
