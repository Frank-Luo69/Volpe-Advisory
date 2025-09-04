# Volpe Advisory — Static Marketing Site

A Next.js 14 + TypeScript + Tailwind + Contentlayer site, statically exported for GitHub Pages.

## Stack
- Next.js 14 (App Router) + TypeScript (strict)
- Tailwind CSS with design tokens (CSS variables)
- Minimal UI components (button, card, badge)
- Contentlayer (MD/MDX) as GitHub-as-CMS for /cases, /insights, /team, /services
- Static export for GitHub Pages

## Design tokens
Declared in `app/globals.css` as CSS variables and mapped in `tailwind.config.ts`:
- Colors: navy #0A1B2A, graphite #2F3A45, off-white #F5F4F1, copper #B46E45, teal #0E7C7B
- Type scale: H1 56, H2 40, H3 28, Body 18, lineHeight 1.6
- Layout: container 1200–1280px, section spacing 96px, card radius 16, subtle shadow
- Nav: sticky transparent → dark on scroll

## Local development
```
npm ci
npm run dev
```
Open http://localhost:3000

Build and export:
```
npm run build
npx serve -s out
```

## Content
Add MDX files under `content/`:
- `content/cases/*.mdx` → `/cases` and `/cases/[slug]`
- `content/insights/*.mdx` → `/insights` and `/insights/[slug]`
- `content/team/*.mdx` → team page
- `content/services/*.mdx` → services pages

Content validation:
```
npm run validate:content
```

## GitHub Pages
- Actions workflow `.github/workflows/pages.yml` builds and deploys `out/`.
- Enable Pages in GitHub: Settings → Pages → Build and deployment: GitHub Actions.
- Use `.nojekyll` for static export.
- For custom domain later, add `CNAME` file in `public/` or configure in Pages with DNS.

## SEO
- `app/sitemap.ts`, `app/robots.ts`
- OG generator: `app/og/route.tsx` with brand colors and title overlay (`/og?title=...`).

## CI
- `check.yml` runs type check, ESLint, and content validation script.
- Prettier for formatting.

## Future
- Migrate to Vercel or add Headless CMS if needed.
