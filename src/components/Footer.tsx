"use client";

import Link from "next/link";
import { profile } from "@/content/profile";
import { words, hints } from "@/content/labels";
import { Arrow, Mark, Roll } from "./Type";
import { usePreferences } from "./Preferences";
import { useCopy } from "./inside/useCopy";
import { Surface } from "@/effects";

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
        {motion && <p>{hints[theme].footer}</p>}
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
