import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const works = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content" }),
    schema: ({ image }) => z.object({
        title: z.string().max(50),
        slug: z.string(),
        client: z.string().max(50),
        category: z.enum(["AI / Machine Learning", "Deep Learning & CV", "Cybersecurity", "Web Development", "Data Analytics"]),
        services: z.string().max(65),
        year: z.string().max(4),
        featuredImage: image(),
        imageTwo: image().optional(),
        imageThree: image().optional(),
        imageFour: image().optional(),
        liveSite: z.url(),
        audioTrack: z.string().optional(),
        audioTitle: z.string().optional(),
        description: z.string().max(350),
        isFeatured: z.boolean(),
        isDraft: z.boolean()
    })
});

const articles = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/articles" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        slug: z.string(),
        description: z.string(),
        publishDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        category: z.string().default("Engineering"),
        tags: z.array(z.string()).default([]),
        readingTime: z.string().optional(),
        coverImage: image().optional(),
        isFeatured: z.boolean().default(false),
        isDraft: z.boolean().default(false)
    })
});

const concepts = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/concepts" }),
    schema: z.object({
        title: z.string(),
        slug: z.string(),
        summary: z.string(),
        topic: z.string().default("AI / ML"),
        difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]).default("Intermediate"),
        tags: z.array(z.string()).default([]),
        publishDate: z.coerce.date(),
        readingTime: z.string().optional(),
        isFeatured: z.boolean().default(false),
        isDraft: z.boolean().default(false)
    })
});

const papers = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/papers" }),
    schema: z.object({
        title: z.string(),
        slug: z.string(),
        paperTitle: z.string(),
        authors: z.string(),
        venue: z.string().optional(),
        year: z.string(),
        paperUrl: z.url().optional(),
        codeUrl: z.url().optional(),
        demoUrl: z.url().optional(),
        summary: z.string(),
        tags: z.array(z.string()).default([]),
        publishDate: z.coerce.date(),
        isFeatured: z.boolean().default(false),
        isDraft: z.boolean().default(false)
    })
});

const comparisons = defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/comparisons" }),
    schema: z.object({
        title: z.string(),
        slug: z.string(),
        summary: z.string(),
        topic: z.string().default("Systems"),
        options: z.array(z.string()).min(2),
        rows: z.array(z.object({
            criterion: z.string(),
            values: z.array(z.string())
        })).default([]),
        verdict: z.string().optional(),
        tags: z.array(z.string()).default([]),
        publishDate: z.coerce.date(),
        isFeatured: z.boolean().default(false),
        isDraft: z.boolean().default(false)
    })
});

export const collections = { works, articles, concepts, papers, comparisons };
