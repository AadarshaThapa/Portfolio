import { demoMode, visible } from "./profile";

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

// Add new roles here. Omit the end date for a current position.
const history: Experience[] = [
  {
    id: "procit",
    role: "Software Engineer",
    organization: "Procit B.V.",
    start: "2023-06",
    end: "2024-08",
    highlights: [
      "Built dynamic inspection forms in JavaScript so field teams could record findings on site and reuse them in custom reports.",
      "Developed REST APIs to save inspection responses and optimized the endpoints behind live D3.js dashboards.",
      "Created interactive D3.js charts for exploring biological data in real time.",
    ],
    tools: ["JavaScript", "D3.js", "REST APIs"],
    href: "/projects/dynamic-forms",
  },
  {
    id: "ku-research",
    role: "Research Engineer",
    organization: "Kathmandu University",
    start: "2022-03",
    end: "2022-06",
    highlights: [
      "Studied how Norman’s usability principles apply to web applications and redesigned interfaces to make actions and feedback clearer.",
      "Led heuristic evaluations, cognitive walkthroughs and a five-point usability survey.",
      "Documented the design process and findings in a research report.",
    ],
    tools: ["Human-Computer Interaction (HCI)", "Usability testing"],
    href: "/projects/web-usability",
  },
];

// Demo records are kept separate from professional history.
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

export const experience = (demoMode ? records : history)
  .filter(visible)
  .sort((a, b) => b.start.localeCompare(a.start));
