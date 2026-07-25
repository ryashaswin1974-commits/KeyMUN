import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Committee Collection Schema
const committeesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/committees' }),
  schema: z.object({
    name: z.string().min(1).max(100),
    shortName: z.string().min(1).max(20).optional(),
    topic: z.string().min(1).max(200),
    image: z.string().optional(),
    description: z.string().min(10).max(1000),
    chairs: z.array(z.object({
      name: z.string(),
      role: z.string().optional(),
      photo: z.string().optional(),
    })).optional(),
    order: z.number().int().default(0),
    published: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

// Secretariat Collection Schema
const secretariatCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/secretariat' }),
  schema: z.object({
    name: z.string().min(1).max(100),
    position: z.string().min(1).max(100),
    photo: z.string().optional(),
    // .or(z.literal('')) because Decap saves a blank optional field as an empty
    // string rather than omitting the key — without this, leaving Email blank in
    // the CMS fails schema validation and breaks the whole collection reload.
    email: z.string().email().optional().or(z.literal('')),
    order: z.number().int().default(0),
    tier: z.enum(['executive', 'senior', 'core']).default('core'),
    published: z.boolean().default(true),
  }),
});

// Schedule Collection Schema
const scheduleCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/schedule' }),
  schema: z.object({
    title: z.string().min(1).max(100),
    date: z.coerce.date(),
    startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/), // HH:mm format
    endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
    location: z.string().max(200).optional(),
    eventType: z.enum(['session', 'social', 'ceremony', 'break']).default('session'),
    description: z.string().max(500).optional(),
    published: z.boolean().default(true),
  }),
});

// Gallery Collection Schema
const galleryCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string().min(1).max(100),
    image: z.string(),
    caption: z.string().max(200).optional(),
    category: z.enum(['ceremony', 'committees', 'social', 'general']).default('general'),
    order: z.number().int().default(0),
    published: z.boolean().default(true),
  }),
});

// Announcements Collection Schema
const announcementsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/announcements' }),
  schema: z.object({
    title: z.string().min(1).max(120),
    date: z.coerce.date(),
    summary: z.string().min(1).max(280),
    pinned: z.boolean().default(false),
    published: z.boolean().default(true),
  }),
});

// FAQ Collection Schema
const faqCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({
    question: z.string().min(1).max(200),
    answer: z.string().min(1).max(1200),
    order: z.number().int().default(0),
    published: z.boolean().default(true),
  }),
});

export const collections = {
  'committees': committeesCollection,
  'secretariat': secretariatCollection,
  'schedule': scheduleCollection,
  'gallery': galleryCollection,
  'announcements': announcementsCollection,
  'faq': faqCollection,
};
