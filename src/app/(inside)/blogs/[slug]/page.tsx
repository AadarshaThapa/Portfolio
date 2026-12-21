import { Schema } from "@/components/Schema";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import type { ElementContent, Root } from "hast";
import { ArticleControls } from "@/components/inside/ArticleControls";
import { Action, Page, Picture } from "@/components/inside/Page";
import { PostList } from "@/components/inside/PostList";
import { formatDate } from "@/content/dates";
import { inside } from "@/content/inside-labels";
import { getPost, getPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug) ?? notFound();
  return pageMeta(post.title, `/blogs/${post.slug}`, post.excerpt, post.cover.src);
}

function plainText(node: ElementContent): string {
  if (node.type === "text") return node.value;
  return node.type === "element" ? node.children.map(plainText).join("") : "";
}

// Read actual rendered headings during compilation, including emphasis and inline code.
async function renderArticle(source: string) {
  const contents: { id: string; label: string }[] = [];
  const headings = () => (tree: Root) => {
    for (const node of tree.children) {
      if (node.type !== "element" || node.tagName !== "h2") continue;
      const label = plainText(node);
      const id = `section-${contents.length + 1}`;
      node.properties.id = id;
      contents.push({ id, label });
    }
  };
  const { content } = await compileMDX({
    source,
    options: {
      mdxOptions: {
        rehypePlugins: [headings, [rehypePrettyCode, { theme: "github-dark", bypassInlineCode: true }]],
      },
    },
  });
  return { contents, content };
}

export default async function ArticlePage({ params }: Props) {
  const post = getPost((await params).slug) ?? notFound();
  const { contents, content } = await renderArticle(post.body);
  const score = (tags: string[]) => tags.filter((tag) => post.tags.includes(tag)).length;
  const related = getPosts()
    .filter((entry) => entry.slug !== post.slug)
    .sort((a, b) => score(b.tags) - score(a.tags))
    .slice(0, 3);
  return (
    <Page
      variant="article-page"
      heading={{
        label: `${formatDate(post.date, true)} · ${post.minutes} ${inside.minRead}`,
        title: post.title,
        summary: post.excerpt,
      }}
      actions={<Action text={inside.index} href="/blogs" />}
    >
      <Schema post={post} />
      <div className="article-layout">
        <aside>
          {contents.length > 0 && (
            <nav aria-label={inside.contents}>
              <h2 className="eyebrow">{inside.contents}</h2>
              {contents.map(({ id, label }) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </nav>
          )}
          <ArticleControls title={post.title} />
        </aside>
        <article id="article">
          <Picture image={post.cover} eager />
          {content}
        </article>
      </div>
      {related.length > 0 && (
        <section>
          <h2 className="eyebrow">{inside.related}</h2>
          <PostList entries={related} />
        </section>
      )}
    </Page>
  );
}
