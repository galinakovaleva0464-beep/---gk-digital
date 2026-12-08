import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectFilters } from '../components/ProjectFilters';
import { ProjectGrid } from '../components/ProjectGrid';
import { filterProjects, getFeaturedProjects } from '../data/projects';
import type { ProjectFilter } from '../types/project';

export function Portfolio() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const projects = useMemo(() => filterProjects(getFeaturedProjects(), filter), [filter]);

  return (
    <section className="section" id="portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <div className="section-heading-row">
          <div className="section-heading">
            <p className="eyebrow">Портфолио</p>
            <h2 id="portfolio-title">Проекты</h2>
            <p className="section-lead">Избранные работы. Полный список — на отдельной странице.</p>
          </div>
          <Link className="btn btn-secondary" to="/projects">
            Все проекты
          </Link>
        </div>
        <ProjectFilters value={filter} onChange={setFilter} />
        <ProjectGrid projects={projects} />
      </div>
    </section>
  );
}
