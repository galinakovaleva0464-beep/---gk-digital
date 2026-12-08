import type { Project, ProjectFilter } from '../types/project';

export const projects: Project[] = [
  {
    id: 'nezhny-povod',
    slug: 'nezhny-povod',
    title: 'Нежный повод',
    categories: ['ai'],
    shortDescription:
      'ИИ-консультант домашней кондитерской: помогает подобрать торт, рассчитать вес и стоимость, выбрать начинку, сформировать эскиз и подготовить заявку.',
    description:
      'ИИ-консультант домашней кондитерской помогает клиенту подобрать торт, рассчитать вес и стоимость, выбрать начинку, сформировать индивидуальный эскиз и подготовить заявку.',
    challenge:
      'Клиенту домашней кондитерской нужно сориентироваться в выборе торта и собрать данные для заявки.',
    solution:
      'Консультант работает в Telegram и ВКонтакте. Он помогает подобрать торт, рассчитать вес и стоимость, выбрать начинку, сформировать индивидуальный эскиз и подготовить заявку.',
    features: [
      'Подбор торта',
      'Расчёт веса и стоимости',
      'Выбор начинки',
      'Индивидуальный эскиз',
      'Подготовка заявки',
    ],
    technologies: ['MyBotica', 'ИИ', 'Telegram', 'ВКонтакте'],
    cover: {
      src: 'projects/nezhny-povod/cover.svg',
      alt: 'Обложка проекта «Нежный повод»',
    },
    gallery: [],
    status: 'Работающий проект',
    demoUrl: 'https://t.me/NezhnyPovodBot',
    futurePlans: [],
    featured: true,
    published: true,
  },
  {
    id: 'beauty-assistant',
    slug: 'beauty-assistant',
    title: 'Beauty Assistant & Website',
    categories: ['ai', 'sites', 'complex'],
    shortDescription:
      'Персональный сайт и ИИ-администратор мастера маникюра, педикюра и наращивания ресниц.',
    description:
      'Персональный сайт и ИИ-администратор мастера маникюра, педикюра и наращивания ресниц. Сайт и бот разработаны отдельно: интеграция между ними и автоматическая отправка заявок не настроены.',
    challenge:
      'Нужны персональный сайт мастера и отдельный ИИ-администратор для консультаций, подбора услуг и подготовки обращения.',
    solution:
      'Сайт включает адаптивный интерфейс, светлую и тёмную темы, калькулятор услуг, галерею работ, сертификаты и формирование заявки. ИИ-ассистент ведёт консультации, помогает подобрать услуги и дизайн, считает стоимость и готовит обращение. Автоматическая связь сайта с ботом и автоматическая отправка заявок не настроены.',
    features: [
      'Адаптивный сайт',
      'Светлая и тёмная темы',
      'Калькулятор услуг',
      'Галерея работ',
      'Сертификаты',
      'Формирование заявки на сайте',
      'Консультации ИИ-ассистента',
      'Подбор услуг и дизайна',
      'Расчёт стоимости в ассистенте',
      'Подготовка обращения в ассистенте',
    ],
    technologies: ['Cursor', 'MyBotica', 'ИИ'],
    cover: {
      src: 'projects/beauty-assistant/cover.svg',
      alt: 'Обложка проекта Beauty Assistant & Website',
    },
    gallery: [],
    status: 'Демонстрационный комплексный проект',
    demoUrl: '',
    futurePlans: [],
    featured: true,
    published: true,
  },
  {
    id: 'matdrug',
    slug: 'matdrug',
    title: 'МатДруг',
    categories: ['ai'],
    shortDescription:
      'Персональный образовательный ИИ-репетитор по математике для школьника пятого класса.',
    description:
      'Персональный образовательный ИИ-репетитор по математике для школьника пятого класса: пошаговые объяснения, адаптация сложности, работа над ошибками, игровые задания, футбольные задачи и тренировка математических навыков.',
    challenge:
      'Нужен персональный репетитор, который объясняет математику пятого класса в подходящем темпе и помогает тренировать навыки.',
    solution:
      'ИИ-репетитор даёт пошаговые объяснения, подстраивает сложность, разбирает ошибки и предлагает игровые задания, в том числе футбольные. Для ответов используется специализированная база знаний.',
    features: [
      'Пошаговые объяснения',
      'Адаптация сложности',
      'Работа над ошибками',
      'Игровые задания',
      'Футбольные задачи',
      'Тренировка математических навыков',
    ],
    technologies: ['ИИ', 'Специализированная база знаний'],
    cover: {
      src: 'projects/matdrug/cover.svg',
      alt: 'Обложка проекта «МатДруг»',
    },
    gallery: [],
    status: '',
    demoUrl: '',
    futurePlans: [],
    featured: true,
    published: true,
  },
  {
    id: 'konditerskaya-masterskaya',
    slug: 'konditerskaya-masterskaya',
    title: 'Кондитерская мастерская',
    categories: ['apps'],
    shortDescription: 'Специализированное веб-приложение для кондитерского направления.',
    description: 'Специализированное веб-приложение для кондитерского направления.',
    challenge: '',
    solution: '',
    features: [],
    technologies: ['Cursor', 'Веб-разработка'],
    cover: {
      src: 'projects/konditerskaya-masterskaya/cover.svg',
      alt: 'Обложка проекта «Кондитерская мастерская»',
    },
    gallery: [],
    status: '',
    demoUrl: '',
    futurePlans: [],
    featured: true,
    published: true,
  },
];

export function getPublishedProjects() {
  return projects.filter((project) => project.published);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.published && project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.published && project.slug === slug);
}

export function filterProjects(list: Project[], category: ProjectFilter) {
  if (category === 'all') return list;
  return list.filter((project) => project.categories.includes(category));
}
