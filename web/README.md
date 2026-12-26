# I'm on my way — Next.js

Миграция авторского сайта Юрия Ефименко на Next.js App Router + TypeScript.
Новый проект находится в `web/`; прежний статический сайт сохранён в корне репозитория.

## Запуск

Требуется Node.js 20.9+ (рекомендуется актуальная LTS) и npm.

```bash
cd web
npm install
npm run dev
```

Открыть http://localhost:3000. Для воспроизводимой установки из lockfile можно использовать `npm ci`.

```bash
npm run build
npm start
```

## Контент

- `content/site.json`: настройки, метаданные и содержимое главной.
- `content/poems/*.json`: отдельный файл каждого стихотворения. В `body` строка разделяется одним переносом, строфа — пустой строкой. Slug определяет URL; порядок карточек задаётся в `site.json`.
- `content/preface/*.json`: три текста предисловия на главной (не отдельные страницы).
- `content/articles/creator.md`: статья; фронтматтер в JSON-формате, основной текст в Markdown.
- `content/book/itaka.md`: книга; комментарии с JSON-метаданными перед блоками задают исходные идентификаторы якорей, роли и оформление.
- `public/images/`, `public/fonts/`, `public/downloads/`: локальные изображения, шрифты, PDF и FB2.

`lib/content.ts` — слой загрузки данных. Для WordPress в будущем можно заменить реализацию загрузчиков на REST API, сохранив структуру данных. Сейчас WordPress не используется.

```bash
npm run export:json
```

Команда формирует `public/api/content.json` со стихотворениями, предисловием и статьями. Она автоматически запускается перед сборкой.

## Проверка

```bash
npm run build
python -m pip install beautifulsoup4
python scripts/verify-content.py
npx playwright install chromium
npm test
```

Python-скрипт сравнивает сгенерированные страницы с сохранёнными исходными HTML. Playwright запускает production-сервер и проверяет навигацию, рендер иллюстраций, читалку, SEO и мобильное меню. При наличии совместимого локального Chromium можно задать переменную `CHROMIUM_EXECUTABLE`.

`scripts/import-legacy.py` и `scripts/scope-css.cjs` — вспомогательные одноразовые инструменты первичного импорта, не используются при сборке и могут перезаписать редактируемый контент/стили. Не запускайте их для обычного обновления сайта.

## Vercel

Для будущей миграции на Vercel потребуется установить Root Directory = `web`, выбрать Next.js и заранее проверить preview-деплой. Текущий корневой `vercel.json` не изменён. Не переключайте production до подтверждения. Canonical URL генерируется из `content/site.json`.

Полная инвентаризация, результаты проверок и отличия: [MIGRATION-REPORT.md](MIGRATION-REPORT.md).
