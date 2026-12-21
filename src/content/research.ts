import { projects } from "./projects";

// Research questions are distinct from findings. Link each one to the work that motivated it.
const topics = [
  {
    slug: "web-usability",
    context: "Kathmandu University",
    area: "Interface feedback",
    question: "How can people tell whether a web application has responded to an action?",
    body: [
      "I used Norman’s principles of visibility, feedback, mapping and consistency to evaluate web applications. I led heuristic evaluations and cognitive walkthroughs, tracing what users could see at each step and how they would know whether an action had succeeded.",
      "I compared the walkthrough notes with responses to a five-point usability survey. I used both sources to guide the interface redesign and documented the methods, changes and findings in a research report.",
    ],
  },
  {
    slug: "lectureiq",
    context: "Team project",
    area: "Information retrieval",
    question: "Can students find an explanation when they remember the idea but use different words?",
    body: [
      "In LectureIQ, I worked on transcription and semantic search. We used Sentence Transformers to encode transcript passages and stored the vectors with their timestamps in Qdrant.",
      "I built the lecture portal so students could return to the recording from a search result. That link lets a student check whether a passage answers the question in its original context.",
    ],
  },
  {
    slug: "e-learn-nepal",
    context: "Education project",
    area: "Student participation",
    question: "What can student feedback explain that participation counts leave out?",
    body: [
      "For E-Learn Nepal, I visualized how students used live polls and discussion forums. I also ran usability sessions to understand where students had difficulty participating. I used their feedback to refine the interface and improve accessibility.",
    ],
  },
  {
    slug: "northline",
    context: "Sample project",
    area: "Chart interpretation",
    question: "How does the scale of an elevation chart affect the way walkers compare two routes?",
    body: [
      "The concept uses the same vertical scale for neighboring walks. A proposed usability test would ask walkers to compare two climbs and identify where to turn back to catch a train.",
    ],
  },
];

export const research = topics.flatMap(({ slug, ...topic }) => {
  const project = projects.find((entry) => entry.slug === slug);
  return project ? [{ ...topic, project }] : [];
});
