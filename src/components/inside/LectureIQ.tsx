import Image from "next/image";
import { Arrow } from "@/components/Type";
import { lecture } from "@/content/lectureiq";
import type { Project } from "@/content/projects";
import retrieval from "../../../benchmarks/lectureiq/results.json";
import { Action, Chapters } from "./Page";
import "./lectureiq.css";

function Walkthrough({ project }: { project: Project }) {
  return (
    <div className="lecture-demo" id="demo">
      <figure>
        <video
          controls
          playsInline
          preload="none"
          poster={project.cover.src}
          aria-label={lecture.title}
          aria-describedby="demo-note"
          width={1280}
          height={720}
          src={lecture.demo}
        >
          <a href={lecture.demo}>{lecture.watch}</a>
        </video>
        <figcaption id="demo-note">{lecture.note}</figcaption>
      </figure>
      <div>
        <Chapters items={project.sections} />
        <details>
          <summary>{lecture.transcriptLabel}</summary>
          <ol>
            {lecture.transcript.map(([time, text]) => (
              <li key={time}>
                <span>{time}</span>
                {text}
              </li>
            ))}
          </ol>
        </details>
      </div>
    </div>
  );
}

function Contributions() {
  return (
    <section id="contributions">
      <h2>{lecture.contributionsTitle}</h2>
      <ul className="lecture-commits">
        {lecture.contributions.map(({ title, body, href, commit }) => (
          <li key={commit}>
            <h3>{title}</h3>
            <p>{body}</p>
            <a href={href} className="line-link">
              {lecture.commitLabel} <code>{commit.slice(0, 7)}</code>
              <Arrow direction="up-right" />
            </a>
          </li>
        ))}
      </ul>
      <div className="lecture-screens">
        {lecture.screens.map(({ src, label, alt }) => (
          <a key={src} href={src} target="_blank" rel="noreferrer">
            <Image src={src} alt={alt} width={1920} height={960} unoptimized />
            <span className="line-link">
              {label}
              <Arrow direction="up-right" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section id="architecture">
      <h2>{lecture.architectureTitle}</h2>
      {lecture.architecture.map(({ label, stages }) => (
        <figure key={label} className="lecture-flow">
          <figcaption className="eyebrow">{label}</figcaption>
          <ol>
            {stages.map(([name, description], i) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
                {i < stages.length - 1 && <Arrow />}
              </li>
            ))}
          </ol>
        </figure>
      ))}
      <p>{lecture.generation}</p>
    </section>
  );
}

function RetrievalTest() {
  const methods = [
    { label: lecture.reranked, counts: retrieval.summary },
    { label: lecture.baseline, counts: retrieval.vector_only },
  ];
  return (
    <section className="lecture-evaluation" id="retrieval">
      <div>
        <h2>{lecture.evaluationTitle}</h2>
        <p>{lecture.method}</p>
        <div className="inside-links">
          <Action text="Read the experiment" href="/blogs/lectureiq-reranking" />
          <Action href={lecture.evaluationHref} text={lecture.evaluationLink} />
        </div>
      </div>
      <div>
        <table aria-label={lecture.evaluationTitle}>
          <thead>
            <tr>
              {lecture.columns.map((column) => (
                <th scope="col" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {methods.map(({ label, counts }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {[counts.hits_at_1, counts.hits_at_3, counts.hits_at_5].map((hits, index) => (
                  <td key={lecture.columns[index + 1]}>
                    {hits}/{counts.questions}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p>{lecture.finding}</p>
        <p>
          {lecture.limitations} {lecture.followUp}
        </p>
      </div>
    </section>
  );
}

export function LectureIQ({ project }: { project: Project }) {
  return (
    <div className="lecture">
      <Walkthrough project={project} />
      <Contributions />
      <Architecture />
      <RetrievalTest />
    </div>
  );
}
