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
    featuredOrder: 2,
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
    links: [{ label: "Team repository", href: "https://github.com/Deepak878/LectureIQ/tree/main" }],
    sections: [
      {
        title: "Why keep the timestamp?",
        body: "A student might remember a professor discussing duplicate charges without remembering the term “idempotency.” Searching by meaning can find that explanation. Keeping the timestamp with each passage lets the student hear the example that led up to it and check the answer in context.",
      },
    ],
  },
  {
    slug: "formflow",
    title: "FormFlow",
    featuredOrder: 1,
    role: "Full-stack developer",
    status: "Independent project",
    categories: ["Web", "Backend"],
    timeline: "Dec 2026",
    summary:
      "I built a **versioned form builder** with Spring Boot and React. When someone edits a question, earlier responses still show exactly what the person was asked.",
    cover: {
      src: "/art/formflow.png",
      alt: "FormFlow workspace with a versioned workshop registration form and historical responses",
      screenshot: true,
    },
    gallery: [],
    stack: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "Docker"],
    keywords: ["Spring Security", "Flyway", "JUnit", "Testcontainers", "REST APIs", "concurrency"],
    links: [
      { label: "Try browser demo", href: "/formflow/index.html" },
      { label: "Source on GitHub", href: "https://github.com/AadarshaThapa/FormFlow" },
      { label: "Design notes", href: "/blogs/versioned-forms" },
      { label: "Source ZIP", href: "/formflow/source.zip" },
    ],
    sections: [
      {
        title: "Read the question as it was",
        body: "Imagine a registration form asks for a full name. A week later, the organizer changes the label to “Attendee name.” The person booking a place may be someone else entirely. An old report should still say “Full name.”",
      },
      {
        title: "Publish a new version",
        body: "Each publish creates a new definition in PostgreSQL. A submission records its version and answers keyed by field ID. The reporting view uses that version to find the original labels, even after a field disappears from the latest form.",
      },
      {
        title: "Handle two editors",
        body: "Each edit carries the version it started from. If another editor publishes first, the API returns HTTP 409 so the second edit cannot silently overwrite the first. The same check keeps a stale form from accepting answers against a newer set of questions.",
      },
      {
        title: "Testing the read path",
        body: "With 100 synthetic submissions, I timed 300 authenticated requests for the full workspace after 50 warmups. The median was 8.62 ms and the 95th percentile was 21.86 ms. This was one local run against PostgreSQL with one client. It doesn’t predict performance under production traffic.",
      },
      {
        title: "Try the change",
        body: "The browser demo stores sample data on this device. Rename a field, publish a version and inspect the earlier response. The full application serves the React interface and REST API from Spring Boot, with Spring Security and PostgreSQL. I built this independently using synthetic data.",
      },
    ],
  },
  {
    slug: "dynamic-forms",
    title: "Dynamic forms & field operations",
    categories: ["Web", "Visualization"],
    role: "Software Engineer",
    status: "Procit B.V.",
    timeline: "Jun 2023 – Aug 2024",
    summary:
      "At Procit, I built **JavaScript forms and REST APIs** for field inspections. Teams recorded findings on site and reused them in client reports.",
    ...artwork(
      "forms",
      "Colored waves layered across an illustrated reporting dashboard",
      "A vertical guide crosses the colored bands of an enlarged chart",
    ),
    stack: ["JavaScript", "REST APIs", "D3.js", "Progressive web app"],
    keywords: ["dynamic forms", "field inspections", "checklists", "dashboards", "custom reports", "Procit"],
    links: [{ label: "Independent example", href: "/projects/formflow" }],
    sections: [
      {
        title: "When a check needs a photo",
        body: "During a crane inspection, for example, a technician checks the hoist rope for wear. A rating of “Poor” can trigger a request for a photo and flag the issue for follow-up.",
      },
      {
        title: "My contribution",
        body: "I built the JavaScript interface that teams used to manage inspection forms in the progressive web app. I wrote the REST endpoints that saved responses to the database and optimized the ones that retrieved them for dashboards and reports.",
      },
      {
        title: "From the field to the office",
        body: "I built D3.js dashboards so teams could follow inspections as responses came in. When a client needed a report, the team could use the same entries and organize them around that client’s checklist.",
      },
      {
        title: "What if a question changes?",
        body: "If a team renames a field today, which label should appear on last month’s report? I explored that question in FormFlow, an independent project. I used sample registrations to test whether an older response still showed the question as it was originally asked.",
      },
    ],
  },
  {
    slug: "e-learn-nepal",
    hidden: true,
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
    links: [{ label: "Source on GitHub", href: "https://github.com/AadarshaThapa/grn-visualizer" }],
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
