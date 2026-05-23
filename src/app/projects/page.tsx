import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects — Soumya Deb",
  description: "Things I've built — open source projects and side experiments.",
  openGraph: {
    title: "Projects — Soumya Deb",
    description: "Things I've built — open source projects and side experiments.",
    url: "https://soumyadeb.in/projects",
    siteName: "Soumya Deb",
    locale: "en_IN",
    type: "website",
  },
};

export default function Projects() {
  return (
    <article className={`${styles.container} page-enter`}>
      <h1 className={styles.title}>projects</h1>
      
      <section className={styles.projectsGrid} aria-label="List of personal and open source projects">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>

      <div className={styles.footerLinkWrapper}>
        <a
          href="https://github.com/soumyadeb1809"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubLink}
        >
          see all on github <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
