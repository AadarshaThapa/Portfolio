import { Empty, Page } from "@/components/inside/Page";
import { ProjectList } from "@/components/inside/ProjectList";
import { headings } from "@/content/inside-labels";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

const heading = headings.projects;
export const metadata = pageMeta(heading.label, "/projects", heading.summary);

export default function ProjectsPage() {
  const records = projects.map(({ slug, title, cover, summary, categories, stack }) => ({
    slug,
    title,
    cover,
    summary,
    categories,
    stack,
  }));
  return (
    <Page variant="project-index" heading={{ ...heading, summary: records.length ? heading.summary : "" }}>
      {records.length ? <ProjectList records={records} /> : <Empty />}
    </Page>
  );
}
