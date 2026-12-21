import { History } from "@/components/inside/History";
import { Action, Page, Picture } from "@/components/inside/Page";
import { Emphasis } from "@/components/Type";
import { education } from "@/content/education";
import { headings, inside } from "@/content/inside-labels";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(inside.about, "/about", profile.pitch || undefined);

export default function AboutPage() {
  const heading = {
    label: headings.about.label,
    title: profile.firstName,
    muted: profile.lastName && `${profile.lastName}.`,
    summary: profile.pitch,
  };
  return (
    <Page heading={heading}>
      <div className="inside-bio">
        <Picture image={profile.portrait} portrait />
        <div>
          {profile.bio.map((text) => (
            <p key={text}>
              <Emphasis text={text} />
            </p>
          ))}
          <div className="inside-links">
            {profile.email && <Action href={`mailto:${profile.email}`} text={inside.email} />}
            {profile.journey.length > 0 && <Action href="/journey" text={inside.fullStory} />}
            {profile.socials.map(({ href, label }) => (
              <Action key={label} href={href} text={label} />
            ))}
          </div>
        </div>
      </div>
      {skills.length > 0 && (
        <section className="inside-skills">
          <h2 className="eyebrow">{inside.skills}</h2>
          <p>{skills.join(" · ")}</p>
        </section>
      )}
      <History title={inside.education} records={education} />
    </Page>
  );
}
