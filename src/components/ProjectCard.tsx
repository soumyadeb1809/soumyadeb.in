import type { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      aria-label={`View project ${project.title} on GitHub`}
    >
      <div className={styles.header}>
        <h3 className={styles.title}>{project.title}</h3>
        <span className={styles.arrow} aria-hidden="true">↗</span>
      </div>
      <p className={styles.description}>{project.description}</p>
      <ul className={styles.techList} aria-label="Technologies used">
        {project.tech.map((techItem) => (
          <li key={techItem} className={styles.techTag}>
            {techItem}
          </li>
        ))}
      </ul>
    </a>
  );
}
