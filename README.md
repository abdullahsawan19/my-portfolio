# Abdullah Sawan Portfolio

A static portfolio website built with the Next.js App Router.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build for Vercel

```bash
npm run build
```

This project uses the standard Next.js build and is ready to deploy on Vercel. Vercel detects the framework and runs the build automatically; the portfolio does not need an `out/` export.

For production SEO URLs, add `NEXT_PUBLIC_SITE_URL` in Vercel's project environment variables and set it to the final public origin, for example `https://your-domain.com`. Vercel's production project URL is used automatically when this variable is not set.

## Update content

- Edit the projects, profile, skills, experience, and contact details in `app/page.tsx`.
- Edit the page title and description in `app/layout.tsx`.
- Update the share card in `app/opengraph-image.tsx` and the initials icon in `app/icon.svg`.
- Edit the visual style in `app/globals.css`.
