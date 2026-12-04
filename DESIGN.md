# Design Notes

This document captures the existing visual design of the portfolio so changes (especially responsive/SEO work) stay consistent.

## Brand / feel

- Personal, technical, calm, and premium-dark.
- High-contrast typography with restrained accent color.
- "Engineer + tutor" identity: structured sections, readable content, subtle motion (not flashy).

## Theme & tokens

Defined in `app/globals.css` (dark-first; `.dark` is applied on `<html>`).

- Background: `#121212` (`--background`)
- Foreground/text: `#E0E0E0` (`--foreground`)
- Muted text: `#B0B0B0` (`--muted-foreground`)
- Card/surface: `#1A1A1A` (`--card`), secondary `#1E1E1E`
- Border/input: `#444444`
- Accent (neutral): `#888888` (used for subtle highlights/rings)
- Radius: `0.625rem` base (`--radius`)

Contact section intentionally uses a deeper blue/violet aurora treatment on a near-black backdrop (`#08090D`) for a distinct closing section while keeping the same typography system.

## Typography

Fonts are loaded in `app/layout.tsx` via `next/font/google`:

- **Host Grotesk** (`--font-host-grotesk`) — primary sans / headings (`font-sans`, `font-heading`)
- **Geist Sans** (`--font-geist-sans`) — available variable
- **Geist Mono** (`--font-geist-mono`) — mono labels/meta (`font-mono`)

Usage patterns:
- Section headings: `font-heading`, bold, tight tracking, large (`text-3xl sm:text-5xl`).
- Eyebrow/meta labels: `font-mono text-xs uppercase tracking-widest text-muted-foreground`.
- Body: muted foreground, relaxed leading; key intro lines use `text-foreground`.

## Layout

- Max content width: `max-w-6xl` (header, main, footer, contact inner).
- Main page frame: centered column with vertical borders (`border-x`) on desktop-scale layout.
- Section spacing: `px-6 py-24 sm:px-16` (common pattern), top border separators (`border-t border-border`).
- Header: sticky, blurred translucent background, 5rem height (`h-20`).

## Core components / patterns

- **SectionHeader** (`components/section-header.tsx`): optional mono subtitle + decrypted/scramble animated heading.
- **Cards**: rounded (`rounded-xl`/`rounded-2xl`), `border-border`, `bg-card`/`bg-card/70`, hover border moves to accent/foreground.
- **Buttons/links**: ghost/text links with animated underline or arrow micro-interaction (`ResumeButton`, nav items, map/phone links).
- **Timeline** (education): left rail with scroll-scrubbed progress line; cards to the right on desktop.
- **Project/Article cards**: full-card link, hover border accent, external-link affordance on articles.
- **Tech stack**: orbital/ring visualization (`OrbitFlow`) with grayscale-to-color icons and tooltips; decorative, not data-dense.
- **Class schedule**: institute cards with logo, map/phone actions, day/session rows.

## Motion

- `motion/react` for entrance/scroll reveals (`whileInView`, staggered variants) and small interactive springs.
- `DecryptedText` / `RotatingText` for hero and section heading character effects.
- Decorative backgrounds: `ShapeWaves` (hero canvas), `Aurora` (contact). Motion should support reduced-motion where practical (some components already do).

## Imagery / assets

- Profile/role/article/institute images live under `public/images/`.
- External tech icons are loaded from CDN URLs declared in `data/general.ts`.
- Use meaningful `alt` text; decorative layers are `aria-hidden`.

## Responsive intent (current)

- Breakpoints used: primarily `sm` and `md/lg` Tailwind defaults.
- Common pattern: single-column on mobile, 2-column grids at `md` for projects/articles and at `lg` for class schedule.
- The tech orbit scales down on small screens (`scale-50 sm:scale-75 md:scale-100`).
- Mobile navigation/spacing should prioritize readability and no horizontal overflow; keep tap targets comfortable (>= ~40px).
