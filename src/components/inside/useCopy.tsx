"use client";

import { useEffect, useState } from "react";
import { inside } from "@/content/inside-labels";

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState("");

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setManual("");
      setCopied(true);
    } catch {
      setManual(value);
    }
  }

  const feedback = (
    <div role="status">
      {copied && <span className="sr-only">{inside.copied}</span>}
      {manual && (
        <label className="copy-fallback">
          {inside.copyFallback}
          <textarea rows={3} readOnly value={manual} onFocus={(event) => event.currentTarget.select()} />
        </label>
      )}
    </div>
  );
  return { copy, copied, feedback };
}
