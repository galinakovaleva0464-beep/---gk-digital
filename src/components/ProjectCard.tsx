import { Link } from 'react-router-dom';
import type { Project } from '../types/project';
import { categoryLabels } from '../types/project';
import { asset } from '../utils/asset';

export function ProjectCard({ project }: { project: Project }) {
  const categories = project.categories.map((category) => categoryLabels[category]).join(' · ');

  return (
    <article className="project-card">
      <Link className="project-card-link" to={`/projects/${project.slug}`}>
        <img
          className="project-cover"
          src={asset(project.cover.src)}
          alt={project.cover.alt}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
        />
        <div className="project-card-body">
          <p className="project-category">{categories}</p>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
          {project.status ? <p className="status">{project.status}</p> : null}
          {project.technologies.length > 0 ? (
            <ul className="tech-list">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          ) : null}
          <span className="text-link">Подробнее о кейсе</span>
        </div>
      </Link>
    </article>
  );
}
