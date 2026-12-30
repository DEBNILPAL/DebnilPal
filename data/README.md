# Editable Content Data (`data/`)

All **Paper Explanations** and **Study Guides** are loaded automatically from `.json` files in this folder at build time. You can edit any text, link, analogy, lecture, or roadmap directly without touching `.astro` or `.ts` files.

## Folders

- **`data/papers/*.json`** — One file per cited paper (`/papers/<slug>`).
  - Files starting with `_` are ignored.
  - Drop a new `.json` file following the same shape to add a brand-new interactive paper page automatically.
- **`data/study-guide/*.json`** — One file per role roadmap (`/study-guide/<slug>`).
  - Includes `roleAnalysis`, `prerequisites`, 3 progressive `levels` (`Basic`, `Intermediate`, `Advanced`), and `booster` (papers linked internally first to `/papers/<slug>`, projects, company questions, practice modules, Stanford/MIT lectures, and visual websites).

## After Editing

Run `npm run build` (or push to Vercel) and every change appears automatically on the site and in the `Ctrl+K` / `⌘K` search palette.
