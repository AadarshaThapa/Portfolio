"use client";

import Link from "next/link";
import { profile } from "@/content/profile";
import { words, hints } from "@/content/labels";
import { Arrow, Mark, Roll } from "./Type";
import { usePreferences } from "./Preferences";
import { useCopy } from "./inside/useCopy";
import { Surface } from "@/effects";

function FooterCredit() {
  const { start, heart, middle, coffee } = words.footerCredit;
  return (
    <p className="footer-credit" title={`${start} ${heart} ${middle} ${coffee}`}>
      {start}{" "}
      <svg role="img" aria-label={heart} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <title>{heart}</title>
        <path d="M12 21.5C10 20 1.5 13.4 1.5 7.8A5.8 5.8 0 0 1 12 4.5a5.8 5.8 0 0 1 10.5 3.3c0 5.6-8.5 12.2-10.5 13.7Z" />
      </svg>{" "}
      {middle}{" "}
      <svg role="img" aria-label={coffee} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <title>{coffee}</title>
        <path d="M3 9h14v3a7 7 0 0 1-14 0Z" />
        <path
          d="M16 10h2.5a3 3 0 0 1 0 6H15M2 21h17M7 6c1.5-2-1.5-2 0-4m5 4c1.5-2-1.5-2 0-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </p>
  );
}

export default function Footer() {
  const { motion, theme } = usePreferences();
  const { copy, copied, feedback } = useCopy();
  const { email, location, socials, credit } = profile;
  const links = socials.filter((s) => s.href);
  return (
    <footer className="site-footer surface">
      <Surface subtle />
      <div className="footer-top difference">
        <Mark />
        <button
          className="caps"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: motion ? "smooth" : "instant" });
            document.querySelector<HTMLAnchorElement>("header .mark")?.focus({ preventScroll: true });
          }}
        >
          <Roll text={words.top} />
          <Arrow direction="up" />
        </button>
      </div>
      <div className="closing">
        <h2 className="display difference">
          {words.invitation.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        {(email || links.length > 0) && (
          <div className="contact-list">
            {email && (
              <div className="contact-row">
                <span>{words.email}</span>
                <a href={"mailto:" + email}>{email}</a>
                <button aria-label={words.copyEmail} className="caps" onClick={() => copy(email)}>
                  {copied ? words.copied : words.copy}
                </button>
              </div>
            )}
            {feedback}
            {links.map((s) => (
              <div key={s.href} className="contact-row">
                <span>{s.label}</span>
                <a href={s.href}>{s.href.replace(/^https?:\/\/(www\.)?/, "")}</a>
                <a className="caps" href={s.href}>
                  <Roll text={words.openLink} />
                  <Arrow direction="up-right" />
                </a>
              </div>
            ))}
            {email && (
              <div className="contact-row">
                <span>{words.inquiry}</span>
                <Link href="/contact">{words.start}</Link>
                <Link className="caps" href="/contact">
                  <Roll text={words.form} />
                  <Arrow />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="footer-bottom">
        <div>
          {location && <span>{location}</span>}
          <Link href="/privacy">{words.privacy}</Link>
          {credit?.href && <a href={credit.href}>{credit.label}</a>}
        </div>
        {motion && <p className="footer-hint">{hints[theme].footer}</p>}
        <div>
          <span>© {new Date().getFullYear()}</span>
          <FooterCredit />
        </div>
      </div>
    </footer>
  );
}
