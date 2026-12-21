"use client";

import { Search } from "./Search";
import type { Entry } from "@/lib/search";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, showcase } from "@/content/navigation";
import { profile } from "@/content/profile";
import { words } from "@/content/labels";
import { Mark, Roll, Arrow, pad } from "./Type";
import { MotionSwitch, ThemeSwitch } from "./Preferences";

function Orb({ open }: { open: () => void }) {
  return (
    <button type="button" aria-label={words.ask} className="orb" onClick={open}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path stroke="#00a4ff" strokeWidth="3" d="M-3 19 C14 29 13 8 27 18 S38 19 46 21" />
        <path stroke="#ff9927" strokeWidth="3" d="M-2 21 Q14 27 19 21 T42 22" />
        <path fill="white" d="M-4 19 Q9 23 16 17 T43 22 Q31 18 21 23 T-4 19" />
      </svg>
    </button>
  );
}
function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" aria-hidden>
      <path d="m3 4.5 3 3 3-3" />
    </svg>
  );
}

function Showcase({ active }: { active: boolean }) {
  const [open, show] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="showcase"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") show(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement)) show(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          ref.current?.focus();
          show(false);
        }
      }}
    >
      <button
        ref={ref}
        className="nav-label caps"
        data-active={active}
        onClick={() => show(true)}
        onFocus={() => show(true)}
        aria-expanded={open}
        aria-controls="showcase-links"
      >
        <Roll text={navigation[2].label} />
        <Chevron />
      </button>
      <div id="showcase-links" className="showcase-list" hidden={!open}>
        {showcase.map((s) => (
          <Link href={s.href} key={s.href} onClick={() => show(false)}>
            <span className="caps">{s.label}</span>
            <small>{s.detail}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Menu({ close }: { close: () => void }) {
  const [nested, expand] = useState(false);
  return (
    <div className="menu-panel">
      <div
        className="menu-head"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <Mark />
        <button aria-label={words.close} className="close-menu" onClick={close}>
          ×
        </button>
      </div>
      <nav aria-label={words.main}>
        {navigation.map(({ href, label }, i) => (
          <div className="menu-line" key={label} style={{ animationDelay: 180 + i * 55 + "ms" }}>
            {href ? (
              <Link onClick={close} href={href}>
                <small>{pad(i + 1)}</small>
                <Roll text={label} />
              </Link>
            ) : (
              <>
                <button aria-expanded={nested} onClick={() => expand(!nested)}>
                  <small>{pad(i + 1)}</small>
                  <Roll text={label} />
                  <Chevron />
                </button>
                {nested && (
                  <div className="menu-children">
                    {showcase.map((s) => (
                      <Link onClick={close} href={s.href} key={s.href}>
                        {s.label}
                        <Arrow />
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </nav>
      <div className="menu-foot">
        <div>
          <MotionSwitch />
          <span className="caps">{words.theme}</span>
          <ThemeSwitch inMenu />
        </div>
        <div>
          {profile.email && (
            <a className="action" href={"mailto:" + profile.email}>
              {words.email}
              <Arrow direction="up-right" />
            </a>
          )}
          {profile.socials
            .filter((s) => s.href)
            .map((s) => (
              <a className="action" href={s.href} key={s.href}>
                {s.label}
                <Arrow direction="up-right" />
              </a>
            ))}
        </div>
      </div>
    </div>
  );
}

export default function Header({ entries }: { entries: Entry[] }) {
  const pathname = usePathname();
  const [scrolled, collapse] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  const launch = () => {
    search.current?.showModal();
    search.current?.querySelector("input")?.focus();
  };
  useEffect(() => {
    const track = () => collapse(window.scrollY > 110);
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");
  return (
    <>
      <header className="site-nav">
        <Mark />
        <div className="nav-tools">
          <nav className="wide-nav" aria-label={words.main}>
            {navigation.map((s) =>
              s.href ? (
                <Link
                  className="caps nav-label"
                  key={s.href}
                  data-active={active(s.href)}
                  aria-current={active(s.href) ? "page" : undefined}
                  href={s.href}
                >
                  <Roll text={s.label} />
                </Link>
              ) : (
                <Showcase key={s.label} active={showcase.some((s) => active(s.href))} />
              ),
            )}
            <MotionSwitch />
          </nav>
          <Orb open={launch} />
          <button className="hamburger" aria-label={words.open} onClick={() => menu.current?.showModal()}>
            <span />
            <span />
          </button>
        </div>
      </header>
      {scrolled && (
        <div className="float-controls">
          <Orb open={launch} />
          <button
            className="menu-pill caps"
            aria-label={words.open}
            onClick={() => menu.current?.showModal()}
          >
            <Roll text={words.menu} />
            <span className="hamburger">
              <span />
              <span />
            </span>
          </button>
        </div>
      )}
      <dialog className="menu-dialog" ref={menu} aria-label={words.menu}>
        <Menu close={close} />
      </dialog>
      <dialog ref={search} className="search-dialog" aria-label={words.ask}>
        <Search entries={entries} close={() => search.current?.close()} />
      </dialog>
    </>
  );
}
