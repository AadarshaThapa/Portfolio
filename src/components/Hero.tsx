"use client";
import { useEffect, useState, useRef } from "react";
import { profile } from "@/content/profile";
import { hints, words } from "@/content/labels";
import { usePreferences } from "./Preferences";
import { Arrow, Roll } from "./Type";
import { Surface } from "@/effects";

const roles = profile.roles.length ? profile.roles : [[profile.firstName, profile.lastName]];
export function Hero() {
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
      <div className="difference display-wrap">
        <h1 ref={wrap} className="display" aria-label={[profile.name, ...roles[0]].join(" ")}>
          {roles[index].map((line, i) => (
            <span aria-hidden key={i} className="display-line">
              <span key={index}>{line}</span>
            </span>
          ))}
        </h1>
      </div>
      <div className="hero-baseline difference">
        <div className="hero-meta caps">
          {[profile.position, profile.company].filter(Boolean).join(" · ")}
          {profile.location && <span>{profile.location}</span>}
        </div>
        <p>{motion ? hints[theme].hero : null}</p>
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
