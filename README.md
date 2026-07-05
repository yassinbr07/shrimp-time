# Shrimp Time

Shrimp Time is a production-ready seafood restaurant template built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons. The site is designed to be deployed on Vercel without extra setup and keeps its restaurant-specific values in one config file.

## Installation

1. Install dependencies:

	```bash
	npm install
	```

2. Start the development server:

	```bash
	npm run dev
	```

3. Open `http://localhost:3000`

## Production

```bash
npm run build
npm run start
```

## Linting

```bash
npm run lint
```

## Deploy On Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project into Vercel.
3. Use the default Next.js framework settings.
4. Deploy.

No extra environment variables are required for the current template.

## Customization

Most restaurant-specific values live in [`config/site.ts`](config/site.ts).

- Update the restaurant name, contact details, opening hours, and social links there.
- Update the menu in [`data/menu.ts`](data/menu.ts).
- Update supporting copy, testimonials, gallery content, and FAQ entries in [`data/content.ts`](data/content.ts).
- Replace or expand the local images under `public/images/`.

## Folder Structure

- `app/` - App Router pages, metadata, sitemap, robots, manifest, and favicon
- `components/` - Reusable UI and page sections
- `config/` - Site-wide configuration
- `data/` - Menu and content data
- `lib/` - Shared utilities
- `public/` - Local images and static assets
- `tailwind.config.ts` - Theme tokens and animations

## Notes

- The reservation form sends visitors to WhatsApp, but it is structured so you can later swap in EmailJS, Resend, or Formspree with minimal changes.
- The site uses local seafood imagery so it deploys cleanly on Vercel without external image dependencies.
