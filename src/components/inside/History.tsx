import Link from "next/link";
import { Arrow } from "@/components/Type";
import { duration, formatDate } from "@/content/dates";
import type { Experience } from "@/content/experience";
import { inside } from "@/content/inside-labels";

export function History({ records, title }: { records: Experience[]; title?: string }) {
  if (!records.length) return null;
  const Role = title ? "h3" : "h2";
  return (
    <section className="history">
      {title && <h2 className="eyebrow">{title}</h2>}
      {records.map((entry) => (
        <article key={entry.id}>
          <div>
            <div className="inside-meta">
              {entry.demo && <>{inside.sample} · </>}
              {entry.start && (
                <>
                  <time dateTime={entry.start}>{formatDate(entry.start)}</time> –{" "}
                </>
              )}
              {entry.end ? <time dateTime={entry.end}>{formatDate(entry.end)}</time> : inside.present}
            </div>
            <Role>{entry.role}</Role>
            <p>
              {entry.href ? (
                <Link href={entry.href}>
                  {entry.organization} <Arrow direction="up-right" />
                </Link>
              ) : (
                entry.organization
              )}
            </p>
            {entry.start && <p>{duration(entry.start, entry.end)}</p>}
          </div>
          {(entry.highlights.length > 0 || entry.tools.length > 0) && (
            <div>
              <ul>
                {entry.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {entry.tools.length > 0 && <div className="inside-meta">{entry.tools.join(" · ")}</div>}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
