# Changelog

## Template production pass

- Added `config/site.ts` as the single source of truth for restaurant name, logo text, contact details, social links, opening hours, locations, WhatsApp settings, and image paths. This makes the template easy to reskin without touching layout code.
- Added `data/menu.ts` so every menu item lives in one place. That keeps menu edits isolated and reduces the chance of inconsistent content across sections.
- Added `data/content.ts` to centralize supporting homepage copy, testimonials, gallery entries, FAQs, social content, and navigation links. This removes hardcoded content from the page and simplifies future updates.
- Added reusable components in `components/reveal.tsx`, `components/section-title.tsx`, `components/animated-counter.tsx`, and `components/floating-whatsapp.tsx`. This reduces duplication and keeps repeated UI behavior consistent.
- Rebuilt `app/page.tsx` to consume the new config and data modules while preserving the existing visual language and section order. This keeps the template familiar but much easier to maintain.
- Replaced empty image references with local seafood images under `public/images/`. This removes broken assets, improves reliability, and avoids dependency on third-party image hosts.
- Added `app/icon.svg` and `app/manifest.ts` for favicon and web manifest support. This improves PWA and browser branding support.
- Updated `app/layout.tsx` metadata with site-wide title, description, keywords, Open Graph, Twitter Cards, canonical URLs, and robots configuration. This improves SEO and social sharing quality.
- Updated `app/robots.ts` and `app/sitemap.ts` to read from the shared site config. This keeps indexing metadata aligned with the rest of the site.
- Simplified `next.config.mjs` now that the app uses local images only. This reduces configuration noise and avoids remote image dependencies.
- Tightened `app/globals.css` for focus states, overflow handling, and better global semantics. This improves responsiveness and accessibility.
- Added ESLint configuration and dev dependencies so linting can run as part of the template workflow. This helps catch regressions before deployment.
- Removed the old `lib/data.ts` module and duplicate manifest file. This eliminates dead code and duplicate static output.
- Cleaned generated folders such as `.next`, `node_modules`, and `out` from the workspace. This keeps the repository focused on source files only.
