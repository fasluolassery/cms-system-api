# CMS System API

Modular headless CMS REST API built with Express 5, TypeScript, Prisma ORM, PostgreSQL, and InversifyJS dependency injection.

## Tech Stack

- **Runtime & Framework:** Node.js, Express 5, TypeScript
- **Database & ORM:** PostgreSQL, Prisma ORM (`@prisma/client`)
- **Architecture & Validation:** InversifyJS (`reflect-metadata`), Zod
- **Auth & Security:** JWT (access + refresh tokens), HTTP-only cookies, `bcryptjs`, CORS
- **Logging & Media:** Pino (`pino-http`), Multer (`/uploads`)
- **Tooling:** ESLint, Prettier, Vitest, `ts-node-dev`

## Project Structure

```text
prisma/
  schema.prisma        # PostgreSQL models (Users, Pages, Sections, Banners, FAQs, SEO, Menus, Media)
src/
  config/              # Env, Prisma, InversifyJS container, CORS, Cookies, Multer
  constants/           # Roles, HTTP status codes, DI symbols
  modules/             # Feature modules (controller, service, repository, DTOs, mappers, routes)
  shared/              # Custom errors, middlewares, logger, utilities
  validators/          # Zod env schema
  app.ts               # Express application setup
  server.ts            # Server entry point
```

## API Route Groups

- `/api/auth` — Authentication and token refresh
- `/api/users` — Authenticated user profile
- `/api/admin` — Admin user management and role updates
- `/api/pages` & `/api/pages/:pageId/sections` — Page and section management
- `/api/hero-banners`, `/api/featured-categories`, `/api/promo-banners`, `/api/testimonials`, `/api/content-blocks`, `/api/cta-sections`, `/api/faqs` — CMS content modules
- `/api/seo-metadata`, `/api/menus`, `/api/media` — SEO, navigation menus, and media uploads (`/uploads`)

## Environment Variables

Validated at startup via Zod (`src/validators/env.schema.ts`):

| Variable | Required | Default |
| --- | --- | --- |
| `DATABASE_URL` | Yes | — |
| `JWT_ACCESS_SECRET` | Yes | — |
| `JWT_REFRESH_SECRET` | Yes | — |
| `NODE_ENV` | No | `development` |
| `PORT` | No | `5000` |
| `COOKIE_MAX_AGE` | No | `604800000` |
| `JWT_ACCESS_EXPIRES_IN` | No | `15m` |
| `JWT_REFRESH_EXPIRES_IN` | No | `7d` |
| `CORS_ORIGINS` | No | `false` |

## Getting Started

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

## Scripts

- `npm run dev` — Start development server with `ts-node-dev`
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled server (`dist/server.js`)
- `npm run lint` — Run ESLint
- `npm run format` — Format code with Prettier
