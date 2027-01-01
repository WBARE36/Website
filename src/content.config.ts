import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const step = z.object({
  label: z.string(),
  kind: z.enum(['trigger', 'ai', 'tool', 'logic', 'data', 'output', 'error']),
});

const projects = defineCollection({
  // Files starting with "_" are ignored, so _template.md is a safe place for notes.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    category: z.string(),
    stack: z.array(z.string()),
    what: z.string(),
    why: z.array(z.string()),
    how: z.array(z.string()),
    impact: z.array(z.string()),
    flow: z.object({
      steps: z.array(step),
      routes: z.array(step).default([]),
    }).default({ steps: [], routes: [] }),
    // AI & ML projects: a notebook in public/notebooks/, its Colab link and an animated pipeline
    notebook: z.string().optional(),
    notebooks: z.array(z.object({ file: z.string(), title: z.string(), colab: z.string().optional() })).default([]),
    repo: z.string().optional(),
    colab: z.string().optional(),
    results: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    pipeline: z.array(z.object({
      label: z.string(),
      detail: z.string(),
      icon: z.enum(['data', 'clean', 'explore', 'feature', 'split', 'model', 'train', 'eval', 'compare', 'save', 'vision', 'cluster', 'code']),
    })).default([]),
    code: z
      .array(z.object({ label: z.string(), lang: z.string(), content: z.string() }))
      .default([]),
    images: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    video: z.string().optional(),
    videos: z.array(z.object({ src: z.string(), label: z.string() })).default([]),
    credits: z.string().optional(),
    docs: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    evidence: z.array(z.string()).default([]),
  }),
});

const certificates = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/certificates' }),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    date: z.string(),
    link: z.string().optional(),
    image: z.string().optional(),
  }),
});

export const collections = { projects, certificates };
