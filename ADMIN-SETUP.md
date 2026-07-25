# Admin Panel Setup

The editor lives at `/admin`. You unlock it with a single password: **`keymun2026`**.

Behind that gate, the page quietly signs in to Netlify Identity for you, because
Netlify only accepts content saves from a signed-in user. You never see that
step — but it only works once the account below exists.

---

## One-time Netlify setup

Do these in order, in your Netlify site dashboard.

### 1. Enable Identity
**Identity → Enable Identity**

### 2. Lock registration down
**Identity → Registration → Invite only**

Leave this on invite-only. It is what stops strangers from signing themselves up
to edit your site.

### 3. Enable Git Gateway
**Identity → Services → Git Gateway → Enable Git Gateway**

This is what lets the editor commit your changes back to GitHub. Without it,
edits appear to save and then vanish.

### 4. Create the editor account
**Identity → Invite users** → invite `admin@keymun.org`

Open the invite email and set the password to exactly:

```
keymun2026
```

That is it. Visit `/admin`, type the password, and you are in.

---

## Keeping the two passwords in sync

There are two values, and they must match the account you created in step 4.
Both live near the top of the `<script>` block in `src/pages/admin.astro`:

```js
var PASSWORD = 'keymun2026';           // what you type on the gate
var IDENTITY_EMAIL = 'admin@keymun.org';
var IDENTITY_PASSWORD = 'keymun2026';  // must equal the Netlify account password
```

To change the password later, update it in **both** places — in Netlify
(Identity → the user → reset password) **and** in `IDENTITY_PASSWORD` — then
rebuild and redeploy. If they drift apart, the gate still opens but saving
breaks, and you will land on a "Login with Netlify Identity" screen instead.

---

## Please read: what this password does and does not protect

`IDENTITY_EMAIL` and `IDENTITY_PASSWORD` ship inside the page and are readable
by anyone who views the source of `/admin`. This is the unavoidable cost of a
one-password login with no sign-in screen.

In practice that means:

- Someone who reads them can log in and **edit or delete site content**, and
  those edits get committed to your GitHub repository.
- It does **not** expose your Netlify account, your GitHub account, or anything
  involving payment. The blast radius is this site's content.

Reasonable precautions:

- Keep Identity registration on **Invite only** (step 2).
- Give this account **no other role** and do not reuse the password anywhere.
- If it leaks, reset the password in Netlify, update `IDENTITY_PASSWORD`, and
  redeploy.

If you later want this properly secured, remove `IDENTITY_EMAIL` /
`IDENTITY_PASSWORD` from `admin.astro`. The editor then falls back to a normal
Netlify Identity sign-in — one real login per device, remembered afterwards,
with nothing sensitive in the page source.

---

## Troubleshooting

**"Login with Netlify Identity" appears instead of the editor**
Auto sign-in did not complete. Usual causes: the account from step 4 does not
exist, its password does not match `IDENTITY_PASSWORD`, or Identity is not
enabled. You can always click the button and sign in manually.

**Edits save but disappear after the site rebuilds**
Git Gateway (step 3) is not enabled, so changes were never committed.

**"Error loading the CMS configuration"**
`/admin/config.yml` was not reachable. Confirm it exists in `public/admin/`
and that the deploy published it.

**The editor never loads on localhost**
Expected. Netlify Identity does not exist on `localhost`, so auto sign-in
cannot work there. Use the deployed site, or run the local CMS proxy with
`npm run cms` (and re-enable `local_backend: true` in `public/admin/config.yml`).
