import type { Metadata } from "next";
import { WavesBackdrop } from "@/components/art";
import { ProjectCard } from "@/components/project";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Every project by Prince Raj, with pictures and GitHub repos: computer vision, AI agents and web apps.",
};

const [first, ...rest] = projects;

export default function ProjectsPage() {
  return (
    <main>
      <section className="landing">
        <div className="backdrop" aria-hidden="true"><WavesBackdrop /></div>
        <div className="wrap head">
          <p className="pill">{projects.length} projects</p>
          <h1>All my <em>projects.</em></h1>
          <p>Open one to see more pictures and how it works.</p>
        </div>
        <div className="wrap featured"><ProjectCard project={first} heading="h2" story eager /></div>
      </section>
      <div className="wrap projects projects-all">
        {rest.map((project) => <ProjectCard key={project.slug} project={project} heading="h2" />)}
      </div>
    </main>
  );
}
