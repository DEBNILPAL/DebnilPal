# Debnil Pal — Portfolio & Engineering Knowledge Hub

Personal portfolio, technical knowledge hub, and open learning library of **Debnil Pal** — Computer Science & Engineering student at **Heritage Institute of Technology, Kolkata (HITK)** and Membership Head at the **ACM HITK Student Chapter**.

Built with **Astro**, **Tailwind CSS v4**, and static-first architecture, styled in a custom grunge/vinyl editorial aesthetic (`Road Rage` + `JetBrains Mono`) and hardened for **Vercel** deployment.

---

## Key Features

- **Home & Explore Hub (`/`)** — Compact hero section, vinyl music player (*Carol of the Bells*, starting at `15s`, Home only), Explore Hub by format, selected works, services, about preview, newsletter CTA, and FAQ.
- **Projects / Works (`/works`)** — Featured & full project catalog with hover/tap audio preview tracks (each project plays its own motivating instrumental when hovered) and bookmarking.
- **Study Guide (`/study-guide`)** — **11 role-based roadmaps** (`Web Technology`, `Software Developers`, `AI Engineers`, `ML Engineers`, `Data Scientists`, `Data Analysts`, `Forward Deployed Engineers`, `AI Testing Engineers`, `Cybersecurity Engineers`, `Database Engineers`, and `Robotics & Embedded Engineers`). Every track includes:
  - Role Analysis & Prerequisites
  - **Basic → Intermediate → Advanced** levels with milestones & study tips
  - **Booster Pack**: cited papers (linked internally first to `/papers/<slug>`), capstone projects, company interview questions, practice modules, **Stanford & MIT lectures**, **visual websites**, and **recommended books** (free legal PDF/online editions + Amazon/Flipkart links).
- **Cited Research Papers (`/papers`)** — **18 landmark & recent papers (1970–2025)** including *DeepSeek-R1 (2025)*, *GraphRAG (2024)*, *DPO (2023)*, *LLM-as-a-Judge (2023)*, *FlashAttention (2022)*, *LoRA (2021)*, *RAG (2020)*, *Attention Is All You Need (2017)*, *ResNet*, *XGBoost*, *Zero Trust (NIST SP 800-207)*, *SLAM*, and more.
  - Original **title, authors, venue, year & official DOI link** always shown first.
  - Easy, teacher-style explanations, analogies, interactive step-by-step animated visualizer, formatted math equations (`<sup>`, `<sub>`, `√`), recall flashcards, visual guides, and Stanford/MIT lectures.
- **Concepts (`/concepts`)** — Concise, easy-English explainers (FlashAttention, Embeddings & Vector Search, Quantization, PID Controllers, Zero Trust PDP/PEP, ACID & MVCC).
- **Comparisons (`/comparisons`)** — Side-by-side matrix tables with verdicts (RAG vs Fine-Tuning vs Long Context, SQL vs NoSQL vs Vector DB, I2C vs SPI vs UART, SSR vs SSG vs CSR, PyTorch vs ONNX vs TensorRT).
- **Articles (`/articles`)** — Author-ready Markdown section with category filters, search, sticky TOC, copy-link, and prev/next navigation.
- **Talks & Podcasts (`/talks`)** — **18 curated talks, Stanford/MIT/Harvard lectures, YouTube deep dives, and tech podcasts** organized by topic with filter pills and *Why Watch* notes.
- **My YouTube Channel (`/youtube`)** — Dedicated empty-ready hub for future video lectures, notes, and course PDFs.
- **Uses & Workstation (`/uses`)** — Hardware & workstation setup (ASUS TUF A15, HP 15s, Acer & Dell monitors, Zebronics Transformer combo, Jabra headphones, Lenovo ThinkPad dock) plus Robotics/Arduino/ESP32/ROS 2, ML/AI, Cybersecurity, Web, Databases, Testing, Kaggle, and Colab—with official docs and buy links.
- **About (`/about`)** — Story, direct **View Resume** button, Leadership & Experience, Education (**HITK** & **Prafullanagar Vidyamandir (H.S)**), and Certifications with LinkedIn verification link.
- **Bookmarks (`/bookmarks`)** — Privacy-first reading shelf stored locally in your browser (`localStorage`). Save any Study Guide, Paper, Concept, Comparison, Article, or Work with `☆ Bookmark`.
- **Global Search (`Ctrl+K` / `⌘K`)** — Instant keyboard-navigable command palette indexing the entire site.
- **Auto-Hide Navbar** — Smoothly hides on scroll down and reveals on scroll up.
- **Sitemap (`/sitemap`) & Privacy (`/privacy`)** — Complete site directory and transparent privacy-first policy.

---

## Project Structure

```text
├── data/
│   ├── papers/*.json          # 18 cited papers (edit or add JSON files directly)
│   ├── study-guide/*.json     # 11 role roadmaps + books + lectures
│   ├── youtube/videos.json    # Upcoming YouTube channel uploads
│   └── README.md              # Data authoring guide
├── public/
│   ├── .well-known/security.txt
│   ├── favicon.svg            # Custom "D" emblem
│   ├── llms.txt               # AI search directory (Gemini, ChatGPT, Claude, Perplexity, Grok)
│   ├── music/                 # Home background + project hover preview tracks
│   └── robots.txt             # Search & AI crawler directives
├── src/
│   ├── components/            # Layout, nav, footer, music player, command palette, visualizers
│   ├── content/               # Works, Articles, Concepts, Comparisons, Papers (Markdown)
│   ├── data/                  # Loaders for data/*.json + siteData.ts (Uses, Talks, Newsletter)
│   ├── layouts/               # Base Layout.astro
│   ├── pages/                 # All static routes (62 pages generated)
│   └── styles/                # Tailwind v4 tokens, grunge theme, markdown & math styles
├── .env.example               # Safe environment variable template
├── vercel.json                # Hardened security headers & caching rules
└── astro.config.mjs           # Astro configuration & fonts
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env

# 3. Start dev server
npm run dev

# 4. Production build
npm run build
```

### Environment Variables (`.env`)

Only put non-secret values in `PUBLIC_*` variables:

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `PUBLIC_MUSIC_ENABLED` | `true` | Toggle the vinyl music player |
| `PUBLIC_MUSIC_URL` | `/music/carol-of-the-bells.ogg` | Home background track |
| `PUBLIC_MUSIC_TITLE` | `Carol of the Bells (Instrumental)` | Track title shown in player |
| `PUBLIC_MUSIC_ARTIST` | `Technetium · Creative Commons` | Artist/license label |
| `PUBLIC_MUSIC_VOLUME` | `0.35` | Default playback volume (`0.0–1.0`) |
| `PUBLIC_NEWSLETTER_URL` | *(empty)* | Optional Substack/Beehiiv/Buttondown link |

---

## Security & SEO

- **Hardened HTTP headers** in `vercel.json`: HSTS (2-year + preload), `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Permitted-Cross-Domain-Policies: none`, `Referrer-Policy`, and strict `Permissions-Policy`.
- **Vulnerability disclosure**: `public/.well-known/security.txt` (RFC 9116).
- **SEO & AI Search (GEO)**: Schema.org `@graph` (`Person` + `WebSite` + `WebPage`/`Article`) in `Seo.astro`, auto-generated `sitemap-index.xml`, `public/llms.txt`, and AI-search-friendly `public/robots.txt`.

---

## Deployment (Vercel)

1. Push the repository to GitHub (`.env` is gitignored).
2. Import the repo at [vercel.com](https://vercel.com) → **Add New → Project** (Framework: `Astro`, Build: `npm run build`, Output: `dist`).
3. Add your `PUBLIC_*` variables under **Project Settings → Environment Variables**.
4. Deploy! After launch, update `site:` in `astro.config.mjs` and URLs in `public/robots.txt` to match your live domain.

---

## Connect

- **GitHub:** [github.com/DEBNILPAL](https://github.com/DEBNILPAL)
- **LinkedIn:** [linkedin.com/in/debnil-pal-960502285](https://www.linkedin.com/in/debnil-pal-960502285)
- **X (Twitter):** [x.com/Debnil_Pal](https://x.com/Debnil_Pal)
- **ORCID:** [0009-0006-1688-122X](https://orcid.org/0009-0006-1688-122X)
- **Email:** debnil.pal.04@gmail.com
