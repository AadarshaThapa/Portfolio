import { Action, Chapters, Page, Empty } from "@/components/inside/Page";
import { certifications } from "@/content/certifications";
import { experience } from "@/content/experience";
import { headings, inside } from "@/content/inside-labels";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { getPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/meta";

const heading = headings.journey;
export const metadata = pageMeta(heading.label, "/journey", profile.pitch || undefined);

export default function JourneyPage() {
  const totals = [
    { label: inside.chapterCount, value: profile.journey.length },
    { label: inside.projectCount, value: projects.length },
    { label: inside.articleCount, value: getPosts().length },
    { label: inside.credentials, value: certifications.length },
  ].filter(({ value }) => value);
  return (
    <Page
      heading={{ ...heading, summary: profile.pitch }}
      actions={
        <>
          {profile.journey.length > 0 && <Action href="#story" text={inside.story} />}
          <Action href="/about" text={inside.about} />
          {experience.length > 0 && <Action href="/experience" text={inside.experience} />}
        </>
      }
    >
      {profile.journey.length ? (
        <>
          <dl className="inside-facts journey-facts">
            {totals.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div id="story">
            <Chapters items={profile.journey} />
          </div>
        </>
      ) : (
        <Empty />
      )}
    </Page>
  );
}
