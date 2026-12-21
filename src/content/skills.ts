import { demoMode } from "./profile";

// TODO: list your own capabilities in the order they should appear on the marquee.
const published: string[] = [
  "JavaScript",
  "TypeScript",
  "D3.js",
  "Python",
  "SQL",
  "REST APIs",
  "Data visualization",
  "Usability research",
  "R",
  "C/C++",
  "MATLAB",
  "TensorFlow",
  "PyTorch",
  "Scikit-learn",
  "Tableau",
  "Matplotlib",
  "Biopython",
  "MongoDB",
  "AWS",
  "Docker",
  "Linux",
];
const examples = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "SQL",
  "Interface Design",
  "WebGL",
  "Accessibility",
  "Creative Coding",
];

export const skills = demoMode ? examples : published;
