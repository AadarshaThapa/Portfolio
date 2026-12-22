import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow, Emphasis, Roll } from "@/components/Type";
import { inside, type PageTitle } from "@/content/inside-labels";
import type { Artwork, Chapter } from "@/content/profile";
import "./inside.css";

export function Page({
  heading,
  children,
  aside,
  actions,
  variant = "",
}: {
  heading: PageTitle;
  children?: ReactNode;
  aside?: ReactNode;
  actions?: ReactNode;
  variant?: string;
}) {
  return (
    <div className={`inside ${variant}`}>
      <div className="inside-heading">
        <div>
          <div className="eyebrow">{heading.label}</div>
          <h1>
            {heading.title}
            {heading.secondLine && (
              <>
                {" "}
                <br />
                {heading.secondLine}
              </>
            )}
            {heading.muted && (
              <>
                {" "}
                <span>{heading.muted}</span>
              </>
            )}
          </h1>
        </div>
        {(heading.summary || aside) && (
          <div className="inside-aside">
            {heading.summary && (
              <p>
                <Emphasis text={heading.summary} />
              </p>
            )}
            {aside}
          </div>
        )}
        {actions && <div className="inside-links">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

export function Action({ href, text, download = false }: { href: string; text: string; download?: boolean }) {
  if (!href) return null;
  if (href.startsWith("#"))
    return (
      <a className="action" href={href}>
        <Roll text={text} />
        <Arrow direction="down" />
      </a>
    );
  if (download || !href.startsWith("/") || href.endsWith(".html") || href.endsWith(".zip")) {
    return (
      <a className="action" href={href} download={download || undefined}>
        <Roll text={text} />
        <Arrow direction="up-right" />
      </a>
    );
  }
  return (
    <Link className="action" href={href}>
      <Roll text={text} />
      <Arrow />
    </Link>
  );
}

export function Empty() {
  return <p className="inside-empty">{inside.empty}</p>;
}

export function Picture({
  image,
  portrait = false,
  eager = false,
}: {
  image: Artwork;
  portrait?: boolean;
  eager?: boolean;
}) {
  if (!image.src) return null;
  return (
    <div className={portrait ? "inside-portrait" : "inside-cover"} data-screenshot={image.screenshot}>
      <Image
        src={image.src}
        alt={image.alt}
        unoptimized={image.screenshot}
        fill
        sizes={portrait ? "(max-width: 767px) 90vw, 40vw" : "92vw"}
        loading={eager || portrait ? "eager" : "lazy"}
      />
    </div>
  );
}

export function Chapters({ items }: { items: Chapter[] }) {
  return (
    <div className="inside-chapters">
      {items.map(({ title, body }) => (
        <section key={title}>
          <h2>{title}</h2>
          <div>
            {body.split("\n\n").map((text) => (
              <p key={text}>
                <Emphasis text={text} />
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
