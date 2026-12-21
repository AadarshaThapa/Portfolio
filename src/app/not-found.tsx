"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePreferences } from "@/components/Preferences";
import { Action } from "@/components/inside/Page";
import { headings, inside } from "@/content/inside-labels";

export default function NotFound() {
  const router = useRouter();
  const { motion } = usePreferences();
  const [stopped, setStopped] = useState(false);
  const [percent, setPercent] = useState(0);
  const running = motion && !stopped;
  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const amount = Math.min(100, Math.floor((performance.now() - start) / 50));
      setPercent(amount);
      if (amount === 100) {
        clearInterval(timer);
        router.replace("/");
      }
    }, 50);
    return () => clearInterval(timer);
  }, [running, router]);

  return (
    <div className="inside missing-page">
      <div>
        <div className="eyebrow">{headings.missing.label}</div>
        <h1>{headings.missing.title}</h1>
        <p>{headings.missing.summary}</p>
        <div className="return-control">
          {running && (
            <button className="caps" aria-label={inside.stay} onClick={() => setStopped(true)}>
              {inside.returning} · {percent}% · {inside.stay}
              <span style={{ transform: `scaleX(${percent / 100})` }} />
            </button>
          )}
        </div>
        <Action text={inside.home} href="/" />
      </div>
    </div>
  );
}
