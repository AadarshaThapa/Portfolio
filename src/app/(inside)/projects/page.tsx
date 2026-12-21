import { CreationList } from "@/components/inside/CreationList";
import { Action, Empty, Page } from "@/components/inside/Page";
import { ProjectList } from "@/components/inside/ProjectList";
import { creations } from "@/content/creations";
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
    <Page
      variant="project-index"
      heading={{ ...heading, summary: records.length ? heading.summary : "" }}
      aside={creations.length ? <Action href="#creations" text={headings.creations.label} /> : null}
    >
      {records.length ? <ProjectList records={records} /> : <Empty />}
      {creations.length > 0 && (
        <section id="creations" className="project-creations" aria-labelledby="creations-title">
          <h2 id="creations-title" className="eyebrow">
            {headings.creations.label}
          </h2>
          <p>{headings.creations.summary}</p>
          <CreationList nested />
        </section>
      )}
    </Page>
  );
}
