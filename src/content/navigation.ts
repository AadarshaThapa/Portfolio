import { certifications } from "./certifications";
// Edit navigation in one place for both header layouts and portfolio search.
export const showcase = [
  { href: "/projects", label: "Projects", detail: "Selected builds and case studies" },
  { href: "/creations", label: "Creations", detail: "Small ideas in motion" },
  { href: "/certifications", label: "Certifications", detail: "Academic credentials" },
].filter((section) => section.href !== "/certifications" || certifications.length > 0);
export const navigation = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experiences" },
  { href: "", label: "Showcase" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];
