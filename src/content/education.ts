import { type Experience } from "./experience";
import { demoMode, visible } from "./profile";

export type Education = Experience;

// Only the completion month was supplied for the graduate degree.
const studies: Education[] = [
  {
    id: "wright-state",
    role: "M.S. in Computer Science",
    organization: "Wright State University",
    start: "",
    end: "2026-12",
    highlights: [
      "Cumulative GPA of 4.0 out of 4.0.",
      "Selected coursework included AI, Data Science, Information Retrieval, Distributed Computing, Algorithm Design and Analysis, and Algorithms for Biological Data.",
    ],
    tools: [],
  },
  {
    id: "kathmandu-university",
    role: "B.E. in Computer Engineering",
    organization: "Kathmandu University",
    start: "2018-08",
    end: "2023-05",
    highlights: [
      "Cumulative GPA of 3.51 out of 4.0.",
      "Coursework included human-computer interaction, computer vision, computer graphics, databases and advanced algorithms.",
    ],
    tools: [],
  },
];
const records: Education[] = [
  {
    id: "independent-study",
    role: "Interaction Design",
    organization: "Sample study plan",
    start: "2022-01-01",
    end: "2022-08-31",
    highlights: [
      "Sketch a familiar object and translate its controls to the web.",
      "Try each control with a keyboard, a touchscreen and a mouse.",
    ],
    tools: ["HTML", "CSS", "JavaScript"],
    demo: true,
  },
];

export const education = (demoMode ? records : studies)
  .filter(visible)
  .sort((a, b) => (b.end || b.start).localeCompare(a.end || a.start));
