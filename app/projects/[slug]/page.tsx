import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WavesBackdrop } from "@/components/art";
import { Brand, Line } from "@/components/icons";
import { Cover, Story } from "@/components/project";
import { bySlug, projects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = bySlug((await params).slug);
  return { title: project?.title, description: project?.text };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = bySlug((await params).slug);
  if (!project) notFound();
  const { title, text, when, steps, tools, cover, shots, site, code } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main>
      <section className="landing">
        <div className="backdrop" aria-hidden="true"><WavesBackdrop /></div>
        <div className="wrap head">
          <p className="pill">{site && <i className="dot" />}{site ? "Online now" : when}</p>
          <h1>{title}</h1>
          <p>{text}</p>
          <div className="actions">
            {site && <a className="btn btn-dark" href={site}>Open the site</a>}
            {code
              ? <a className={`btn ${site ? "btn-line" : "btn-dark"}`} href={code}><Brand icon="github" />GitHub repo</a>
              : <p>The code isn’t public</p>}
          </div>
        </div>
        <figure className="wrap cover">
          <Cover project={project} sizes="(max-width: 1000px) 100vw, 960px" alt={`Picture of ${title}`} eager />
          {cover && <figcaption>{cover.caption}</figcaption>}
        </figure>
      </section>

      <div className="wrap about-project">
        <section className="card">
          <h2 className="chip">The story</h2>
          <Story project={project} />
          <h2 className="chip">Built with</h2>
          <ul className="chips">
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          {site && <p className="cap">{when}</p>}
        </section>
        <section className="card">
          <h2 className="chip">How it works</h2>
          <ol className="how">
            {steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>
      </div>

      {shots.length > 0 && (
        <section className="wrap shots" aria-label="More pictures">
          {shots.map(({ src, caption }) => (
            <figure key={caption}>
              <Image src={src} alt={`Picture of ${title}`} sizes={shots.length > 1 ? "(max-width: 700px) 100vw, 572px" : "(max-width: 1200px) 100vw, 1160px"} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <nav className="wrap project-nav" aria-label="More projects">
        <Link className="btn btn-line" href="/projects">All projects</Link>
        <Link className="btn btn-dark" href={`/projects/${next.slug}`}>Next: {next.title} <Line icon="chevron" /></Link>
      </nav>
    </main>
  );
}
