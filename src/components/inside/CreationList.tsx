import { creations } from "@/content/creations";
import { formatDate } from "@/content/dates";
import { inside } from "@/content/inside-labels";
import { Action, Picture } from "./Page";

export function CreationList({ nested = false }: { nested?: boolean }) {
  const Title = nested ? "h3" : "h2";
  return (
    <div className="creation-list">
      {creations.map((entry) => (
        <article key={entry.id}>
          <Picture image={entry.cover} />
          <Title>{entry.title}</Title>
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
  );
}
