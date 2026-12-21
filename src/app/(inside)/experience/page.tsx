import { History } from "@/components/inside/History";
import { Action, Empty, Page } from "@/components/inside/Page";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { headings, inside } from "@/content/inside-labels";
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
    { href: profile.journey.length ? "/journey" : "", text: inside.fullStory },
    {
      href: certifications.length ? "/certifications" : "",
      text: `${inside.credentials} (${certifications.length})`,
    },
  ].filter(({ href }) => href);
  return (
    <Page
      heading={{ ...heading, summary: hasRecords ? heading.summary : "" }}
      actions={links.length ? links.map((link) => <Action key={link.href} {...link} />) : null}
    >
      {!hasRecords && <Empty />}
      <History records={experience} />
      <History title={inside.education} records={education} />
    </Page>
  );
}
