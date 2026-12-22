# CMS System API

Headless CMS backend for page-builder websites. Editors compose pages from ordered, typed sections (hero banners, featured categories, promo banners, content blocks, calls to action, testimonials, FAQs), manage SEO and navigation menus, upload media, and preview drafts before publishing. Built with Express 5, TypeScript, Prisma, PostgreSQL and InversifyJS.

![TypeScript](https://img.shields.io/badge/TypeScript-18181B?style=flat-square&logo=typescript&logoColor=white)
![Express 5](https://img.shields.io/badge/Express%205-18181B?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18181B?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-18181B?style=flat-square&logo=prisma&logoColor=white)
![InversifyJS](https://img.shields.io/badge/InversifyJS-18181B?style=flat-square)
![Zod](https://img.shields.io/badge/Zod-18181B?style=flat-square&logo=zod&logoColor=white)
![Pino](https://img.shields.io/badge/Pino-18181B?style=flat-square&logo=pino&logoColor=white)

---

## Highlights

- **Page builder data model.** A page holds an ordered list of sections. Each section has a type and its matching content record, with sort order unique per page and indexed for fast rendering.
- **Editorial workflow.** Pages move through `Draft`, `Review`, `Published` and `Archived`. `publishedAt` is set once, on the first transition to published. Published pages and the homepage are protected from deletion.
- **Draft preview.** Editors request a short-lived preview token (1 hour, scoped to a page slug). The public slug endpoint serves only published pages, unless a valid preview token is supplied.
- **SEO per page.** Meta title and description, Open Graph and Twitter cards with linked media, canonical URL, and `noindex` / `nofollow` flags.
- **Navigation menus.** Menus by location (primary, secondary, footer, sidebar), with nested items that link to internal pages or external URLs.
- **Media library.** Image uploads with type and size limits (JPEG, PNG and WebP, up to 5 MB), stored metadata (dimensions, alt text, blur hash) and a provider field ready for cloud storage.
- **Three-tier roles.** `USER`, `ADMIN` and `SUPER_ADMIN`. Content routes require admin. Deleting users and changing roles require super admin.
- **Modular architecture.** Each feature is a self-contained module, with dependencies resolved by an InversifyJS IoC container against interfaces.

## Architecture

Every feature module follows the same shape:

```text
src/modules/hero-banner/
  hero-banner.routes.ts        routes, auth, role and Zod validation middleware
  hero-banner.controller.ts    HTTP in and out, consistent success envelope
  hero-banner.service.ts       business rules
  hero-banner.repository.ts    Prisma data access
  dto/                         Zod schemas and inferred types for create, update and params
  mappers/                     database model to response DTO, so internals never leak
  interfaces/                  contracts that the IoC container binds against
```

```text
src/
  app.ts, server.ts            app setup and entry point
  config/                      env, Prisma, Inversify container, CORS, cookies, Multer
  constants/                   roles, status codes, response messages, DI symbols
  modules/                     auth, user, admin, page, page-section, hero-banner,
                               featured-categories, promo-banner, content-block,
                               cta-section, testimonials, faq, seo-metadata, menu, media
  shared/                      errors, middlewares, Pino logger, utilities
  validators/                  environment schema
prisma/
  schema.prisma                17 models for users, pages, sections, content, SEO, menus and media
```

Responses use one envelope:

```json
{ "success": true, "message": "Page fetched successfully", "data": { } }
{ "success": false, "message": "Page not found", "errorCode": "NOT_FOUND" }
```

## API

| Area | Base path | Access |
| --- | --- | --- |
| Auth | `/api/auth` (`register`, `login`, `refresh-token`, `me`, `logout`, `preview-token`) | Public, or user for `me` and `preview-token` |
| Profile | `/api/users` | User |
| User admin | `/api/admin/users` (list, get, block, unblock, delete, change role) | Admin. Delete and role change need super admin. |
| Pages | `/api/pages` | Admin |
| Public pages | `GET /api/pages/slug/:slug`, `GET /api/pages/search` | Public. Drafts need a preview token. |
| Page sections | `/api/pages/:pageId/sections` | Admin |
| Section content | `/api/hero-banners`, `/api/featured-categories`, `/api/promo-banners`, `/api/content-blocks`, `/api/cta-sections`, `/api/testimonials`, `/api/faqs` | Admin |
| SEO | `/api/seo-metadata` | Admin |
| Menus | `/api/menus` | Admin |
| Media | `/api/media` (upload, list, get, update metadata, delete) | User |

## Getting started

Requires Node.js 18 or later and PostgreSQL.

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

Create a `.env` file in the project root. It is validated with Zod at startup:

| Variable | Required | Default |
| --- | --- | --- |
| `DATABASE_URL` | Yes | |
| `JWT_ACCESS_SECRET` | Yes | |
| `JWT_REFRESH_SECRET` | Yes | |
| `NODE_ENV` | No | `development` |
| `PORT` | No | `5000` |
| `JWT_ACCESS_EXPIRES_IN` | No | `15m` |
| `JWT_REFRESH_EXPIRES_IN` | No | `7d` |
| `COOKIE_MAX_AGE` | No | `604800000` (7 days) |
| `CORS_ORIGINS` | No | `false` |

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled server |
| `npm run lint` | Lint with ESLint |
| `npm run format` | Format with Prettier |
