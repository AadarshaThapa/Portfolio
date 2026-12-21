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
        title: "Finding one explanation",
        body: "Students often remember an idea from a lecture but forget the exact words the professor used. Our team built LectureIQ so students can describe a concept in their own words and go straight to the relevant part of an audio or video recording.",
      },
      {
        title: "From audio to searchable passages",
        body: "I built the initial audio extraction and transcription pipeline. FFmpeg extracts audio from video, and faster-whisper produces a local transcript with start and end times. I worked on turning each passage into a vector with Sentence Transformers, keeping the timestamps with the text in Qdrant.",
      },
      {
        title: "Keeping the source in reach",
        body: "I built the lecture portal with a player, transcript, search and chat. A search ranks passages by meaning. Each result keeps its timestamp so a student can return to the recording and check the surrounding explanation.",
      },
      {
        title: "Questions and practice",
        body: "I also contributed to the question-answering and study tools. The Flask app sends relevant transcript passages to Llama 3.3 70B through the Groq API. Students can ask a follow-up question, generate flashcards or take a quiz. Transcription and search run locally, while these study tools need an API key.",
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
    slug: "gene-networks",
    title: "Gene networks",
    featuredOrder: 4,
    categories: ["Visualization", "Research"],
    role: "Data Visualization",
    status: "Project",
    timeline: "",
    summary:
      "An **interactive network view** of gene expression data. Color, labels and hover details help readers move from a crowded graph to a single connection.",
    ...artwork(
      "network",
      "A field of luminous points and connecting lines on deep navy",
      "A closer look at a cluster of connected points",
    ),
    stack: ["Data visualization", "Force-directed graphs", "JSON"],
    links: [],
    sections: [
      {
        title: "A crowded canvas",
        body: "My gene regulatory network project used data from single-cell RNA sequencing. The visualization challenge was one of scale. A single connection can be easy to follow. Hundreds of lines competing for attention can make even the names of their endpoints difficult to read.",
      },
      {
        title: "The graph view",
        body: "I built an interactive, force-directed visualization. The graph displayed relationships as links between nodes, with color, labels and hover interactions for inspecting the view.",
      },
      {
        title: "Detail on demand",
        body: "Giving every label equal prominence quickly consumes the available space. Hover made it possible to look more closely at a point of interest while keeping the rest of the network on screen. A limitation of hover is that it assumes a pointing device. A keyboard-accessible detail view would be a useful next iteration.",
      },
      {
        title: "Responsiveness",
        body: "I optimized graph handling to keep larger networks responsive. The result was an interactive way to explore patterns and connections while retaining a view of the surrounding network.",
      },
    ],
  },
  {
    slug: "e-learn-nepal",
    title: "E-Learn Nepal",
    featuredOrder: 3,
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
    featuredOrder: 5,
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
    slug: "protein-structures",
    title: "Protein data",
    featuredOrder: 6,
    categories: ["Visualization", "Research"],
    role: "Visual Analytics",
    status: "Project",
    timeline: "",
    summary:
      "I designed **Tableau and Matplotlib dashboards** to present a study of genetic mutations and protein structures.",
    ...artwork(
      "structure",
      "An abstract lilac ribbon twists across a burgundy field",
      "Fine lines interweave in a close view of the ribbon",
    ),
    stack: ["Tableau", "Matplotlib", "Python"],
    links: [],
    sections: [
      {
        title: "The project",
        body: "This work examined genetic mutations in the context of protein structures. My visualization task was to make the study’s comparisons understandable on a dashboard.",
      },
      {
        title: "Choosing a view",
        body: "I created dashboards with Tableau and Matplotlib. A summary chart can give a reader a place to start, while a closer view leaves more space to label individual observations. Deciding what needed that extra space was a presentation question.",
      },
      {
        title: "An illustrated study",
        body: "The dashboards presented structural comparisons from the project. For this portfolio, the accompanying ribbon is an abstract illustration of shape and overlap. It carries no experimental measurements.",
      },
    ],
  },
];
