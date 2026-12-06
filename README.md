# The Daily Chronicle — News Portal

![The Daily Chronicle Preview](docs/screenshot.png)

## Course Information
- **Course:** CS4032 — Web Programming
- **Assignment:** Assignment 03 + Final Semester Project — Fall 2026

## Group Information
- **Group:** G04
- **Topic:** 50 — News Portal
- **Section:** BCY-5A, BCY-5C

## Members
1. Etizaz Ali — 24i-2118
2. M. Huzaifah Durrani — 24i-2107
3. Abdul Moiz — 24i-2006

## Project Description
The Daily Chronicle is a full-stack news portal built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Prisma and MongoDB.
Visitors browse, search and filter articles. Registered users (`USER`) bookmark articles and manage their own bookmarks. Administrators (`ADMIN`) create, edit and delete articles.

## Technologies
- Next.js 16 (App Router, Server Components, Server Actions, Route Handlers, `proxy.ts`)
- React 19, TypeScript, Tailwind CSS
- Prisma 6 + MongoDB (Prisma 7 does not support MongoDB yet, so version 6 is used)
- Auth.js v5 (`next-auth@beta`) with the Credentials provider, `bcryptjs` for password hashing
- Zod for input validation

## Setup
Requirements: Node.js 20.9+ and a MongoDB database **with a replica set** (a free MongoDB Atlas cluster works; a plain local `mongod` does not, Prisma needs transactions).

```bash
npm install
cp .env.example .env        # then fill in DATABASE_URL and AUTH_SECRET
npx prisma db push          # creates collections and indexes from prisma/schema.prisma
npx prisma db seed          # creates users, categories, tags, articles and bookmarks
npm run dev
```
Open http://localhost:3000. `AUTH_SECRET` can be generated with `openssl rand -base64 32`.

> **Migrations:** the specification asks for `prisma migrate dev` and `prisma/migrations`, but Prisma Migrate does **not** support MongoDB. MongoDB has no fixed schema, so `prisma db push` is the supported way to sync the schema, and there is no `prisma/migrations` folder. The schema is `prisma/schema.prisma` and the ERD is `docs/erd.png`.

## Test Logins
| Role | Email | Password |
|---|---|---|
| ADMIN | `admin@test.com` | `Admin@123` |
| USER | `user@test.com` | `User@123` |

(Created by the seed script. Re-running `npx prisma db seed` resets all data.)

## Database Models
`User` (with `role`), `Category`, `Article`, `Tag`, `Bookmark`. See `docs/erd.png`.
- One-to-many: `Category -> Article`, `User -> Article`, `User -> Bookmark`, `Article -> Bookmark`
- Many-to-many: `User <-> Article` (through `Bookmark`) and `Article <-> Tag`

## Pages and Access
| Route | Access |
|---|---|
| `/`, `/articles`, `/articles/[id]`, `/about`, `/contact` | Public |
| `/login`, `/register` | Public only (logged-in users are redirected to their dashboard) |
| `/dashboard` (my bookmarks) | Logged in |
| `/admin`, `/admin/articles/new`, `/admin/articles/[id]/edit` | ADMIN only (others get a 403 page) |

`src/proxy.ts` redirects logged-out users from `/dashboard/*` and `/admin/*` to `/login?callbackUrl=...`. Every Server Component page, Server Action and Route Handler checks the session and role again on the server.

## API
JSON errors always look like `{ "error": "message" }`. Statuses: 200/201 success, 400 invalid input, 401 not logged in, 403 not allowed, 404 not found, 409 duplicate email, 500 server error.

| Method | Path | Auth | Role | Body / Query | Response |
|---|---|---|---|---|---|
| GET | `/api/articles` | No | - | `?q=&category=Technology&sort=newest\|oldest&page=1&limit=10` | 200 `{ data, total, page, pages }` |
| POST | `/api/articles` | Yes | ADMIN | `{ title, excerpt, content, categoryId, image?, featured?, tags? }` | 201 article |
| GET | `/api/articles/:id` | No | - | - | 200 article / 404 |
| PUT | `/api/articles/:id` | Yes | ADMIN | same as POST | 200 article / 404 |
| DELETE | `/api/articles/:id` | Yes | ADMIN | - | 200 `{ message }` / 404 |
| POST | `/api/upload` | Yes | ADMIN | `multipart/form-data` (`file`) | 201 `{ url }` (Cloudinary) / 400 |
| GET | `/api/categories` | No | - | - | 200 category list |
| GET | `/api/bookmarks` | Yes | USER, ADMIN | - | 200 own bookmarks only |
| POST | `/api/bookmarks` | Yes | USER, ADMIN | `{ articleId }` | 201 `{ id }` (200 if already saved) |
| GET | `/api/bookmarks/:id` | Yes | owner | - | 200 / 403 if someone else's / 404 |
| DELETE | `/api/bookmarks/:id` | Yes | owner | - | 200 `{ message }` / 403 / 404 |
| POST | `/api/auth/register` | No | - | `{ name, email, password }` | 201 `{ id, name, email, role }` / 409 |
| GET, POST | `/api/auth/*` | - | - | Auth.js endpoints (login, logout, session) | - |

## Server Actions (`src/app/actions`)
`registerAction`, `loginAction`, `logoutAction`, `createArticleAction`, `updateArticleAction`, `deleteArticleAction`, `toggleBookmarkAction`.

## Project Structure (backend parts)
```
prisma/schema.prisma, seed.ts, seed-data.ts
src/proxy.ts, src/auth.ts, src/auth.config.ts
src/lib/        prisma.ts (shared client), articles.ts (data access), validation.ts, session.ts, users.ts, api.ts
src/app/api/    Route Handlers
src/app/actions Server Actions
```

## Contributions
| Member | Roll Number | Contribution |
|---|---|---|
| Etizaz Ali | 24i-2118 | Root layout & metadata (`layout.tsx`, `globals.css`), shared navigation & UI shell (`Header`, `Footer`, `Container`, `SectionHeading`, `CategoryBadge`), Home (`/`), About (`/about`), Prisma schema & seed (`prisma/schema.prisma`, `prisma/seed.ts`), Authentication & proxy (`src/auth.ts`, `src/auth.config.ts`, `src/proxy.ts`, `/login`, `/register`) |
| M. Huzaifah Durrani | 24i-2107 | Article types & cards (`types/article.ts`, `ArticleCard`, `ArticleGrid`), search/filter (`SearchAndFilter`, `/articles`), article detail, loading skeleton & 404 (`/articles/[id]`, `loading.tsx`, `not-found.tsx`), Articles & Categories API routes (`src/app/api/articles/*`, `src/app/api/categories`), Server Actions & data access (`src/lib/articles.ts`, `src/app/actions/articles.ts`), Admin dashboard & article forms (`/admin`, `ArticleForm`) |
| Abdul Moiz | 24i-2006 | Bookmarks UI (`BookmarkButton`, `BookmarkProvider`, `EmptyState`, `/dashboard`), contact form validation (`ContactForm`, `/contact`), Bookmarks API & ownership checks (`src/app/api/bookmarks/*`, `src/app/actions/bookmarks.ts`), Cloudinary image upload (`src/app/api/upload`), Vercel deployment, ERD & README updates |

## Repository
[https://github.com/ETKHAN/news-portal](https://github.com/ETKHAN/news-portal)

## Live Deployment
[https://news-portal-fullstack.vercel.app](https://news-portal-fullstack.vercel.app)

## Bonus Features Implemented
- **Image upload (+2):** Admin article creation/editing supports Cloudinary image uploads via `POST /api/upload` and `ArticleForm`.
- **Vercel deployment (+3):** Deployed on Vercel with hosted MongoDB Atlas (`news-portal-fullstack.vercel.app`).

## Video Demonstration
Uploaded on Google Classroom (GCR).

## AI Tools Used
ChatGPT was used for guidance, debugging assistance and understanding Next.js concepts (Assignment 03). Claude was used to generate the prisma schema, and README files, and a couple of UI components.
