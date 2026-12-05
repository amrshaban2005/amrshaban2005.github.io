import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { projectCategories } from "./data/project-categories";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    categories: z.array(z.enum(projectCategories)).min(1),
    technologies: z.array(z.string().min(1)).min(1),
    status: z.enum(["Completed", "In Progress", "Planned"]),
    cover: image(),
    featured: z.boolean(),
    order: z.number().int().nonnegative().default(0),
    kind: z.enum(["Personal project", "Professional contribution"]),
    repositories: z.array(z.object({
      label: z.string().min(1),
      url: z.url(),
    })).default([]),
    demoUrl: z.url().optional(),
    completedDate: z.coerce.date().optional(),
    screenshots: z.array(z.object({
      image: image(),
      alt: z.string().min(1),
      caption: z.string().min(1),
    })).optional(),
    diagram: z.object({
      image: image(),
      alt: z.string().min(1),
      caption: z.string().min(1),
    }).optional(),
  }),
});

export const collections = { projects };
