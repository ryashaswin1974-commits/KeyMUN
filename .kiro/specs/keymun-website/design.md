# KeyMUN Website - Technical Design Document

## Overview

The KeyMUN website is a static conference website with an integrated content management system, enabling non-technical users to update conference information for the October 2-4 Model UN event. The system provides a professional, diplomatic aesthetic matching the Chirec MUN visual identity while maintaining excellent performance and ease of content editing.

### Design Goals

1. **Performance-First**: Sub-3-second page loads through static site generation
2. **Editorial Experience**: Intuitive CMS interface requiring zero technical knowledge
3. **Professional Aesthetic**: Clean, diplomatic design reflecting educational conference standards
4. **Maintainability**: Clear separation of concerns, well-documented architecture
5. **Scalability**: Architecture supports growth from 6 committees to dozens without performance degradation

### Technology Selection Rationale

**Static Site Generator: Astro 5.x**
- Zero JavaScript by default (optimal performance for content-focused sites)
- Native content collections with TypeScript validation
- Component framework agnostic (can use React/Vue/Svelte if needed)
- Excellent build performance and developer experience
- First-class Markdown/MDX support
- Sub-second builds for sites of this scale

**Headless CMS: Decap CMS**
- Git-based (content stored as Markdown/YAML, version controlled)
- Zero backend infrastructure required
- Open source with active community
- YAML-driven configuration (declarative, maintainable)
- Built-in authentication via Git providers
- Real-time preview capabilities
- Works seamlessly with static site generators

**Hosting: Netlify (Primary Recommendation)**
- Native Decap CMS integration (formerly Netlify CMS)
- Automatic HTTPS and CDN
- Git-triggered deployments
- Branch previews for testing
- Built-in form handling
- Edge functions for serverless needs
- Alternative: Vercel (equal performance, different feature set)


## Architecture

### System Architecture Diagram

```mermaid
graph TB
    subgraph "Content Editors"
        CE[Content Editor] -->|Authenticates via GitHub/GitLab| CMS[Decap CMS Admin Panel]
    end
    
    subgraph "Content Layer"
        CMS -->|Commits to| REPO[Git Repository]
        REPO -->|Content Files| MD[Markdown Files]
        REPO -->|Configuration| YAML[YAML/JSON Data]
    end
    
    subgraph "Build Pipeline"
        REPO -->|Triggers| CI[CI/CD - Netlify/Vercel]
        CI -->|Runs| BUILD[Astro Build Process]
        BUILD -->|Reads| MD
        BUILD -->|Validates| SCHEMA[Content Collection Schemas]
        BUILD -->|Generates| HTML[Static HTML/CSS/JS]
    end
    
    subgraph "Delivery"
        HTML -->|Deploys to| CDN[Global CDN]
        CDN -->|Serves| USER[Website Visitors]
    end
    
    subgraph "Logo Assets"
        LOGO[Logo Files] -->|Processed by| BUILD
    end

    style CMS fill:#4A90E2
    style CDN fill:#50E3C2
    style BUILD fill:#F5A623
```

### Component Interaction Flow

```mermaid
sequenceDiagram
    participant Editor as Content Editor
    participant CMS as Decap CMS
    participant Git as Git Repository
    participant CI as CI/CD Platform
    participant Astro as Astro Builder
    participant CDN as CDN/Hosting
    participant Visitor as Website Visitor

    Editor->>CMS: Log in via OAuth
    Editor->>CMS: Edit committee info
    CMS->>Git: Commit changes
    Git->>CI: Webhook trigger
    CI->>Astro: Run build command
    Astro->>Astro: Generate static pages
    Astro->>CDN: Deploy HTML/CSS/JS
    Visitor->>CDN: Request page
    CDN->>Visitor: Serve static content
```

### Directory Structure

```
keymun-website/
├── public/                          # Static assets (copied as-is)
│   ├── admin/
│   │   ├── config.yml              # Decap CMS configuration
│   │   └── index.html              # CMS entry point
│   ├── images/
│   │   ├── logo.svg                # Conference logo
│   │   ├── logo-dark.svg           # Dark mode logo variant
│   │   └── placeholder-avatar.svg  # Default secretariat photo
│   └── fonts/                      # Self-hosted typography
│
├── src/
│   ├── content/
│   │   ├── config.ts               # Content collection schemas
│   │   ├── committees/             # Committee markdown files
│   │   │   └── *.md
│   │   ├── secretariat/            # Secretariat member profiles
│   │   │   └── *.md
│   │   └── schedule/               # Schedule entries
│   │       └── *.md
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro        # Base HTML structure
│   │   ├── PageLayout.astro        # Standard page wrapper
│   │   └── CMSPreview.astro        # CMS preview template
│   │
│   ├── components/
│   │   ├── Header.astro            # Site navigation
│   │   ├── Footer.astro            # Footer with contact info
│   │   ├── Hero.astro              # Homepage hero section
│   │   ├── CommitteeCard.astro     # Committee display card
│   │   ├── SecretariatCard.astro   # Secretariat member card
│   │   ├── ScheduleTimeline.astro  # Timeline visualization
│   │   └── CTAButton.astro         # Call-to-action button
│   │
│   ├── pages/
│   │   ├── index.astro             # Homepage
│   │   ├── committees/
│   │   │   ├── index.astro         # Committees listing
│   │   │   └── [slug].astro        # Individual committee page
│   │   ├── secretariat.astro       # Secretariat page
│   │   ├── schedule.astro          # Schedule page
│   │   ├── registration.astro      # Registration info page
│   │   └── contact.astro           # Contact page
│   │
│   ├── styles/
│   │   ├── global.css              # Global styles & CSS variables
│   │   ├── reset.css               # CSS reset/normalize
│   │   └── typography.css          # Typography system
│   │
│   └── data/
│       ├── site.json               # Site-wide configuration
│       └── navigation.json         # Navigation structure
│
├── astro.config.mjs                # Astro configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies
├── netlify.toml                    # Netlify configuration
└── README.md                       # Documentation
```


## Data Models

### Content Collection Schemas

Astro's content collections provide TypeScript-validated schemas ensuring data integrity.

#### Committee Collection

**Location**: `src/content/committees/*.md`

**Schema** (`src/content/config.ts`):
```typescript
import { defineCollection, z } from 'astro:content';

const committeesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string().min(1).max(100),
    shortName: z.string().min(1).max(20).optional(),
    topic: z.string().min(1).max(200),
    description: z.string().min(10).max(1000),
    agendaDocument: z.string().url().optional(),
    level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    capacity: z.number().int().positive().optional(),
    order: z.number().int().default(0),
    published: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});
```

**Example Content** (`committees/unsc.md`):
```markdown
---
name: "United Nations Security Council"
shortName: "UNSC"
topic: "The Situation in the South China Sea"
description: "The Security Council has primary responsibility for the maintenance of international peace and security."
agendaDocument: "https://example.com/unsc-agenda.pdf"
level: "advanced"
capacity: 24
order: 1
published: true
featured: true
---

## Committee Overview

The United Nations Security Council (UNSC) is one of the six principal organs of the United Nations...

## Agenda Details

Delegates will debate the ongoing territorial disputes in the South China Sea...
```


#### Secretariat Collection

**Location**: `src/content/secretariat/*.md`

**Schema**:
```typescript
const secretariatCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string().min(1).max(100),
    position: z.string().min(1).max(100),
    photo: z.string().optional(),
    email: z.string().email().optional(),
    order: z.number().int().default(0),
    tier: z.enum(['executive', 'senior', 'core']).default('core'),
    published: z.boolean().default(true),
  }),
});
```

**Position Hierarchy** (for ordering):
```typescript
const positionOrder = {
  'Secretary-General': 1,
  'Director-General': 2,
  'Vice President': 3,
  'Under-Secretary-General': 4,
  'Deputy Secretary-General': 5,
  // ... additional positions
};
```

**Example Content** (`secretariat/secretary-general.md`):
```markdown
---
name: "Aarav Sharma"
position: "Secretary-General"
photo: "/images/secretariat/aarav-sharma.jpg"
email: "sg@keymun.org"
order: 1
tier: "executive"
published: true
---

Aarav Sharma is a senior at [School Name] with a passion for international relations and diplomacy. As Secretary-General, he leads the organizing committee...
```


#### Schedule Collection

**Location**: `src/content/schedule/*.md`

**Schema**:
```typescript
const scheduleCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1).max(100),
    date: z.date(),
    startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/), // HH:mm format
    endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
    location: z.string().max(200).optional(),
    eventType: z.enum(['session', 'social', 'ceremony', 'break']).default('session'),
    description: z.string().max(500).optional(),
    published: z.boolean().default(true),
  }),
});

export const collections = {
  'committees': committeesCollection,
  'secretariat': secretariatCollection,
  'schedule': scheduleCollection,
};
```

**Example Content** (`schedule/opening-ceremony.md`):
```markdown
---
title: "Opening Ceremony"
date: 2024-10-02
startTime: "09:00"
endTime: "10:30"
location: "Main Auditorium"
eventType: "ceremony"
description: "Welcome address, introduction to KeyMUN, and committee assignments"
published: true
---

The Opening Ceremony marks the official start of KeyMUN...
```


#### Site Configuration Data

**Location**: `src/data/site.json`

```json
{
  "siteName": "KeyMUN 2024",
  "tagline": "Model United Nations Conference",
  "eventDates": {
    "start": "2024-10-02",
    "end": "2024-10-04"
  },
  "contact": {
    "email": "info@keymun.org",
    "phone": "+91 XXXXX XXXXX",
    "address": "School Address Line 1, City, State - PIN"
  },
  "social": {
    "instagram": "https://instagram.com/keymun",
    "twitter": "https://twitter.com/keymun",
    "linkedin": "https://linkedin.com/company/keymun",
    "facebook": "https://facebook.com/keymun"
  },
  "registration": {
    "isOpen": true,
    "deadline": "2024-09-15",
    "externalUrl": "https://forms.google.com/keymun-registration"
  },
  "logo": {
    "light": "/images/logo.svg",
    "dark": "/images/logo-dark.svg",
    "alt": "KeyMUN Logo"
  }
}
```

This configuration file is editable through Decap CMS as a "file collection" allowing non-technical updates to site-wide settings.


## Components and Interfaces

### Core Layout Components

#### BaseLayout.astro

The foundational layout providing HTML structure, meta tags, and global resources.

**Props Interface**:
```typescript
interface Props {
  title: string;
  description?: string;
  ogImage?: string;
  noindex?: boolean;
}
```

**Responsibilities**:
- HTML document structure (`<html>`, `<head>`, `<body>`)
- Meta tags (SEO, Open Graph, Twitter Cards)
- Global CSS imports
- Analytics scripts (if needed)
- Favicon references

#### PageLayout.astro

Standard page wrapper including header and footer.

**Props Interface**:
```typescript
interface Props {
  title: string;
  description?: string;
  currentPage?: string; // For navigation highlighting
}
```

**Structure**:
```astro
---
import BaseLayout from './BaseLayout.astro';
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
---

<BaseLayout title={title} description={description}>
  <Header currentPage={currentPage} />
  <main>
    <slot />
  </main>
  <Footer />
</BaseLayout>
```


### UI Components

#### Header.astro

**Props Interface**:
```typescript
interface Props {
  currentPage?: string;
}
```

**Features**:
- Responsive navigation (hamburger menu on mobile)
- Logo with home link
- Navigation menu with active page highlighting
- Sticky header on scroll
- Dark/light mode toggle (optional)

**Navigation Structure**:
```typescript
const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Committees', href: '/committees' },
  { label: 'Secretariat', href: '/secretariat' },
  { label: 'Schedule', href: '/schedule' },
  { label: 'Registration', href: '/registration' },
  { label: 'Contact', href: '/contact' },
];
```

#### Hero.astro

Homepage hero section component.

**Props Interface**:
```typescript
interface Props {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  ctaText?: string;
  ctaLink?: string;
}
```

**Features**:
- Large headline with event dates
- Subheading with tagline
- Primary CTA button
- Background image or gradient
- Responsive typography scaling


#### CommitteeCard.astro

Displays committee information in grid/list layout.

**Props Interface**:
```typescript
interface Props {
  name: string;
  shortName?: string;
  topic: string;
  description: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  slug: string;
  featured?: boolean;
}
```

**Visual Features**:
- Card with subtle shadow/border
- Color-coded level indicator
- Truncated description with "Read more" link
- Hover elevation effect
- Badge for featured committees

#### SecretariatCard.astro

Displays secretariat member profile.

**Props Interface**:
```typescript
interface Props {
  name: string;
  position: string;
  photo?: string;
  email?: string;
  bioExcerpt?: string;
  tier: 'executive' | 'senior' | 'core';
}
```

**Visual Features**:
- Circular or rounded photo
- Placeholder avatar if no photo provided
- Position badge
- Optional contact email link
- Bio excerpt with expand option


#### ScheduleTimeline.astro

Timeline visualization for conference schedule.

**Props Interface**:
```typescript
interface Props {
  events: Array<{
    title: string;
    date: Date;
    startTime: string;
    endTime: string;
    location?: string;
    eventType: 'session' | 'social' | 'ceremony' | 'break';
    description?: string;
  }>;
  groupByDate?: boolean;
}
```

**Visual Features**:
- Vertical timeline with date markers
- Color-coded event types
- Time indicators
- Location badges
- Current/upcoming event highlighting
- Collapsible day sections

#### Footer.astro

**Features**:
- Three-column layout (desktop) / stacked (mobile)
  - Column 1: Logo + tagline
  - Column 2: Quick links
  - Column 3: Contact information
- Social media icon links
- Copyright notice
- Back-to-top button

### Page Templates

#### index.astro (Homepage)

**Sections**:
1. Hero section with event branding
2. "About KeyMUN" section
3. Featured committees preview (3-4 cards)
4. Key dates overview
5. Call-to-action for registration


#### committees/index.astro

**Features**:
- Grid layout of all published committees
- Filter by level (beginner/intermediate/advanced)
- Search functionality (client-side)
- Featured committees highlighted
- Sort options (alphabetical, level)

#### committees/[slug].astro

Dynamic route for individual committee pages.

**Content Sections**:
- Committee name and topic
- Full description
- Agenda document download link
- Level indicator
- Related committees (if applicable)

**Implementation**:
```astro
---
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const committees = await getCollection('committees', 
    ({ data }) => data.published === true
  );
  
  return committees.map(committee => ({
    params: { slug: committee.slug },
    props: { committee },
  }));
}

const { committee } = Astro.props;
const { Content } = await committee.render();
---
```

#### secretariat.astro

**Features**:
- Hierarchical display by tier/position
- Grid layout with cards
- Modal/overlay for full bio view
- Contact information
- Filter by tier


#### schedule.astro

**Features**:
- Timeline visualization
- Day-by-day sections (Oct 2, 3, 4)
- Event type color coding
- Current event highlighting
- Downloadable PDF version

#### registration.astro

**Features**:
- Registration deadlines and fees
- Eligibility criteria
- External form link/button
- FAQ section
- Contact for queries

#### contact.astro

**Features**:
- Contact information display
- Embedded map (optional)
- Contact form (if Netlify Forms enabled)
- Social media links


## Visual Design System

### Color Palette

Inspired by Chirec MUN's professional, diplomatic aesthetic with blues as primary colors.

```css
:root {
  /* Primary Colors - Diplomatic Blues */
  --color-primary-50: #e6f1ff;
  --color-primary-100: #b3d9ff;
  --color-primary-200: #80c1ff;
  --color-primary-300: #4da9ff;
  --color-primary-400: #1a91ff;
  --color-primary-500: #0070e0;  /* Main brand blue */
  --color-primary-600: #0059b3;
  --color-primary-700: #004286;
  --color-primary-800: #002c59;
  --color-primary-900: #00152c;

  /* Accent Colors */
  --color-accent-gold: #d4af37;    /* For awards/highlights */
  --color-accent-teal: #1abc9c;    /* For CTAs */
  
  /* Neutral Colors */
  --color-neutral-50: #f8f9fa;
  --color-neutral-100: #e9ecef;
  --color-neutral-200: #dee2e6;
  --color-neutral-300: #ced4da;
  --color-neutral-400: #adb5bd;
  --color-neutral-500: #6c757d;
  --color-neutral-600: #495057;
  --color-neutral-700: #343a40;
  --color-neutral-800: #212529;
  --color-neutral-900: #0d0f12;

  /* Semantic Colors */
  --color-success: #28a745;
  --color-warning: #ffc107;
  --color-error: #dc3545;
  --color-info: #17a2b8;

  /* Event Type Colors */
  --color-event-session: #0070e0;
  --color-event-social: #1abc9c;
  --color-event-ceremony: #d4af37;
  --color-event-break: #6c757d;

  /* Level Colors */
  --color-level-beginner: #28a745;
  --color-level-intermediate: #ffc107;
  --color-level-advanced: #dc3545;
}
```


### Typography System

**Font Stack**:
```css
:root {
  /* Headings - Formal, strong presence */
  --font-heading: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  
  /* Body - High readability */
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  
  /* Monospace - Code/data display */
  --font-mono: 'JetBrains Mono', 'Courier New', monospace;
}
```

**Type Scale** (using modular scale with 1.250 ratio):
```css
:root {
  --text-xs: 0.64rem;      /* 10.24px */
  --text-sm: 0.8rem;       /* 12.8px */
  --text-base: 1rem;       /* 16px */
  --text-lg: 1.25rem;      /* 20px */
  --text-xl: 1.563rem;     /* 25px */
  --text-2xl: 1.953rem;    /* 31.25px */
  --text-3xl: 2.441rem;    /* 39px */
  --text-4xl: 3.052rem;    /* 48.83px */
  --text-5xl: 3.815rem;    /* 61.04px */

  /* Line Heights */
  --leading-tight: 1.2;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;

  /* Font Weights */
  --font-light: 300;
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
  --font-extrabold: 800;
}
```

**Typography Classes**:
```css
.heading-1 {
  font-family: var(--font-heading);
  font-size: var(--text-5xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  letter-spacing: -0.02em;
}

.heading-2 {
  font-family: var(--font-heading);
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.body-large {
  font-family: var(--font-body);
  font-size: var(--text-lg);
  line-height: var(--leading-relaxed);
}

.body {
  font-family: var(--font-body);
  font-size: var(--text-base);
  line-height: var(--leading-normal);
}
```


### Spacing System

**8-Point Grid System**:
```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  --space-32: 8rem;     /* 128px */

  /* Container Widths */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  --container-2xl: 1536px;
}
```

### Elevation System

**Shadows for depth**:
```css
:root {
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-base: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 
                 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 
               0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 
               0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 
               0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

### Border Radius

```css
:root {
  --radius-sm: 0.125rem;   /* 2px */
  --radius-base: 0.25rem;  /* 4px */
  --radius-md: 0.375rem;   /* 6px */
  --radius-lg: 0.5rem;     /* 8px */
  --radius-xl: 0.75rem;    /* 12px */
  --radius-2xl: 1rem;      /* 16px */
  --radius-full: 9999px;   /* Circular */
}
```


### Responsive Breakpoints

```css
/* Mobile First Approach */
:root {
  --breakpoint-sm: 640px;   /* Small devices */
  --breakpoint-md: 768px;   /* Tablets */
  --breakpoint-lg: 1024px;  /* Laptops */
  --breakpoint-xl: 1280px;  /* Desktops */
  --breakpoint-2xl: 1536px; /* Large desktops */
}

/* Usage in media queries */
@media (min-width: 768px) {
  /* Tablet and above */
}
```

### Transitions and Animations

```css
:root {
  --transition-fast: 150ms ease-in-out;
  --transition-base: 200ms ease-in-out;
  --transition-slow: 300ms ease-in-out;

  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Standard hover effects */
.card {
  transition: transform var(--transition-base), 
              box-shadow var(--transition-base);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}
```

### Logo Integration

**Logo Specifications**:
- Primary logo: SVG format (scalable, crisp at all sizes)
- Fallback: PNG at 2x resolution (retina displays)
- Color variants: Light background, dark background, monochrome
- Size guidelines:
  - Header: 150px width (desktop), 120px (mobile)
  - Footer: 100px width
  - Favicon: 32x32px, 16x16px PNG

**Implementation**:
```astro
---
import siteConfig from '../data/site.json';
---

<div class="logo">
  <img 
    src={siteConfig.logo.light} 
    alt={siteConfig.logo.alt}
    width="150"
    height="50"
    loading="eager"
  />
</div>
```


## CMS Configuration

### Decap CMS Setup

**File Location**: `public/admin/config.yml`

**Complete Configuration**:
```yaml
backend:
  name: git-gateway
  branch: main
  
# Optional: Use GitHub backend directly
# backend:
#   name: github
#   repo: username/keymun-website
#   branch: main

# Media uploads
media_folder: "public/images/uploads"
public_folder: "/images/uploads"

# CMS settings
publish_mode: editorial_workflow
logo_url: "/images/logo.svg"

# Content collections
collections:
  # Committees Collection
  - name: "committees"
    label: "Committees"
    folder: "src/content/committees"
    create: true
    slug: "{{slug}}"
    fields:
      - { label: "Committee Name", name: "name", widget: "string", required: true }
      - { label: "Short Name", name: "shortName", widget: "string", required: false }
      - { label: "Topic", name: "topic", widget: "string", required: true }
      - { label: "Description", name: "description", widget: "text", required: true }
      - { label: "Level", name: "level", widget: "select", 
          options: ["beginner", "intermediate", "advanced"], required: false }
      - { label: "Capacity", name: "capacity", widget: "number", 
          value_type: "int", min: 1, required: false }
      - { label: "Agenda Document URL", name: "agendaDocument", widget: "string", required: false }
      - { label: "Order", name: "order", widget: "number", value_type: "int", default: 0 }
      - { label: "Published", name: "published", widget: "boolean", default: true }
      - { label: "Featured", name: "featured", widget: "boolean", default: false }
      - { label: "Body", name: "body", widget: "markdown", required: false }
      
  # Secretariat Collection
  - name: "secretariat"
    label: "Secretariat"
    folder: "src/content/secretariat"
    create: true
    slug: "{{slug}}"
    fields:
      - { label: "Name", name: "name", widget: "string", required: true }
      - { label: "Position", name: "position", widget: "string", required: true }
      - { label: "Photo", name: "photo", widget: "image", required: false }
      - { label: "Email", name: "email", widget: "string", required: false }
      - { label: "Tier", name: "tier", widget: "select", 
          options: ["executive", "senior", "core"], default: "core" }
      - { label: "Order", name: "order", widget: "number", value_type: "int", default: 0 }
      - { label: "Published", name: "published", widget: "boolean", default: true }
      - { label: "Biography", name: "body", widget: "markdown", required: false }
```


      
  # Schedule Collection
  - name: "schedule"
    label: "Schedule"
    folder: "src/content/schedule"
    create: true
    slug: "{{year}}-{{month}}-{{day}}-{{slug}}"
    fields:
      - { label: "Event Title", name: "title", widget: "string", required: true }
      - { label: "Date", name: "date", widget: "datetime", format: "YYYY-MM-DD", required: true }
      - { label: "Start Time", name: "startTime", widget: "string", 
          pattern: ['^([01]\d|2[0-3]):([0-5]\d)$', "Must be HH:mm format (e.g., 09:30)"] }
      - { label: "End Time", name: "endTime", widget: "string", 
          pattern: ['^([01]\d|2[0-3]):([0-5]\d)$', "Must be HH:mm format (e.g., 17:00)"] }
      - { label: "Location", name: "location", widget: "string", required: false }
      - { label: "Event Type", name: "eventType", widget: "select", 
          options: ["session", "social", "ceremony", "break"], default: "session" }
      - { label: "Description", name: "description", widget: "text", required: false }
      - { label: "Published", name: "published", widget: "boolean", default: true }
      - { label: "Details", name: "body", widget: "markdown", required: false }
      
  # Site Configuration
  - name: "settings"
    label: "Site Settings"
    files:
      - label: "General Settings"
        name: "site"
        file: "src/data/site.json"
        fields:
          - { label: "Site Name", name: "siteName", widget: "string" }
          - { label: "Tagline", name: "tagline", widget: "string" }
          - label: "Event Dates"
            name: "eventDates"
            widget: "object"
            fields:
              - { label: "Start Date", name: "start", widget: "date" }
              - { label: "End Date", name: "end", widget: "date" }
          - label: "Contact Information"
            name: "contact"
            widget: "object"
            fields:
              - { label: "Email", name: "email", widget: "string" }
              - { label: "Phone", name: "phone", widget: "string" }
              - { label: "Address", name: "address", widget: "text" }
          - label: "Social Media"
            name: "social"
            widget: "object"
            fields:
              - { label: "Instagram", name: "instagram", widget: "string", required: false }
              - { label: "Twitter", name: "twitter", widget: "string", required: false }
              - { label: "LinkedIn", name: "linkedin", widget: "string", required: false }
              - { label: "Facebook", name: "facebook", widget: "string", required: false }
          - label: "Registration"
            name: "registration"
            widget: "object"
            fields:
              - { label: "Open", name: "isOpen", widget: "boolean" }
              - { label: "Deadline", name: "deadline", widget: "date" }
              - { label: "External Form URL", name: "externalUrl", widget: "string" }
```


### CMS Admin Panel Entry Point

**File Location**: `public/admin/index.html`

```html
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>KeyMUN Content Manager</title>
  <script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>
</head>
<body>
  <script src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"></script>
  <script>
    // Optional: Custom preview templates
    CMS.registerPreviewStyle("/styles/admin-preview.css");
  </script>
</body>
</html>
```

### Authentication Setup

**Options**:

1. **Git Gateway (Recommended for Netlify)**
   - Enables authentication without GitHub OAuth app setup
   - Managed by Netlify Identity
   - Configuration in `netlify.toml`:
   ```toml
   [[redirects]]
     from = "/admin/*"
     to = "/admin/index.html"
     status = 200
   ```

2. **GitHub Backend (Direct)**
   - Requires GitHub OAuth application
   - More control over permissions
   - Configuration in `config.yml`:
   ```yaml
   backend:
     name: github
     repo: organization/keymun-website
     branch: main
   ```

### Editorial Workflow

Decap CMS supports a three-stage editorial workflow:

1. **Drafts**: Content in progress (not committed)
2. **In Review**: Content ready for review (PR created)
3. **Ready**: Content approved (merged to main)

Enable with `publish_mode: editorial_workflow` in config.


## Deployment Strategy

### Build Configuration

**Astro Configuration** (`astro.config.mjs`):
```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://keymun.org',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      cssMinify: 'lightningcss',
    },
  },
  image: {
    remotePatterns: [{ protocol: "https" }],
  },
});
```

**Package.json Scripts**:
```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "astro": "astro"
  }
}
```

### Netlify Deployment

**File Location**: `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

[[redirects]]
  from = "/admin/*"
  to = "/admin/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "geolocation=(), microphone=(), camera=()"

[[headers]]
  for = "/images/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```


### Vercel Deployment (Alternative)

**File Location**: `vercel.json`

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "astro",
  "installCommand": "npm install",
  "devCommand": "npm run dev"
}
```

### CI/CD Pipeline

**Automated Workflow**:

```mermaid
graph LR
    A[Content Editor<br/>Updates CMS] --> B[Commit to<br/>Git Repository]
    B --> C[Webhook<br/>Triggers]
    C --> D[CI/CD<br/>Platform]
    D --> E[Install<br/>Dependencies]
    E --> F[Run Build<br/>Command]
    F --> G{Build<br/>Success?}
    G -->|Yes| H[Deploy to<br/>CDN]
    G -->|No| I[Send<br/>Notification]
    H --> J[Invalidate<br/>Cache]
    J --> K[Site<br/>Live]
```

**Build Performance Targets**:
- Fresh build: < 60 seconds
- Incremental build: < 30 seconds
- Deployment propagation: < 2 minutes

### Environment Variables

Required environment variables (set in hosting platform):

```env
# CMS Authentication
OAUTH_CLIENT_ID=your_github_oauth_client_id
OAUTH_CLIENT_SECRET=your_github_oauth_client_secret

# Optional: Analytics
PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX

# Site URL
PUBLIC_SITE_URL=https://keymun.org
```


### Deployment Checklist

**Pre-Launch**:
- [ ] Configure custom domain
- [ ] Enable HTTPS (automatic with Netlify/Vercel)
- [ ] Set up CMS authentication
- [ ] Add content editors to Git repository
- [ ] Upload logo files
- [ ] Test CMS functionality
- [ ] Verify responsive design on multiple devices
- [ ] Run Lighthouse audit (target: 90+ scores)
- [ ] Set up error monitoring (Sentry, optional)

**Post-Launch**:
- [ ] Submit sitemap to Google Search Console
- [ ] Monitor build logs for errors
- [ ] Set up uptime monitoring
- [ ] Schedule regular content backups
- [ ] Document content update procedures


## Error Handling

### Build-Time Error Handling

**Content Collection Validation**

Astro's content collections provide automatic TypeScript schema validation at build time. Invalid content will fail the build with clear error messages.

**Error Categories**:

1. **Schema Validation Errors**
   - Missing required fields
   - Invalid data types
   - Format violations (email, URL, time patterns)
   - Out-of-range values

   **Handling**: Build fails with clear error message indicating which file and field has the issue.

   **Example Error**:
   ```
   [ERROR] Content collection validation failed:
   src/content/committees/unsc.md
   - Field "topic" is required but missing
   - Field "capacity" must be a positive integer, received "-5"
   ```

2. **Image Processing Errors**
   - Missing image files referenced in content
   - Unsupported image formats
   - Image size exceeding limits

   **Handling**: 
   - Use fallback placeholder images for missing secretariat photos
   - Log warnings for missing committee images
   - Reject uploads > 5MB at CMS level

3. **Markdown Rendering Errors**
   - Malformed markdown syntax
   - Invalid frontmatter YAML

   **Handling**: 
   - Astro's markdown parser handles most syntax gracefully
   - Invalid frontmatter fails build with line number
   - CMS preview catches most issues before commit


### Runtime Error Handling

**404 Not Found Pages**

Custom 404 page for missing routes.

**File Location**: `src/pages/404.astro`

```astro
---
import PageLayout from '../layouts/PageLayout.astro';
---

<PageLayout title="Page Not Found" description="The requested page could not be found">
  <div class="error-container">
    <h1>404 - Page Not Found</h1>
    <p>The page you're looking for doesn't exist or has been moved.</p>
    <a href="/" class="cta-button">Return to Homepage</a>
  </div>
</PageLayout>
```

**Navigation Failures**

Handle missing or invalid navigation links:

```typescript
// In navigation component
const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Committees', href: '/committees' },
  // ... other items
].filter(item => {
  // Filter out items with invalid hrefs
  return item.href && item.href.length > 0;
});
```

**Image Loading Failures**

Provide fallback images for failed loads:

```astro
<img 
  src={member.photo || '/images/placeholder-avatar.svg'}
  alt={member.name}
  onerror="this.src='/images/placeholder-avatar.svg'"
/>
```


### CMS Error Handling

**Authentication Errors**

- **Symptom**: User cannot access admin panel
- **Causes**: 
  - Not added to repository collaborators
  - OAuth misconfiguration
  - Expired session
- **Resolution**: 
  - Check repository permissions
  - Re-authenticate via CMS login
  - Verify OAuth credentials in hosting platform

**Save/Commit Failures**

- **Symptom**: Changes not persisting
- **Causes**:
  - Git conflicts
  - Network interruption
  - Insufficient permissions
- **Resolution**:
  - Retry save operation
  - Pull latest changes and reapply
  - Contact administrator to resolve conflicts

**Validation Errors**

CMS displays inline validation errors for:
- Required fields left empty
- Invalid email/URL formats
- File size exceeding limits
- Pattern mismatches (e.g., time format)

**User Feedback**: Error messages appear next to offending fields with clear instructions.


### Deployment Errors

**Build Failures**

Common causes and resolutions:

| Error | Cause | Resolution |
|-------|-------|------------|
| Content validation error | Invalid content in markdown files | Fix validation errors in indicated file |
| Missing dependency | Package not installed | Run `npm install` |
| Out of memory | Build process exhausted memory | Increase Node memory: `NODE_OPTIONS=--max-old-space-size=4096` |
| Image processing failure | Corrupted or invalid image | Replace or remove problematic image |
| Timeout | Build taking too long | Optimize images, reduce build complexity |

**Build Monitoring**: Hosting platforms send email notifications on build failures with logs.


### Graceful Degradation

**JavaScript Disabled**

The site is fully functional without JavaScript (progressive enhancement):
- Navigation works (standard links)
- Content is readable
- Forms submit (if using Netlify Forms)
- CMS requires JavaScript (acceptable for admin panel)

**Slow Networks**

- Critical CSS inlined in `<head>`
- Images lazy-loaded below the fold
- Font loading strategies (font-display: swap)
- Service worker for offline browsing (optional enhancement)

**Browser Compatibility**

Baseline browser support:
- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- iOS Safari: Last 2 versions
- Samsung Internet: Last 2 versions

Polyfills not required for modern CSS features (CSS Grid, Flexbox, CSS Variables) as baseline browsers support them.


## Testing Strategy

### Testing Strategy Overview

The KeyMUN website is a **static site with CMS-driven content**, primarily focused on UI rendering, layout, and content management. Property-based testing (PBT) is **not applicable** for this project because:

1. **UI Rendering**: Visual layout and styling are not testable via universal properties
2. **Static Site Generation**: Build process generates static HTML/CSS/JS with no complex transformation logic
3. **CMS Configuration**: Declarative YAML configuration with no algorithmic behavior
4. **Content Display**: Straightforward data display with no complex business logic

**Appropriate Testing Approaches**:
- **Snapshot Testing**: Verify build output structure and content
- **Visual Regression Testing**: Ensure UI consistency across changes
- **Integration Testing**: Verify CMS-to-site pipeline
- **Manual Testing**: User acceptance testing for editorial workflow
- **Accessibility Testing**: WCAG compliance verification


### Testing Levels

#### 1. Build Validation Testing

**Objective**: Ensure the site builds successfully and generates valid output.

**Test Approach**: Automated build tests in CI/CD pipeline

**Test Cases**:

| Test ID | Test Description | Success Criteria |
|---------|------------------|------------------|
| BV-01 | Clean build completes | Build exits with code 0, no errors |
| BV-02 | Content collections validate | All markdown files pass schema validation |
| BV-03 | Static pages generate | Expected HTML files exist in `dist/` |
| BV-04 | Dynamic routes generate | Committee pages created for each entry |
| BV-05 | Assets copied correctly | Logo, images, fonts present in output |
| BV-06 | CSS bundle generated | Global styles compiled and minified |

**Implementation**:
```bash
# In CI/CD pipeline
npm ci
npm run build
npm run test:build

# test:build script verifies:
# - dist/ directory exists
# - index.html exists
# - No broken internal links
```

**Tools**: 
- Astro CLI (built-in validation)
- Custom Node.js script to verify output structure


#### 2. Content Schema Testing

**Objective**: Verify TypeScript schemas correctly validate content.

**Test Approach**: Unit tests for content collection schemas

**Test Cases**:

| Test ID | Test Description | Expected Behavior |
|---------|------------------|-------------------|
| CS-01 | Valid committee content | Schema accepts valid committee data |
| CS-02 | Missing required field (name) | Schema rejects, throws validation error |
| CS-03 | Invalid email format | Schema rejects invalid email |
| CS-04 | Invalid time format | Schema rejects time not matching HH:mm |
| CS-05 | Out-of-range capacity | Schema rejects negative numbers |
| CS-06 | Invalid enum value (level) | Schema rejects values outside enum |

**Implementation**:
```typescript
// tests/content-schemas.test.ts
import { describe, it, expect } from 'vitest';
import { z } from 'astro:content';
import { committeesCollection } from '../src/content/config';

describe('Committee Schema Validation', () => {
  it('accepts valid committee data', () => {
    const validData = {
      name: "United Nations Security Council",
      topic: "Peace in the Middle East",
      description: "A committee focused on...",
      level: "advanced",
      capacity: 24,
      order: 1,
      published: true,
      featured: false,
    };
    
    expect(() => committeesCollection.schema.parse(validData)).not.toThrow();
  });

  it('rejects committee with missing required field', () => {
    const invalidData = {
      // name is missing
      topic: "Peace in the Middle East",
      description: "A committee focused on...",
    };
    
    expect(() => committeesCollection.schema.parse(invalidData)).toThrow();
  });

  it('rejects invalid email format', () => {
    const invalidData = {
      name: "John Doe",
      position: "Secretary-General",
      email: "not-an-email",
    };
    
    expect(() => secretariatCollection.schema.parse(invalidData)).toThrow();
  });
});
```

**Tools**: Vitest (test runner), Zod (schema validation)


#### 3. Component Rendering Testing

**Objective**: Verify components render correct HTML structure.

**Test Approach**: Snapshot testing

**Test Cases**:

| Test ID | Test Description | Verification Method |
|---------|------------------|---------------------|
| CR-01 | Header renders with navigation | Snapshot test |
| CR-02 | Footer renders with contact info | Snapshot test |
| CR-03 | CommitteeCard renders all fields | Snapshot test |
| CR-04 | Hero renders with CTA button | Snapshot test |
| CR-05 | ScheduleTimeline renders events | Snapshot test |

**Implementation**:
```typescript
// tests/components/CommitteeCard.test.ts
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, test } from 'vitest';
import CommitteeCard from '../../src/components/CommitteeCard.astro';

test('CommitteeCard renders correctly', async () => {
  const container = await AstroContainer.create();
  const result = await container.renderToString(CommitteeCard, {
    props: {
      name: "UNSC",
      topic: "Peace in the Middle East",
      description: "A committee focused on international peace.",
      level: "advanced",
      slug: "unsc",
    },
  });

  expect(result).toContain("UNSC");
  expect(result).toContain("Peace in the Middle East");
  expect(result).toContain("advanced");
  expect(result).toMatchSnapshot();
});
```

**Tools**: Vitest, Astro Container API


#### 4. Visual Regression Testing

**Objective**: Detect unintended visual changes across updates.

**Test Approach**: Automated screenshot comparison

**Test Cases**:

| Test ID | Page | Viewport | Interactions |
|---------|------|----------|--------------|
| VR-01 | Homepage | Desktop (1920x1080) | None |
| VR-02 | Homepage | Mobile (375x667) | None |
| VR-03 | Committees listing | Desktop | None |
| VR-04 | Committee detail page | Desktop | None |
| VR-05 | Secretariat page | Desktop | None |
| VR-06 | Schedule page | Desktop | None |
| VR-07 | Navigation menu | Mobile | Open hamburger menu |

**Implementation**:
```typescript
// tests/visual/pages.spec.ts
import { test, expect } from '@playwright/test';

test('Homepage visual regression - desktop', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage-desktop.png', {
    fullPage: true,
  });
});

test('Homepage visual regression - mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage-mobile.png', {
    fullPage: true,
  });
});
```

**Tools**: Playwright (screenshot testing), Percy or Chromatic (visual diff service)

**Baseline**: Create baseline screenshots from approved design
**Comparison**: Run on every PR, flag differences > 0.1% pixels


#### 5. Accessibility Testing

**Objective**: Ensure WCAG 2.1 AA compliance.

**Test Approach**: Automated accessibility audits + manual testing

**Test Cases**:

| Test ID | Criterion | WCAG Level | Test Method |
|---------|-----------|------------|-------------|
| A11Y-01 | Color contrast ratios | AA | Automated (axe-core) |
| A11Y-02 | Keyboard navigation | AA | Manual testing |
| A11Y-03 | Screen reader compatibility | AA | Manual (NVDA/JAWS) |
| A11Y-04 | Semantic HTML structure | AA | Automated (axe-core) |
| A11Y-05 | Alt text on images | AA | Automated + manual review |
| A11Y-06 | Form labels and associations | AA | Automated (axe-core) |
| A11Y-07 | Focus indicators visible | AA | Manual testing |
| A11Y-08 | No keyboard traps | AA | Manual testing |

**Implementation**:
```typescript
// tests/a11y/accessibility.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Homepage should not have accessibility violations', async ({ page }) => {
  await page.goto('/');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  expect(accessibilityScanResults.violations).toEqual([]);
});

test('Committees page should be keyboard navigable', async ({ page }) => {
  await page.goto('/committees');
  
  // Tab through interactive elements
  await page.keyboard.press('Tab'); // First committee card
  await expect(page.locator(':focus')).toBeVisible();
  
  // Verify focus indicator is visible
  const focusedElement = page.locator(':focus');
  const box = await focusedElement.boundingBox();
  expect(box).toBeTruthy();
});
```

**Tools**: 
- axe-core (automated checks)
- Playwright (keyboard testing)
- NVDA/JAWS (screen reader testing - manual)
- Chrome DevTools Lighthouse (accessibility audit)

**Note**: Full WCAG validation requires manual testing with assistive technologies and expert accessibility review beyond automated tools.


#### 6. CMS Integration Testing

**Objective**: Verify content updated in CMS appears correctly on site.

**Test Approach**: End-to-end workflow testing

**Test Cases**:

| Test ID | Workflow | Steps | Success Criteria |
|---------|----------|-------|------------------|
| CMS-01 | Add new committee | 1. Log in to CMS<br>2. Create committee<br>3. Fill all fields<br>4. Save | Committee appears on /committees page |
| CMS-02 | Edit secretariat member | 1. Edit existing member<br>2. Change biography<br>3. Save | Updated bio appears on /secretariat |
| CMS-03 | Upload image | 1. Select image file<br>2. Upload via CMS<br>3. Assign to member | Image displays correctly |
| CMS-04 | Delete schedule event | 1. Delete event<br>2. Confirm deletion | Event removed from /schedule |
| CMS-05 | Update site settings | 1. Edit site.json<br>2. Change contact email<br>3. Save | New email in footer |

**Implementation**: Manual testing or automated E2E tests

```typescript
// tests/e2e/cms-workflow.spec.ts
import { test, expect } from '@playwright/test';

test('Content editor can add new committee', async ({ page }) => {
  // Login to CMS
  await page.goto('/admin');
  await page.fill('input[name="email"]', process.env.TEST_USER_EMAIL);
  await page.fill('input[name="password"]', process.env.TEST_USER_PASSWORD);
  await page.click('button[type="submit"]');

  // Navigate to committees collection
  await page.click('text=Committees');
  await page.click('text=New Committee');

  // Fill out form
  await page.fill('input[name="name"]', 'Test Committee');
  await page.fill('input[name="topic"]', 'Test Topic');
  await page.fill('textarea[name="description"]', 'This is a test committee.');
  
  // Save
  await page.click('button:has-text("Publish")');

  // Verify on frontend
  await page.goto('/committees');
  await expect(page.locator('text=Test Committee')).toBeVisible();
});
```

**Tools**: Playwright (E2E testing)

**Frequency**: Run on staging environment before major releases


#### 7. Performance Testing

**Objective**: Ensure fast page loads and optimal Core Web Vitals.

**Test Approach**: Lighthouse CI audits

**Test Cases**:

| Test ID | Metric | Target | WCAG Level |
|---------|--------|--------|------------|
| PERF-01 | Largest Contentful Paint (LCP) | < 2.5s | Good |
| PERF-02 | First Input Delay (FID) | < 100ms | Good |
| PERF-03 | Cumulative Layout Shift (CLS) | < 0.1 | Good |
| PERF-04 | Time to Interactive (TTI) | < 3.5s | Good |
| PERF-05 | Total page size | < 1MB | Target |
| PERF-06 | Lighthouse Performance Score | > 90 | Target |

**Implementation**:
```yaml
# .github/workflows/lighthouse-ci.yml
name: Lighthouse CI
on: [pull_request]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: npx @lhci/cli@0.12.x autorun
```

**Lighthouse CI Configuration** (`.lighthouserc.json`):
```json
{
  "ci": {
    "collect": {
      "staticDistDir": "./dist",
      "url": [
        "http://localhost/",
        "http://localhost/committees/",
        "http://localhost/secretariat/"
      ]
    },
    "assert": {
      "preset": "lighthouse:recommended",
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:best-practices": ["error", {"minScore": 0.9}],
        "categories:seo": ["error", {"minScore": 0.9}]
      }
    }
  }
}
```

**Tools**: Lighthouse CI, WebPageTest (manual audits)


#### 8. Cross-Browser Testing

**Objective**: Ensure consistent experience across browsers.

**Test Approach**: Manual testing + automated compatibility checks

**Test Matrix**:

| Browser | Version | Platform | Priority |
|---------|---------|----------|----------|
| Chrome | Latest | Windows/Mac | High |
| Firefox | Latest | Windows/Mac | High |
| Safari | Latest | Mac/iOS | High |
| Edge | Latest | Windows | Medium |
| Samsung Internet | Latest | Android | Medium |

**Test Cases**: 
- Page layouts render correctly
- Navigation functions properly
- Forms submit successfully
- Images display correctly
- Animations/transitions work

**Tools**: BrowserStack or Sauce Labs (cloud browser testing)


### Testing Workflow

**Development Phase**:
1. Run unit tests locally: `npm test`
2. Run build validation: `npm run build`
3. Manual browser testing
4. Check accessibility with axe DevTools

**Pre-Commit**:
1. Lint checks (ESLint, Stylelint)
2. Type checks (TypeScript)
3. Format checks (Prettier)

**Pull Request**:
1. Automated CI/CD runs:
   - Build validation
   - Unit tests
   - Schema tests
   - Lighthouse CI
   - Accessibility audits
2. Visual regression tests (if configured)
3. Code review

**Pre-Deployment (Staging)**:
1. CMS integration testing
2. E2E workflow tests
3. Manual UAT (User Acceptance Testing)
4. Cross-browser testing
5. Performance audit
6. Content review

**Post-Deployment (Production)**:
1. Smoke tests (homepage loads, CMS accessible)
2. Uptime monitoring
3. Error tracking (Sentry or similar)
4. Performance monitoring (Real User Monitoring)


### Test Automation Setup

**Package Dependencies**:
```json
{
  "devDependencies": {
    "@axe-core/playwright": "^4.8.0",
    "@playwright/test": "^1.40.0",
    "@lhci/cli": "^0.12.0",
    "vitest": "^1.0.0",
    "prettier": "^3.0.0",
    "eslint": "^8.50.0",
    "typescript": "^5.2.0"
  }
}
```

**Test Scripts** (package.json):
```json
{
  "scripts": {
    "test": "vitest",
    "test:build": "node scripts/test-build.js",
    "test:e2e": "playwright test",
    "test:a11y": "playwright test tests/a11y",
    "test:visual": "playwright test tests/visual",
    "lighthouse": "lhci autorun"
  }
}
```


### Documentation Testing

**Objective**: Ensure documentation is accurate and complete.

**Test Cases**:
- [ ] README includes setup instructions
- [ ] CMS access documentation is accurate
- [ ] Content editor guide is comprehensive
- [ ] Deployment steps are current
- [ ] Troubleshooting section covers common issues
- [ ] Screenshots/examples are up to date

**Method**: Manual review + documentation testing sessions with actual content editors


### Summary

The testing strategy for the KeyMUN website focuses on:

1. **Build Validation**: Automated checks ensuring successful builds
2. **Content Schema Validation**: TypeScript schemas prevent invalid data
3. **Component Rendering**: Snapshot tests for UI consistency
4. **Visual Regression**: Screenshot comparison to detect unintended changes
5. **Accessibility**: WCAG 2.1 AA compliance verification
6. **CMS Integration**: End-to-end workflow testing
7. **Performance**: Lighthouse CI ensuring fast load times
8. **Cross-Browser**: Compatibility across target browsers

**Property-based testing is not applicable** for this project due to its nature as a static site with UI rendering and CMS configuration focus. The testing strategy employs appropriate alternatives: snapshot testing, visual regression testing, schema validation, and integration testing.

