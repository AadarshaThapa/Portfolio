// TODO: switch this off after adding your own records. Only items marked demo are hidden.
export const demoMode: boolean = true;

export type Artwork = { src: string; alt: string };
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
  roles: [
    ["Full Stack", "Engineer"],
    ...(demoMode ? [["Creative", "Developer"] as [string, string]] : []),
  ],
  // TODO: fill the empty values after each colon. Switch off demoMode to see them.
  position: demoMode ? example.position : "",
  company: "",
  location: demoMode ? example.location : "",
  pitch: demoMode ? example.pitch : "",
  bio: demoMode ? example.bio : [], // **emphasis** is supported in paragraphs.
  journey: demoMode ? example.journey : [],
  portrait: demoMode ? example.portrait : { src: "", alt: "" },
  resume: "",
  email: demoMode ? example.email : "",
  socials: [], // e.g. { label: "GitHub", href: "https://github.com/your-username" }
  siteUrl: "",
};

export function visible<T extends { demo?: boolean }>(record: T) {
  return demoMode || !record.demo;
}
