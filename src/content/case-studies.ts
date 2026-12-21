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
    slug: "dynamic-forms",
    title: "Dynamic forms",
    featuredOrder: 1,
    categories: ["Web", "Visualization"],
    role: "Software Engineer",
    status: "Procit B.V.",
    timeline: "2023 – 2024",
    summary:
      "I built a progressive web app that brought **dynamic forms and live reports** together, from the APIs behind the form to the D3.js charts on screen.",
    ...artwork(
      "forms",
      "Colored waves layered across an illustrated reporting dashboard",
      "A vertical guide crosses the colored bands of an enlarged chart",
    ),
    stack: ["JavaScript", "D3.js", "APIs", "Progressive web app"],
    links: [],
    sections: [
      {
        title: "From a response to a report",
        body: "At Procit B.V., I worked on a progressive web app for managing dynamic forms. A response had two lives in the product. It began as something a person typed into a field and became one of many observations in a report.",
      },
      {
        title: "Across the stack",
        body: "I developed and optimized APIs that connected the front end to the database. In the browser, I built customized reports and dashboard views using D3.js and updated visual elements as data arrived.",
      },
      {
        title: "What changes when a field changes?",
        body: "A chart designer can usually start with a known set of columns. With dynamic forms, the fields depend on the form. A useful report has to preserve the meaning of each response as it moves from the input to the plotted value. This made the connection between the API and the chart a central part of the work.",
      },
      {
        title: "Reading live data",
        body: "Live updates introduce a visual tradeoff. A chart should reflect the most recent response, but a reader may still be comparing the previous values. The dashboard and the custom reports gave people two ways to read the same information, as it changed and in a report tailored to their needs.",
      },
    ],
  },
  {
    slug: "gene-networks",
    title: "Gene networks",
    featuredOrder: 2,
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
    featuredOrder: 4,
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
    featuredOrder: 5,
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
  {
    slug: "image-classification",
    title: "Image study",
    featuredOrder: 6,
    categories: ["Machine learning", "Research"],
    role: "Machine Learning",
    status: "Project",
    timeline: "",
    summary:
      "A **computer vision project** on breast cancer image classification, with a focus on interpreting accuracy and loss during model evaluation.",
    ...artwork(
      "classifier",
      "A grid of abstract tiles framed by yellow corner marks",
      "Two cropped tile patterns shown side by side",
    ),
    stack: ["Python", "TensorFlow", "Computer vision"],
    links: [],
    sections: [
      {
        title: "The classification task",
        body: "I worked on a machine learning project that classified images in a breast cancer dataset into benign and malignant categories. The scope of the project was model evaluation on a dataset.",
      },
      {
        title: "Model and evaluation",
        body: "I worked with Python and TensorFlow to prepare images, train a convolutional neural network and evaluate its predictions. I tracked accuracy and loss while refining the model.",
      },
      {
        title: "Reading two measures",
        body: "Accuracy summarizes how often the predicted label matches the dataset label. Loss can change even when that label stays the same. Looking at both measures helped me compare runs more carefully.",
      },
      {
        title: "Scope",
        body: "The result was an image classification project. The images shown here are abstract illustrations, and no clinical performance claim is made.",
      },
    ],
  },
];
