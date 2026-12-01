# Abdullah Sawan Portfolio

A bilingual, responsive portfolio built with Next.js. It presents my React.js and Next.js frontend work, full-stack project experience, skills, and contact details.

## Live portfolio

[Open the live portfolio](https://my-portfolio-eta-one-93.vercel.app/)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development command uses Webpack because Turbopack's native bindings are unavailable in this Windows environment.

## Build and deploy

```bash
npm run build
npm run start
```

The build command creates an optimized Next.js production build. Deploy the repository to Vercel using its standard Next.js settings; a separate `out/` export is not required.

For canonical and sitemap URLs, set `NEXT_PUBLIC_SITE_URL` in Vercel to `https://my-portfolio-eta-one-93.vercel.app`. If it is not set, the site URL helper falls back to Vercel's production or deployment URL environment variables.

## Project files

### `app/` — application and SEO

| File | Purpose |
| --- | --- |
| `app/page.tsx` | The portfolio page and its content. It stores the project, skills, and experience data; renders the hero, project cards, about section, timeline, contact section, and footer; switches Arabic/English and light/dark mode; remembers those preferences in local storage; observes sections for reveal animations; and includes Person structured data for search engines. |
| `app/globals.css` | Global design system and layout: colors for both themes, typography, page sections, project grid, portrait, responsive mobile/tablet rules, hover states, and motion/reduced-motion behavior. |
| `app/layout.tsx` | Root HTML layout and site-wide metadata: page title and description, keywords, canonical URL, indexing rules, Open Graph, and Twitter card data. It also loads the global stylesheet. |
| `app/site-url.ts` | Finds the site's public base URL from `NEXT_PUBLIC_SITE_URL` or Vercel environment variables. The metadata, robots file, and sitemap share this helper. |
| `app/robots.ts` | Generates `/robots.txt`, allowing search crawlers and pointing them to the sitemap when a public base URL is available. |
| `app/sitemap.ts` | Generates `/sitemap.xml` with the portfolio's home page so search engines can discover it. |
| `app/icon.svg` | The AS monogram shown as the browser tab icon. |
| `app/apple-icon.tsx` | Generates the 180×180 PNG icon used when saving the portfolio to an Apple device home screen. |
| `app/opengraph-image.tsx` | Generates the 1200×630 image preview shown when the portfolio link is shared on social platforms. |

### `public/images/` — images served by the site

| File | Used for |
| --- | --- |
| `public/images/abdullah-sawan.jpg` | Portrait in the hero section. |
| `public/images/the-apex-club.png` | The Apex Club project preview. |
| `public/images/nova-dental.png` | Nova Dental project preview. |
| `public/images/teachbase.jpg` | TeachBase project preview. |
| `public/images/promptspace.jpg` | PromptSpace project preview. |

### Root configuration and documentation

| File | Purpose |
| --- | --- |
| `package.json` | Project name, npm scripts (`dev`, `build`, `start`), and the direct Next.js, React, and TypeScript dependencies. |
| `package-lock.json` | Locks the resolved npm dependency versions so local, CI, and Vercel installs use a consistent dependency tree. |
| `next.config.ts` | Next.js configuration. `trailingSlash: true` makes generated page URLs end with a slash. |
| `tsconfig.json` | TypeScript compiler settings, strict checking, and which TypeScript/TSX files are included. |
| `next-env.d.ts` | Next.js-generated TypeScript declarations. Do not edit it by hand. |
| `.gitignore` | Prevents `node_modules/`, `.next/`, `/out/`, `/work/`, and npm debug logs from being added to Git. |
| `AGENTS.md` | Project-specific guidance for AI coding tools. Next.js may generate or refresh its Next.js guidance section during development. |
| `tsconfig.tsbuildinfo` | TypeScript's generated incremental-compilation cache. It is not source code and should not be edited manually. |
| `README.md` | This project overview, setup guide, live link, and file reference. |

## Update content

- Edit project links, descriptions, skills, experience, contact details, language strings, and page sections in `app/page.tsx`.
- Replace the portrait or project previews in `public/images/`, keeping the corresponding filenames, or update the image paths in `app/page.tsx`.
- Change visual styling and animations in `app/globals.css`.
- Change search and social-sharing metadata in `app/layout.tsx`; edit the generated share image in `app/opengraph-image.tsx` and the AS icon in `app/icon.svg`.
