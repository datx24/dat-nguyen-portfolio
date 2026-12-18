# DAT NGUYEN — Independent AI Video Creator

**Visual Stories, Without Limits.**

Personal editorial portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React** for **Dat Nguyen**, an independent AI Video Creator based in Vietnam.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Portfolio Content

All portfolio projects, categories, services, pricing packages, and contact links are centralized in:

- `src/data/portfolioData.js`

To replace a placeholder slot with a published video:
1. Place the thumbnail image inside `public/assets/`.
2. In `PORTFOLIO_ITEMS` inside `src/data/portfolioData.js`, set `isPlaceholder: false` and fill in `title`, `category`, `description`, `thumbnail`, `videoUrl`, and `embedUrl`.
