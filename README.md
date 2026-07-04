# Noxiqo Agency Website

Premium, responsive agency website for Noxiqo built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React icons
- pnpm

## Local Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Production Build

```bash
pnpm lint
pnpm build
```

## Vercel Deployment

This project is ready for Vercel. Import the GitHub repository in Vercel and keep the defaults:

- Framework preset: `Next.js`
- Install command: `pnpm install`
- Build command: `pnpm build`
- Output directory: Next.js default

No environment variables are required for the current static site.

## Brand Assets

No official Noxiqo logo file was attached during development, so the site currently uses the built-in premium wordmark/monogram fallback. If official assets are available later, add them under `public/assets/` and update `components/Logo.tsx` as needed.
