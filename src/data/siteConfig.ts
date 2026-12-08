export type NavItem = {
  label: string;
  to: string;
  sectionId?: string;
};

export type ContactLink = {
  id: 'vk' | 'max' | 'telegram' | 'email';
  label: string;
  href: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export const siteConfig = {
  brand: 'GK DIGITAL',
  name: 'Галина',
  urlTitle: 'GK DIGITAL — ИИ-ассистенты, сайты и веб-приложения',
  description:
    'Галина, GK DIGITAL. Создаю ИИ-ассистентов, сайты и веб-приложения для малого бизнеса, самозанятых и частных специалистов.',
  positioning: 'ИИ-ассистенты, сайты и цифровые решения.',
  hero: {
    eyebrow: 'AI / WEB / AUTOMATION',
    titleLead: 'Технологии, которые работают',
    titleAccent: 'на ваш бизнес',
    description:
      'Создаю ИИ-ассистентов, сайты и веб-приложения. Помогаю превращать повседневные задачи в удобные цифровые решения.',
    primaryCta: 'Смотреть проекты',
    secondaryCta: 'Обсудить задачу',
  },
  stats: [
    { value: '7', label: 'ИИ-ассистентов' },
    { value: '2', label: 'веб-проекта' },
    { value: '9', label: 'разработок' },
  ] satisfies StatItem[],
  statsNote:
    'На сайте показаны кейсы, которые уже можно посмотреть. Остальные разработки добавлю, когда будут готовы описания.',
  about: {
    text: 'Меня зовут Галина. Я создаю цифровые инструменты, ориентированные на реальные задачи людей и небольшого бизнеса. Для меня важны удобство, практическая польза и разумная стоимость решений.',
    photo: '',
    photoAlt: 'Галина, GK DIGITAL',
  },
  processTitle: 'Этапы работы',
  process: [
    'Знакомство и обсуждение задачи.',
    'Подбор подходящего решения.',
    'Разработка.',
    'Тестирование и согласование.',
    'Передача готового проекта.',
  ],
  contactsTitle: 'Есть идея? Давайте её реализуем',
  contactsLead:
    'Опишите задачу в форме. Сайт подготовит текст обращения, его можно скопировать и отправить удобным способом.',
  navigation: [
    { label: 'Главная', to: '/' },
    { label: 'Проекты', to: '/projects' },
    { label: 'Услуги', to: '/', sectionId: 'services' },
    { label: 'Обо мне', to: '/', sectionId: 'about' },
    { label: 'Контакты', to: '/', sectionId: 'contacts' },
  ] satisfies NavItem[],
  contacts: [
    { id: 'vk', label: 'ВКонтакте', href: '' },
    { id: 'max', label: 'MAX', href: '' },
    { id: 'telegram', label: 'Telegram', href: '' },
    { id: 'email', label: 'Электронная почта', href: '' },
  ] satisfies ContactLink[],
  contactMethods: [
    { id: 'telegram', label: 'Telegram' },
    { id: 'email', label: 'Электронная почта' },
    { id: 'vk', label: 'ВКонтакте' },
    { id: 'max', label: 'MAX' },
    { id: 'phone', label: 'Телефон' },
  ],
};

export function getPublicContacts() {
  return siteConfig.contacts.filter((contact) => contact.href.trim().length > 0);
}
