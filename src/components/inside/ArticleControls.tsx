"use client";

import { useEffect, useRef } from "react";
import { Arrow, Roll } from "@/components/Type";
import { inside } from "@/content/inside-labels";
import { useCopy } from "./useCopy";

export function ArticleControls({ title }: { title: string }) {
  const { copied, copy, feedback } = useCopy();
  const progress = useRef<HTMLProgressElement>(null);

  useEffect(() => {
    const article = document.getElementById("article");
    if (!article) return;
    function update() {
      if (!article || !progress.current) return;
      const remaining = article.getBoundingClientRect().bottom - window.innerHeight;
      progress.current.value = window.scrollY / Math.max(1, window.scrollY + remaining);
    }
    const observer = new ResizeObserver(update);
    observer.observe(article);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const url = () => window.location.href.split("#")[0];
  async function share() {
    if (!navigator.share) {
      window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url())}`;
      return;
    }
    try {
      await navigator.share({ title, url: url() });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) await copy(url());
    }
  }

  return (
    <>
      <progress ref={progress} className="article-progress" value={0} max={1} aria-label={inside.reading} />
      <div className="inside-links">
        <button className="action" onClick={() => copy(url())}>
          <Roll text={copied ? inside.copied : inside.copyLink} />
        </button>
        <button className="action" onClick={share}>
          <Roll text={inside.share} />
          <Arrow direction="up-right" />
        </button>
      </div>
      {feedback}
    </>
  );
}
