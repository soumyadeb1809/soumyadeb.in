# soumyadeb.in — Implementation Plan

A minimal, fast, and beautiful personal website for Soumya Deb.

**Domain:** soumyadeb.in
**Hosting:** Vercel (free tier) with GoDaddy custom domain
**Tech Stack:** Next.js 15 (App Router, static export), TypeScript, CSS Modules

---

## 1. Design Philosophy

**"Quiet Confidence"** — The site should feel like walking into a well-designed room: everything is intentional, nothing is shouting for attention. It should load instantly, feel premium, and reflect someone who builds things at scale.

---

## 2. Design System

### 2.1 Color Palette

The site supports **both light and dark themes**, defaulting to the user's system preference (`prefers-color-scheme`), with a manual toggle that persists to `localStorage`.

#### Dark Theme

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#0A0A0B` | Page background |
| `--bg-surface` | `#141416` | Cards, elevated surfaces |
| `--bg-surface-hover` | `#1A1A1D` | Card hover state |
| `--border` | `#1F1F23` | Subtle borders |
| `--text-primary` | `#EDEDEF` | Headings, primary text |
| `--text-secondary` | `#8B8B8E` | Body text, descriptions |
| `--text-tertiary` | `#52525A` | Muted labels, dates |
| `--accent` | `#E8934A` | Links, highlights, hover states |
| `--accent-dim` | `rgba(232, 147, 74, 0.1)` | Accent backgrounds |

#### Light Theme

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#FAFAF9` | Page background |
| `--bg-surface` | `#FFFFFF` | Cards, elevated surfaces |
| `--bg-surface-hover` | `#F5F5F4` | Card hover state |
| `--border` | `#E7E5E4` | Subtle borders |
| `--text-primary` | `#1C1917` | Headings, primary text |
| `--text-secondary` | `#57534E` | Body text, descriptions |
| `--text-tertiary` | `#A8A29E` | Muted labels, dates |
| `--accent` | `#C2742F` | Links, highlights (darker for contrast) |
| `--accent-dim` | `rgba(194, 116, 47, 0.08)` | Accent backgrounds |

### 2.2 Typography

| Element | Font | Weight | Size |
|---|---|---|---|
| Display / Hero name | Instrument Serif (Google Fonts) | 400 | `clamp(2.5rem, 5vw, 3.5rem)` |
| Page headings | Inter | 600 | `1.5rem` |
| Body text | Inter | 400 | `1rem` (16px) |
| Small / Labels | Inter | 400 | `0.875rem` |
| Mono / Tags | JetBrains Mono | 400 | `0.8rem` |

Font loading: Use `next/font/google` for zero-layout-shift font loading.

### 2.3 Spacing & Layout

- **Max content width:** `680px` (focused reading width, like a great blog)
- **Page padding:** `1.5rem` on mobile, `2rem` on desktop
- **Section spacing:** `4rem` between major sections
- **Card padding:** `1.25rem`
- **Border radius:** `8px` for cards, `6px` for small elements
- **Container:** Centered with `margin: 0 auto`

### 2.4 Animations

All animations should respect `prefers-reduced-motion`.

- **Page mount:** Fade-in with subtle upward translate (`opacity 0→1, translateY 8px→0`, 400ms ease-out)
- **Links:** Color transition on hover (`200ms`)
- **Cards:** Border-color change + subtle `translateY(-2px)` on hover (`200ms`)
- **Navigation:** Underline slides in from left on hover
- **Theme toggle:** Smooth color transitions (`300ms`) on theme switch

### 2.5 Responsive Breakpoints

```css
/* Mobile first */
/* Tablet: */  @media (min-width: 640px) { ... }
/* Desktop: */ @media (min-width: 1024px) { ... }
```

---

## 3. Site Structure

```
soumyadeb.in
├── /              → Home
├── /projects      → Projects showcase
├── /shelf         → Curated finds & recommendations
└── /running       → Running stats & Strava
```

### 3.1 Navigation

**Desktop:** Horizontal top navigation
- Left: `soumya deb` (text link to `/`, in Instrument Serif)
- Right: `projects · shelf · running` (text links) + theme toggle icon (sun/moon)

**Mobile:** Same but collapsed:
- Left: `sd` (abbreviated)
- Right: Hamburger menu → slides in from right → page links + theme toggle

**Active state:** Subtle underline or text color change for current page.

### 3.2 Page: Home (`/`)

The landing page. First impression. Communicate who you are in 3 seconds.

**Layout:**
```
┌──────────────────────────────────────┐
│  nav: soumya deb     projects shelf  │
│                      running    ☀/🌙 │
│                                      │
│                                      │
│  Soumya Deb                          │  ← Instrument Serif, display size
│                                      │
│  engineer at google.                 │  ← Inter, text-secondary
│  building things for india-scale.    │
│  runner. reader. tinkerer.           │
│                                      │
│                                      │
│  ─────────────────────────────────── │
│                                      │
│  now                                 │  ← Inter semibold, small section
│  • tech lead @ google, bengaluru     │
│  • building stride — an ai running   │
│    coach                             │
│  • training for a half marathon      │
│                                      │
│  ─────────────────────────────────── │
│                                      │
│  connect                             │
│  github · linkedin · strava · email  │  ← Links with accent color
│                                      │
└──────────────────────────────────────┘
```

- **No hero image** — just beautiful typography
- **"Now" section** (inspired by nownownow.com) — a few bullets about what you're currently up to. Easy to update via a data file.
- **"Connect" section** — social links with subtle hover animation

### 3.3 Page: Projects (`/projects`)

**Layout:**
```
┌──────────────────────────────────────┐
│  nav                                 │
│                                      │
│  projects                            │  ← Page heading
│                                      │
│  ┌────────────────────────────────┐  │
│  │  Stride                    ↗   │  │  ← Card with border
│  │  AI-powered running coach.     │  │
│  │  Next.js · Prisma · OpenAI     │  │  ← Tech tags in mono font
│  └────────────────────────────────┘  │
│                                      │
│  ┌────────────────────────────────┐  │
│  │  Project 2                 ↗   │  │
│  │  One-line description.         │  │
│  │  tech · stack                  │  │
│  └────────────────────────────────┘  │
│                                      │
│  ─── see all on github ↗ ────────── │  ← Centered link
│                                      │
└──────────────────────────────────────┘
```

- Each project is a clickable card (entire card is the link)
- Tech stack shown as monospace tags
- Arrow icon (↗) indicates external link
- "See all on GitHub" link at bottom
- Projects defined in `src/data/projects.ts`

### 3.4 Page: Shelf (`/shelf`)

**Layout:**
```
┌──────────────────────────────────────┐
│  nav                                 │
│                                      │
│  shelf                               │  ← Page heading
│  things i found interesting.         │  ← Subtitle in text-secondary
│                                      │
│  2025                                │  ← Year heading
│                                      │
│  ┌ article ─────────────────────┐    │  ← Type badge
│  │ Why We Sleep               ↗ │    │
│  │ Changed how I think about    │    │
│  │ recovery after long runs.    │    │
│  │ may 2025                     │    │  ← Date in text-tertiary
│  └──────────────────────────────┘    │
│                                      │
│  ┌ video ───────────────────────┐    │
│  │ The Art of Code            ↗ │    │
│  │ Dylan Beattie's brilliant    │    │
│  │ talk on code as art.         │    │
│  │ apr 2025                     │    │
│  └──────────────────────────────┘    │
│                                      │
└──────────────────────────────────────┘
```

- Entries stored as markdown files in `/content/shelf/`
- Each `.md` file has frontmatter: `title`, `url`, `type` (article/video/book/podcast), `date`
- Body of the markdown is the optional note
- Grouped by year, sorted newest-first
- Type badge styled in monospace, accent-dim background

### 3.5 Page: Running (`/running`)

**Layout:**
```
┌──────────────────────────────────────┐
│  nav                                 │
│                                      │
│  running                             │  ← Page heading
│  i run to think.                     │  ← Subtitle
│                                      │
│  ┌──────────┐  ┌──────────┐         │
│  │  1,200   │  │   142    │         │  ← Large numbers
│  │  km ran  │  │  runs    │         │  ← Labels in text-tertiary
│  └──────────┘  └──────────┘         │
│  ┌──────────┐  ┌──────────┐         │
│  │  5:42    │  │   21.1   │         │
│  │  avg pace│  │  longest │         │
│  └──────────┘  └──────────┘         │
│                                      │
│  follow me on strava ↗               │  ← Link
│                                      │
└──────────────────────────────────────┘
```

- 2×2 stats grid
- Stats defined in `src/data/profile.ts` (hardcoded for Phase 1)
- Large display numbers using Instrument Serif
- Labels underneath in small text
- Strava profile link at bottom
- **Phase 2 (future):** Replace hardcoded stats with Strava API data fetched at build time

---

## 4. Content Architecture

### 4.1 Data Files

All dynamic content is centralized in data files for easy updates:

**`src/data/profile.ts`:**
```typescript
export const profile = {
  name: "Soumya Deb",
  tagline: "engineer at google.\nbuilding things for india-scale.\nrunner. reader. tinkerer.",
  now: [
    "tech lead @ google, bengaluru",
    "building stride — an ai running coach",
    "training for a half marathon",
  ],
  social: {
    github: "https://github.com/soumyadeb1809",
    linkedin: "https://linkedin.com/in/soumyadeb1809",
    strava: "https://www.strava.com/athletes/168596836",
    email: "mailto:soumya@example.com", // UPDATE with real email
  },
  running: {
    totalKm: 1200,
    totalRuns: 142,
    avgPace: "5:42",
    longestRun: 21.1,
  },
};
```

**`src/data/projects.ts`:**
```typescript
export const projects = [
  {
    title: "Stride",
    description: "AI-powered personal running coach that builds adaptive training plans.",
    tech: ["Next.js", "Prisma", "OpenAI", "TypeScript"],
    url: "https://github.com/soumyadeb1809/stride",
  },
  // 2-3 more projects
];
```

### 4.2 Shelf Content (Markdown)

Shelf entries are stored as individual markdown files in `/content/shelf/`:

**File:** `content/shelf/why-we-sleep.md`
```markdown
---
title: "Why We Sleep — Matthew Walker"
url: "https://example.com/article"
type: "article"
date: "2025-05-20"
---
This changed how I think about recovery after long runs.
```

**Shelf utility (`src/lib/shelf.ts`):**
- Reads all `.md` files from `/content/shelf/`
- Parses frontmatter with `gray-matter`
- Returns sorted, grouped-by-year array
- Called at build time (static generation)

---

## 5. Technical Architecture

### 5.1 Next.js Configuration

```typescript
// next.config.ts
const nextConfig = {
  output: 'export',        // Static HTML export — no server needed
  images: {
    unoptimized: true,     // Required for static export
  },
};
```

This produces a pure static site in the `out/` directory — HTML, CSS, JS files that can be served from any CDN.

### 5.2 Theme System

**Implementation:**
1. CSS custom properties defined in `:root` (dark) and `[data-theme="light"]` (light)
2. Default: Check `prefers-color-scheme` media query
3. Override: `data-theme` attribute on `<html>` element
4. Persist: Save preference to `localStorage` key `theme`
5. On load: Check `localStorage` first, then `prefers-color-scheme`
6. Toggle: Button in nav switches `data-theme` and saves to `localStorage`
7. Smooth transition: `transition: background-color 300ms, color 300ms` on relevant elements

**Avoiding flash of wrong theme:**
- Inline `<script>` in `<head>` that reads `localStorage` and sets `data-theme` before paint

### 5.3 Folder Structure

```
soumyadeb/
├── AGENTS.md
├── implementation_plan.md
├── task_breakdown.md
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
├── pnpm-lock.yaml
├── content/
│   └── shelf/                   # Markdown files for shelf entries
│       ├── why-we-sleep.md
│       └── art-of-code.md
├── public/
│   ├── favicon.ico
│   └── og-image.png             # Open Graph image
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout (fonts, nav, meta)
│   │   ├── globals.css          # Design system CSS
│   │   ├── page.tsx             # Home page
│   │   ├── page.module.css      # Home page styles
│   │   ├── projects/
│   │   │   ├── page.tsx         # Projects page
│   │   │   └── page.module.css
│   │   ├── shelf/
│   │   │   ├── page.tsx         # Shelf page
│   │   │   └── page.module.css
│   │   └── running/
│   │       ├── page.tsx         # Running page
│   │       └── page.module.css
│   ├── components/
│   │   ├── Nav.tsx              # Navigation
│   │   ├── Nav.module.css
│   │   ├── ThemeToggle.tsx      # Sun/Moon toggle
│   │   ├── ThemeToggle.module.css
│   │   ├── ProjectCard.tsx      # Project card component
│   │   ├── ProjectCard.module.css
│   │   ├── ShelfEntry.tsx       # Shelf entry component
│   │   ├── ShelfEntry.module.css
│   │   ├── StatCard.tsx         # Running stat card
│   │   ├── StatCard.module.css
│   │   ├── Footer.tsx           # Minimal footer
│   │   └── Footer.module.css
│   ├── data/
│   │   ├── profile.ts           # Personal info, social links, running stats
│   │   └── projects.ts          # Projects list
│   └── lib/
│       └── shelf.ts             # Markdown parser for shelf entries
```

### 5.4 SEO

Each page should have:
- Unique `<title>` tag (e.g., "Soumya Deb — Projects")
- `<meta name="description">` with page-specific content
- Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`)
- Twitter card tags
- Canonical URL
- Proper heading hierarchy (`<h1>` on each page)

The root layout sets default meta; each page can override with `generateMetadata()`.

### 5.5 Deployment

1. Push to GitHub repository
2. Connect to Vercel (free tier)
3. Vercel auto-deploys on push to `main`
4. Configure custom domain `soumyadeb.in` in Vercel dashboard
5. Point GoDaddy DNS to Vercel:
   - A record: `76.76.21.21`
   - CNAME: `cname.vercel-dns.com`

---

## 6. Verification Plan

### Build Verification
```bash
pnpm build        # Static export succeeds
pnpm lint         # ESLint passes
```

### Visual Verification
- Run `pnpm dev` and check all 4 pages render correctly
- Test responsive layout at 375px (mobile), 768px (tablet), 1440px (desktop)
- Verify theme toggle works (dark ↔ light)
- Verify navigation between all pages
- Check hover animations on cards and links
- Lighthouse audit: target 95+ on Performance, 100 on Accessibility

### Cross-browser
- Chrome, Safari, Firefox (latest versions)
