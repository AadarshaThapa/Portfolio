import { useState } from "react";
import { inside } from "@/content/inside-labels";

export function useFilter<T>(records: T[], categories: (entry: T) => string[], showLabel = false) {
  const [active, setActive] = useState("");
  const options = ["", ...new Set(records.flatMap(categories).filter(Boolean))];
  const matches = (option: string) =>
    records.filter((record) => !option || categories(record).includes(option));
  const entries = matches(active);

  const filters = options.length > 2 && (
    <div className="inside-filters" role="group" aria-label={inside.filterBy}>
      {showLabel && (
        <div>
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden
          >
            <path d="M2 3h20l-8 10v8l-4-2v-6z" strokeLinejoin="round" />
          </svg>
          {inside.filter}
        </div>
      )}
      {options.map((option) => (
        <button key={option} onClick={() => setActive(option)} aria-pressed={active === option}>
          {option || inside.all}{" "}
          <span>{showLabel ? `(${matches(option).length})` : matches(option).length}</span>
        </button>
      ))}
      <span className="sr-only" role="status">
        {entries.length} {inside.results}
      </span>
    </div>
  );
  return { active, entries, filters };
}
