import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { type Artwork, demoMode, visible } from "@/content/profile";

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover: Artwork;
  tags: string[];
  body: string;
  minutes: number;
  demo?: boolean;
}

const directory = join(process.cwd(), "src", "content", "posts");

function load(filename: string): Post {
  const { data, content: body } = matter(readFileSync(join(directory, filename), "utf8"));
  const { title, date, excerpt, cover, tags = [], demo } = data;
  const published = new Date(date);
  if (
    !title ||
    !excerpt ||
    !cover?.src ||
    !cover?.alt ||
    !Array.isArray(tags) ||
    !Number.isFinite(published.getTime())
  ) {
    throw new Error(`Check title, date, excerpt, cover (src and alt) and tags in ${filename}`);
  }
  const words = body.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return {
    slug: filename.slice(0, -4),
    title,
    date: published.toISOString().slice(0, 10),
    excerpt,
    cover,
    tags,
    body,
    minutes: Math.max(1, Math.ceil(words / 220)),
    demo: demo === true,
  };
}

export function getPosts(): Post[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter((name) => name.endsWith(".mdx"))
    .map(load)
    .filter(visible)
    .filter((post) => !demoMode || post.demo)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}
