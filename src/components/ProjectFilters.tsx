import type { ProjectFilter } from '../types/project';
import { projectFilters } from '../types/project';

type ProjectFiltersProps = {
  value: ProjectFilter;
  onChange: (value: ProjectFilter) => void;
};

export function ProjectFilters({ value, onChange }: ProjectFiltersProps) {
  return (
    <div className="filters" role="group" aria-label="Фильтр проектов">
      {projectFilters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className="filter"
          aria-pressed={value === filter.id}
          onClick={() => onChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
