# Admin Panel Setup

The editor lives at `/admin`, behind a password: **`keymun2026`**.

Day to day, that password is all you type. The first time you use a new device
(or after clearing site data) there is also a one-time Netlify sign-in, because
saving an edit writes a real commit to GitHub and Netlify only accepts commits
from a signed-in user. That sign-in is remembered afterwards.

---

## One-time Netlify setup

Do these in order, in your Netlify site dashboard.

### 1. Enable Identity
**Identity → Enable Identity**

### 2. Lock registration down
**Identity → Registration → Invite only**

Leave this on invite-only. It is what stops strangers from signing themselves
up to edit your site.

### 3. Enable Git Gateway
**Identity → Services → Git Gateway → Enable Git Gateway**

This is what lets the editor commit changes back to GitHub. Without it, edits
appear to save and then vanish on the next build.

### 4. Invite yourself
**Identity → Invite users** → enter your email address.

Open the invite email and choose a password. Those are your one-time sign-in
credentials. Invite anyone else who needs to edit the site the same way — each
person gets their own login, and you can revoke any of them individually.

---

## Changing the gate password

`keymun2026` is set near the top of the `<script>` block in
`src/pages/admin.astro`:

```js
var PASSWORD = 'keymun2026';
```

Change it, rebuild, and redeploy.

Be aware this password sits in the page source and can be read by anyone who
views it, so treat it as a convenience lock that keeps `/admin` from being
casually stumbled into — not as real security. **The Netlify sign-in from step 4
is what actually protects your content**, which is why step 2 matters: with
registration left open, anyone could create their own account and the gate
password would stop meaning anything.

---

## Troubleshooting

**"Login with Netlify Identity" appears after entering the password**
Normal on a new device — sign in once and it is remembered. If it appears every
time, your browser is clearing site data between visits.

**Edits save but disappear after the site rebuilds**
Git Gateway (step 3) is not enabled, so changes were never committed.

**"Error loading the CMS configuration"**
`/admin/config.yml` was not reachable. Confirm it exists in `public/admin/` and
that the deploy published it.

**The editor will not sign in on localhost**
Expected. Netlify Identity does not exist on `localhost`. To edit locally, run
the local CMS proxy with `npm run cms` and re-enable `local_backend: true` in
`public/admin/config.yml` — but remember to comment it out again before
deploying.
