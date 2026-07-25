# Deploying the KeyMUN Website

This is a static site built with [Astro](https://astro.build). The build output
is plain HTML, CSS and JavaScript — no server, no database, no runtime
dependencies. It will run on any static host or ordinary web server.

---

## Requirements

**Node.js 22.12 or newer.** This is not optional — Astro 7 refuses to build on
older versions, and it is by far the most common cause of a failed deploy. If
the build fails, check the Node version first.

Most hosts let you set this. On Netlify/Vercel, add an environment variable:

```
NODE_VERSION = 22
```

---

## Building

```bash
npm install
npm run build
```

The finished site is written to the **`dist/`** folder. That folder is the
entire website — upload it, serve it, or point the host at it.

To preview the built site locally before deploying:

```bash
npm run preview
```

---

## Deploying

### Hosts that build from a Git repository
(Netlify, Vercel, Cloudflare Pages, GitHub Pages, Render …)

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node version | `22` (or newer) |

### Traditional web server / cPanel / school server
Run `npm run build` on any machine with Node 22+, then upload the **contents**
of `dist/` to the web root (`public_html`, `www`, or similar). Nothing else from
this project needs to go on the server.

### Setting the site address
Optional, and only affects SEO metadata — not whether the site works. Set an
environment variable on the host:

```
SITE_URL = https://your-real-domain.example
```

If you cannot set environment variables, edit the fallback in
`astro.config.mjs`. Also update the domain in `public/robots.txt` and
`public/sitemap.xml`, which currently point at `keymun.org`.

### If the site is served from a subfolder
If it will live at `example.com/keymun/` rather than at the root, add a matching
`base` to `astro.config.mjs` **before building**:

```js
base: '/keymun',
```

Without this, every link and image will point at the wrong place. Deploying at
the domain root needs no change.

---

## The `/admin` content editor

The site includes a content editor at `/admin`, built on
[Decap CMS](https://decapcms.org). It is protected by a password prompt —
currently **`keymun2026`**, set in `src/pages/admin.astro`.

> **Please read before relying on it.** That password is checked in the browser
> and is readable in the page source, so treat it as a "keep casual visitors
> out" lock rather than real security. Anyone determined can get past it.

### Making the editor able to save

This is the one part of the project that depends on where the site is hosted.
The editor saves by committing to a Git repository, so it needs a backend
configured in `public/admin/config.yml`.

**Out of the box it is set to `git-gateway`, which only works on Netlify.** On
any other host the editor will open but sign-in will fail.

Pick whichever fits:

| Where it is hosted | What to do |
|---|---|
| **Netlify** | Keep `git-gateway`. In the Netlify dashboard: Project configuration → Identity → Enable, set Registration to *Invite only*, then Services → enable **Git Gateway**, and invite one user. |
| **GitHub Pages, or any host with the code on GitHub** | Change the backend to `github` and register a GitHub OAuth app. See [Decap's backend docs](https://decapcms.org/docs/backends-overview/). |
| **Anywhere else / no Git repository** | Use the local editing route below. |

### Editing content without any backend

This works on every host and needs no accounts or configuration:

1. Uncomment `local_backend: true` in `public/admin/config.yml`
2. Run `npm run dev:cms`
3. Edit at `http://localhost:4321/admin`
4. Comment `local_backend` out again, run `npm run build`, redeploy

Content is stored as plain Markdown in `src/content/`, so it can also be edited
directly in any text editor.

---

## Content that still needs filling in

- **Gallery images** — `src/content/gallery/*.md` reference photos that are not
  in the project. A placeholder is shown until real images are added to
  `public/images/gallery/`.
- **Closing ceremony** — `src/content/schedule/closing-ceremony.md` still has
  placeholder title, location and description text.
- **Contact phone** — `src/data/site.json` has a placeholder number.
- **Registration link** — `src/data/site.json` points at a generic Google Forms
  URL that should be replaced.

---

## Project layout

```
src/pages/        page routes
src/components/   reusable UI pieces
src/content/      editable content (Markdown)
src/data/         site settings, navigation
public/           images, fonts, files served as-is
public/admin/     CMS configuration
dist/             build output (generated — do not edit)
```
