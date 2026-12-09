export type ProjectCategory = 'ai' | 'sites' | 'apps' | 'complex';

export type ProjectFilter = ProjectCategory | 'all';

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  categories: ProjectCategory[];
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  features: string[];
  limitations: string[];
  technologies: string[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  status: string;
  demoUrl: string;
  futurePlans: string[];
  featured: boolean;
  published: boolean;
};

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: 'ИИ-ассистенты',
  sites: 'Сайты',
  apps: 'Веб-приложения',
  complex: 'Комплексные решения',
};

export const projectFilters: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'Все проекты' },
  { id: 'ai', label: 'ИИ-ассистенты' },
  { id: 'sites', label: 'Сайты' },
  { id: 'apps', label: 'Веб-приложения' },
  { id: 'complex', label: 'Комплексные решения' },
];
