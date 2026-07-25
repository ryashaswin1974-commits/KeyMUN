# KeyMUN 2024 — Conference Website

Official website for **KeyMUN 2024**, a Model United Nations conference running **October 2–4, 2024**.

Built with [Astro 5](https://astro.build) + [Decap CMS](https://decapcms.org), deployed to [Netlify](https://netlify.com).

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
├── netlify.toml                # Netlify build + headers config
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

---

## Content Management

The website uses **Decap CMS** (formerly Netlify CMS) as a git-based headless CMS.

### Accessing the Admin Panel

1. Go to `https://your-site.netlify.app/admin/`
2. Log in with your Netlify Identity credentials
3. Make changes — they commit directly to the repository, triggering a rebuild

### Content Types

| Type | Location | Description |
|------|----------|-------------|
| Committees | `src/content/committees/` | Committee name, topic, description, level |
| Secretariat | `src/content/secretariat/` | Member name, position, bio, photo |
| Schedule | `src/content/schedule/` | Event title, date, times, location |
| Site Settings | `src/data/site.json` | Site name, contact info, social links |

---

## Deployment

### Netlify (Recommended)

1. Push the repository to GitHub/GitLab.
2. Connect the repo in [Netlify](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Enable **Netlify Identity** in Site Settings → Identity.
5. Enable **Git Gateway** in Identity → Services.
6. Invite content editors via Identity → Invite users.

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
