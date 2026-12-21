import { Action, Empty, Page, Picture } from "@/components/inside/Page";
import { creations } from "@/content/creations";
import { formatDate } from "@/content/dates";
import { headings, inside } from "@/content/inside-labels";
import { pageMeta } from "@/lib/meta";

const heading = headings.creations;
export const metadata = pageMeta(heading.label, "/creations", heading.summary);

export default function CreationsPage() {
  return (
    <Page heading={heading} variant="creation-page">
      {creations.length ? (
        <div className="creation-list">
          {creations.map((entry) => (
            <article key={entry.id}>
              <Picture image={entry.cover} />
              <h2>{entry.title}</h2>
              <div className="inside-meta">{[formatDate(entry.date), ...entry.tools].join(" · ")}</div>
              <p>{entry.description}</p>
              {entry.href && (
                <Action
                  href={entry.href}
                  text={entry.href.startsWith("/projects/") ? inside.caseStudy : entry.title}
                />
              )}
            </article>
          ))}
        </div>
      ) : (
        <Empty />
      )}
    </Page>
  );
}
