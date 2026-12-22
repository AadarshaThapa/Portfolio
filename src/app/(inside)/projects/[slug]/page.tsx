import { Schema } from "@/components/Schema";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Action, Chapters, Page, Picture } from "@/components/inside/Page";
import { LectureIQ } from "@/components/inside/LectureIQ";
import { lecture } from "@/content/lectureiq";
import { Arrow } from "@/components/Type";
import { inside } from "@/content/inside-labels";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function current({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await current(props);
  return pageMeta(
    project.title,
    `/projects/${project.slug}`,
    project.summary.replaceAll("**", ""),
    project.socialImage || project.cover.src,
  );
}

export default async function ProjectPage(props: Props) {
  const project = await current(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const isLecture = project.slug === lecture.slug && !project.demo;
  const details = [
    [inside.role, project.role],
    [inside.timeline, project.timeline],
    [inside.status, project.status],
    [inside.stack, project.stack.join(", ")],
  ].filter(([, value]) => value);

  return (
    <Page
      variant="case-study"
      heading={{ label: inside.caseStudy, title: project.title, summary: project.summary }}
      actions={
        <>
          {isLecture && (
            <>
              <Action href="#demo" text={lecture.watch} />
              <Action href="#contributions" text={lecture.contributionsTitle} />
            </>
          )}
          {project.links.map(({ href, label }) => (
            <Action key={label} href={href} text={label} />
          ))}
          {isLecture ? (
            <Action href="#retrieval" text="Retrieval results" />
          ) : (
            <Action href="/projects" text={inside.allProjects} />
          )}
        </>
      }
    >
      <Schema project={project} />
      {details.length > 0 && (
        <dl className="inside-facts">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="inside-meta">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {isLecture ? (
        <LectureIQ project={project} />
      ) : (
        <>
          <Picture image={project.cover} eager />
          {project.slug === "dynamic-forms" && (
            <figure className="report-flow">
              <figcaption className="eyebrow">How a response reaches a report</figcaption>
              <ol>
                <li>
                  <strong>Dynamic form</strong>Capture answers in the JavaScript interface.
                </li>
                <li>
                  <strong>Submission API</strong>Send the response to the server for storage.
                </li>
                <li>
                  <strong>Database</strong>Keep submitted answers available for review.
                </li>
                <li>
                  <strong>Reporting API</strong>Retrieve responses for dashboards and custom reports.
                </li>
              </ol>
            </figure>
          )}
          <Chapters items={project.sections} />
        </>
      )}
      {project.gallery.map((image) => (
        <Picture key={image.src} image={image} />
      ))}
      {isLecture && <Action href="/projects" text={inside.allProjects} />}
      {projects.length > 1 && (
        <Link className="case-next" href={`/projects/${next.slug}`}>
          <span className="eyebrow">{inside.nextProject}</span>
          <span>
            {next.title}
            <Arrow />
          </span>
        </Link>
      )}
    </Page>
  );
}
