import { ContactForm } from "@/components/inside/ContactForm";
import { Action, Page } from "@/components/inside/Page";
import { Emphasis } from "@/components/Type";
import { headings, inquiry, inside } from "@/content/inside-labels";
import { words } from "@/content/labels";
import { profile } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

const heading = headings.contact;
export const metadata = pageMeta(heading.label, "/contact", heading.summary);

export default function ContactPage() {
  const { email, location, socials } = profile;
  const showInvitation = profile.openToWork && !!email;
  return (
    <Page
      heading={{ ...heading, summary: email ? heading.summary : "" }}
      actions={
        showInvitation && (
          <>
            <Action href={`mailto:${email}`} text={inquiry.emailMe} />
            {profile.resume && (
              <a className="action" href={profile.resume} target="_blank" rel="noopener noreferrer">
                {words.viewResume}
              </a>
            )}
          </>
        )
      }
    >
      <div className="contact-columns">
        <section>
          <h2 className="eyebrow">{inquiry.direct}</h2>
          {showInvitation && (
            <>
              <p>
                <Emphasis text={inquiry.invitation} />{" "}
                <a className="contact-email" href={`mailto:${email}`}>
                  <strong>{email}</strong>
                </a>
              </p>
              <p>
                <Emphasis text={inquiry.response} />
              </p>
            </>
          )}
          {!email && <p>{inquiry.unavailable}</p>}
          {email.endsWith("@example.com") && <p>{inquiry.example}</p>}
          <dl>
            {email && !showInvitation && (
              <div>
                <dt className="inside-meta">{inside.email}</dt>
                <dd>
                  <a href={`mailto:${email}`}>{email}</a>
                </dd>
              </div>
            )}
            {location && (
              <div>
                <dt className="inside-meta">{inquiry.location}</dt>
                <dd>{location}</dd>
              </div>
            )}
          </dl>
          <div className="inside-links">
            {socials.map(({ label, href }) => (
              <Action key={label} href={href} text={label} />
            ))}
          </div>
        </section>
        {email && <ContactForm email={email} />}
      </div>
    </Page>
  );
}
