import { useMemo, useState } from 'react';
import { ProjectFilters } from '../components/ProjectFilters';
import { ProjectGrid } from '../components/ProjectGrid';
import { filterProjects, getPublishedProjects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import type { ProjectFilter } from '../types/project';

export function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const projects = useMemo(() => filterProjects(getPublishedProjects(), filter), [filter]);
  usePageMeta(`Проекты — ${siteConfig.brand}`, 'Каталог опубликованных проектов GK DIGITAL: ИИ-ассистенты, сайты и веб-приложения.');

  return (
    <section className="section" aria-labelledby="projects-page-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Портфолио</p>
          <h1 id="projects-page-title">Все проекты</h1>
          <p className="section-lead">Опубликованные кейсы. Новый проект появляется здесь после добавления в файл данных.</p>
        </div>
        <ProjectFilters value={filter} onChange={setFilter} />
        <ProjectGrid projects={projects} filterKey={filter} />
      </div>
    </section>
  );
}
