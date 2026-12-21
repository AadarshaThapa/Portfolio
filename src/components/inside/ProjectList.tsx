"use client";

import Link from "next/link";
import Image from "next/image";
import { Arrow, Emphasis, pad, Roll } from "@/components/Type";
import { useFilter } from "./Filters";
import type { Project } from "@/content/projects";
import { inside } from "@/content/inside-labels";

type Tile = Pick<Project, "slug" | "title" | "cover" | "summary" | "categories" | "stack">;

export function ProjectList({ records }: { records: Tile[] }) {
  const { active, entries, filters } = useFilter(records, (entry) => entry.categories);
  return (
    <>
      {filters}
      <div key={active} className="project-list">
        {entries.map((project, index) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="project-row">
            {project.cover.src && (
              <div data-screenshot={project.cover.screenshot}>
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  unoptimized={project.cover.screenshot}
                  fill
                  sizes="(max-width: 767px) 92vw, 50vw"
                  loading={index ? "lazy" : "eager"}
                />
              </div>
            )}
            <div>
              <div className="inside-meta">
                {pad(records.indexOf(project) + 1)}　{project.categories.join(" · ")}
              </div>
              <h2>{project.title}</h2>
              <p>
                <Emphasis text={project.summary} />
              </p>
              {project.stack.length > 0 && <div className="inside-meta">{project.stack.join("　")}</div>}
              <span className="action">
                <Roll text={inside.caseStudy} />
                <Arrow />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
