"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { profile } from "@/content/profile";
import { hints, words } from "@/content/labels";
import { inside } from "@/content/inside-labels";
import { usePreferences } from "./Preferences";
import { Arrow, Roll } from "./Type";
import { Surface } from "@/effects";

const roles = profile.roles.length ? profile.roles : [[profile.firstName, profile.lastName]];
const github = profile.socials.find((item) => item.label.toLowerCase() === "github");
export function Hero({ hasProjects, hasSkills }: { hasProjects: boolean; hasSkills: boolean }) {
  const { motion, theme } = usePreferences();
  const [idx, cycle] = useState(0);
  const wrap = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!motion || roles.length < 2) return;
    const el = wrap.current!;
    const interval = setInterval(() => {
      if (document.hidden || el.getBoundingClientRect().bottom < 0) return;
      cycle((i) => (i + 1) % roles.length);
    }, 6200);
    return () => clearInterval(interval);
  }, [motion]);
  const index = motion ? idx : 0;
  const stack = [profile.position, profile.company].filter(Boolean).join(" · ");
  useEffect(() => {
    const el = wrap.current!;
    const fit = () => {
      const lines = el.querySelectorAll<HTMLElement>(".display-line");
      el.style.removeProperty("--fit");
      const ratio = Math.min(
        ...Array.from(lines, (line) => line.clientWidth / Math.max(line.scrollWidth, 1)),
      );
      if (ratio < 1) el.style.setProperty("--fit", String(ratio * 0.996));
    };
    const observer = new ResizeObserver(fit);
    observer.observe(el.parentElement!);
    document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, [index]);
  return (
    <section id="top" className="hero surface">
      <Surface />
      <div aria-hidden />
      <div className="display-wrap">
        {profile.openToWork && profile.email && (
          <Link
            href="/contact"
            className="hero-availability caps"
            aria-label={`${words.availability} — ${words.availabilityNote} — ${words.contact} ${profile.firstName}`}
          >
            <span className="difference">
              <span className="availability-lead">
                <Roll text={words.availability} />
              </span>
              <span className="availability-note" aria-hidden="true">
                {words.availabilityNote}
              </span>
              <Arrow />
            </span>
          </Link>
        )}
        <h1 ref={wrap} className="display difference" aria-label={[profile.name, ...roles[0]].join(" ")}>
          {roles[index].map((line, i) => (
            <span aria-hidden key={i} className="display-line">
              <span key={index}>{line}</span>
            </span>
          ))}
        </h1>
        {profile.statement && <p className="hero-statement difference">{profile.statement}</p>}
      </div>
      <div className="hero-baseline difference">
        <div className="hero-meta caps">
          {stack && hasSkills ? (
            <Link
              href="/about#skills"
              className="hero-stack"
              aria-label={words.technicalSkills + " — " + stack}
            >
              {stack} <Arrow direction="up-right" />
            </Link>
          ) : (
            stack
          )}
          {profile.location && <span>{profile.location}</span>}
        </div>
        <div className="hero-center">
          {(hasProjects || profile.resume || github?.href || profile.email) && (
            <nav className="hero-links caps" aria-label={words.shortcuts}>
              {hasProjects && (
                <Link href="/projects">
                  <Roll text={words.viewProjects} />
                  <Arrow />
                </Link>
              )}
              {profile.resume && (
                <div className="resume-actions">
                  <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                    <Roll text={words.viewResume} />
                    <Arrow direction="up-right" />
                  </a>
                  <a href={profile.resume} download aria-label={inside.resume} title={inside.resume}>
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4" />
                    </svg>
                  </a>
                </div>
              )}
              {github?.href && (
                <a href={github.href}>
                  <Roll text={github.label} />
                  <Arrow direction="up-right" />
                </a>
              )}
              {profile.email && (
                <Link href="/contact">
                  <Roll text={words.contact} />
                  <Arrow />
                </Link>
              )}
            </nav>
          )}
          {motion && (
            <p>
              <span className="pointer-hint">{hints[theme].hero}</span>
              <span className="touch-hint">{hints[theme].touch}</span>
            </p>
          )}
        </div>
        <button
          className="caps"
          onClick={() =>
            window.scrollTo({
              top: document.getElementById("top")!.offsetHeight,
              behavior: motion ? "smooth" : "instant",
            })
          }
        >
          <Roll text={words.scroll} />
          <Arrow direction="down" />
        </button>
      </div>
    </section>
  );
}
