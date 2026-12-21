"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import { usePreferences } from "./Preferences";

export default function Intro() {
  const section = useRef<HTMLElement>(null);
  const { motion } = usePreferences();
  useEffect(() => {
    if (!motion || !section.current || !profile.pitch.trim().includes(" ")) return;
    gsap.registerPlugin(ScrollTrigger);
    const root = section.current;
    const ctx = gsap.context(() => {
      const tokens = root.querySelectorAll("p span");
      const progress = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      gsap.set(tokens, { opacity: 0.14 });
      gsap.set(tokens[0], { opacity: 1 });
      progress
        .to(Array.from(tokens).slice(1), { opacity: 1, stagger: 1, duration: 1.8, ease: "none" })
        .fromTo(".read-rule i", { scaleX: 0 }, { scaleX: 1, duration: progress.duration(), ease: "none" }, 0);
    }, root);
    return () => ctx.revert();
  }, [motion]);
  if (!profile.pitch.trim()) return null;
  return (
    <section id="intro" ref={section}>
      <div>
        <p>
          {profile.pitch
            .trim()
            .split(/\s+/)
            .map((word, i) => (
              <span key={i}>{word} </span>
            ))}
        </p>
        <div className="read-rule" aria-hidden>
          <i />
        </div>
      </div>
    </section>
  );
}
