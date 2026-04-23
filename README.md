# Strapi demo: Kirjoituskonekauppa Pärnänen & Pojat

Demo project: **Strapi (headless CMS) + a public Next.js website**.
The site represents a small company “Kirjoituskonekauppa Pärnänen & Pojat” (typewriter shop).

Home page
![img.png](img.png)

Product
![img_1.png](img_1.png)

Admin panel
![img_2.png](img_2.png)

## What’s inside

- **`strapi/`**: Strapi backend (admin panel, content types, REST API).
- **`web/`**: Next.js frontend (public pages, data fetched from Strapi).

## Requirements

- Node.js **20+**
- npm **10+**

## Quick start (local)

### 1) Strapi (terminal 1)

```bash
cd "strapi"
npm install
npm run develop
```

Strapi admin: `http://localhost:1337/admin`
API base: `http://localhost:1337/api/...`

### 2) Website (Next.js) (terminal 2)

```bash
cd "web"
npm install
```

Create `web/.env.local` (you can copy from `web/.env.local.example`):

```bash
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

```bash
npm run dev
```

Open: `http://localhost:3000`

## Content model (short)

- **Product**: name, slug, description, price, condition, inStock, images, brand, category
- **Brand**: name, slug, country
- **Product category**: name, slug, description
- **Page**: title, slug, content (About/Contact)
- **Store info (single type)**: companyName, address, phone, email, openingHours, mapUrl
