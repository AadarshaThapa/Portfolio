"use client";

import { useEffect, useRef } from "react";
import { usePreferences } from "@/components/Preferences";
import type { Effect } from "./renderer";

function Layer({ effect, src, subtle }: { effect: Effect; src?: string; subtle?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let alive = true;
    let release: (() => void) | undefined;

    // Wait until after layout and avoid initializing shaders below the fold.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void import("./renderer")
        .then(({ attach }) => {
          if (alive) release = attach(canvas, effect, src);
        })
        .catch(() => {
          // The underlying text and image remain usable if the chunk is unavailable.
        });
    });
    observer.observe(canvas);
    return () => {
      alive = false;
      observer.disconnect();
      release?.();
    };
  }, [effect, src]);

  return (
    <canvas
      ref={ref}
      data-effect={effect}
      aria-hidden="true"
      width={1}
      height={1}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: subtle ? 0.28 : 1,
      }}
    />
  );
}

export function Surface({ subtle = false }: { subtle?: boolean }) {
  const { motion, theme } = usePreferences();
  if (!motion) return null;
  return <Layer effect={theme === "paper" ? "ink" : "champagne"} subtle={subtle} />;
}

export function Ripple({ src }: { src: string }) {
  const { motion } = usePreferences();
  if (!motion || !src) return null;
  return <Layer effect="ripple" src={src} />;
}
