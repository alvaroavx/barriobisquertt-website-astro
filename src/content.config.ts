import { validEditorialHtml } from './lib/editorial';
import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const sourceSchema = z.object({
  csv: z.string().nullable(),
  html: z.string().nullable(),
});

const assetSchema = z.object({
  original: z.string(),
  resolved: z.string().nullable(),
  publicPath: z.string().nullable(),
  status: z.enum(['resolved', 'missing', 'external', 'empty']),
});

const entrySchema = z.object({
  id: z.string(),
  slug: z.string(),
  collectionId: z.string().nullish(),
  itemId: z.string().nullish(),
  // Solo procedencia. Toda entrada en la colección se publica.
  archived: z.boolean().optional(),
  draft: z.boolean().optional(),
  createdOn: z.string().nullable(),
  updatedOn: z.string().nullable(),
  publishedOn: z.string().nullable(),
  route: z.string(),
  source: sourceSchema.optional(),
  canonicalGroup: z.string().nullable(),
  validationStatus: z.enum(['valid', 'warning', 'missing-assets', 'missing-html']),
  validationNotes: z.array(z.string()),
});

const mediaFields = {
  mainImage: assetSchema,
  gallery: z.array(assetSchema),
  video: z.string().nullable(),
};

const directorio = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/directorio' }),
  schema: entrySchema.extend({
    name: z.string(),
    address: z.string().nullable(),
    description: z.string().nullable(),
    phone: z.string().nullable(),
    link: z.string().nullable(),
    ...mediaFields,
  }),
});

const historias = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/historias' }),
  schema: entrySchema.extend({
    title: z.string(),
    excerpt: z.string().nullable(),
    bodyHtml: z.string().refine(validEditorialHtml, 'Revisar HTML editorial').nullable(),
    category: z.string().nullable(),
    instagram: z.string().nullable(),
    ...mediaFields,
  }),
});

const noticias = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/noticias' }),
  schema: entrySchema.extend({
    title: z.string(),
    description: z.string().nullable(),
    bodyHtml: z.string().refine(validEditorialHtml, 'Revisar HTML editorial').nullable(),
    category: z.string().nullable(),
    authors: z.string().nullable(),
    instagram: z.string().nullable(),
    link: z.string().nullable(),
    ...mediaFields,
  }),
});

const eventos = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/eventos' }),
  schema: entrySchema.extend({
    title: z.string(),
    startsAt: z.string().nullable(),
    endsAt: z.string().nullable(),
    location: z.string().nullable(),
    descriptionHtml: z.string().refine(validEditorialHtml, 'Revisar HTML editorial').nullable(),
    rsvpLink: z.string().nullable(),
    ...mediaFields,
  }),
});

const patrimonio = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/patrimonio' }),
  schema: entrySchema.extend({
    title: z.string(),
    bodyHtml: z.string().refine(validEditorialHtml, 'Revisar HTML editorial').nullable(),
    category: z.string().nullable(),
    instagram: z.string().nullable(),
    ...mediaFields,
  }),
});

const categorias = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/categorias' }),
  schema: entrySchema.extend({
    name: z.string(),
    color: z.string().nullable(),
    bannerImage: assetSchema,
  }),
});

export const collections = {
  directorio,
  historias,
  noticias,
  eventos,
  patrimonio,
  categorias,
};
