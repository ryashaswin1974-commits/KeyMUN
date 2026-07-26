# KeyMUN 2026 — Conference Website

Official website for **KeyMUN 2026**, a Model United Nations conference running **October 2–4, 2026**.

Built with [Astro](https://astro.build) + [Decap CMS](https://decapcms.org). The build produces
plain static HTML/CSS/JS and runs on any static host.

> **Deploying this site? Start with [DEPLOYMENT.md](DEPLOYMENT.md).**

---

## Prerequisites

| Tool | Version |
|------|---------|
| Node.js | 20+ |
| npm | 10+ |
| Git | any |

---

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_ORG/keymun-website.git
cd keymun-website

# Install dependencies
npm install
```

---

## Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

The dev server hot-reloads on file changes. Content collection changes rebuild automatically.

---

## Build

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

The built site is output to the `dist/` directory.

---

## Project Structure

```
keymun-website/
├── public/
│   ├── admin/
│   │   ├── config.yml          # Decap CMS configuration
│   │   └── index.html          # CMS admin entry point
│   └── images/
│       ├── logo.svg
│       ├── logo-dark.svg
│       └── placeholder-avatar.svg
├── src/
│   ├── components/             # Reusable Astro components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── CommitteeCard.astro
│   │   ├── SecretariatCard.astro
│   │   ├── ScheduleTimeline.astro
│   │   └── CTAButton.astro
│   ├── content/
│   │   ├── config.ts           # Content collection schemas (Zod)
│   │   ├── committees/         # Committee markdown files
│   │   ├── secretariat/        # Secretariat member profiles
│   │   └── schedule/           # Schedule entries
│   ├── data/
│   │   ├── site.json           # Site-wide config (name, dates, contact, social)
│   │   └── navigation.json     # Navigation links
│   ├── layouts/
│   │   ├── BaseLayout.astro    # HTML head, meta tags, global CSS
│   │   └── PageLayout.astro    # Header + main + Footer wrapper
│   ├── pages/                  # File-based routing
│   │   ├── index.astro         # Homepage
│   │   ├── committees/
│   │   │   ├── index.astro     # Committees listing
│   │   │   └── [slug].astro    # Committee detail (dynamic route)
│   │   ├── secretariat.astro
│   │   ├── schedule.astro
│   │   ├── registration.astro
│   │   ├── contact.astro
│   │   └── 404.astro
│   └── styles/
│       ├── global.css          # Design tokens (CSS custom properties)
│       ├── reset.css           # CSS reset
│       └── typography.css      # Typography classes
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## Content Management

The website uses **Decap CMS** (formerly Netlify CMS) as a git-based headless CMS.

### Accessing the Admin Panel

1. Go to `/admin/` on the deployed site
2. Enter the admin password (set in `src/pages/admin.astro`)
3. Make changes — they commit to the repository, triggering a rebuild

The editor needs a CMS backend configured for wherever the site is hosted;
see [DEPLOYMENT.md](DEPLOYMENT.md). Content can also be edited locally with
`npm run dev:cms`, or directly as Markdown in `src/content/`.

### Content Types

| Type | Location | Description |
|------|----------|-------------|
| Committees | `src/content/committees/` | Committee name, topic, description, level |
| Secretariat | `src/content/secretariat/` | Member name, position, bio, photo |
| Schedule | `src/content/schedule/` | Event title, date, times, location |
| Site Settings | `src/data/site.json` | Site name, contact info, social links |

---

## Deployment

**Full instructions are in [DEPLOYMENT.md](DEPLOYMENT.md).** In short:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | **22.12 or newer** (required — older versions fail the build) |

Or build locally with `npm run build` and upload the contents of `dist/` to any
web server.

### Other Platforms

The site generates pure static HTML/CSS/JS and deploys to any static host:
- **Vercel**: `vercel deploy`
- **GitHub Pages**: Use the `dist/` directory as the publish source
- **Cloudflare Pages**: Build command `npm run build`, output `dist`

---

## Environment Variables

Copy `.env.example` to `.env` for local development:

```bash
cp .env.example .env
```

See `.env.example` for all available variables. None are required for local development.

---

## License

© 2024 KeyMUN. All rights reserved.
