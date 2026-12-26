"use client";
import Image from "next/image";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import { words, hints } from "@/content/labels";
import { usePreferences } from "./Preferences";

export function Portrait() {
  const wrap = useRef<HTMLDivElement>(null);
  const { motion } = usePreferences();
  useEffect(() => {
    if (!motion || !wrap.current) return;
    const root = wrap.current;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const ctx = gsap.context(() => {
      media.add("(min-width: 768px)", () => {
        const distance = () =>
          Math.min(
            window.innerWidth * 0.045,
            Math.max(12, parseFloat(getComputedStyle(root.parentElement!).paddingInlineStart) - 4),
          );
        const scrub = {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        };
        gsap.fromTo(".hello", { x: distance }, { x: () => -distance(), ease: "none", scrollTrigger: scrub });
        gsap.fromTo(
          ".given-name",
          { x: () => -distance() },
          { x: distance, ease: "none", scrollTrigger: { ...scrub } },
        );
      });
      gsap.fromTo(
        ".portrait-photo img",
        { filter: "grayscale(1) contrast(.35) brightness(1.36)", opacity: 0.45 },
        {
          filter: "grayscale(1) contrast(1.08) brightness(1)",
          opacity: 1,
          duration: 2.6,
          ease: "power2.out",
          scrollTrigger: { trigger: root, start: "top 87%", once: true },
        },
      );
    }, root);
    const photo = root.querySelector<HTMLElement>(".portrait-photo")!;
    const wash = root.querySelector<HTMLElement>(".wash")!;
    function develop(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const b = photo.getBoundingClientRect();
      wash.style.setProperty("--x", e.clientX - b.left + "px");
      wash.style.setProperty("--y", e.clientY - b.top + "px");
      gsap.fromTo(
        wash,
        { opacity: 0.82 },
        { opacity: 0, duration: 1.55, overwrite: true, ease: "power2.out" },
      );
    }
    photo.addEventListener("pointermove", develop);
    return () => {
      photo.removeEventListener("pointermove", develop);
      gsap.killTweensOf(wash);
      media.revert();
      ctx.revert();
    };
  }, [motion]);
  if (!profile.portrait.src) return null;
  return (
    <>
      <div ref={wrap} className="portrait-scene">
        <div className="portrait-photo">
          <Image
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            fill
            sizes="(max-width: 767px) 70vw, 32vw"
          />
          <div className="wash" />
        </div>
        <h2 className="display difference hello">{words.hello}</h2>
        <p
          className="display difference given-name"
          style={{ "--fit": Math.min(1, 8 / profile.firstName.length) } as React.CSSProperties}
        >
          {profile.firstName}.
        </p>
      </div>
      {motion && <p className="caps portrait-hint">{hints.portrait}</p>}
    </>
  );
}
