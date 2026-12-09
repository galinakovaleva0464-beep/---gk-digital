import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { useGoToSection } from '../hooks/useGoToSection';
import { usePageMeta } from '../hooks/usePageMeta';
import { categoryLabels } from '../types/project';
import { ProjectCover } from '../components/ProjectCover';
import { ProjectGallery } from '../components/ProjectGallery';
import { NotFoundPage } from './NotFoundPage';

function hasText(value: string) {
  return value.trim().length > 0;
}

export function ProjectPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);
  const goToSection = useGoToSection();

  usePageMeta(
    project ? `${project.title} — ${siteConfig.brand}` : `Страница не найдена — ${siteConfig.brand}`,
    project?.shortDescription || siteConfig.description,
  );

  if (!project) return <NotFoundPage />;

  const categories = project.categories.map((category) => categoryLabels[category]).join(' · ');
  const showAside = project.technologies.length > 0 || hasText(project.demoUrl);

  return (
    <article className="case">
      <div className="container case-header">
        <Link className="back-link" to="/projects">
          <ArrowLeft size={18} aria-hidden="true" />
          Все проекты
        </Link>
        <p className="eyebrow">{categories}</p>
        <h1>{project.title}</h1>
        {hasText(project.shortDescription) ? <p className="lead">{project.shortDescription}</p> : null}
        {hasText(project.description) ? <p>{project.description}</p> : null}
        {hasText(project.status) ? <p className="status">{project.status}</p> : null}
      </div>
      <div className="container">
        <ProjectCover src={project.cover.src} alt={project.cover.alt} variant="case" />
        <p className="cover-note">Презентационная иллюстрация. Скриншоты интерфейса собраны в галерее.</p>
      </div>
      <div className={showAside ? 'container case-layout' : 'container'}>
        <div className="case-main">
          {hasText(project.challenge) ? (
            <section aria-labelledby="case-challenge">
              <h2 id="case-challenge">Задача</h2>
              <p>{project.challenge}</p>
            </section>
          ) : null}
          {hasText(project.solution) ? (
            <section aria-labelledby="case-solution">
              <h2 id="case-solution">Решение</h2>
              <p>{project.solution}</p>
            </section>
          ) : null}
          {project.features.length > 0 ? (
            <section aria-labelledby="case-features">
              <h2 id="case-features">Функциональность</h2>
              <ul className="plain-list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {project.limitations.length > 0 ? (
            <section aria-labelledby="case-limits">
              <h2 id="case-limits">Ограничения</h2>
              <ul className="plain-list">
                {project.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {project.gallery.length > 0 ? (
            <section aria-labelledby="case-gallery">
              <h2 id="case-gallery">Галерея</h2>
              <ProjectGallery images={project.gallery} />
            </section>
          ) : null}
          {project.futurePlans.length > 0 ? (
            <section aria-labelledby="case-future">
              <h2 id="case-future">Возможности дальнейшего развития</h2>
              <p className="section-lead">Этого в проекте пока нет.</p>
              <ul>
                {project.futurePlans.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
        {showAside ? (
        <aside className="case-aside" aria-label="Сведения о проекте">
          {project.technologies.length > 0 ? (
            <div>
              <h2>Технологии</h2>
              <ul className="tech-list">
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {hasText(project.demoUrl) ? (
            <a className="btn btn-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Открыть демонстрацию
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ) : null}
        </aside>
        ) : null}
      </div>
      <div className="container case-actions">
        <Link className="btn btn-secondary" to="/projects">
          Вернуться в портфолио
        </Link>
        <button className="btn btn-primary" type="button" onClick={() => goToSection('contacts')}>
          Обсудить похожий проект
        </button>
      </div>
    </article>
  );
}
