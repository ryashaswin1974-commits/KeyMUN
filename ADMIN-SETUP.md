# Admin Panel Setup

The editor lives at `/admin` and asks for one thing: a password.

There is no email field and no "Login with Netlify Identity" button. The email
is filled in behind the scenes, so all you type is the password.

**It is one shared password, not a per-person login.** Anyone who opens `/admin`
and types the password gets in — there is no list of approved people, and nobody
needs an account of their own. The email in the code is a single shared account
the editor signs in as; visitors never see it. Hand the password to whoever
should be able to edit the site, and take it back by changing it (see below).

---

## One-time Netlify setup

Do these in order, in your Netlify site dashboard.

### 1. Enable Identity
**Identity → Enable Identity**

### 2. Lock registration down
**Identity → Registration → Invite only**

This does **not** limit who can use the password — everyone with it still gets
in. It only stops strangers from registering accounts of their own, which would
let them into the editor without knowing the password at all. Leave it on.

### 3. Enable Git Gateway
**Identity → Services → Git Gateway → Enable Git Gateway**

This is what lets the editor commit changes back to GitHub. Without it, edits
appear to save and then vanish on the next build.

### 4. Create the shared editor account
This is a one-time setup step, not a list you have to maintain — you invite this
single account once, and from then on the password alone is what gets people in.

**Identity → Invite users** → invite:

```
keymun@keystoneeducation.in
```

Open the invite email and set the password to:

```
keymun2026
```

That is it. Go to `/admin`, type `keymun2026`, and you are in.

---

## Changing the password

The password is **not** stored in this project — it lives only in Netlify. To
change it, reset it for that user under **Identity → Users**, and use the new
one at `/admin`. No rebuild or redeploy needed.

To use a different account instead, update `ADMIN_EMAIL` near the top of the
`<script>` block in `src/pages/admin.astro`, then rebuild and redeploy:

```js
var ADMIN_EMAIL = 'keymun@keystoneeducation.in';
```

---

## How the login is protected

The password is never written into the site's source code — you type it, and
Netlify checks it. Someone reading the page source only learns the email
address, which is already published on the contact page.

That makes the password itself the thing protecting your content, so:

- Keep registration **Invite only** (step 2), or the password stops mattering.
- Consider a stronger password than `keymun2026` if the site handles anything
  you would not want vandalised. You can change it in Netlify at any time
  without touching the code.

---

## Troubleshooting

**"Error: Failed to load config.yml"**
`/admin/config.yml` was not reachable. Confirm it exists in `public/admin/` and
that the deploy published it.

**The password is rejected**
The account from step 4 does not exist yet, or its password differs. Reset it
under **Identity → Users**.

**An email field appears next to the password box**
The page's script did not run — usually a browser extension blocking scripts.
You can still sign in by entering the email above alongside the password.

**Edits save but disappear after the site rebuilds**
Git Gateway (step 3) is not enabled, so changes were never committed.

**Login fails on localhost**
Expected. Netlify Identity only exists on the deployed site. To edit locally,
run `npm run cms` and re-enable `local_backend: true` in
`public/admin/config.yml` — then comment it out again before deploying.
