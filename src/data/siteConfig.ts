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
    'В портфолио представлены избранные разработки. Цифры выше — общий объём работ, а не число карточек на сайте.',
  about: {
    paragraphs: [
      'Меня зовут Галина, я создатель GK DIGITAL. Разрабатываю ИИ-ассистентов, современные сайты и веб-приложения, которые помогают решать реальные задачи людей и малого бизнеса. Мой опыт в кондитерском деле помогает понимать потребности предпринимателей изнутри — от общения с клиентами до организации рабочих процессов и автоматизации расчётов. В проектах объединяю технологии, эстетику и практическую пользу. Мой подход — разобраться в задаче, предложить подходящее решение и сделать технологии понятными.',
      'GK DIGITAL — технологии с человеческим лицом.',
    ],
    photo: 'brand/portrait.webp',
    photoAlt: 'ИИ-стилизованный портрет Галины, создателя GK DIGITAL',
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
    'Заполните форму. Сайт подготовит текст заявки: скопируйте его и отправьте в Telegram или MAX самостоятельно.',
  navigation: [
    { label: 'Главная', to: '/' },
    { label: 'Проекты', to: '/projects' },
    { label: 'Услуги', to: '/', sectionId: 'services' },
    { label: 'Обо мне', to: '/', sectionId: 'about' },
    { label: 'Контакты', to: '/', sectionId: 'contacts' },
  ] satisfies NavItem[],
  contacts: [
    { id: 'telegram', label: 'Telegram', href: 'https://t.me/GalinaKozhuhovskaya' },
    {
      id: 'max',
      label: 'MAX',
      href: 'https://max.ru/u/f9LHodD0cOJATGEUq5U1KD6vYnpu6cDnThpqzJnQL_Mc-PjvqI0V_2n48f4',
    },
    { id: 'vk', label: 'ВКонтакте', href: '' },
    { id: 'email', label: 'Электронная почта', href: '' },
  ] satisfies ContactLink[],
  contactMethods: [
    { id: 'telegram', label: 'Telegram' },
    { id: 'max', label: 'MAX' },
  ],
};

export function getPublicContacts() {
  return siteConfig.contacts.filter((contact) => contact.href.trim().length > 0);
}
