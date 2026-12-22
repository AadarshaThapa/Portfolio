"use client";
import { useState } from "react";
import Link from "next/link";
import { words } from "@/content/labels";
import { Arrow } from "./Type";
import type { Entry } from "@/lib/search";

function match(query: string, entries: Entry[]) {
  const terms = query
    .toLowerCase()
    .split(/[^\p{L}\p{N}+#]+/u)
    .filter(
      (term) =>
        term.length > 1 &&
        !/^(what|who|where|when|how|the|is|of|are|you|your|for|with|and|can|does|did|about|tell|me|show|my|has|he|his)$/.test(
          term,
        ),
    );
  if (!terms.length)
    return query.trim()
      ? entries.filter((e) => e.title.toLowerCase().includes(query.trim().toLowerCase()))
      : entries;
  return entries
    .map((e) => {
      const title = e.title.toLowerCase(),
        body = e.detail.toLowerCase(),
        keys = e.keywords?.toLowerCase();
      const score = terms.reduce(
        (n, t) => n + (title.includes(t) ? 6 : keys?.includes(t) ? 3 : body.includes(t) ? 1 : 0),
        0,
      );
      return { e, score };
    })
    .filter((v) => v.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((v) => v.e);
}

export function Search({ entries, close }: { entries: Entry[]; close: () => void }) {
  const [query, update] = useState("");
  const results = match(query, entries).slice(0, 5);
  return (
    <div className="portfolio-search">
      <div>
        <h2>{words.search}</h2>
        <button type="button" aria-label={words.closeSearch} onClick={close}>
          ×
        </button>
      </div>
      <input
        type="search"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            close();
          }
        }}
        aria-label={words.query}
        placeholder={words.query}
        value={query}
        onChange={(e) => update(e.target.value)}
        maxLength={180}
      />
      <div aria-live="polite">
        {results.length ? (
          results.map((result) => {
            // Native fragment navigation also opens the enclosing skills disclosure.
            const ResultLink = result.path.startsWith("/about#skills-") ? "a" : Link;
            return (
              <ResultLink className="search-result" href={result.path} key={result.path} onClick={close}>
                <span>{result.title}</span>
                <Arrow />
                <small>{result.detail}</small>
              </ResultLink>
            );
          })
        ) : (
          <p>{words.none}</p>
        )}
      </div>
    </div>
  );
}
