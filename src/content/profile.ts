// Set true for the fictional design preview. Keep false for the CV portfolio.
export const demoMode: boolean = false;

// Shared by the hero, biography, contact page, footer and page descriptions.
const currentLocation = "Raleigh-Durham, NC";

export type Artwork = { src: string; alt: string; screenshot?: boolean };
export type Resource = { label: string; href: string };
export type Chapter = { title: string; body: string };

export interface Profile {
  firstName: string;
  lastName: string;
  readonly name: string;
  roles: [string, string][];
  position: string;
  company: string;
  location: string;
  openToWork: boolean;
  statement: string;
  pitch: string;
  bio: string[];
  journey: Chapter[];
  portrait: Artwork;
  resume: string;
  email: string;
  socials: Resource[];
  siteUrl: string;
  credit?: Resource;
}

// Sample copy for the preview. Edit your own details in profile below.
const example = {
  position: "Independent projects",
  location: "Portfolio demo",
  email: "aadarsha@example.com",
  portrait: {
    src: "/art/portrait.webp",
    alt: "Illustration of a figure in profile against a pale circle",
  },
  pitch:
    "I like making the web feel tangible. A map that turns with the trail, a dial that tunes a station, a notebook that holds your place from one visit to the next.",
  bio: [
    "I’m drawn to **everyday tools**. Take a radio. You can tell what the dial does before you touch it, and the moment you turn it, you hear the change.",
    "That’s the feeling I look for in software. These **concept projects** explore how type, movement and a little feedback can make an unfamiliar interface feel like an old friend.",
  ],
  journey: [
    {
      title: "The things on my desk",
      body: "There’s a question I keep coming back to when I open a blank file. What would this thing look like if I could hold it? A playlist might be a stack of sleeves. A recording might be a strip of tape with a pencil mark at the place where the sound changes. The answer usually gives me somewhere to start.",
    },
    {
      title: "The first five seconds",
      body: "On paper, I can move pieces around until a layout looks right. In a browser I have to think about time, too. What appears first? What moves under a thumb? What does someone see while the first bit of audio is still making its way over a slow connection? I like building just enough of the page to find out.",
    },
    {
      title: "A place to come back to",
      body: "A favorite test is to close the tab halfway through and come back the next day. Finding the same chapter, the same part of a map or the same passage in a recording feels like a small courtesy. Often a good link and a few words of context are enough to make that work.",
    },
    {
      title: "A working notebook",
      body: "The sketches and notes here are a place for those small decisions. Each concept starts with an object or a familiar gesture and follows it into a screen. Some of the most interesting questions turn up at the edges, where the physical comparison starts to break down.",
    },
  ],
};

export const profile: Profile = {
  firstName: "Aadarsha",
  lastName: "Thapa",
  get name() {
    return [this.firstName, this.lastName].filter(Boolean).join(" ");
  },
  roles: demoMode
    ? [
        ["Full Stack", "Engineer"],
        ["Creative", "Developer"],
      ]
    : [["Full Stack", "Engineer"]],
  position: demoMode ? example.position : "Java · Spring Boot · React · AWS",
  company: "", // Neither CV lists a current employer.
  location: demoMode ? example.location : currentLocation,
  openToWork: !demoMode,
  statement: demoMode
    ? ""
    : "Full-stack engineer working across Java, Spring Boot, React and AWS. I care about scalable distributed systems, reliable APIs and AI applications using RAG, LangChain and LangGraph that make complex information easier to use.",
  pitch: demoMode
    ? example.pitch
    : "My primary interests are AI algorithms, full-stack development, distributed systems and biological data analysis. I’m particularly interested in how people discover, interpret and interact with complex information.",
  bio: demoMode
    ? example.bio
    : [
        `I’m a **full-stack software engineer**${currentLocation ? " based in " + currentLocation : ""}. I work with **Java, Spring Boot, React and AWS**. At Procit B.V., I built inspection forms and live D3.js dashboards for a progressive web app.`,
        "I’m interested in **AI and distributed systems**. My data science coursework at Wright State University and research in human-computer interaction (HCI) at Kathmandu University shape how I design search and visualization tools.",
      ],
  journey: demoMode
    ? example.journey
    : [
        {
          title: "An interface under observation",
          body: "At Kathmandu University, I studied computer engineering and worked on a research project about usability. We looked at a deceptively simple question. When someone opens a web application, how do they know what they can do next?\n\nI reviewed existing applications, led cognitive walkthroughs and heuristic evaluations, and collected feedback through a survey. In a walkthrough, even a small pause between clicking a button and seeing a response deserves attention. The person using the page has to decide whether to wait or try again.",
        },
        {
          title: "From an inspection to a report",
          body: "I joined Procit B.V. as a software engineer in June 2023. I worked on a progressive web app that field teams used to complete inspections. I built the JavaScript form interface, the REST APIs that stored and retrieved responses, and D3.js dashboards.\n\nOne detail mattered on both sides of the application. A rating like “poor” only makes sense if the person reading the report can tell which part the technician inspected. Different clients used different checklists, so the report needed to keep each answer with its question.",
        },
        {
          title: "Making dense data readable",
          body: "I built GRN Visualizer because I kept losing my place when I followed a connection from one spreadsheet column to another. With D3.js, I could highlight a path and keep the rest of the network in view.\n\nComparing two versions of a network raised a different problem. When the layout changed, I had to find each gene again. I kept the positions fixed across both graphs so I could focus on which connections had changed.",
        },
        {
          title: "Graduate study at Wright State",
          body: "At Wright State University in Ohio, I studied AI, data science and information retrieval as part of my master’s in computer science. My coursework in algorithms for biological data connects closely to my work on GRN Visualizer.\n\nWhen I build a visualization, I keep coming back to a practical question. What would help someone understand the result well enough to decide what to do next?",
        },
      ],
  portrait: demoMode
    ? example.portrait
    : {
        src: "/art/dp.webp",
        alt: "Illustration of Aadarsha Thapa in profile, facing right against a pale circle",
      },
  resume: demoMode ? "" : "/Aadarsha-Thapa-CV.pdf",
  email: demoMode ? example.email : "thapaaadarsha73@gmail.com",
  socials: demoMode
    ? []
    : [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/aadarshathapa/" },
        { label: "GitHub", href: "https://github.com/AadarshaThapa" },
      ],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
};

export function visible<T extends { demo?: boolean }>(record: T) {
  return demoMode || !record.demo;
}
