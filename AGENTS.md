<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project overview

Personal portfolio website for **Ranga Mudunkotuwa** (software engineer + part-time O/L ICT tutor in Sri Lanka). The site showcases experience, projects, education, tech stack, articles, and a dedicated ICT class schedule page.

- Framework: Next.js (App Router) + React + TypeScript
- Styling: Tailwind CSS v4 (with `@theme inline` tokens in `app/globals.css`), `tw-animate-css`, `shadcn`/Radix primitives
- Animation: `motion` (Framer Motion API), `gsap` (used by some animated components)
- Icons: `lucide-react`, `react-icons`
- Package manager/scripts: `npm` (`npm run dev`, `npm run build`, `npm run lint`)

## Routes

- `/` (`app/page.tsx`): single-page portfolio composed of section components.
- `/class` (`app/class/page.tsx`): O/L ICT class schedule (2027) for institutes.

## Source-of-truth data

- `types/general.ts`: all shared content types.
- `data/general.ts`: **all site content/data** (nav, about text, roles, experience, education, projects, tech stack, articles, socials, institute schedules, contact details, CV link).  
  When updating site content, prefer editing `data/general.ts` (and types only if the shape changes).

## Key folders

- `app/`: routes, global layout/metadata, global styles, `robots.ts`, `sitemap.ts`.
- `components/`: UI and page sections.
  - `components/hero/`, `components/work-experience/`, `components/education/`, `components/projects/`, `components/tech-stack/`, `components/articles/`, `components/contact/`, `components/class/`: feature sections.
  - `components/background/`: decorative visual backgrounds (Aurora, etc.).
  - `components/ui/`: shared UI primitives (shadcn-style).
- `public/`: static assets (`public/images/...`, `public/llms.txt`, logo).

## SEO / GEO / AEO files

- `app/layout.tsx`: global metadata (title template, description, OG/Twitter, robots).
- `app/robots.ts`, `app/sitemap.ts`: crawler metadata.
- `components/person-json-ld.tsx`: JSON-LD structured data injected in root layout.
- `public/llms.txt`: LLM-facing site summary.

Keep these consistent with real content (names, phone numbers, URLs, schedules). `NEXT_PUBLIC_SITE_URL` should be the canonical deployed origin.

## Conventions

- Use the `@/` import alias for project files.
- Keep components typed against `types/general.ts`.
- Match existing visual language (dark theme, mono labels, `font-heading` for headings, bordered cards, subtle motion).
- Preserve accessibility basics: semantic sections/headings, `alt` text, focus-visible styles, `aria-label`s for icon-only links.
- Prefer small, local changes; avoid refactors unrelated to the task.

## Known content/SEO follow-ups (do not guess; confirm when changing)

- `public/llms.txt` and some metadata contain placeholder/old values (e.g. `https://your-project.vercel.app`, inquiry phone) that must match `data/general.ts` and the real deployed URL.
- `components/person-json-ld.tsx` should emit `telephone` as a string value (currently structured incorrectly).
- `app/layout.tsx` has `metadataBase` commented out; enabling it with the real site URL is usually desirable once the canonical domain is confirmed.
