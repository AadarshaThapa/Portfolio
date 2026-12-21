"use client";
import { useEffect, useRef } from "react";
import { marqueeSkills, skills } from "@/content/skills";
import { words } from "@/content/labels";

export function Marquee() {
  const first = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = first.current;
    if (!track) return;
    // Keep the same speed in both content modes and after fonts load.
    const observer = new ResizeObserver(([entry]) => {
      track.parentElement?.style.setProperty("--period", entry.contentRect.width / 39 + "s");
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);
  if (!skills.length || !marqueeSkills.length) return null;
  return (
    <section className="skills-band" tabIndex={0} aria-label={words.skills}>
      <div>
        {[0, 1, 2, 3].map((n) => (
          <div ref={n === 0 ? first : undefined} className="track" aria-hidden={n > 0} key={n}>
            {marqueeSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
