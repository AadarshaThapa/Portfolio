import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

const project = projects.find(({ slug }) => slug === "gene-networks");
const path = "/projects/gene-networks";

export const metadata = {
  ...pageMeta(project?.title ?? "", path, project?.summary.replaceAll("**", ""), project?.cover.src),
  robots: { index: false, follow: true },
};

export default function LegacyProjectPage() {
  if (!project) notFound();
  if (process.env.STATIC_EXPORT !== "true") permanentRedirect(path);

  // GitHub Pages serves this directory's index.html without a redirect server.
  return (
    <div className="inside">
      <meta httpEquiv="refresh" content={`0;url=${path}/`} />
      <Link href={path}>{project.title}</Link>
    </div>
  );
}
