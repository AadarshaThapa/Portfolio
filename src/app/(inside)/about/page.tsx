import { History } from "@/components/inside/History";
import { Action, Page, Picture } from "@/components/inside/Page";
import { Emphasis } from "@/components/Type";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { headings, inside } from "@/content/inside-labels";
import { demoMode, profile } from "@/content/profile";
import Link from "next/link";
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
          {!demoMode && (
            <div className="skill-evidence">
              <Link href="/projects/formflow">
                FormFlow ↗<span>Java · Spring Boot · PostgreSQL · React</span>
              </Link>
              <Link href="/projects/lectureiq">
                LectureIQ ↗<span>Python · Flask · Semantic search · Qdrant</span>
              </Link>
              <Link href="/projects/dynamic-forms">
                Procit B.V. ↗<span>REST APIs · JavaScript · D3.js</span>
              </Link>
              <a href="https://github.com/AadarshaThapa/Portfolio">
                Portfolio source ↗<span>Next.js · TypeScript · Playwright</span>
              </a>
            </div>
          )}
          <details open={demoMode}>
            <summary>All skills by category</summary>
            {skillGroups.map(({ id, title, items }) => (
              <div className="skill-row" key={id}>
                <h3 id={`skills-${id}`}>{title}</h3>
                <ul aria-labelledby={`skills-${id}`}>
                  {items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </details>
        </section>
      )}
      <History title={inside.education} records={education} />
    </Page>
  );
}
