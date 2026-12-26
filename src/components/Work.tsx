"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Ripple } from "@/effects";
import { projects, type Project } from "@/content/projects";
import { hints, words } from "@/content/labels";
import { usePreferences } from "./Preferences";
import { Arrow, Emphasis, pad, Roll } from "./Type";

const selected = projects
  .filter((p) => p.featuredOrder != null)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);
const href = (p: Project) => "/projects/" + p.slug;
// Fractions of the sticky viewport. Each click lands after the entrance transition.
const leadIn = 0.15;
const itemTravel = 0.7;
const selectedProgress = 0.57;
const all = (
  <Link href="/projects" className="line-link">
    <Roll text={words.projects} />
    <Arrow direction="up-right" />
  </Link>
);

function quickLinks(item: Project) {
  const demo = item.links.find((l) => /demo/i.test(l.label) || l.href.startsWith("/formflow/"));
  const repo = item.links.find((l) => /github\.com/i.test(l.href));
  return [
    demo && { href: demo.href, label: words.liveDemo },
    repo && { href: repo.href, label: words.sourceCode },
  ].filter((link): link is { href: string; label: string } => Boolean(link));
}

function Copy({ item }: { item: Project }) {
  const longest = Math.max(...item.title.split(/\s+/).map((w) => w.length));
  const shrink = Math.min(1, 9 / longest, 24 / item.title.length);
  return (
    <div className="work-copy" aria-live="polite" aria-atomic>
      <div key={item.slug}>
        <h3 style={{ fontSize: "max(24px, calc(var(--work-size) * " + shrink + "))" }}>
          <span>{item.title}</span>
        </h3>
        <p className="work-meta caps">
          {item.role}
          {item.status && <span>{item.status}</span>}
        </p>
        <p className="work-summary">
          <Emphasis text={item.summary} />
        </p>
        <div className="work-links">
          <Link href={href(item)} className="line-link">
            <Roll text={words.cases} />
            <Arrow />
          </Link>
          {quickLinks(item).map((link) => (
            <a key={link.href} href={link.href} className="line-link">
              <Roll text={link.label} />
              <Arrow direction="up-right" />
            </a>
          ))}
          {all}
        </div>
      </div>
    </div>
  );
}

function Stage({ items }: { items: Project[] }) {
  const count = items.length;
  const [current, setCurrent] = useState(0);
  const container = useRef<HTMLElement>(null);
  const controls = useRef<HTMLOListElement>(null);
  const { motion } = usePreferences();
  const item = items[current];
  useEffect(() => {
    if (!motion || count === 1) return;
    gsap.registerPlugin(ScrollTrigger);
    const root = container.current!;
    const bars = controls.current!.querySelectorAll("i");
    const media = gsap.matchMedia();
    media.add("(min-width: 861px) and (min-height: 560px)", () => {
      const update = (trigger: ScrollTrigger) => {
        const travel = trigger.progress * (leadIn + itemTravel * count);
        const value = Math.max(0.5, (travel - leadIn) / itemTravel);
        setCurrent(Math.min(count - 1, Math.floor(value)));
        bars.forEach(
          (bar, i) => (bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, value - i)) + ")"),
        );
      };
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: update,
        onRefresh: update,
      });
    });
    return () => media.revert();
  }, [motion, count]);
  function choose(i: number) {
    const root = container.current!;
    const start = root.getBoundingClientRect().top + window.scrollY;
    const offset = leadIn + itemTravel * (i + selectedProgress);
    window.scrollTo({ top: start + root.firstElementChild!.clientHeight * offset, behavior: "instant" });
    setCurrent(i);
  }
  function keys(event: KeyboardEvent<HTMLButtonElement>, i: number) {
    const next = (
      { ArrowRight: (i + 1) % count, ArrowLeft: (i + count - 1) % count, Home: 0, End: count - 1 } as Record<
        string,
        number
      >
    )[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next);
    controls.current?.querySelectorAll("button")[next].focus({ preventScroll: true });
  }
  return (
    <section
      ref={container}
      id="work"
      style={{ height: count > 1 ? (1 + leadIn + count * itemTravel) * 100 + "vh" : "100vh" }}
      aria-label={words.selected}
    >
      <div className="stage">
        <div className="work-heading">
          <h2 className="eyebrow">{words.selected}</h2>
          <span className="work-count caps">
            {pad(current + 1)} / {pad(count)}
          </span>
        </div>
        <Copy item={item} />
        {item.cover.src && (
          <Link className="work-art" href={href(item)} aria-label={item.title + " — " + words.cases}>
            {items.map(
              (p, i) =>
                p.cover.src && (
                  <Image
                    fill
                    key={p.slug}
                    sizes="54vw"
                    alt={i === current ? p.cover.alt : ""}
                    src={p.cover.src}
                    loading={i === 0 ? "eager" : undefined}
                    unoptimized={p.cover.screenshot}
                    data-screenshot={p.cover.screenshot}
                    data-active={current === i}
                  />
                ),
            )}
            {!item.cover.screenshot && <Ripple src={item.cover.src} />}
          </Link>
        )}
        {item.cover.src && !item.cover.screenshot && <p className="work-hint caps">{hints.water}</p>}
        {count > 1 && (
          <ol
            aria-label={words.projectNav}
            ref={controls}
            style={{ gridTemplateColumns: "repeat(" + count + ",minmax(0,1fr))" }}
          >
            {items.map((p, i) => (
              <li key={p.slug}>
                <button
                  className="caps"
                  aria-pressed={i === current}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => keys(e, i)}
                >
                  <i aria-hidden />
                  <span>{pad(i + 1)}</span>
                  <span>{p.title}</span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

export default function Work() {
  if (!selected.length) return null;
  return (
    <>
      <Stage items={selected} />
      <section id="work-mobile">
        <div className="eyebrow">{words.selected}</div>
        <h2>{words.workTitle}</h2>
        {selected.map((p, i) => (
          <article key={p.slug}>
            <Link href={href(p)}>
              <h3>
                <span className="caps">{pad(i + 1)}</span>
                {p.title}
              </h3>
              {p.cover.src && (
                <div data-screenshot={p.cover.screenshot}>
                  <Image
                    fill
                    sizes="(max-width: 860px) 92vw, 720px"
                    src={p.cover.src}
                    alt={p.cover.alt}
                    loading={i === 0 ? "eager" : undefined}
                    unoptimized={p.cover.screenshot}
                  />
                </div>
              )}
              <p>
                <Emphasis text={p.summary} />
              </p>
              <span className="line-link">
                <Roll text={words.cases} />
                <Arrow />
              </span>
            </Link>
            {quickLinks(p).length > 0 && (
              <div className="work-mobile-links">
                {quickLinks(p).map((link) => (
                  <a key={link.href} href={link.href} className="line-link">
                    <Roll text={link.label} />
                    <Arrow direction="up-right" />
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
        {all}
      </section>
    </>
  );
}
