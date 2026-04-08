# VIP Catering Co - Astro Website

A modern, fast website for VIP Catering Co built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Prerequisites

- **Node.js** v22.12.0 or higher (or v20.3.0+)
- **npm** (comes with Node.js)

Don't have Node.js? Install it from [nodejs.org](https://nodejs.org/) or use [nvm](https://github.com/nvm-sh/nvm) for version management.

## Quick Start

1. **Install dependencies**

   ```bash
   cd vip-catering-site
   npm install
   ```

2. **Start the dev server**

   ```bash
   npm run dev
   ```

3. **Open in browser**

   Visit [http://localhost:4321](http://localhost:4321)

## Commands

| Command        | Action                                      |
| -------------- | ------------------------------------------- |
| `npm run dev`  | Start dev server at `localhost:4321`         |
| `npm run build`| Build for production to `./dist/`            |
| `npm run preview` | Preview the production build locally     |

## Project Structure

```
vip-catering-site/
├── public/          # Static assets (favicon, robots.txt, images)
├── src/
│   ├── components/  # Shared Astro components
│   ├── data/        # Reusable site content
│   ├── layouts/     # Layout.astro (SEO, header, footer, nav)
│   ├── pages/       # Routes (home, menu, gallery, contact)
│   └── styles/      # global.css (Tailwind)
├── astro.config.mjs
└── package.json
```

## What Changed

- Improved shared metadata, navigation, and footer content
- Reworked the homepage to better reflect the rebuild plan
- Replaced empty menu placeholders with reusable data-driven content
- Upgraded the gallery and contact pages to be easier to finish with real assets

## Next Steps

- Add real pricing and finalized dish names in `src/data/site.ts`
- Add gallery photos to `public/gallery/` and replace the placeholder cards
- Connect the quote section to [Formspree](https://formspree.io) or [Netlify Forms](https://www.netlify.com/products/forms/)
- Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com)

## Learn More

- [Astro Docs](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
