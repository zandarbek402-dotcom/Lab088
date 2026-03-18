# Lab 08: Server-Side Rendering with Next.js

## SSR vs SSG

- **SSR (Server-Side Rendering)**
  - Runs on every request.
  - Always fresh data.
  - Good for user dashboards, real-time data.
  - Example: `pages/dashboard.tsx`, `pages/about-ssr.tsx`

- **SSG (Static Site Generation)**
  - Runs at build time.
  - Fastest initial load.
  - Good for blog posts, marketing pages.
  - Example: `pages/about.tsx`, `pages/index.tsx` (with ISR)

## ISR (Incremental Static Regeneration)
- Allows SSG pages to regenerate in background after a set interval.
- Example: `index.tsx` home page, revalidate: 60s