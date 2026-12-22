"use client";

import { Search } from "./Search";
import type { Entry } from "@/lib/search";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { currentSection, navigation } from "@/content/navigation";
import { profile } from "@/content/profile";
import { words } from "@/content/labels";
import { Mark, Roll, Arrow, pad } from "./Type";
import { MotionSwitch, ThemeSwitch } from "./Preferences";

function Orb({ open }: { open: () => void }) {
  return (
    <button type="button" aria-label={words.search} title={words.search} className="orb" onClick={open}>
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="10.25" cy="10.25" r="6.75" />
        <path d="m15.5 15.5 5 5" strokeLinecap="round" />
      </svg>
    </button>
  );
}

function Menu({ close, active }: { close: () => void; active: string }) {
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
            <Link onClick={close} href={href} aria-current={active === href ? "location" : undefined}>
              <small aria-hidden="true">{pad(i + 1)}</small>
              <Roll text={label} />
            </Link>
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
  const active = currentSection(usePathname());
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
  return (
    <>
      <header className="site-nav">
        <Mark />
        <div className="nav-tools">
          <nav className="wide-nav" aria-label={words.main}>
            {navigation.map(({ href, label }) => (
              <Link
                className="caps nav-label"
                key={href}
                aria-current={active === href ? "location" : undefined}
                href={href}
              >
                <Roll text={label} />
              </Link>
            ))}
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
        <Menu close={close} active={active} />
      </dialog>
      <dialog ref={search} className="search-dialog" aria-label={words.search}>
        <Search entries={entries} close={() => search.current?.close()} />
      </dialog>
    </>
  );
}
