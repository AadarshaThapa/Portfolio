import { Empty, Page } from "@/components/inside/Page";
import { PostList } from "@/components/inside/PostList";
import { headings } from "@/content/inside-labels";
import { getPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/meta";

const heading = headings.blogs;
export const metadata = pageMeta(heading.label, "/blogs", heading.summary);

export default function BlogsPage() {
  const posts = getPosts();
  return (
    <Page heading={{ ...heading, summary: posts.length ? heading.summary : "" }}>
      {posts.length ? <PostList entries={posts} featureFirst /> : <Empty />}
    </Page>
  );
}
