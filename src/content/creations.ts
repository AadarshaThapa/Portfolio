import { type Artwork, demoMode, visible } from "./profile";

export interface Creation {
  id: string;
  title: string;
  date: string;
  description: string;
  cover: Artwork;
  tools: string[];
  href?: string;
  demo?: boolean;
}

// TODO: add a public href only when the experiment is available.
const records: Creation[] = [
  {
    id: "ridge-plot",
    cover: { src: "/art/northline-detail.webp", alt: "Elevation chart for a ridge walk" },
    title: "Ridge plot",
    date: "2025-05-12",
    description: "A chart sketch that keeps the same elevation scale when you move between walks.",
    tools: ["SVG", "TypeScript"],
    href: "/projects/northline",
    demo: true,
  },
  {
    id: "four-beats",
    cover: { src: "/art/cadence-detail.webp", alt: "Four measures of a rhythm sequencer" },
    title: "Four beats",
    date: "2025-02-03",
    description: "A circular sketch for counting a measure and finding the downbeat in silence.",
    tools: ["Web Audio", "SVG"],
    href: "/projects/cadence",
    demo: true,
  },
  {
    id: "book-ends",
    cover: { src: "/art/offset-detail.webp", alt: "Spread of a geometric print and an essay" },
    title: "Book ends",
    date: "2024-09-18",
    description: "A CSS shelf where every book takes up the same proportion of space it would on a desk.",
    tools: ["CSS Grid"],
    href: "/projects/offset",
    demo: true,
  },
  {
    id: "a-good-measure",
    cover: { src: "/art/formbook-detail.webp", alt: "A type specimen with adjustable settings" },
    title: "A good measure",
    date: "2024-04-23",
    description: "A small reading experiment that keeps the text fixed while the width of a line changes.",
    tools: ["CSS", "Font Loading API"],
    href: "/projects/formbook",
    demo: true,
  },
];

// Original graphic studies for this site, separate from project screenshots.
const studies: Creation[] = [
  {
    id: "contours",
    title: "A contour in motion",
    date: "2026-12-21",
    cover: {
      src: "/art/cv-forms-detail.webp",
      alt: "A vertical guide crosses the colored bands of an enlarged chart",
    },
    description: "A vertical guide picks out a single moment in a stack of colored curves.",
    tools: ["Data illustration"],
    href: "/projects/dynamic-forms",
  },
  {
    id: "pointer",
    title: "After the click",
    date: "2026-12-21",
    cover: {
      src: "/art/cv-ux-detail.webp",
      alt: "A sequence of illustrated controls shows the stages of a click",
    },
    description: "A sequence of control states breaks a single click into a series of visible changes.",
    tools: ["Interaction design"],
    href: "/projects/web-usability",
  },
  {
    id: "ribbon",
    title: "Interwoven lines",
    date: "2026-12-21",
    cover: { src: "/art/cv-structure-detail.webp", alt: "Interwoven fine lines in a close view of a ribbon" },
    description:
      "A study of depth and overlap for the protein structure project, made with fine lines and a limited palette.",
    tools: ["Abstract illustration"],
    href: "/projects/protein-structures",
  },
];
export const creations = (demoMode ? records : studies)
  .filter(visible)
  .sort((a, b) => b.date.localeCompare(a.date));
