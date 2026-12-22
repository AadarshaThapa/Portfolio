import { History } from "@/components/inside/History";
import { Action, Empty, Page } from "@/components/inside/Page";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { headings, inside } from "@/content/inside-labels";
import { words } from "@/content/labels";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { pageMeta } from "@/lib/meta";

const heading = headings.experience;
export const metadata = pageMeta(inside.experience, "/experience", heading.summary);

export default function ExperiencePage() {
  const hasRecords = experience.length + education.length > 0;
  const links = [
    { href: profile.resume, text: inside.resume, download: true },
    { href: skills.length ? "/about#skills" : "", text: inside.skills },
    { href: certifications.length ? "/certifications" : "", text: headings.certifications.label },
  ].filter(({ href }) => href);
  return (
    <Page
      heading={{ ...heading, summary: hasRecords ? heading.summary : "" }}
      actions={
        links.length ? (
          <>
            {profile.resume && (
              <a className="action" href={profile.resume} target="_blank" rel="noopener noreferrer">
                {words.viewResume}
              </a>
            )}
            {links.map((link) => (
              <Action key={link.href} {...link} />
            ))}
          </>
        ) : null
      }
    >
      {!hasRecords && <Empty />}
      <History records={experience} />
      <History title={inside.education} records={education} />
    </Page>
  );
}
