"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Arrow, Roll } from "@/components/Type";
import { useFilter } from "./Filters";
import type { Certification } from "@/content/certifications";
import { formatDate } from "@/content/dates";
import { inside } from "@/content/inside-labels";

function Magnifier({ zoomed = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <circle cx="10.5" cy="10.5" r="7.5" />
      <path d="M16 16l5 5M7 10.5h7" />
      {!zoomed && <path d="M10.5 7v7" />}
    </svg>
  );
}

function Preview({ record, close }: { record: Certification; close: () => void }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const count = record.previews.length;
  const image = record.previews[index];

  useLayoutEffect(() => {
    const frame = viewport.current;
    if (!frame) return;
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
    frame.scrollTop = (frame.scrollHeight - frame.clientHeight) / 2;
  }, [zoomed]);

  function go(next: number) {
    setIndex((next + count) % count);
    setZoomed(false);
  }

  return (
    <div
      className="credential-viewer"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (count > 1) go(index + (event.key === "ArrowLeft" ? -1 : 1));
        }
        if (event.key === "+" || event.key === "=") setZoomed(true);
        if (event.key === "-" || event.key === "0") setZoomed(false);
      }}
    >
      <div className="viewer-tools">
        <div>
          <div role="status">
            {inside.preview} · {index + 1} / {count}
          </div>
          <h2 id="credential-name">{record.title}</h2>
        </div>
        <button onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? inside.zoomOut : inside.zoomIn}>
          <Magnifier zoomed={zoomed} />
          <span>{zoomed ? inside.fit : inside.zoom}</span>
        </button>
        <button onClick={close} aria-label={inside.close}>
          <svg
            viewBox="0 0 20 20"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
          >
            <path d="M4 4l12 12M16 4L4 16" />
          </svg>
        </button>
      </div>
      <div
        className="viewer-stage"
        onClick={(event) => {
          if (event.currentTarget === event.target) close();
        }}
      >
        <div ref={viewport} className="viewer-viewport">
          <button
            className="viewer-paper"
            onClick={() => setZoomed(!zoomed)}
            aria-pressed={zoomed}
            aria-label={image.alt}
          >
            <Image src={image.src} alt={image.alt} fill sizes="100vw" loading="eager" unoptimized />
          </button>
        </div>
      </div>
      {count > 1 && (
        <>
          <button className="viewer-previous" onClick={() => go(index - 1)} aria-label={inside.previous}>
            ‹
          </button>
          <button className="viewer-next" onClick={() => go(index + 1)} aria-label={inside.next}>
            ›
          </button>
          <div className="viewer-index">
            {inside.certificate}
            {record.previews.map(({ src, alt }, i) => (
              <button key={src} onClick={() => go(i)} aria-label={alt} aria-current={index === i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function Credentials({ records }: { records: Certification[] }) {
  const { active, entries, filters } = useFilter(records, (entry) => [entry.category], true);
  const [preview, setPreview] = useState<Certification>();
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (preview) dialog.current?.showModal();
  }, [preview]);

  return (
    <>
      {filters}
      <div className="credential-grid" key={active}>
        {entries.map((entry, index) => {
          const image = entry.previews[0];
          return (
            <article key={entry.id}>
              {image?.src && (
                <button
                  className="credential-open"
                  onClick={() => setPreview(entry)}
                  aria-label={`${inside.preview} — ${entry.title}`}
                  aria-haspopup="dialog"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 95vw"
                    loading={index ? "lazy" : "eager"}
                  />
                </button>
              )}
              <div className="inside-meta">
                <span>
                  <time dateTime={entry.date}>{formatDate(entry.date, entry.date.length > 7)}</time> ·{" "}
                  {entry.category}
                </span>
                {image?.src && <Magnifier />}
              </div>
              <h2>{entry.title}</h2>
              <p>{entry.issuer}</p>
              <p>{entry.description}</p>
              <div className="inside-links">
                {image?.src && (
                  <button className="action" onClick={() => setPreview(entry)} aria-haspopup="dialog">
                    <Roll text={inside.view} />
                    <Arrow />
                  </button>
                )}
                {entry.document && (
                  <a className="action" href={entry.document}>
                    <Roll text={inside.document} />
                    <Arrow direction="up-right" />
                  </a>
                )}
                {entry.verify && (
                  <a className="action" href={entry.verify}>
                    <Roll text={inside.verify} />
                    <Arrow direction="up-right" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <dialog
        className="credential-dialog"
        aria-labelledby="credential-name"
        ref={dialog}
        onClose={() => setPreview(undefined)}
      >
        {preview && <Preview record={preview} close={() => dialog.current?.close()} />}
      </dialog>
    </>
  );
}
