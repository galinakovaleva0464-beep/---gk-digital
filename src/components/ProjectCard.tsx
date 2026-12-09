import { type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../types/project';
import { categoryLabels } from '../types/project';
import { ProjectCover } from './ProjectCover';

export function ProjectCard({ project }: { project: Project }) {
  const categories = project.categories.map((category) => categoryLabels[category]).join(' · ');

  function onPointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }

  return (
    <article className="project-card">
      <Link className="project-card-link" to={`/projects/${project.slug}`} onPointerMove={onPointerMove}>
        <ProjectCover src={project.cover.src} alt={project.cover.alt} />
        <div className="project-card-body">
          <p className="project-category">{categories}</p>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
          {project.status ? <p className="status">{project.status}</p> : null}
          <span className="text-link">Подробнее о кейсе</span>
        </div>
      </Link>
    </article>
  );
}
