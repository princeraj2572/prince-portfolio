import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { AnswerArt, RankArt } from "./art";
import { Brand, Line } from "./icons";

/** The project's picture, or a drawing for the two that have no good picture yet. */
export function Cover({ project, sizes, alt = "", eager }: { project: Project; sizes: string; alt?: string; eager?: boolean }) {
  if (project.cover) {
    return <Image src={project.cover.src} alt={alt} sizes={sizes} loading={eager ? "eager" : "lazy"} />;
  }
  return project.slug === "wayfind"
    ? <div className="drawing art-search"><AnswerArt /></div>
    : <div className="drawing art-rank"><RankArt /></div>;
}

export function ProjectLinks({ project: { title, site, code } }: { project: Project }) {
  return (
    <div className="project-links">
      {site && <a href={site} aria-label={`Open the site: ${title}`}>Open the site <Line icon="open" /></a>}
      {code
        ? <a href={code} aria-label={`GitHub repo: ${title}`}><Brand icon="github" /> GitHub repo</a>
        : <span>The code isn’t public</span>}
    </div>
  );
}

type CardProps = { project: Project; heading?: "h2" | "h3"; story?: boolean; eager?: boolean };

/** A card that opens the project's page. `story` adds the problem, solution and result. */
export function ProjectCard({ project, heading: Heading = "h3", story, eager }: CardProps) {
  return (
    <article className="project">
      <Cover project={project} sizes="(max-width: 700px) 100vw, 580px" eager={eager} />
      <div className="project-body">
        <Heading><Link href={`/projects/${project.slug}`}>{project.title}</Link></Heading>
        <p>{project.text}</p>
        {story && <Story project={project} />}
        <ul className="chips">
          {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function Story({ project: { problem, solution, result } }: { project: Project }) {
  return (
    <dl className="story">
      <div><dt>Problem</dt><dd>{problem}</dd></div>
      <div><dt>Solution</dt><dd>{solution}</dd></div>
      <div><dt>Result</dt><dd>{result}</dd></div>
    </dl>
  );
}
