import type { Project, ProjectFilter, ProjectImage } from '../types/project';

function shots(folder: string, images: { file: string; caption: string; alt: string }[]): ProjectImage[] {
  return images.map((image) => ({
    src: `projects/${folder}/${image.file}`,
    alt: image.alt,
    caption: image.caption,
  }));
}

function cover(folder: string, title: string): ProjectImage {
  return {
    src: `projects/${folder}/${'cover.webp'}`,
    alt: `Презентационная обложка проекта «${title}»`,
  };
}

export const projects: Project[] = [
  {
    id: 'nezhny-povod',
    slug: 'nezhny-povod',
    title: 'Нежный повод',
    categories: ['ai'],
    shortDescription: 'ИИ-консультант и персональный дизайнер тортов',
    description: 'Помощник домашней кондитерской: от первичной консультации до структурированной заявки специалисту.',
    challenge: '',
    solution: '',
    features: [
      'Подбор оформления и начинок',
      'Работа с каталогом по описаниям',
      'Генерация и изменение концептуальных эскизов',
      'Предварительный расчёт веса и стоимости',
      'Подготовка заявки и уведомление кондитера',
      'Тестирование Telegram и ВКонтакте',
    ],
    limitations: [
      'Эскизы не являются фотографиями готовых изделий.',
      'Дата, декор и итоговая цена подтверждаются кондитером.',
      'Повторную доступность Telegram проверить перед добавлением публичной ссылки.',
      'Отдельные фото каталога в тесте не передавались.',
    ],
    technologies: ['Telegram', 'ВКонтакте'],
    cover: cover('nezhny-povod', 'Нежный повод'),
    gallery: shots('nezhny-povod', [
      { file: 'start.webp', caption: 'Первичная консультация', alt: 'Первичная консультация' },
      { file: 'design.webp', caption: 'Концептуальный эскиз с бабочками', alt: 'Концептуальный эскиз с бабочками' },
      { file: 'estimate.webp', caption: 'Подбор начинки и предварительный расчёт', alt: 'Подбор начинки и предварительный расчёт' },
      { file: 'pink.webp', caption: 'Первый вариант оформления', alt: 'Первый вариант оформления' },
      { file: 'yellow.webp', caption: 'Изменение цвета по пожеланию клиента', alt: 'Изменение цвета по пожеланию клиента' },
      { file: 'gift.webp', caption: 'Концепция подарочного набора', alt: 'Концепция подарочного набора' },
      { file: 'notification.webp', caption: 'Уведомление специалиста (служебные данные скрыты)', alt: 'Уведомление специалиста (служебные данные скрыты)' },
      { file: 'vk.webp', caption: 'Консультация во ВКонтакте', alt: 'Консультация во ВКонтакте' },
    ]),
    status: 'Реализован, тестовые сценарии',
    demoUrl: '',
    futurePlans: [],
    featured: true,
    published: true,
  },
  {
    id: 'beauty-assistant',
    slug: 'beauty-assistant',
    title: 'Beauty Assistant & Website',
    categories: ['ai', 'sites', 'complex'],
    shortDescription: 'Цифровое решение для мастера красоты',
    description: 'Персональный адаптивный сайт и отдельный ИИ-администратор для частного бьюти-мастера.',
    challenge: '',
    solution: '',
    features: [
      'Светлая и тёмная темы',
      'Каталог услуг, галерея с фильтрами, сертификаты и FAQ',
      'Калькулятор с диапазонами цен и правилами совместимости услуг',
      'Форма подготовки заявки с проверкой полей',
      'ИИ-консультации с учётом прайса и правил снятия покрытия',
    ],
    limitations: [
      'Сайт и бот пока не интегрированы.',
      'Автоматической отправки заявки и бронирования нет.',
      'Публичная ссылка на сайт мастера не размещена.',
    ],
    technologies: [],
    cover: cover('beauty-assistant', 'Beauty Assistant & Website'),
    gallery: shots('beauty-assistant', [
      { file: 'desktop-dark.webp', caption: 'Главная страница в тёмной теме', alt: 'Главная страница в тёмной теме' },
      { file: 'services.webp', caption: 'Каталог услуг', alt: 'Каталог услуг' },
      { file: 'calculator.webp', caption: 'Предварительный расчёт стоимости', alt: 'Предварительный расчёт стоимости' },
      { file: 'contact.webp', caption: 'Подготовка текста заявки', alt: 'Подготовка текста заявки' },
      { file: 'mobile-light.webp', caption: 'Мобильная светлая тема', alt: 'Мобильная светлая тема' },
      { file: 'mobile-calculator.webp', caption: 'Две услуги: итог 2 000 ₽', alt: 'Две услуги: итог 2 000 ₽' },
      { file: 'mobile-gallery.webp', caption: 'Мобильная галерея', alt: 'Мобильная галерея' },
      { file: 'assistant-start.webp', caption: 'Начало консультации', alt: 'Начало консультации' },
      { file: 'assistant-price.webp', caption: 'Предварительная стоимость и уточнение покрытия', alt: 'Предварительная стоимость и уточнение покрытия' },
    ]),
    status: 'Демонстрационный проект',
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
    shortDescription: 'От рецептуры до себестоимости готового торта',
    description: 'Авторское рабочее пространство кондитера, объединяющее рецептуры, ингредиенты и расчёты.',
    challenge: '',
    solution: '',
    features: [
      'Библиотека рецептур с поиском и категориями',
      'Единый справочник ингредиентов и цен',
      'Расчёт стоимости компонентов',
      'Геометрический пересчёт по площади и высоте',
      'Конструктор торта из компонентов',
      'Интерфейс импорта и экспорта JSON',
    ],
    limitations: [
      'Итоговая себестоимость изделия и сохранение конструкции требуют проверки.',
      'Геометрический пересчёт не заменяет технологическую корректировку.',
      'Адаптивность требует доработки.',
    ],
    technologies: [],
    cover: cover('konditerskaya-masterskaya', 'Кондитерская мастерская'),
    gallery: shots('konditerskaya-masterskaya', [
      { file: 'recipes.webp', caption: 'Библиотека рецептур', alt: 'Библиотека рецептур' },
      { file: 'ingredients.webp', caption: 'Справочник ингредиентов', alt: 'Справочник ингредиентов' },
      { file: 'resize.webp', caption: 'Пересчёт бисквита с 18 на 24 см', alt: 'Пересчёт бисквита с 18 на 24 см' },
      { file: 'constructor.webp', caption: 'Сборка торта из сохранённых компонентов', alt: 'Сборка торта из сохранённых компонентов' },
    ]),
    status: 'В разработке',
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
    shortDescription: 'Персональный ИИ-тренер по математике',
    description: 'Образовательный помощник школьника: объясняет темы и предлагает последовательные задания без давления.',
    challenge: '',
    solution: '',
    features: [
      'Шесть режимов: домашка, объяснение, тренировка, футбол, квест, логика',
      'Объяснение на понятных примерах',
      'Проверка ответов и доброжелательная обратная связь',
      'Индивидуальная образовательная база знаний',
    ],
    limitations: [
      'Проверены объяснение темы и проверка ответов в Telegram; остальные режимы предусмотрены методикой.',
      'Генерация изображений не заявляется.',
      'Не публиковать личные данные ребёнка, учебники и внутренние материалы.',
    ],
    technologies: ['Telegram'],
    cover: cover('matdrug', 'МатДруг'),
    gallery: [
      ...shots('matdrug', [
        { file: 'start.webp', caption: 'Шесть режимов обучения', alt: 'Шесть режимов обучения' },
        { file: 'lesson.webp', caption: 'Объяснение скорости, времени и расстояния', alt: 'Объяснение скорости, времени и расстояния' },
      ]),
      {
        src: 'brand/matdrug-avatar.webp',
        alt: 'Аватар персонажа МатДруг',
        caption: 'Аватар персонажа. Это не скриншот интерфейса.',
      },
    ],
    status: 'Реализован, тестовые сценарии',
    demoUrl: '',
    futurePlans: [],
    featured: true,
    published: true,
  },
  {
    id: 'culinary-assistant',
    slug: 'culinary-assistant',
    title: 'Кулинарный ИИ-помощник',
    categories: ['ai'],
    shortDescription: 'От идеи блюда до списка покупок',
    description: 'Персональный ассистент в Telegram для рецептов, семейного меню и покупок.',
    challenge: '',
    solution: '',
    features: [
      'Пошаговые рецепты и пересчёт порций',
      'Обработка голосовых сообщений',
      'Накопительный список покупок в рамках диалога',
      'Меню и кулинарный календарь',
      'Группировка покупок по категориям',
      'Ориентировочная пищевая ценность и визуализация блюд',
    ],
    limitations: [
      'КБЖУ приблизительны; изображения иллюстративны.',
      'Хранение списка между чатами не подтверждено.',
    ],
    technologies: ['Telegram'],
    cover: cover('culinary-assistant', 'Кулинарный ИИ-помощник'),
    gallery: shots('culinary-assistant', [
      { file: 'recipe.webp', caption: 'Рецепт и пересчёт порций', alt: 'Рецепт и пересчёт порций' },
      { file: 'voice.webp', caption: 'Добавление продуктов голосом', alt: 'Добавление продуктов голосом' },
      { file: 'visual.webp', caption: 'Визуальная концепция блюда', alt: 'Визуальная концепция блюда' },
      { file: 'menu.webp', caption: 'Семейное меню', alt: 'Семейное меню' },
      { file: 'calendar.webp', caption: 'Кулинарный календарь', alt: 'Кулинарный календарь' },
      { file: 'shopping.webp', caption: 'Список покупок по категориям', alt: 'Список покупок по категориям' },
    ]),
    status: 'Реализован, пользовательские диалоги',
    demoUrl: '',
    futurePlans: [],
    featured: true,
    published: true,
  },
  {
    id: 'gk-digital',
    slug: 'gk-digital',
    title: 'GK DIGITAL',
    categories: ['sites'],
    shortDescription: 'Технологии с человеческим лицом',
    description: 'Авторский сайт-портфолио разработчика ИИ-ассистентов, сайтов и веб-приложений.',
    challenge: '',
    solution: '',
    features: [
      'Фирменный лавандовый стиль',
      'Авторская графика',
      'Светлая и тёмная темы',
      'Каталог и фильтрация проектов',
      'Страницы кейсов, услуги и этапы работы',
      'Форма подготовки обращения',
      'Контроль версий GitHub',
    ],
    limitations: [
      'Обложка — брендовая иллюстрация; галерея показывает промежуточную версию сайта.',
    ],
    technologies: [],
    cover: cover('gk-digital', 'GK DIGITAL'),
    gallery: shots('gk-digital', [
      { file: 'dark.webp', caption: 'Тёмная тема — промежуточная версия', alt: 'Тёмная тема — промежуточная версия' },
      { file: 'light.webp', caption: 'Светлая тема — промежуточная версия', alt: 'Светлая тема — промежуточная версия' },
      { file: 'services.webp', caption: 'Раздел услуг', alt: 'Раздел услуг' },
      { file: 'process.webp', caption: 'Этапы работы', alt: 'Этапы работы' },
    ]),
    status: 'Подготовка к публикации',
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
