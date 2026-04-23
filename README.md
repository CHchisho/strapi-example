# Strapi demo: Kirjoituskonekauppa Pärnänen & Pojat

Учебный проект: **Strapi (headless CMS) + публичный сайт на Next.js**.  
Сайт представляет небольшую компанию “Kirjoituskonekauppa Pärnänen & Pojat” (магазин пишущих машинок).

## Что внутри
- **`strapi/`**: Strapi backend (админка, контент‑типы, REST API).
- **`web/`**: Next.js frontend (публичные страницы, данные берутся из Strapi).

## Требования
- Node.js **20+**
- npm **10+**

## Быстрый старт (локально)

### 1) Strapi
В одном терминале:

```bash
cd "strapi"
npm install
npm run develop
```

После первого запуска:
- админка Strapi: `http://localhost:1337/admin`
- API: `http://localhost:1337/api/...`

Важно:
- файл `strapi/.env` **не коммитим** (есть шаблон `strapi/.env.example`)
- при первом старте Strapi автосоздаст demo‑контент (бренды/категории/товары/страницы/контакты)

### 2) Публичный сайт (Next.js)
Во втором терминале:

```bash
cd "web"
npm install
```

Создайте `web/.env.local` (можно скопировать из `web/.env.local.example`):

```bash
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

Запуск:

```bash
npm run dev
```

Открыть сайт: `http://localhost:3000`

## Контент‑модель (коротко)
- **Product**: name, slug, description, price, condition, inStock, images, brand, category
- **Brand**: name, slug, country
- **Product category**: name, slug, description
- **Page**: title, slug, content (About/Contact)
- **Store info (single type)**: companyName, address, phone, email, openingHours, mapUrl

## Что показать на презентации (сценарий 5–10 минут)
- **Strapi кратко**: что такое headless CMS, зачем отделять контент и фронтенд
- **Технические требования**: Node, SQLite (локально), структура проекта
- **Админка**: контент‑типы, создание/редактирование товара, публикация
- **Публичный сайт**: список товаров, карточка товара, About/Contact
- **Выводы и сравнение с Wordpress**:
  - когда Strapi удобнее (headless, API‑first, кастомный фронтенд)
  - когда Wordpress проще (всё “из коробки” для классического сайта)

## Сравнение с Wordpress (очень коротко)
- **Strapi**: headless, сильный API‑подход, удобно для кастомного фронтенда (Next/React), требует больше “разработки”.
- **Wordpress**: монолитный CMS+темы, быстрее стартовать для типовых сайтов, но API/headless сценарий обычно менее “родной”.
