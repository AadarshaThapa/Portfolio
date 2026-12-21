// Edit navigation in one place for both header layouts and portfolio search.
export const navigation = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/blogs", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function currentSection(pathname: string) {
  const section = pathname.split("/")[1];
  if (section === "journey") return "/about";
  if (section === "certifications") return "/experience";
  if (section === "creations") return "/projects";
  return "/" + section;
}
