import { education } from "./education";
import { type Artwork, visible, demoMode } from "./profile";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  description: string;
  previews: Artwork[];
  document?: string;
  verify?: string;
  demo?: boolean;
}

// TODO: add your credentials here, with one or more local previews per entry.
const published: Certification[] = [];
// Original overview graphics for the two degrees, without institutional logos or seals.
const degrees: Certification[] = education.flatMap((entry) => {
  const graphic =
    entry.id === "wright-state" ? "graduate" : entry.id === "kathmandu-university" ? "undergrad" : "";
  if (!graphic || !entry.end) return [];
  return [
    {
      id: entry.id,
      title: entry.role,
      issuer: entry.organization,
      date: entry.end,
      category: graphic === "graduate" ? "Graduate" : "Undergraduate",
      description: entry.highlights.join(" "),
      previews: [
        {
          src: "/art/" + graphic + ".svg",
          alt: entry.role + " at " + entry.organization + " — illustrated education summary",
        },
      ],
    },
  ];
});

// Fictional specimens, never claims about the portfolio owner.
const examples = [
  [
    "keyboard",
    "Keyboard Navigation",
    "2025-10-18",
    "Web apps",
    "Planning a natural focus order for menus, forms and dialogs.",
  ],
  [
    "type",
    "Type on Screen",
    "2025-09-12",
    "Visual design",
    "Comparing line lengths, spacing and reading sizes across screens.",
  ],
  [
    "data",
    "Relational Data",
    "2025-08-21",
    "Engineering",
    "Designing tables and relationships for a seasonal garden journal.",
  ],
  [
    "maps",
    "Maps & Wayfinding",
    "2025-06-09",
    "Visual design",
    "Drawing route maps with clear landmarks and consistent scales.",
  ],
  [
    "audio",
    "Sound in the Browser",
    "2025-04-26",
    "Web apps",
    "Scheduling a beat and keeping a visual playhead in time.",
  ],
  [
    "print",
    "Small Editions",
    "2025-02-18",
    "Distinctions",
    "A sample distinction for a digital shelf of independent publications.",
  ],
  [
    "testing",
    "Interface Testing",
    "2024-12-05",
    "Engineering",
    "Writing repeatable browser tests for common navigation paths.",
  ],
  [
    "motion",
    "Motion Studies",
    "2024-10-10",
    "Visual design",
    "Studying the timing of entrances, exits and interrupted gestures.",
  ],
  [
    "layout",
    "Responsive Layout",
    "2024-08-30",
    "Web apps",
    "Building fluid columns for long captions and varied images.",
  ],
  [
    "archive",
    "Archive Systems",
    "2024-07-16",
    "Engineering",
    "Connecting searchable records to a collection of audio clips.",
  ],
  [
    "field",
    "Field Notes",
    "2024-05-02",
    "Distinctions",
    "A sample distinction for a series of illustrated route guides.",
  ],
  [
    "graphics",
    "Vector Graphics",
    "2024-03-23",
    "Web apps",
    "Turning distance and height samples into scalable illustrations.",
  ],
];

const specimens: Certification[] = examples.map(([id, title, date, category, description]) => ({
  id,
  title,
  date,
  category,
  description,
  issuer: "Sample Design School",
  previews: [
    {
      src: `/art/cert-${id}.webp`,
      alt: `Sample ${category === "Distinctions" ? "award" : "certificate"} for ${title}`,
    },
    { src: `/art/cert-${id}-detail.webp`, alt: `Reverse side of the ${title} specimen. ${description}` },
  ],
  demo: true,
}));

export const certifications = (demoMode ? specimens : [...degrees, ...published])
  .filter(visible)
  .sort((a, b) => b.date.localeCompare(a.date));
