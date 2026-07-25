# KeyMUN CMS User Guide

This guide explains how to use the Decap CMS admin panel to manage all website content — no coding required.

---

## Accessing the Admin Panel

1. Open your browser and go to: `https://your-site.netlify.app/admin/`
2. Click **Login with Netlify Identity**.
3. Enter your email and password (set up by the site administrator).
4. You'll land on the **Content Manager** dashboard.

> If you haven't received an invitation, ask the site administrator to invite you via Netlify Identity.

---

## Dashboard Overview

The left sidebar shows all content types:

| Section | What it manages |
|---------|----------------|
| **Committees** | Committee entries (name, topic, description, level) |
| **Secretariat** | Team member profiles |
| **Schedule** | Conference schedule entries |
| **Site Settings** | Site name, contact info, social links, registration status |

---

## Managing Committees

### Add a New Committee

1. Click **Committees** in the sidebar.
2. Click **New Committee**.
3. Fill in the fields:
   - **Committee Name** _(required)_ — e.g. "United Nations Security Council"
   - **Short Name** — e.g. "UNSC"
   - **Topic** _(required)_ — the committee's debate topic
   - **Description** _(required)_ — 10–1000 characters
   - **Level** — Beginner / Intermediate / Advanced
   - **Capacity** — maximum number of delegates
   - **Agenda Document URL** — link to a PDF study guide
   - **Order** — display order on the committees page (lower = first)
   - **Published** — toggle off to hide from the website
   - **Featured** — toggle on to show on the homepage
   - **Body** — rich markdown content for the committee detail page
4. Click **Save** (draft) or **Publish** to make it live.

### Edit a Committee

1. Click **Committees** → find the committee in the list.
2. Click on it to open the editor.
3. Make changes and click **Save** or **Publish**.

### Delete a Committee

1. Open the committee entry.
2. Click the **⋮** menu (top right) → **Delete entry**.
3. Confirm the deletion.

---

## Managing Secretariat Members

### Add a New Member

1. Click **Secretariat** → **New Secretariat**.
2. Fill in:
   - **Name** _(required)_
   - **Position** _(required)_ — e.g. "Secretary-General"
   - **Photo** — click to upload a photo (max 5MB, PNG/JPG/SVG)
   - **Email** — contact email (optional)
   - **Tier** — Executive / Senior / Core (controls hierarchy)
   - **Order** — display order within the tier
   - **Published** — toggle off to hide
   - **Biography** — rich markdown bio text
3. Save and Publish.

### Upload a Photo

1. In the Photo field, click **Choose an image**.
2. Click **Upload** and select a file from your computer.
3. Wait for the upload to complete, then click **Choose selected**.

> Photos must be under 5MB. Use JPEG for photographs and PNG/SVG for graphics.

---

## Managing Schedule Entries

### Add a Schedule Entry

1. Click **Schedule** → **New Schedule**.
2. Fill in:
   - **Event Title** _(required)_
   - **Date** _(required)_ — pick the date from the calendar (Oct 2, 3, or 4)
   - **Start Time** — in `HH:mm` format, e.g. `09:00`
   - **End Time** — in `HH:mm` format, e.g. `10:30`
   - **Location** — room or venue name
   - **Event Type** — Session / Social / Ceremony / Break
   - **Description** — short summary (max 500 chars)
   - **Published** — toggle off to hide
3. Save and Publish.

> Time must be in 24-hour `HH:mm` format. `09:00` not `9:00 AM`.

---

## Updating Site Settings

1. Click **Site Settings** → **General Settings**.
2. Update any field:
   - **Site Name** — shown in the browser tab and header
   - **Tagline** — shown in the hero section
   - **Event Dates** — start and end date of the conference
   - **Contact Information** — email, phone, address shown in the footer
   - **Social Media** — Instagram, Twitter, LinkedIn, Facebook URLs
   - **Registration** — toggle registration open/closed, set deadline and form URL
3. Click **Save**.

---

## Publishing Workflow

The CMS uses an **Editorial Workflow**:

- **Draft** — saved but not visible on the website
- **In Review** — ready for review before publishing
- **Ready** — approved, waiting to go live
- **Published** — live on the website

After publishing, Netlify automatically rebuilds the website (takes ~1–2 minutes).

---

## Uploading Images

All uploaded images go to `public/images/uploads/` and are available at `/images/uploads/filename`.

Supported formats: **JPG, PNG, GIF, SVG, WebP**

Maximum file size: **5MB**
