import { visible } from "./profile";

export interface Experience {
  id: string;
  start: string;
  end?: string;
  role: string;
  organization: string;
  highlights: string[];
  tools: string[];
  href?: string;
  demo?: boolean;
}

// TODO: replace these fictional briefs with real roles. Omit end for a current role.
const records: Experience[] = [
  {
    id: "trails",
    role: "Design & Engineering",
    organization: "Northline · Sample project",
    start: "2025-04-01",
    highlights: [
      "Fit a day’s walk and a return train into the same route planner.",
      "Pair an elevation plot with a readable sequence of checkpoints.",
    ],
    tools: ["TypeScript", "React", "SVG"],
    href: "/projects/northline",
    demo: true,
  },
  {
    id: "radio",
    role: "Creative Development",
    organization: "Bandscan · Sample project",
    start: "2024-10-01",
    end: "2025-03-31",
    highlights: [
      "Translate a radio dial into a keyboard-accessible station selector.",
      "Explore loading a cue sheet before the full audio file arrives.",
    ],
    tools: ["Web Audio", "Canvas"],
    href: "/projects/bandscan",
    demo: true,
  },
  {
    id: "specimens",
    role: "Interface Design",
    organization: "Formbook · Sample project",
    start: "2024-02-01",
    end: "2024-09-30",
    highlights: [
      "Compare type settings with a paragraph of the reader’s own text.",
      "Keep the comparison usable on screens too narrow for two columns.",
    ],
    tools: ["CSS", "TypeScript"],
    href: "/projects/formbook",
    demo: true,
  },
  {
    id: "garden",
    role: "Full Stack Development",
    organization: "Seedtime · Sample project",
    start: "2023-05-01",
    end: "2024-01-31",
    highlights: [
      "Connect dated garden notes to individual plots and varieties.",
      "Show predicted harvest windows alongside actual observations.",
    ],
    tools: ["Next.js", "SQLite"],
    href: "/projects/seedtime",
    demo: true,
  },
  {
    id: "catalog",
    role: "Web Design",
    organization: "Offset · Sample project",
    start: "2022-09-01",
    end: "2023-04-30",
    highlights: [
      "Translate print dimensions into a digital catalog of small editions.",
      "Explore page-by-page navigation for pocket books and large spreads.",
    ],
    tools: ["CSS Grid", "MDX"],
    href: "/projects/offset",
    demo: true,
  },
];

export const experience = records.filter(visible).sort((a, b) => b.start.localeCompare(a.start));
