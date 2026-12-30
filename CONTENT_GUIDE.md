# Content Authoring Guide

This portfolio mirrors the full structure and feature set of a technical engineering hub while keeping your own grunge/vinyl design. **No articles or blog posts have been copied**—all writing sections are ready for you to author in Markdown.

## Sections & Where to Add Content

| Section | URL | Source |
| :--- | :--- | :--- |
| **Works / Projects** | `/works` | `src/content/*.md` |
| **Articles** | `/articles` | `src/content/articles/*.md` |
| **Concepts** | `/concepts` | `src/content/concepts/*.md` |
| **Papers** | `/papers` | `src/content/papers/*.md` |
| **Comparisons** | `/comparisons` | `src/content/comparisons/*.md` |
| **Talks & Speaking** | `/talks` | `talks` array in `src/data/siteData.ts` |
| **Uses / Tools** | `/uses` | `usesCategories` in `src/data/siteData.ts` |
| **Bookmarks** | `/bookmarks` | `bookmarks` array in `src/data/siteData.ts` |
| **RSS Feed** | `/rss.xml` | Auto-generated from published entries |
| **Global Search** | Press `Ctrl+K` / `⌘K` | Auto-indexed across all sections |

## Starter Templates

Each new content directory contains a `_template.md` file with `isDraft: true` so it will **not** appear on your live site until you copy it, write your content, and set `isDraft: false`.

## Newsletter Setup

To connect your Substack, Buttondown, or Beehiiv newsletter, add this line to your `.env` file:

```env
PUBLIC_NEWSLETTER_URL=https://your-newsletter-url.com
```

## Reading Time & TOC

On every Article, Concept, Paper, and Comparison detail page, the site automatically generates:
- Reading time estimate (or uses your custom `readingTime` frontmatter)
- Table of contents from your Markdown `##` and `###` headings
- Copy-link button
- Previous / Next entry navigation
- Tags and metadata header
