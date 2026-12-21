import { Action, Empty, Page } from "@/components/inside/Page";
import { headings } from "@/content/inside-labels";
import { research } from "@/content/research";
import { pageMeta } from "@/lib/meta";

const heading = headings.research;
export const metadata = pageMeta(heading.label, "/research", heading.summary);

export default function ResearchPage() {
  return (
    <Page heading={{ ...heading, summary: research.length ? heading.summary : "" }}>
      {research.length ? (
        <div className="inside-chapters research-topics">
          {research.map(({ area, context, question, body, project }) => (
            <section key={project.slug} aria-labelledby={project.slug}>
              <div>
                <div className="inside-meta">{context}</div>
                <h2 id={project.slug}>{area}</h2>
                {project.timeline && <div className="inside-meta">{project.timeline}</div>}
              </div>
              <div>
                <h3>{question}</h3>
                {body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <Action href={`/projects/${project.slug}`} text={project.title} />
              </div>
            </section>
          ))}
        </div>
      ) : (
        <Empty />
      )}
    </Page>
  );
}
