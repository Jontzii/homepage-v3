import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use a quoted "YYYY-MM"');
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a quoted "YYYY-MM-DD"');

/** Search and sharing data that every story page needs. */
const storySeo = {
  /** For search results and shared links. The visible heading is `name`. */
  seoTitle: z.string(),
  published: day,
  /** Set when the story's content changes. The sitemap uses it too. */
  updated: day.optional(),
};

const experience = defineCollection({
  loader: file('src/content/experience.yaml'),
  schema: z.object({
    company: z.string(),
    location: z.string(),
    /** IATA code of the nearest airport. */
    airport: z.string().length(3),
    /** Newest first. */
    roles: z.array(z.object({ title: z.string(), start: month, end: month.optional() })).min(1),
    /** Each line is a paragraph. In a folded YAML string (>-), separate them with an empty line. */
    summary: z.string(),
    stack: z.array(z.string()).default([]),
    /** Client projects within the job. */
    engagements: z
      .array(
        z.object({
          name: z.string(),
          summary: z.string(),
          stack: z.array(z.string()),
          url: z.url().optional(),
          story: reference('work').optional(),
        }),
      )
      .default([]),
  }),
});

const work = defineCollection({
  /** Stories about jobs. A file named after a job in experience.yaml is that job's story. */
  loader: glob({ base: 'src/content/work', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      ...storySeo,
      shareImage: image(),
      summary: z.string(),
      role: z.string(),
      period: z.string(),
      team: z.string().optional(),
      stack: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
});

const projects = defineCollection({
  /** The Markdown body is the project's story. A project without one gets no page of its own. */
  loader: glob({ base: 'src/content/projects', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      ...storySeo,
      shareImage: image(),
      order: z.number(),
      status: z.enum(['active', 'internal', 'retired']),
      summary: z.string(),
      stack: z.array(z.string()),
      url: z.url().optional(),
      repo: z.url().optional(),
      role: z.string().optional(),
      period: z.string().optional(),
      team: z.string().optional(),
      screenshots: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string() }))
        .default([]),
    }),
});

const education = defineCollection({
  loader: file('src/content/education.yaml'),
  schema: z.object({
    school: z.string(),
    degree: z.string(),
    field: z.string(),
    start: month,
    end: month,
    thesis: z
      .object({
        label: z.string(),
        title: z.string(),
        /** Language of the thesis and its title. */
        lang: z.string().default('en'),
        /** English translation of the title. */
        translation: z.string().optional(),
        url: z.url(),
      })
      .optional(),
  }),
});

const certifications = defineCollection({
  loader: file('src/content/certifications.yaml'),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    date: month,
    credentialId: z.string(),
    url: z.url(),
  }),
});

export const collections = { experience, work, projects, education, certifications };
