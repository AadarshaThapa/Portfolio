import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { marqueeSkills, skillGroups, skills } from "@/content/skills";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { certifications } from "@/content/certifications";
import { creations } from "@/content/creations";
import { headings } from "@/content/inside-labels";
import { navigation } from "@/content/navigation";
import { research } from "@/content/research";
import { words } from "@/content/labels";
import { getPosts } from "./posts";

export type Entry = { path: string; title: string; detail: string; keywords?: string };
// Ship a short index of public records. The search field never sends the query to a server.
export function searchIndex(): Entry[] {
  const posts = getPosts();
  const info = (path: string) => navigation.find((n) => n.href === path)?.label || path.slice(1);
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
      path: "/research",
      title: info("/research"),
      detail: research.map((topic) => topic.area).join(" · "),
      keywords: [
        headings.research.summary,
        ...research.flatMap(({ project, context, question }) => [project.title, context, question]),
      ].join(" "),
    },
    {
      path: "/blogs",
      title: info("/blogs"),
      detail: posts[0]?.title || "",
      keywords: "blogs " + words.writing + " " + words.all,
    },
    {
      path: "/contact",
      title: info("/contact"),
      detail: profile.email || profile.location,
      keywords: [
        words.email,
        profile.location,
        ...profile.socials.map((s) => s.label),
        ...(profile.openToWork
          ? [
              words.availability,
              "hire hiring jobs job offer opportunity introduction recruiting availability",
            ]
          : []),
      ].join(" "),
    },
    {
      path: "/certifications",
      title: headings.certifications.label,
      detail: certifications.map((c) => c.title).join(" · "),
      keywords: certifications.map((c) => c.issuer).join(" ") + " degrees certifications certificates CGPA",
    },
    {
      path: "/projects#creations",
      title: headings.creations.label,
      detail: creations.map((c) => c.title).join(" · "),
      keywords: headings.creations.title,
    },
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
      keywords: [...p.stack, ...p.categories, ...(p.keywords ?? [])].join(" "),
    })),
    ...posts.map((p) => ({
      path: "/blogs/" + p.slug,
      title: p.title,
      detail: p.excerpt,
      keywords: p.tags.join(" "),
    })),
  ];
  return entries.filter(
    (e) =>
      (e.path !== "/certifications" || certifications.length > 0) &&
      (e.path !== "/projects#creations" || creations.length > 0) &&
      (e.path !== "/journey" || profile.journey.length > 0),
  );
}
