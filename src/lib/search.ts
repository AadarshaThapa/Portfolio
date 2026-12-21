import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { marqueeSkills, skillGroups, skills } from "@/content/skills";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { certifications } from "@/content/certifications";
import { creations } from "@/content/creations";
import { navigation, showcase } from "@/content/navigation";
import { words } from "@/content/labels";
import { getPosts } from "./posts";

export type Entry = { path: string; title: string; detail: string; keywords?: string };
// Ship a short index of public records. The search field never sends the query to a server.
export function searchIndex(): Entry[] {
  const posts = getPosts();
  const info = (path: string) =>
    [...navigation, ...showcase].find((n) => n.href === path)?.label || path.slice(1);
  const entries: Entry[] = [
    {
      path: "/about",
      title: info("/about") + " · " + profile.name,
      detail: profile.pitch || profile.roles[0]?.join(" ") || "",
      keywords:
        "education degree " + education.flatMap((e) => [e.organization, e.role, ...e.highlights]).join(" "),
    },
    {
      path: "/projects",
      title: info("/projects"),
      detail: projects.map((p) => p.title).join(" · "),
      keywords: words.selected,
    },
    {
      path: "/experience",
      title: info("/experience"),
      detail: experience.map((e) => e.role).join(" · "),
      keywords: experience.map((e) => e.organization).join(" ") + " " + words.resume + " resume work",
    },
    {
      path: "/blogs",
      title: info("/blogs"),
      detail: posts[0]?.title || "",
      keywords: words.writing + " " + words.all,
    },
    {
      path: "/contact",
      title: info("/contact"),
      detail: profile.email || profile.location,
      keywords: words.email + " " + profile.location + " " + profile.socials.map((s) => s.label).join(" "),
    },
    {
      path: "/certifications",
      title: info("/certifications"),
      detail: certifications.length + " " + words.credentials,
      keywords: certifications.map((c) => c.title + " " + c.issuer).join(" ") + " certificates",
    },
    { path: "/creations", title: info("/creations"), detail: creations.map((c) => c.title).join(" · ") },
    { path: "/journey", title: words.journey, detail: profile.journey[0]?.title || "" },
    ...(skills.length
      ? [
          {
            path: "/about#skills",
            title: words.technicalSkills,
            detail: marqueeSkills.join(" · "),
            keywords: "tools technology technologies stack",
          },
          ...skillGroups.map(({ id, title, items }) => ({
            path: "/about#skills-" + id,
            title,
            detail: items.join(" · "),
            keywords: items.join(" "),
          })),
        ]
      : []),
    ...projects.map((p) => ({
      path: "/projects/" + p.slug,
      title: p.title,
      detail: p.summary.replaceAll("**", ""),
      keywords: p.stack.concat(p.categories).join(" "),
    })),
    ...posts.map((p) => ({
      path: "/blogs/" + p.slug,
      title: p.title,
      detail: p.excerpt,
      keywords: p.tags.join(" "),
    })),
  ];
  return entries.filter((e) => e.path !== "/certifications" || certifications.length > 0);
}
