import { demoMode } from "./profile";

// TODO: list your own capabilities in the order they should appear on the marquee.
const published: string[] = [];
const examples = [
  "TypeScript", "React", "Next.js", "Node.js", "SQL",
  "Interface Design", "WebGL", "Accessibility", "Creative Coding",
];

export const skills = demoMode ? [...published, ...examples] : published;
