# World 24 Times — Backend Developer Integration Guide

Welcome to the **World 24 Times** backend specification.  
The frontend is built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and **Three.js** (for the colored 3D interactive Earth globe). Currently, the frontend runs on structured mock data defined in `types/news.ts`, `data/countries.ts`, `data/mockNews.ts`, and `services/newsService.ts`.

Your job as the backend developer is to implement the database, authentication, REST APIs, and automated news ingestion workers so the frontend can seamlessly switch from mock data to live production APIs.

---

## 1. Environment, Port & Base API Contract

- **Frontend Dev Port:** `http://localhost:3012` (`package.json` runs `next dev -p 3012`)
- **CORS Requirement:** Backend must allow `http://localhost:3012` (dev) and your production domain in `Access-Control-Allow-Origin`.
- **Base URL:** `NEXT_PUBLIC_API_URL` (e.g., `https://api.world24times.com/api/v1`)
- **Response Envelope:** All endpoints should return a consistent JSON structure:
  ```json
  {
    "success": true,
    "data": {},
    "meta": { "page": 1, "limit": 20, "total": 140 },
    "error": null
  }
  ```
- **Auth Header:** `Authorization: Bearer <JWT_TOKEN>` for all `/admin/*` endpoints.

---

## 2. Authentication & Role-Based Access Control (RBAC)

### Roles
- `SUPER_ADMIN` — Full system, account, settings, and publishing access.
- `ADMIN` — Full content, auto-news, media, and feature management.
- `EDITOR` — Publish/edit articles, manage live updates, categories, and explainers.
- `REPORTER` — Create/edit own draft articles and upload media.

### Staff Auth Endpoints (`/admin/login`)
> Note: The `/admin` panel is intentionally hidden from the public header/footer navigation and accessed directly at `/admin`.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Staff email + password login; returns JWT + user profile |
| `GET` | `/auth/me` | Validates staff token and returns current user |
| `POST` | `/auth/logout` | Invalidates refresh token/session |

### Reader Auth & Personalization Endpoints (Header `Log In` + `/my-feed`)
Currently stored in `localStorage` (`w24t_reader_email`, `w24t_bookmarks`, `w24t_topics`). When backend is connected:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/reader/register` | Reader account registration |
| `POST` | `/auth/reader/login` | Reader email + password login; returns reader JWT |
| `GET` | `/reader/bookmarks` | Returns saved article slugs for logged-in reader |
| `POST` | `/reader/bookmarks/:slug` | Toggle bookmark save/remove |
| `PUT` | `/reader/preferences` | Save followed categories & country slugs (`My Feed`) |

---

## 3. Core Database Models (Reference `types/news.ts`)

### A. `Article`
- `id`, `slug` (unique), `title`, `subtitle`, `summary`, `content` (array of paragraphs or rich HTML/Markdown)
- `image`, `imageCaption`, `imageCredit`
- `category`, `categorySlug`
- **Global & 3D Globe Mapping:**
  - `continent`: `"Asia" | "Europe" | "North America" | "South America" | "Africa" | "Middle East" | "Oceania"`
  - `country`: Primary country name (e.g., `"Bangladesh"`)
  - `countrySlug`: URL slug (e.g., `"bangladesh"`)
  - `countries`: `string[]` (array of all related country slugs so multi-country stories appear on every relevant country page)
- `authorId` (relation to `Author`)
- `publishedAt`, `updatedAt`, `readTimeMinutes`
- Flags: `isBreaking`, `isLead`, `isFeatured`, `isTrending`, `isEditorsPick`, `isOpinion`, `isSpecial`, `factChecked`
- `status`: `"PUBLISHED" | "DRAFT" | "ARCHIVED"`
- **Smart Brevity Fields:** `keyTakeaways` (`string[]`), `whyItMatters` (`string`), `whatsNext` (`string`)
- `views` (`number`), `tags` (`string[]`)

### B. `CountryInfo` (3D Globe & Country Desks)
- `name`, `slug`, `continent`, `isoNumeric` (3-digit ISO 3166-1 numeric string matching `world-atlas`), `code`, `lat`, `lng`

### C. Special Feature Models
- `MarketTickerItem`: `id`, `symbol`, `name`, `value`, `change`, `isUp`
- `LiveUpdateEntry`: `id`, `eventId`, `eventTitle`, `timestamp`, `headline`, `body`, `isKeyEvent`, `author`
- `DailyBriefingItem`: `id`, `order`, `category`, `country`, `headline`, `summary`, `articleSlug`
- `ExplainerItem`: `id`, `slug`, `title`, `subtitle`, `category`, `country`, `image`, `updatedAt`, `qaPairs: [{ question, answer }]`
- `QuizQuestion`: `id`, `question`, `options[]`, `correctIndex`, `explanation`, `category`
- `PhotoEssay`: `id`, `slug`, `title`, `subtitle`, `photographer`, `country`, `publishedAt`, `coverImage`, `slides: [{ image, caption, location }]`
- `PollItem`: `id`, `question`, `options: [{ id, label, votes }]`, `totalVotes`, `isActive`
- `EditorialCorrection`: `id`, `date`, `articleTitle`, `articleSlug`, `note`
- `AutoNewsSource`: `id`, `name`, `feedUrl`, `continent`, `country`, `category`, `enabled`, `autoPublish`, `intervalMinutes`, `lastFetchedAt`, `articlesImported`

---

## 4. Public API Endpoints

| Method | Endpoint | Query Params / Notes |
| :--- | :--- | :--- |
| `GET` | `/articles` | `?status=PUBLISHED&category=world&continent=Asia&country=bangladesh&special=true&date=today&q=keyword&page=1&limit=20` (`special=true` powers the dark **Special Reports & In-Depth Analysis** showcase on the Home Page) |
| `GET` | `/articles/:slug` | Returns single article + increments `views` |
| `POST` | `/articles/:slug/comments` | Submits reader comment (with moderation flag) |
| `GET` | `/countries` | Lists all active countries for the 3D Globe & dropdown |
| `GET` | `/countries/:slug/articles` | `?timeframe=today\|week\|all&category=all` — powers `/country/bangladesh` |
| `GET` | `/categories` | Lists all visible navigation sections |
| `GET` | `/markets` | Returns live financial & currency ticker items |
| `GET` | `/live-updates` | Returns live blog timeline entries |
| `GET` | `/daily-briefing` | Returns the 5-item Daily Briefing digest |
| `GET` | `/explainers` | Returns Q&A explainers |
| `GET` | `/quiz` | Returns active weekly quiz questions |
| `GET` | `/photo-essays` | Returns visual journalism photo essays |
| `GET` | `/polls/active` | Returns active reader poll |
| `POST` | `/polls/:id/vote` | Body: `{ optionId }` — records vote and returns updated percentages |
| `GET` | `/corrections` | Returns public editorial corrections log |
| `POST` | `/newsletter/subscribe` | Body: `{ email, topics?, countries? }` |

---

## 5. Admin Panel API Endpoints (`/admin/*` — Protected)

Every section in the **World 24 Times Admin Panel** (`/admin`) maps directly to these endpoints:

### Articles & Categories
- `POST /admin/articles` — Create article (with Continent, Country, Key Takeaways, Why It Matters, What's Next, Breaking, Fact-Checked)
- `PATCH /admin/articles/:id` — Update article or toggle `isBreaking` / `status`
- `DELETE /admin/articles/:id` — Delete/archive article
- `GET/POST/PATCH/DELETE /admin/categories` — Manage sections

### Auto News & Wire Ingestion (`/admin/auto-news`)
- `GET /admin/auto-news/sources` — List all RSS/NewsAPI wire sources
- `POST /admin/auto-news/sources` — Add new feed mapped to `continent`, `country`, `category`
- `PATCH /admin/auto-news/sources/:id` — Toggle `enabled`, `autoPublish`, or `intervalMinutes`
- `DELETE /admin/auto-news/sources/:id` — Remove feed
- `POST /admin/auto-news/fetch-now` — Manually trigger the ingestion worker immediately
- **Background Worker Requirement:** Run a scheduled cron/queue job every `N` minutes per active source. Deduplicate by source URL/guid, extract image + body, assign `continent` and `country`, and save either as `DRAFT` (for editor review) or `PUBLISHED` if `autoPublish = true`.

### Special Feature Managers
- `GET/POST/DELETE /admin/live-updates` — Live Updates Studio
- `GET/POST/DELETE /admin/countries` — 3D Globe & Country Desks
- `GET/POST/DELETE /admin/markets` — Markets & Currency Tickers
- `GET/POST/DELETE /admin/daily-briefing` — Daily Briefing 5-item curator
- `GET/POST/DELETE /admin/explainers` — Explainers Q&A Manager
- `GET/POST/DELETE /admin/quiz` — Weekly News Quiz Manager
- `GET/POST/DELETE /admin/photo-essays` — Photo Essays Manager
- `GET/PATCH /admin/audio-news` — Audio TTS settings & MP3 attachment per article
- `GET/POST/DELETE /admin/polls` — Reader Polls Manager
- `GET/POST/DELETE /admin/corrections` — Corrections & Ethics Log
- `GET/POST/DELETE /admin/media` — Media Library upload (S3 / Cloudinary / Local)
- `GET/PATCH /admin/advertisements` — Ad Slots & Sponsor toggles
- `GET/PATCH /admin/customization` — Toggle Breaking Bar, Markets Bar, 3D Globe, Daily Briefing
- `GET/POST/PATCH /admin/accounts` — Staff account & role management
- `GET/PATCH /admin/settings` — Site name, tagline, SEO defaults

---

## 6. Switching Frontend from Mock Data to Live API

1. Set `NEXT_PUBLIC_API_URL` in `.env.local`.
2. Update functions in `services/newsService.ts` to `fetch(\`\${process.env.NEXT_PUBLIC_API_URL}/...\`)` with `types/news.ts` interfaces.
3. Add an `apiClient.ts` helper to attach the Admin JWT from `localStorage` / HTTP-only cookie for `/admin/*` requests.
