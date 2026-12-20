import { type Experience } from "./experience";
import { visible } from "./profile";

export type Education = Experience;

// TODO: replace with your own studies. Use role for a program or field of study.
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

export const education = records.filter(visible).sort((a, b) => b.start.localeCompare(a.start));
