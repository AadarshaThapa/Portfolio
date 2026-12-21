import type { Project } from "./projects";

// The illustrations are original studies for this site, independent of the project interfaces.
function artwork(id: string, cover: string, detail: string) {
  return {
    cover: { src: "/art/cv-" + id + ".webp", alt: cover },
    gallery: [{ src: "/art/cv-" + id + "-detail.webp", alt: detail }],
  };
}

export const caseStudies: Project[] = [
  {
    slug: "lectureiq",
    title: "LectureIQ",
    featuredOrder: 1,
    categories: ["Web", "Machine learning"],
    role: "Full-stack development",
    status: "Team project",
    timeline: "Feb – Apr 2026",
    summary:
      "Search a recorded lecture **by meaning** and jump to the moment a concept was explained. I worked on transcription, semantic search and the study interface.",
    cover: {
      src: "/art/cv-lecture.svg",
      alt: "LectureIQ wordmark above a green audio waveform with a playhead at 12:48",
    },
    socialImage: "/art/lectureiq-share.png",
    gallery: [
      {
        src: "/art/cv-lecture-detail.svg",
        alt: "A sample transcript highlights the word “meaning” below the audio waveform at 12:48",
      },
    ],
    stack: [
      "Python",
      "Flask",
      "FFmpeg",
      "faster-whisper",
      "Sentence Transformers",
      "Qdrant",
      "Groq API",
      "Llama 3.3 70B",
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/Deepak878/LectureIQ/tree/main" }],
    sections: [
      {
        title: "Why keep the timestamp?",
        body: "A student might remember a professor discussing duplicate charges without remembering the term “idempotency.” Searching by meaning can find that explanation. Keeping the timestamp with each passage lets the student hear the example that led up to it and check the answer in context.",
      },
    ],
  },
  {
    slug: "dynamic-forms",
    title: "Dynamic forms",
    featuredOrder: 2,
    categories: ["Web", "Visualization"],
    role: "Software Engineer",
    status: "Procit B.V.",
    timeline: "Jun 2023 – Aug 2024",
    summary:
      "At Procit, I built a **progressive web app and REST APIs** for collecting form responses and displaying them in live dashboards and custom reports.",
    ...artwork(
      "forms",
      "Colored waves layered across an illustrated reporting dashboard",
      "A vertical guide crosses the colored bands of an enlarged chart",
    ),
    stack: ["JavaScript", "REST APIs", "D3.js", "Progressive web app"],
    links: [],
    sections: [
      {
        title: "The reporting problem",
        body: "A fixed form gives a report a predictable set of columns. At Procit, users could change the fields on a form. A report needed to keep each answer tied to the question it came from, even when two forms collected different information.",
      },
      {
        title: "From browser to database",
        body: "I built the form interface in JavaScript and developed the REST APIs that connected it to the database. The app used those APIs to save submissions and retrieve the data for reports. I also optimized the endpoints used by the front end.",
      },
      {
        title: "Two ways to read the data",
        body: "I built dashboards for monitoring incoming responses and custom reports for reviewing collected data. At Procit I also used D3.js to build interactive charts that let users explore biological data as it arrived.",
      },
    ],
  },
  {
    slug: "e-learn-nepal",
    title: "E-Learn Nepal",
    categories: ["Web", "Research"],
    role: "Web Development",
    status: "Education",
    timeline: "",
    summary:
      "I designed and built an **online classroom** with discussion forums and live polls, then used student feedback to improve the learning experience.",
    ...artwork(
      "learn",
      "A paper plane rises over illustrated hills beside the E-Learn Nepal title",
      "An illustrated classroom poll with choices laid out on paper",
    ),
    stack: ["Web development", "Usability testing", "Data visualization"],
    links: [],
    sections: [
      {
        title: "Two ways to participate",
        body: "A student may have a quick answer during a lesson and a longer question afterward. I designed E-Learn Nepal to give students room for both kinds of participation.",
      },
      {
        title: "Classroom interactions",
        body: "I implemented real-time polling, discussion forums and game-like activities. Polls let students contribute during a session. A forum gave them time to develop a question, read a classmate’s reply and continue the discussion.",
      },
      {
        title: "Testing with students",
        body: "I ran usability sessions to learn where students encountered friction. I also visualized participation data to see how students interacted with the platform. The two sources of evidence answered different questions. A count could show which feature students used. Feedback could explain what made a feature difficult.",
      },
      {
        title: "What changed",
        body: "I used those observations to refine the interface and improve accessibility. The project connected application development with a question I explored in usability research as well. How much can a person understand before someone has to explain the interface?",
      },
    ],
  },
  {
    slug: "web-usability",
    title: "Web usability",
    categories: ["Research", "Web"],
    role: "Research Engineer",
    status: "University study",
    timeline: "Mar – Jun 2022",
    summary:
      "At Kathmandu University I examined how **visible controls and timely feedback** affect the way people use web applications.",
    ...artwork(
      "ux",
      "A large pixel cursor points into concentric rings",
      "A sequence of illustrated controls shows the stages of a click",
    ),
    stack: ["Interaction design", "Cognitive walkthroughs", "Usability surveys"],
    links: [],
    sections: [
      {
        title: "A question about feedback",
        body: "If a person clicks a button and the page appears unchanged, what should they do next? At Kathmandu University, I studied how Norman’s usability principles apply to web applications, including visibility, feedback, mapping and consistency.",
      },
      {
        title: "Evaluating the interface",
        body: "I surveyed existing applications to identify pain points. I led heuristic evaluations and cognitive walkthroughs to examine what a user would see, what action they might take and how the interface communicated the result.",
      },
      {
        title: "Comparing evidence",
        body: "A walkthrough can expose a missing cue, but it cannot tell you how frequently users find that cue confusing. I also used a five-point survey to gather user feedback. Reading the responses alongside the evaluation notes gave me a second perspective on the redesign.",
      },
      {
        title: "The research report",
        body: "I applied those principles to the interface redesign and documented the design process, findings and user feedback in a report.",
      },
    ],
  },
  {
    slug: "gene-networks",
    title: "GRN Visualizer",
    featuredOrder: 3,
    categories: ["Web", "Visualization"],
    role: "Full-stack developer",
    status: "Project",
    timeline: "",
    summary:
      "I built a **gene regulatory network explorer** with D3.js. I can trace a path between two genes, compare two versions of the same network and ask questions about the links.",
    cover: {
      src: "/art/grn-visualizer.webp",
      alt: "GRN Visualizer showing the Schade network with 21 genes and 31 connections. The sidebar counts 12 activation links and 19 repression links.",
      screenshot: true,
    },
    gallery: [],
    stack: ["JavaScript", "D3.js", "Node.js", "Express", "Web Workers", "Playwright"],
    keywords: [
      "gene networks",
      "Schade",
      "GraphML",
      "SIF",
      "Excel",
      "RAP1",
      "HSF1",
      "REB1",
      "OpenAI",
      "graph query",
      "network comparison",
    ],
    links: [],
    sections: [
      {
        title: "Following one gene",
        body: "I wanted to see where a connection led without jumping between spreadsheet columns. In the Schade dataset, for example, I can pick RAP1 and REB1 and see the two steps between them. The app highlights the path through HSF1 and keeps the other genes in view.",
      },
      {
        title: "Getting the arrows right",
        body: "One detail in the spreadsheet changed how I wrote the importer. The Schade workbook lists regulators in columns, but my first parser assumed they were in rows. That reversed the arrows. I added header detection and a manual override, then tested the Excel results against the GraphML and SIF files.",
      },
      {
        title: "Comparing two networks",
        body: "I kept each gene in the same position on both graphs so I could spot changes without reorienting myself. In the Schade workbook, all 31 weights changed between the initial and optimized sheets. Only two switched sign. Clicking either row in the table highlights that link on both sides.",
      },
      {
        title: "Asking the graph",
        body: "I added a question box for things like “Which connections changed sign?” Common questions work locally. With the optional OpenAI integration, the model translates a question into a graph query. My code checks that query, calculates the answer and highlights the relevant connections. The uploaded file stays out of the model request.",
      },
    ],
  },
];
