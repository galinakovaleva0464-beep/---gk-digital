import type { Project } from '../types/project';
import { ProjectCard } from './ProjectCard';

export function ProjectGrid({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="empty-note">В этой категории пока нет опубликованных проектов.</p>;
  }

  return (
    <ul className="project-grid">
      {projects.map((project, index) => (
        <li key={project.id} className={index === 0 && projects.length > 2 ? 'project-lead' : undefined}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
