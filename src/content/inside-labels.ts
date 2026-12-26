import { demoMode, profile } from "./profile";
// Page headings and interface copy. Personal details and records live in their own files.
export type PageTitle = {
  label: string;
  title: string;
  secondLine?: string;
  muted?: string;
  summary?: string;
};

export const headings = {
  about: { label: "About", title: "About", muted: "me." },
  journey: { label: "My journey", title: "The path", secondLine: "that led", muted: "here." },
  experience: {
    label: "Experience",
    title: "Work",
    muted: "history.",
    summary: demoMode
      ? "Example roles and studies for the portfolio preview."
      : "At Procit B.V., I built inspection forms, REST APIs and D3.js dashboards. My research at Kathmandu University focused on how people use web applications.",
  },
  projects: {
    label: "Project index",
    title: "Projects &",
    muted: "studies.",
    summary: demoMode
      ? "Six concept projects exploring everyday tools and interactions."
      : "Explore semantic search in LectureIQ, versioned forms in Spring Boot and field inspection software at Procit B.V. Each case study covers my role and the decisions behind the work.",
  },
  creations: {
    label: "Creations",
    title: demoMode ? "Small experiments" : "Project illustrations",
    summary: demoMode
      ? "Short studies of individual interactions, materials and tools."
      : "Each illustration highlights one interaction or visual idea from a case study.",
  },
  certifications: {
    label: "Education & Credentials",
    title: demoMode ? "Credentials &" : "Degrees &",
    muted: demoMode ? "awards." : "coursework.",
    summary: !demoMode
      ? "My graduate coursework at Wright State University builds on my computer engineering degree from Kathmandu University."
      : "A collection of certificates and awards, grouped by subject. Filter the list or select a preview to read the full document.",
  },
  research: {
    label: "Research",
    title: "Questions",
    muted: "& methods.",
    summary: demoMode
      ? "A sample question about reading and comparing charts."
      : "I’m interested in how people interpret and verify the information a system returns. My work brings together human-computer interaction (HCI), data visualization and machine learning for information retrieval.",
  },
  blogs: {
    label: "Blog",
    title: "Engineering",
    muted: "notes.",
    summary:
      "Short notes on reading charts, evaluating interfaces and designing better feedback for people using the web.",
  },
  contact: {
    label: "Contact",
    title: "Get in",
    muted: "touch.",
    summary: profile.openToWork
      ? "I’m open to full-stack engineering roles — remote, hybrid, or relocation across the US."
      : "Tell me what you’re working on, the kind of help you need and when you’d like to start.",
  },
  privacy: { label: "Privacy", title: "How this site uses", muted: "data." },
  missing: {
    label: "Error 404",
    title: "Not found",
    summary: "There’s no page at this address. You can start again from the homepage.",
  },
} satisfies Record<string, PageTitle>;

export const inside = {
  home: "Back home",
  returning: "Returning home",
  stay: "Stay on this page",
  about: "About me",
  story: "Read the story",
  projectCount: "Projects",
  articleCount: "Articles",
  chapterCount: "Chapters",
  email: "Email",
  education: "Education",
  skills: "Technical skills",
  experience: "Experience",
  resume: "Download résumé (PDF)",
  credentials: "Credentials",
  present: "Present",
  all: "All",
  filter: "Filter",
  filterBy: "Filter by category",
  results: "results",
  empty: "No entries have been published yet.",
  sample: "Sample",
  preview: "Preview",
  certificate: "Certificate",
  view: demoMode ? "View certificate" : "View summary",
  zoom: "Zoom",
  fit: "Fit",
  verify: "Verify",
  document: "Open document",
  close: "Close preview",
  previous: "Previous image",
  next: "Next image",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  caseStudy: "Case study",
  allProjects: "All projects",
  nextProject: "Next project",
  role: "Role",
  timeline: "Timeline",
  status: "Status",
  stack: "Tools",
  index: "Article index",
  featured: "Featured",
  read: "Read article",
  minRead: "min read",
  contents: "On this page",
  related: "More writing",
  copyLink: "Copy link",
  copied: "Copied",
  copyFallback: "Select and copy this text",
  share: "Share",
  reading: "Reading progress",
} as const;

export const inquiry = {
  direct: "Contact details",
  invitation:
    "If you have an **offer, opportunity, or introduction** that might make my life more interesting, feel free to email me at",
  response: "I’ll definitely respond to proposals that are a **good match for my schedule and interests.**",
  emailMe: "Email me",
  location: "Location",
  namePlaceholder: "Full name",
  emailPlaceholder: "you@example.com",
  messagePlaceholder: "What do you have in mind?",
  example: "This is a demo address. Messages sent here won’t reach me.",
  unavailable: "Email inquiries are currently unavailable.",
  name: "Your name",
  email: "Email address",
  message: "Message",
  type: profile.openToWork ? "Topic" : "Project type",
  detail: profile.openToWork ? { name: "company", label: "Company" } : { name: "budget", label: "Budget" },
  optional: "Optional",
  topics: [
    ...(profile.openToWork ? ["Job opportunity", "Introduction", "Research"] : []),
    "Website",
    "Application",
    "Consulting",
    "Other",
  ],
  subject: "Portfolio inquiry",
  open: "Open email app",
  copy: "Copy message",
  blank: "Please enter more than spaces.",
  invalidEmail: "Please enter a complete email address.",
} as const;

export const privacy = [
  {
    title: "Preferences",
    body: "This site saves your theme and motion choices in your browser. Clear this site’s storage to reset them. Without a saved motion choice, the site follows your device’s reduced motion preference.",
  },
  {
    title: "Search and contact",
    body: "Portfolio questions are matched against local content in your browser. The contact form prepares an email on your device. It doesn’t send messages to a server. Sending a draft from your email app shares it with your email provider and the recipient.",
  },
  {
    title: "Links and hosting",
    body: "This site uses no analytics or advertising trackers. The hosting provider may process ordinary request data such as your IP address and the page you visit. External links open sites with their own privacy practices.",
  },
];
