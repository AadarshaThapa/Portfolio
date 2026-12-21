import { demoMode, profile } from "@/content/profile";
import { words } from "@/content/labels";
import { navigation, showcase } from "@/content/navigation";
import { base, pageUrl } from "@/lib/meta";
import type { Post } from "@/lib/posts";
import type { Project } from "@/content/projects";

const url = (path: string) => new URL(path, base).href;
const person = {
  "@type": "Person",
  "@id": url("/#person"),
  name: profile.name,
  url: url("/"),
  sameAs: profile.socials.map((s) => s.href).filter(Boolean),
};
export function Schema({ post, project }: { post?: Post; project?: Project }) {
  if (demoMode || !profile.siteUrl || post?.demo || project?.demo) return null;
  const graph: object[] = [];
  const item = post || project;
  if (!item) {
    graph.push(person, {
      "@type": "WebSite",
      "@id": url("/#website"),
      name: profile.name,
      url: url("/"),
      author: { "@id": person["@id"] },
    });
  } else {
    const group = post ? "/blogs" : "/projects";
    const path = group + "/" + item.slug;
    const section = [...navigation, ...showcase].find((n) => n.href === group);
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        [words.home, "/"],
        [section?.label || group.slice(1), group],
        [item.title, path],
      ].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: pageUrl(href) })),
    });
    if (post)
      graph.push({
        "@type": "Article",
        headline: post.title,
        datePublished: post.date,
        author: person,
        description: post.excerpt,
        image: url(post.cover.src),
        mainEntityOfPage: pageUrl(path),
      });
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
