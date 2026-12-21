import Link from "next/link";
import { Arrow, Roll } from "@/components/Type";
import { formatDate } from "@/content/dates";
import { inside } from "@/content/inside-labels";
import type { Post } from "@/lib/posts";

export function PostList({ entries, featureFirst = false }: { entries: Post[]; featureFirst?: boolean }) {
  const first = featureFirst && entries[0];
  const remaining = first ? entries.slice(1) : entries;
  return (
    <>
      {first && (
        <Link className="post-feature" href={`/blogs/${first.slug}`}>
          <div>
            <span className="eyebrow">{inside.featured}</span>
            <p className="inside-meta">
              <time dateTime={first.date}>{formatDate(first.date, true)}</time> · {first.minutes}{" "}
              {inside.minRead}
            </p>
            <p className="inside-meta">{first.tags.join(" · ")}</p>
          </div>
          <div>
            <h2>{first.title}</h2>
            <p>{first.excerpt}</p>
            <span className="line-link">
              <Roll text={inside.read} />
              <Arrow />
            </span>
          </div>
        </Link>
      )}
      <div className="post-grid">
        {remaining.map((post) => (
          <Link key={post.slug} href={`/blogs/${post.slug}`}>
            <div className="inside-meta">
              <time dateTime={post.date}>{formatDate(post.date, true)}</time>
              <span>
                {post.minutes} {inside.minRead}
              </span>
            </div>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <span className="line-link">
              <Roll text={inside.read} />
              <Arrow />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
