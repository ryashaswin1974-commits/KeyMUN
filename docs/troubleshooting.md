# KeyMUN Website — Troubleshooting Guide

Common issues and how to fix them.

---

## Build Errors

### `Cannot find module` or `Module not found`

**Cause:** A dependency is missing from `node_modules`.

**Fix:**
```bash
rm -rf node_modules
npm install
npm run build
```

---

### Astro content collection schema validation error

**Symptom:** Build fails with a message like `Invalid frontmatter in src/content/committees/...`

**Cause:** A markdown file has a frontmatter value that doesn't match the schema (e.g. wrong type, missing required field, invalid enum value).

**Fix:**
1. Open the failing markdown file in `src/content/committees/`, `src/content/secretariat/`, or `src/content/schedule/`.
2. Check the error message — it will name the exact field and problem.
3. Common fixes:
   - `level` must be exactly `beginner`, `intermediate`, or `advanced`
   - `startTime` / `endTime` must be `HH:mm` format (e.g. `09:00`, not `9:00 AM`)
   - `date` must be `YYYY-MM-DD` format (e.g. `2024-10-02`)
   - `email` must be a valid email address

---

### TypeScript errors in `.astro` files

**Symptom:** `npm run build` shows type errors.

**Fix:**
```bash
npx astro check
```
This will list all type errors with file and line numbers. Fix the reported issues.

---

### `astro: command not found`

**Fix:**
```bash
npm install
npx astro build
```

---

## CMS Authentication Issues

### Can't access `/admin/`

**Possible causes and fixes:**

1. **Not deployed to Netlify yet** — The CMS only works in production. For local testing, see [Decap CMS local backend](https://decapcms.org/docs/beta-features/#working-with-a-local-git-repository).

2. **Netlify Identity not enabled** — Go to Netlify dashboard → Site Settings → Identity → Enable Identity.

3. **Git Gateway not enabled** — Go to Identity → Services → Enable Git Gateway.

4. **Not invited** — An admin must invite you via Identity → Invite users.

---

### Login redirect loops or blank screen after login

**Fix:**
1. Clear browser cookies and cache.
2. Open DevTools → Application → Clear site data.
3. Try in an incognito window.
4. Check that `https://identity.netlify.com/v1/netlify-identity-widget.js` is loading (check Network tab).

---

### "Not authorized" error in CMS

**Cause:** Your Netlify Identity user doesn't have the correct role.

**Fix:** Ask the site administrator to confirm your account is active in Netlify → Identity → Users.

---

## Image Upload Problems

### Images not showing after upload

**Cause:** The image path in the markdown frontmatter doesn't match the actual file location.

**Fix:** Images uploaded via the CMS are stored in `public/images/uploads/`. The path in frontmatter should be `/images/uploads/your-image.jpg`.

---

### "File too large" error

**Cause:** Image exceeds 5MB.

**Fix:** Compress the image before uploading:
- Use [Squoosh](https://squoosh.app) (free, browser-based)
- Use [TinyPNG](https://tinypng.com) for PNG/JPG

---

## Deploy Failures on Netlify

### Build fails after CMS content update

1. Go to Netlify → Deploys → click the failing deploy → read the build log.
2. Scroll to the first red error line.
3. Most common cause: invalid frontmatter in a newly created content file (see schema errors above).

**Fix:** Correct the content in the CMS or directly in the repository and trigger a new deploy.

---

### Site not updating after saving in CMS

**Cause:** The deploy may still be in progress.

**Fix:**
1. Go to Netlify → Deploys — check if a build is running.
2. Wait 1–3 minutes for the build to complete.
3. Hard-refresh the browser (`Ctrl+Shift+R` / `Cmd+Shift+R`).

If no new deploy was triggered:
- Check that Git Gateway is enabled (Identity → Services).
- Check the Netlify deploy log for webhook errors.

---

## Local Development Issues

### Port 4321 already in use

```bash
# Kill the process using the port
npx kill-port 4321
npm run dev
```

### Hot reload not working

Restart the dev server:
```bash
# Stop with Ctrl+C, then:
npm run dev
```

---

## Getting More Help

- [Astro Documentation](https://docs.astro.build)
- [Decap CMS Documentation](https://decapcms.org/docs)
- [Netlify Documentation](https://docs.netlify.com)
- Contact the dev team at the email in `src/data/site.json`
