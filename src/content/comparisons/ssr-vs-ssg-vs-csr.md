---
title: "SSR vs SSG vs CSR"
slug: "ssr-vs-ssg-vs-csr"
summary: "Compare where HTML gets rendered so your web app stays fast, indexable, and cheap to host."
topic: "Web Technology"
options: ["SSG (Static)", "SSR (Server)", "CSR (Client)"]
rows:
  - criterion: "Where HTML Builds"
    values: ["Once at build time", "On every user request", "Inside the user's browser"]
  - criterion: "Load Speed"
    values: ["Fastest (served via CDN)", "Fast TTFB, depends on server", "Slower first paint (JS loads)"]
  - criterion: "SEO"
    values: ["Excellent", "Excellent", "Needs extra care"]
  - criterion: "Best For"
    values: ["Portfolios, docs, blogs", "Live feeds, auth dashboards", "Heavy interactive editors"]
verdict: "Use SSG whenever content doesn't change per request (like this Astro portfolio). Use SSR for dynamic personalized pages. Use CSR for rich app canvases."
tags: ["web", "astro", "performance", "seo"]
publishDate: 2026-12-25
isFeatured: false
isDraft: false
---

## Why Static Wins For Content Sites

Pre-building HTML once means zero database queries per visitor. Your pages load instantly from edge CDNs and cost almost nothing to host.
