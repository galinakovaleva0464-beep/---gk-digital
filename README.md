# GK DIGITAL

Персональный сайт-портфолио Галины: ИИ-ассистенты, сайты и веб-приложения.

Сайт собран на React, TypeScript и Vite. Данные лежат в файлах, сервер и база не нужны. Готовая сборка — статические файлы, их можно выложить на бесплатный хостинг.

Маршруты работают через hash (`#/projects`), поэтому отдельные страницы открываются без настройки сервера.

## Запуск

Нужен [Node.js](https://nodejs.org/) LTS.

```bash
npm install
npm run dev
```

Сайт откроется по адресу, который покажет Vite, обычно `http://localhost:5173`.

Проверка типов и сборка:

```bash
npm run build
npm run preview
```

Папка `dist` — это готовый сайт.

## Проекты

Все кейсы описаны в `src/data/projects.ts`.

Чтобы добавить проект, скопируйте объект в массив `projects` и заполните поля:

- `published: false` скрывает проект с сайта.
- `featured: true` показывает его в блоке на главной.
- Пустые `challenge`, `solution`, `status`, `demoUrl`, `features`, `gallery` и `futurePlans` на странице кейса не выводятся.
- `futurePlans` — только то, чего ещё нет. Не смешивайте это с уже сделанными `features`.

Адрес страницы берётся из `slug`: `#/projects/ваш-slug`.

Не добавляйте несуществующие проекты, отзывы и цифры. Показатели на главной задаются отдельно в `src/data/siteConfig.ts`, в массиве `stats`.

## Контакты

Ссылки задаются в `src/data/siteConfig.ts`, массив `contacts`.

Пустой `href` на сайте не показывается. Примеры:

```ts
{ id: 'telegram', label: 'Telegram', href: 'https://t.me/username' }
{ id: 'email', label: 'Электронная почта', href: 'mailto:name@domain.ru' }
```

## Услуги и цены

Тексты услуг — в `src/data/services.ts`.

Цены сейчас нет. Чтобы показать стоимость у услуги, добавьте поле `price`:

```ts
price: 'от 15 000 ₽'
```

## Фотография

В `siteConfig.about.photo` укажите путь к файлу из `public`, например `images/galina.jpg`. Пока путь пустой, на месте фотографии стоит монограмма.

## Изображения проектов

У каждого проекта своя папка:

```text
public/projects/nezhny-povod/
public/projects/beauty-assistant/
public/projects/matdrug/
public/projects/konditerskaya-masterskaya/
```

Сейчас там нейтральные SVG-заглушки, не скриншоты. Чтобы поставить реальный кадр, положите файл в папку проекта и укажите его в данных:

```ts
cover: {
  src: 'projects/nezhny-povod/cover.jpg',
  alt: 'Обложка проекта «Нежный повод»',
},
gallery: [
  {
    src: 'projects/nezhny-povod/screen-1.jpg',
    alt: 'Кратко, что на изображении',
  },
],
```

Картинки ниже первого экрана загружаются с `loading="lazy"`.

## Форма обращения

Форма работает в демонстрационном режиме: собирает текст и даёт его скопировать. Заявка никуда не отправляется, данные формы в браузере не сохраняются.

Выбор темы сохраняется в `localStorage` под ключом `gk-digital-theme`.

## Тема

Светлая тема включена по умолчанию. Тёмная подключается классом на `html` и переменными в `src/styles/global.css`.
