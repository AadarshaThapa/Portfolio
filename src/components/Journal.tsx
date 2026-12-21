import Link from "next/link";
import { words } from "@/content/labels";
import { Marquee } from "./Marquee";
import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { certifications } from "@/content/certifications";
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
    <div>
      <div className="index-head">
        <div>
          <span className="eyebrow">{words.experience}</span>
          <h2>{words.history}</h2>
        </div>
        <div className="index-actions">
          {profile.journey.length > 0 && <Action href="/journey" label={words.journey} />}
          <Action href="/experience" label={words.resume} />
          {certifications.length > 0 && (
            <Action href="/certifications" label={certifications.length + " " + words.credentials} />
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
            <span>{role.role}</span>
            <span>{role.organization}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Journal() {
  const posts = getPosts().slice(0, 3);
  return (
    <>
      <Marquee />
      <About />
      {(experience.length > 0 || posts.length > 0) && (
        <section className="home-index">
          <Experience />
          {posts.length > 0 && (
            <div>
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
            </div>
          )}
        </section>
      )}
    </>
  );
}
