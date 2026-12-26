import Link from "next/link";
import type { ReactNode } from "react";
import { words } from "@/content/labels";
import { headings } from "@/content/inside-labels";
import { Marquee } from "./Marquee";
import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { certifications } from "@/content/certifications";
import { inside } from "@/content/inside-labels";
import { formatDate, duration } from "@/content/dates";
import { getPosts } from "@/lib/posts";
import { Arrow, Emphasis, Roll } from "./Type";
import { Portrait } from "./Portrait";

function Action({ href, label }: { href: string; label: string }) {
  if (!href) return null;
  return (
    <Link href={href} className="line-link">
      <Roll text={label} />
      <Arrow direction={href.startsWith("/") ? "right" : "up-right"} />
    </Link>
  );
}

function About() {
  if (!profile.bio.length && !profile.portrait.src) return null;
  const linkedIn = profile.socials.find((s) => s.label.toLowerCase() === "linkedin");
  return (
    <section id="about">
      <div className="eyebrow">{words.about}</div>
      <Portrait />
      <div className="bio-grid">
        {profile.bio[0] && (
          <p>
            <Emphasis text={profile.bio[0]} />
          </p>
        )}
        <div>
          {profile.bio.slice(1, 2).map((line) => (
            <p key={line}>
              <Emphasis text={line} />
            </p>
          ))}
          <div className="bio-links">
            {profile.email && <Action href={"mailto:" + profile.email} label={words.email} />}
            {linkedIn && <Action href={linkedIn.href} label={linkedIn.label} />}
            <Action href="/about" label={words.more} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  if (!experience.length) return null;
  return (
    <section className="home-index home-experience">
      <div className="index-head">
        <div>
          <span className="eyebrow">{words.experience}</span>
          <h2>{words.history}</h2>
        </div>
        <div className="index-actions">
          <Action href="/experience" label={words.workHistory} />
          {certifications.length > 0 && (
            <Action href="/certifications" label={headings.certifications.label} />
          )}
        </div>
      </div>
      <ul>
        {experience.map((role) => (
          <li key={role.id} className="timeline-row">
            <span className={role.end ? "" : "current-role"}>
              {formatDate(role.start)} – {role.end ? formatDate(role.end) : words.now} ·{" "}
              {duration(role.start, role.end)}
            </span>
            <div className="timeline-title">
              {role.href ? (
                <Link href={role.href}>
                  {role.role}
                  <Arrow direction="up-right" />
                </Link>
              ) : (
                role.role
              )}
              <span>{role.organization}</span>
            </div>
            <p>{role.highlights[0]}</p>
          </li>
        ))}
      </ul>
      {education.length > 0 && (
        <div className="education-strip" aria-label={inside.education}>
          <span className="eyebrow">{inside.education}</span>
          <ul>
            {education.map((degree) => {
              const gpa = degree.highlights.find((h) => /cgpa|gpa/i.test(h))?.replace(/\.$/, "");
              return (
                <li key={degree.id}>
                  <span className="education-date">{degree.end ? formatDate(degree.end) : ""}</span>
                  <strong>{degree.role}</strong>
                  <span className="education-org">
                    {degree.organization}
                    {gpa ? ` · ${gpa}` : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

export default function Journal({ children }: { children?: ReactNode }) {
  const posts = getPosts().slice(0, 3);
  return (
    <>
      <Experience />
      {children}
      <Marquee />
      <About />
      {posts.length > 0 && (
        <section className="home-index">
          <div className="index-head">
            <div>
              <span className="eyebrow">{words.writing}</span>
              <h2>{words.posts}</h2>
            </div>
            <Action href="/blogs" label={words.all} />
          </div>
          {posts.map((post) => (
            <Link key={post.slug} className="writing-row" href={"/blogs/" + post.slug}>
              <span>
                {formatDate(post.date, true)} · {post.minutes} {words.read}
              </span>
              <span>{post.title}</span>
              <Arrow />
            </Link>
          ))}
        </section>
      )}
    </>
  );
}
