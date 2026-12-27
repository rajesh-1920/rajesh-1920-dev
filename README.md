# Rajesh Biswas — Portfolio

Personal portfolio site built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** in a **pnpm workspace** monorepo. Fully static (every route is prerendered), deployed to Vercel and mirrored to GitHub Pages.

- **Mirror (GitHub Pages):** <https://rajesh-1920.github.io/rajesh-1920-dev/>
- **Production (Vercel):** see the Vercel project deployments

## Tech stack

| Area      | Tool                                                             |
| --------- | ---------------------------------------------------------------- |
| Monorepo  | pnpm workspaces (`apps/web`)                                     |
| Framework | Next.js 16 (App Router, static prerender)                        |
| Language  | TypeScript 5 (strict)                                            |
| Styling   | Tailwind CSS 3 + design tokens in `apps/web/src/app/globals.css` |
| Quality   | ESLint 9 (flat config), Prettier, `tsc --noEmit`                 |
| CI        | GitHub Actions (`.github/workflows/ci.yml`)                      |
| Hosting   | Vercel (production)                                              |
| Email     | Optional SMTP via `/api/contact` (Vercel Serverless Function)    |

## Getting started

Requires **Node.js 22+** (see `.nvmrc`) and **pnpm 11+**.

```bash
git clone https://github.com/rajesh-1920/rajesh-1920-dev.git
cd rajesh-1920-dev
pnpm install
pnpm --filter web dev
```

Open <http://localhost:3000>.

## Scripts

| Command                   | Purpose                                          |
| ------------------------- | ------------------------------------------------ |
| `pnpm --filter web dev`   | Development server (alias: `pnpm dev`)           |
| `pnpm --filter web build` | Production build + CV PDF (alias: `pnpm build`)  |
| `pnpm build:cv`           | Generate `apps/web/public/rajesh-biswas-cv.pdf`  |
| `pnpm --filter web start` | Serve the production build (alias: `pnpm start`) |
| `pnpm lint`               | ESLint over `apps/web`                           |
| `pnpm lint:fix`           | ESLint with autofix                              |
| `pnpm typegen`            | Generate Next.js route types                     |
| `pnpm typecheck`          | TypeScript, no emit                              |
| `pnpm format`             | Prettier write across the monorepo               |
| `pnpm format:check`       | Prettier check (CI)                              |
| `pnpm check`              | format + lint + typegen + typecheck in one go    |

## Project structure

```
.
├── apps/
│   └── web/
│       ├── src/
│       │   ├── app/                     # Routes, metadata, global styles
│       │   │   ├── layout.tsx           # Root layout: <head> metadata, nav/footer shell
│       │   │   ├── page.tsx             # Composes the landing page sections
│       │   │   ├── globals.css          # Design tokens + animations
│       │   │   ├── robots.ts            # /robots.txt (generated)
│       │   │   ├── sitemap.ts           # /sitemap.xml (generated)
│       │   │   ├── not-found.tsx        # Custom 404 page
│       │   │   ├── activities/          # Workshops, courses, summits & scouting (/activities)
│       │   │   ├── contests/            # Full competitive programming archive & onsite contests (/contests)
│       │   │   ├── cv/                  # Printable single-page A4 CV view (/cv)
│       │   │   ├── api/cv/              # Dynamic PDF generator endpoint (/api/cv)
│       │   │   └── api/contact/         # Contact form API (Vercel Serverless Function)
│       │   ├── components/
│       │   │   ├── layout/              # Navbar, Footer, ThemeToggle, JSONLD
│       │   │   ├── providers/           # ThemeProvider (theme context)
│       │   │   ├── sections/            # Hero, About, Experience, CpStats, Skills, Projects, ActivitiesShowcase, Cv
│       │   │   └── ui/                  # CommandPalette, CountUp, DownloadCvButton, LocalTime, PrintButton, Reveal, RoleRotator, ProgressBar, BackToTop, Icons
│       │   ├── data/                    # Single source of truth for all content
│       │   │   ├── site.ts              # Site metadata, contact, social links
│       │   │   ├── cv.ts                # Profile, education, experience, leadership, certifications
│       │   │   ├── contests.ts          # ICPC, IUPC & solo contest records
│       │   │   ├── activities.ts        # Training, courses, workshops, summits & camps
│       │   │   ├── projects.ts          # Projects showcase
│       │   │   ├── skills.ts            # Skill categories
│       │   │   └── cpStats.ts           # Competitive-programming platform stats
│       │   └── lib/
│       │       └── cvPdf.ts             # Pure-TS single-page A4 ATS PDF generator (pdf-lib)
│       ├── scripts/
│       │   └── build-cv.ts              # Regenerates rajesh-biswas-cv.pdf on build (gitignored)
│       ├── public/                      # Static assets served at / (images, favicon, manifest)
│       ├── .env.example                 # Environment variable template
│       └── next.config.js               # Security + cache headers, image optimisation
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                       # CI: format, lint, typegen, typecheck, build
│   │   └── deploy-pages.yml             # Static export + GitHub Pages deployment
│   ├── dependabot.yml
│   ├── CONTRIBUTING.md
│   └── SECURITY.md
├── pnpm-workspace.yaml
└── package.json                         # Root workspace scripts & Prettier
```

All text and links live in `apps/web/src/data/` — components never hardcode content.

## Configuration

| Variable                | Used by                 | Purpose                                                          |
| ----------------------- | ----------------------- | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | both targets            | Canonical origin for `metadataBase`, Open Graph, robots, sitemap |
| `NEXT_PUBLIC_BASE_PATH` | GitHub Pages build only | Sub-path the export is served from (`/rajesh-1920-dev`)          |
| `SMTP_HOST`             | `/api/contact`          | SMTP host for sending contact form emails (optional)             |
| `SMTP_PORT`             | `/api/contact`          | SMTP port (default 587)                                          |
| `SMTP_USER`             | `/api/contact`          | SMTP username                                                    |
| `SMTP_PASS`             | `/api/contact`          | SMTP password                                                    |
| `SMTP_SECURE`           | `/api/contact`          | Use TLS (`true`/`false`)                                         |
| `CONTACT_TO_EMAIL`      | `/api/contact`          | Destination email for contact form submissions                   |

```bash
cp apps/web/.env.example apps/web/.env.local
NEXT_PUBLIC_SITE_URL=https://example.com
```

`NEXT_PUBLIC_SITE_URL` defaults to `https://rajesh-1920-dev.vercel.app` when unset. Both values are inlined at build time.

## Deployment

- **Vercel (production)** — set **Root Directory** to `apps/web` in the Vercel project settings. Push to `main` deploys the standard Next.js build. Set `NEXT_PUBLIC_SITE_URL` in the Vercel project environment settings. Optionally set SMTP variables for contact form email delivery.
- **GitHub Pages (mirror)** — `.github/workflows/deploy-pages.yml` builds `apps/web` as a static export (`output: "export"`, base path `/rajesh-1920-dev`) and deploys `apps/web/out` through GitHub Actions. Pages must be configured with **Source: GitHub Actions**.
- **Custom domain** — Vercel Dashboard → Settings → Domains.

## Contributing

See [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md). Branch from `main`, open a PR, do not merge without review.

## Security

See [`.github/SECURITY.md`](.github/SECURITY.md).

## License

[MIT](LICENSE) © 2026 Rajesh Biswas
