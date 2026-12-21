import { History } from "@/components/inside/History";
import { Action, Page, Picture } from "@/components/inside/Page";
import { Emphasis } from "@/components/Type";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { headings, inside } from "@/content/inside-labels";
import { profile } from "@/content/profile";
import { skillGroups, skills } from "@/content/skills";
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
            {profile.journey.length > 0 && <Action href="/journey" text={headings.journey.label} />}
            {certifications.length > 0 && (
              <Action href="/certifications" text={headings.certifications.label} />
            )}
            {profile.socials.map(({ href, label }) => (
              <Action key={label} href={href} text={label} />
            ))}
          </div>
        </div>
      </div>
      {skills.length > 0 && (
        <section id="skills" className="inside-skills">
          <h2 className="eyebrow">{inside.skills}</h2>
          {skillGroups.map(({ id, title, items }) => (
            <div key={id}>
              <h3 id={`skills-${id}`}>{title}</h3>
              <ul aria-labelledby={`skills-${id}`}>
                {items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}
      <History title={inside.education} records={education} />
    </Page>
  );
}
