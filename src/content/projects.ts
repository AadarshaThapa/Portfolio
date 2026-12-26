import { caseStudies } from "./case-studies";
import { type Artwork, type Chapter, type Resource, visible, demoMode } from "./profile";

export interface Project {
  slug: string;
  title: string;
  featuredOrder?: number;
  categories: string[];
  role: string;
  status: string;
  summary: string;
  cover: Artwork;
  socialImage?: string;
  gallery: Artwork[];
  stack: string[];
  keywords?: string[];
  links: Resource[];
  timeline: string;
  sections: Chapter[];
  demo?: boolean;
  hidden?: boolean; // Keep the record but leave it off the site.
}

// TODO: use a new slug for each case study and omit demo on real projects.
// Write **emphasis** in summaries. Leave featuredOrder unset to skip the home page.
const records: Project[] = [
  {
    slug: "northline",
    title: "Northline",
    featuredOrder: 1,
    categories: ["Web", "Maps"],
    role: "Design & engineering",
    status: "Concept",
    summary:
      "A **field guide for day hikes** that puts the climb, the terrain and the last train home on a single page.",
    cover: {
      src: "/art/northline.webp",
      alt: "Orange sun over layered mountain ridges on the Northline trail guide",
    },
    gallery: [
      {
        src: "/art/northline-detail.webp",
        alt: "Elevation profile with distance and height checkpoints along the ridge",
      },
    ],
    stack: ["TypeScript", "React", "SVG"],
    links: [],
    timeline: "Four-week study",
    sections: [
      {
        title: "Context",
        body: "Two trails can cover the same distance and take very different afternoons. The first question for this fictional walking club is whether a route fits between two train departures.",
      },
      {
        title: "Responsibilities",
        body: "Sketch the route page, define a small set of trail records and prototype an elevation chart that a walker can read with one hand.",
      },
      {
        title: "Architecture",
        body: "Each route contains an ordered list of distances and heights. One pass over those points supplies the chart, the running ascent and a text description for the next stretch. The return timetable lives in a separate record so a schedule change can leave the map alone.",
      },
      {
        title: "A shared scale",
        body: "Keep the height scale consistent between neighboring walks. A nearly level path should look nearly level even if the chart has plenty of room to exaggerate it.",
      },
      {
        title: "Tradeoffs",
        body: "A common scale hides small dips in easier walks. A row of named checkpoints gives those changes a precise place and height without filling the plot with labels.",
      },
      {
        title: "Outcome",
        body: "The concept pairs a quick comparison view with a more detailed route sheet. A useful next test would be to hand someone two routes and ask where they would turn back to catch a particular train.",
      },
    ],
    demo: true,
  },
  {
    slug: "bandscan",
    title: "Bandscan",
    featuredOrder: 2,
    categories: ["Web", "Audio"],
    role: "Creative development",
    status: "Prototype",
    summary:
      "A **listening room for field recordings**. Turn a dial to move from the sound of rain on a roof to a train pulling away.",
    cover: {
      src: "/art/bandscan.webp",
      alt: "Blue Bandscan radio interface with a circular tuning dial and a waveform",
    },
    gallery: [
      {
        src: "/art/bandscan-detail.webp",
        alt: "Audio cue sheet for a set of recordings with marked passages",
      },
    ],
    stack: ["Web Audio", "TypeScript", "Canvas"],
    links: [],
    timeline: "Two-week study",
    sections: [
      {
        title: "Context",
        body: "A field recording often has an interesting moment buried inside a long stretch of ordinary sound. The player needs to make that moment easy to find while leaving room to listen from the beginning.",
      },
      {
        title: "Responsibilities",
        body: "Lay out a tuner, sketch a cue sheet and define how the interface should behave during playback, seeking and a slow load.",
      },
      {
        title: "Architecture",
        body: "Each recording has a short peaks file and a list of cue times. The peaks draw the waveform before the audio starts. During playback the browser’s media clock supplies the position of the needle.",
      },
      {
        title: "A dial with stops",
        body: "Each stop represents one recording. A keyboard user can move a single stop at a time. Changing the station preserves the listener’s volume and play or pause choice.",
      },
      {
        title: "Tradeoffs",
        body: "A circular dial is fun to turn but awkward for jumping to the seventh item. Opening the cue sheet exposes the same recordings as direct links.",
      },
      {
        title: "Outcome",
        body: "The study leaves two ways into a collection, a dial for wandering and a list for returning to a particular sound. Testing the controls with long clips on a slow connection is still open.",
      },
    ],
    demo: true,
  },
  {
    slug: "formbook",
    title: "Formbook",
    featuredOrder: 3,
    categories: ["Tools", "Type"],
    role: "Interface design",
    status: "Concept",
    summary:
      "A **portable type specimen** for trying out a paragraph at different widths, weights and sizes before it goes into a layout.",
    cover: {
      src: "/art/formbook.webp",
      alt: "Oversized black letterforms and fine guides on a yellow type specimen",
    },
    gallery: [
      {
        src: "/art/formbook-detail.webp",
        alt: "A specimen of uppercase and lowercase letters with adjustable type settings",
      },
    ],
    stack: ["CSS", "TypeScript", "Font Loading API"],
    links: [],
    timeline: "Weekend study",
    sections: [
      {
        title: "Context",
        body: "An elegant headline can be a tiring paragraph. A type specimen is more useful when it includes the words, numbers and punctuation that will appear on the finished page.",
      },
      {
        title: "Responsibilities",
        body: "Design a specimen, pair the typographic controls with a live sample and plan a way to keep two combinations open for comparison.",
      },
      {
        title: "Architecture",
        body: "A small settings object holds size, weight, leading and measure. CSS custom properties apply those values to a sample paragraph. The browser’s font loading events signal when widths can be compared.",
      },
      {
        title: "Set the measure first",
        body: "A column-width control sits above the weight control. The width is often fixed by the page someone is designing, so it makes sense to establish that constraint early.",
      },
      {
        title: "Tradeoffs",
        body: "Side-by-side samples work well on a large screen. On a phone the concept swaps between two settings in place, preserving the width of the sample.",
      },
      {
        title: "Outcome",
        body: "The proposed specimen can move from checking a single character to reading a full paragraph. A follow-up study could add samples in scripts with different baseline conventions.",
      },
    ],
    demo: true,
  },
  {
    slug: "seedtime",
    title: "Seedtime",
    featuredOrder: 4,
    categories: ["Web", "Tools"],
    role: "Full stack development",
    status: "Concept",
    summary:
      "A **garden journal** that keeps sowing dates, handwritten observations and the first signs of growth in one seasonal record.",
    cover: {
      src: "/art/seedtime.webp",
      alt: "Green botanical illustration beside the Seedtime planting calendar",
    },
    gallery: [
      {
        src: "/art/seedtime-detail.webp",
        alt: "Planting calendar with separate sowing, thinning and harvest windows",
      },
    ],
    stack: ["SQLite", "Next.js", "TypeScript"],
    links: [],
    timeline: "Three-week study",
    sections: [
      {
        title: "Context",
        body: "A packet of seeds comes with a planting window. A gardener also has a record of what happened in a particular patch of soil last spring. The two belong close together.",
      },
      {
        title: "Responsibilities",
        body: "Map the life of a planting from packet to harvest, design a quick entry form and outline how several seasons of notes could fit on one screen.",
      },
      {
        title: "Architecture",
        body: "A planting links a variety to a particular bed. Observations carry their own dates and point back to that planting. A season view groups the observations by week while keeping the original notes intact.",
      },
      {
        title: "Keep uncertainty visible",
        body: "A shaded band describes a possible harvest window. A single solid mark appears only when someone adds an observation.",
      },
      {
        title: "Tradeoffs",
        body: "Grouping by week leaves plenty of room for several plants at once. It also compresses a busy weekend. Selecting a week opens the individual notes with their exact dates.",
      },
      {
        title: "Outcome",
        body: "The calendar sketch can show last year’s observations beside this year’s plan. A practical next step would be to try entering notes outdoors with one hand.",
      },
    ],
    demo: true,
  },
  {
    slug: "offset",
    title: "Offset",
    featuredOrder: 5,
    categories: ["Web", "Type"],
    role: "Design & engineering",
    status: "Concept",
    summary:
      "A **digital reading shelf** for small print runs, with a close look at the paper, binding and type inside each issue.",
    cover: {
      src: "/art/offset.webp",
      alt: "Coral and cream printed book covers arranged on the Offset reading shelf",
    },
    gallery: [
      {
        src: "/art/offset-detail.webp",
        alt: "Two-page zine spread with a geometric print and a column of text",
      },
    ],
    stack: ["React", "MDX", "CSS Grid"],
    links: [],
    timeline: "Two-week study",
    sections: [
      {
        title: "Context",
        body: "A flat thumbnail gives little away about a hand-bound publication. Even the difference in size between a pocket zine and a newspaper can disappear in a tidy grid.",
      },
      {
        title: "Responsibilities",
        body: "Define the catalog fields, design the shelf and sketch an issue view that brings the physical details of a publication into focus.",
      },
      {
        title: "Architecture",
        body: "An issue file pairs an editor’s note with the dimensions, stock and binding of a publication. A grid uses the dimensions to scale the cover inside a consistent shelf height.",
      },
      {
        title: "A constant baseline",
        body: "The bottom edges of neighboring issues line up. A small caption gives each issue’s actual dimensions in millimeters.",
      },
      {
        title: "Tradeoffs",
        body: "Showing the true proportions can make a tiny booklet hard to read. The detail page begins with a full-width spread and lets the reader step through it a page at a time.",
      },
      {
        title: "Outcome",
        body: "The catalog concept preserves the different formats of the collection. Thin foldouts and loose inserts remain interesting cases for the next iteration.",
      },
    ],
    demo: true,
  },
  {
    slug: "cadence",
    title: "Cadence",
    featuredOrder: 6,
    categories: ["Tools", "Audio"],
    role: "Creative development",
    status: "Prototype",
    summary:
      "A **visual metronome** that turns a rhythm into a ring of marks, with room to move accents and practice in silence.",
    cover: { src: "/art/cadence.webp", alt: "Luminous lime beat markers around a dark circular metronome" },
    gallery: [
      { src: "/art/cadence-detail.webp", alt: "Beat sequencer showing accented notes across four measures" },
    ],
    stack: ["Web Audio", "SVG", "TypeScript"],
    links: [],
    timeline: "Weekend study",
    sections: [
      {
        title: "Context",
        body: "A steady click is useful until the downbeat gets lost. Seeing the whole measure gives a player a second way to find the beginning.",
      },
      {
        title: "Responsibilities",
        body: "Draw a measure as a ring, define an accent editor and plan the connection between the visual playhead and the sound.",
      },
      {
        title: "Architecture",
        body: "The rhythm is a repeating sequence of silent, ordinary and accented beats. An audio clock schedules each sound. The drawing loop reads that clock to find the current beat.",
      },
      {
        title: "Make silence count",
        body: "A silent beat keeps its place in the ring as an outline. The playhead passes through it on time, making a rest as easy to locate as a click.",
      },
      {
        title: "Tradeoffs",
        body: "A ring makes repetition obvious but leaves less room for labels at high beat counts. The same pattern appears below it as a row of editable steps.",
      },
      {
        title: "Outcome",
        body: "The prototype design supports a quiet rehearsal and an audible count-in using the same pattern. The next test would compare timing across wired headphones and built-in speakers.",
      },
    ],
    demo: true,
  },
];

// File order determines the full project index and next-project links.
export const projects = (demoMode ? records : caseStudies).filter(
  (project) => visible(project) && !project.hidden,
);
