# soumyadeb.in — Task Breakdown for AI-Assisted Development

> Each task below is designed to be a **self-contained prompt** for a smaller LLM (Sonnet, Gemini Flash).
> Include the task description + relevant sections from `implementation_plan.md` as context.

---

## Phase 1 — Foundation

### ✅ Task 1.1: Project Scaffolding [COMPLETED]

**Goal:** Initialize the Next.js project with all tooling configured for a static personal website.

**Instructions:**
1. Initialize Next.js 15 with App Router, TypeScript, ESLint, pnpm in `/Users/soumyadeb/Development/soumyadeb`
   - Run `npx -y create-next-app@latest --help` first to check available flags
   - Use `--ts`, `--eslint`, `--app`, `--src-dir`, `--import-alias="@/*"`, `--no-tailwind`, `--turbopack`
   - Initialize in current directory with `./`
2. Configure `next.config.ts`:
   - Set `output: 'export'` for static site generation
   - Set `images: { unoptimized: true }` (required for static export)
3. Install additional dependencies:
   - `gray-matter` (for parsing shelf markdown frontmatter)
4. Set up the folder structure as defined in Section 5.3 of `implementation_plan.md`:
   ```
   content/
     shelf/           # Markdown files for shelf entries
   src/
     app/             # Next.js App Router pages
     components/      # Shared UI components
     data/            # Profile and projects data
     lib/             # Utilities (shelf parser)
   ```
5. Create `.gitignore` with: `node_modules/`, `.next/`, `out/`, `.env*`, `*.tsbuildinfo`
6. Preserve all existing files (`AGENTS.md`, `implementation_plan.md`, `task_breakdown.md`)

**Do NOT:**
- Create any pages, components, or styling
- Install unnecessary dependencies (no Tailwind, no UI libraries)
- Delete or modify `AGENTS.md`, `implementation_plan.md`, `task_breakdown.md`

**Acceptance criteria:**
- [x] `pnpm dev` starts without errors
- [x] `pnpm build` produces static output in `out/` directory
- [x] All path aliases (`@/`) resolve correctly
- [x] Folder structure matches the plan
- [x] Existing markdown files are preserved

---

### ✅ Task 1.2: Design System (CSS) [COMPLETED]

**Goal:** Create the complete CSS design system with dual-theme support (light + dark).

**Context:** Refer to Section 2 (Design System) of `implementation_plan.md` for all color tokens, typography specs, spacing values, and animation definitions.

**Instructions:**
1. Create `src/app/globals.css` with:
   - CSS reset (minimal — box-sizing, margin/padding reset, smooth scrolling)
   - CSS custom properties in `:root` for dark theme (default)
   - CSS custom properties in `[data-theme="light"]` for light theme
   - All tokens from Section 2.1: `--bg-primary`, `--bg-surface`, `--bg-surface-hover`, `--border`, `--text-primary`, `--text-secondary`, `--text-tertiary`, `--accent`, `--accent-dim`
   - Typography styles: body uses Inter, display uses Instrument Serif, code uses JetBrains Mono
   - Base element styles: `body`, `a`, `h1`-`h3`, `p`, `code`, `hr`
   - Utility classes: `.container` (max-width 680px, centered), `.page-enter` (fade-in animation)
   - Animation keyframes: `fadeInUp` (opacity 0→1, translateY 8px→0, 400ms ease-out)
   - `@media (prefers-reduced-motion: reduce)` — disable animations
   - Responsive breakpoints: 640px (tablet), 1024px (desktop)
   - Smooth theme transition: `transition: background-color 300ms ease, color 300ms ease` on `body`
2. Set up Google Fonts in `src/app/layout.tsx`:
   - Import Inter, Instrument Serif, and JetBrains Mono via `next/font/google`
   - Apply font CSS variables to `<html>` element
   - Set `<html lang="en">` and default `data-theme` (handled by theme script)
3. Add inline theme detection script in the `<head>` (inside layout.tsx) to prevent flash of wrong theme:
   ```javascript
   // Check localStorage first, then prefers-color-scheme
   // Set data-theme on <html> before first paint
   ```

**Do NOT:**
- Create any page content or components (beyond the bare layout.tsx shell)
- Add navigation or any visible UI elements
- Install Tailwind or any CSS framework

**Acceptance criteria:**
- [x] `pnpm dev` shows a page with correct background color (dark by default)
- [x] Adding `data-theme="light"` to `<html>` switches to light palette
- [x] Fonts load without layout shift (next/font handles this)
- [x] `.container` class centers content at max-width 680px
- [x] `.page-enter` animation plays a subtle fade-in
- [x] `pnpm build` succeeds

---

### ✅ Task 1.3: Navigation Component [COMPLETED]

**Goal:** Create the responsive navigation bar with theme toggle.

**Context:** Refer to Section 3.1 (Navigation) of `implementation_plan.md`.

**Instructions:**
1. Create `src/components/ThemeToggle.tsx` and `src/components/ThemeToggle.module.css`:
   - Client component (`"use client"`)
   - Sun icon (☀) for dark mode (click switches to light)
   - Moon icon (🌙) for light mode (click switches to dark)
   - On click: toggle `data-theme` on `document.documentElement`, save to `localStorage`
   - On mount: read from `localStorage` or `prefers-color-scheme` to set initial state
   - Smooth icon transition (rotation or fade)
   - Button styling: no border, no background, cursor pointer, accent color on hover
2. Create `src/components/Nav.tsx` and `src/components/Nav.module.css`:
   - **Desktop layout:**
     - Left: `soumya deb` text link to `/` (Instrument Serif font, ~1.1rem)
     - Right: `projects` · `shelf` · `running` text links + ThemeToggle
     - Links styled with text-secondary color, accent on hover
     - Active page link gets accent color (use `usePathname()` from `next/navigation`)
     - Underline slides in from left on hover (CSS `::after` pseudo-element with `scaleX` transform)
   - **Mobile layout (below 640px):**
     - Left: `sd` abbreviated text link
     - Right: Hamburger button (three lines) + ThemeToggle
     - Hamburger opens a slide-in menu from the right (CSS + state, no library)
     - Menu shows: projects, shelf, running links stacked vertically
     - Click outside or on a link closes the menu
     - Backdrop overlay when menu is open
   - Navigation bar: sticky top, `padding: 1rem 1.5rem` (mobile) / `1rem 2rem` (desktop)
   - Semi-transparent background with subtle backdrop-blur effect
3. Create `src/components/Footer.tsx` and `src/components/Footer.module.css`:
   - Minimal footer: `© 2025 soumya deb` in text-tertiary
   - Centered, `padding: 2rem 0`, `margin-top: auto`
4. Update `src/app/layout.tsx`:
   - Import and render `<Nav />` at the top
   - Import and render `<Footer />` at the bottom
   - Wrap page content in `<main>` with `.container` class
   - Structure: `<Nav /> <main>{children}</main> <Footer />`

**Do NOT:**
- Create any page content (pages will just show the nav and footer with empty content area)
- Use any UI component library
- Add JavaScript-heavy animations (CSS only for nav)

**Acceptance criteria:**
- [x] Navigation renders with "soumya deb" on left, page links on right
- [x] Clicking links navigates between pages (even if pages are empty)
- [x] Active page link is visually distinct (accent color)
- [x] Theme toggle switches between dark and light mode
- [x] Theme preference persists across page reload (localStorage)
- [x] Mobile: hamburger menu opens/closes correctly
- [x] Mobile: menu closes when a link is clicked
- [x] Footer renders at bottom of page
- [x] Navigation has subtle backdrop-blur effect
- [x] `pnpm build` succeeds

---

## Phase 2 — Pages

### ✅ Task 2.1: Home Page [COMPLETED]

**Goal:** Build the landing page with hero, "now" section, and connect section.

**Context:** Refer to Section 3.2 (Home Page) and Section 4.1 (Data Files) of `implementation_plan.md`.

**Instructions:**
1. Create `src/data/profile.ts`:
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
       email: "mailto:hello@soumyadeb.in",
     },
     running: {
       totalKm: 1200,
       totalRuns: 142,
       avgPace: "5:42",
       longestRun: 21.1,
     },
   };
   ```
2. Create `src/app/page.tsx` and `src/app/page.module.css`:
   - **Hero section:**
     - Name: `Soumya Deb` in Instrument Serif, display size (`clamp(2.5rem, 5vw, 3.5rem)`)
     - Tagline: multi-line text in text-secondary, Inter, `1.125rem`
     - No hero image, no background effects — just type
     - Generous padding top (`6rem` desktop, `4rem` mobile)
   - **"Now" section:**
     - Heading: `now` in Inter semibold, `0.875rem`, text-tertiary, uppercase, letter-spacing 0.05em
     - Bulleted list (custom bullet using accent color or em-dash)
     - Separated from hero by `<hr>` (styled as subtle line using `--border` color)
   - **"Connect" section:**
     - Heading: `connect` (same style as "now" heading)
     - Social links on one line: `github · linkedin · strava · email`
     - Links in accent color with hover underline
     - Arrow icon (↗) after each link (or just the text)
     - Separated from "now" by `<hr>`
   - Apply `.page-enter` class for fade-in animation on mount
3. Add SEO metadata using `generateMetadata()`:
   - Title: `Soumya Deb — Engineer, Runner, Builder`
   - Description: `Personal website of Soumya Deb. Tech Lead at Google, building things for India-scale.`
   - Open Graph tags

**Do NOT:**
- Add blog content or shelf entries
- Fetch any external data
- Use any heavy JS interactions

**Acceptance criteria:**
- [x] Home page displays name in large serif font
- [x] Tagline renders as multi-line text below the name
- [x] "Now" section shows 3 bullet points
- [x] "Connect" section shows 4 social links that open in new tabs
- [x] Page has subtle fade-in animation on load
- [x] Responsive: looks good on mobile (375px) and desktop (1440px)
- [x] SEO: page has proper `<title>` and meta description
- [x] `pnpm build` succeeds

---

### ✅ Task 2.2: Projects Page [COMPLETED]

**Goal:** Build the projects showcase page with card components.

**Context:** Refer to Section 3.3 (Projects Page) and Section 4.1 (Data Files) of `implementation_plan.md`.

**Instructions:**
1. Create `src/data/projects.ts`:
   ```typescript
   export interface Project {
     title: string;
     description: string;
     tech: string[];
     url: string;
   }

   export const projects: Project[] = [
     {
       title: "Stride",
       description: "AI-powered personal running coach that builds adaptive training plans.",
       tech: ["Next.js", "Prisma", "OpenAI", "TypeScript"],
       url: "https://github.com/soumyadeb1809/stride",
     },
     {
       title: "SigNoz",
       description: "Open-source observability platform — an alternative to DataDog.",
       tech: ["Go", "React", "ClickHouse", "OpenTelemetry"],
       url: "https://github.com/SigNoz/signoz",
     },
     {
       title: "soumyadeb.in",
       description: "This website. Minimal, fast, statically generated.",
       tech: ["Next.js", "TypeScript", "Vercel"],
       url: "https://github.com/soumyadeb1809/soumyadeb.in",
     },
   ];
   ```
   *(Note: Soumya should update these with real projects later)*
2. Create `src/components/ProjectCard.tsx` and `src/components/ProjectCard.module.css`:
   - Entire card is a clickable `<a>` tag (opens in new tab)
   - Title: Inter semibold, text-primary
   - Description: Inter regular, text-secondary, `0.9375rem`
   - Tech tags: row of inline tags, JetBrains Mono, `0.8rem`, accent-dim background, accent text
   - Arrow icon (↗) in top-right corner, text-tertiary, moves slightly on card hover
   - Card: border `1px solid var(--border)`, `border-radius: 8px`, padding `1.25rem`
   - Hover: border color lightens, subtle `translateY(-2px)`, `transition: all 200ms ease`
3. Create `src/app/projects/page.tsx` and `src/app/projects/page.module.css`:
   - Page heading: `projects` in Inter semibold, `1.5rem`
   - List of ProjectCard components with `1rem` gap between cards
   - "See all on GitHub ↗" link at bottom, centered, accent color
   - Apply `.page-enter` animation
4. Add SEO metadata:
   - Title: `Projects — Soumya Deb`
   - Description: `Things I've built — open source projects and side experiments.`

**Do NOT:**
- Add any filtering or search functionality
- Fetch projects from GitHub API

**Acceptance criteria:**
- [x] Projects page shows list of project cards
- [x] Each card displays title, description, and tech tags
- [x] Cards have hover effect (border color change + slight lift)
- [x] Clicking a card opens the project URL in a new tab
- [x] "See all on GitHub" link works
- [x] Tech tags use monospace font with accent-dim background
- [x] Responsive layout works on mobile
- [x] `pnpm build` succeeds

---

### ✅ Task 2.3: Shelf Page [COMPLETED]

**Goal:** Build the curated recommendations page with markdown content support.

**Context:** Refer to Section 3.4 (Shelf Page), Section 4.2 (Shelf Content), and Section 5.3 (Folder Structure) of `implementation_plan.md`.

**Instructions:**
1. Create `src/lib/shelf.ts`:
   - Function `getShelfEntries()` that:
     a. Reads all `.md` files from `content/shelf/` directory
     b. Parses frontmatter using `gray-matter`
     c. Returns array of entries sorted by date (newest first)
     d. Groups entries by year
   - Type definition:
     ```typescript
     export interface ShelfEntry {
       title: string;
       url: string;
       type: "article" | "video" | "book" | "podcast";
       date: string;
       note?: string;  // body content from markdown
       slug: string;   // filename without extension
     }
     ```
2. Create sample shelf content files in `content/shelf/`:
   - `content/shelf/why-we-sleep.md`:
     ```markdown
     ---
     title: "Why We Sleep — Matthew Walker"
     url: "https://www.gatesnotes.com/Why-We-Sleep"
     type: "book"
     date: "2025-05-20"
     ---
     This changed how I think about recovery after long runs. Sleep is the single most effective thing we can do for our brain and body.
     ```
   - `content/shelf/art-of-code.md`:
     ```markdown
     ---
     title: "The Art of Code — Dylan Beattie"
     url: "https://www.youtube.com/watch?v=6avJHaC3C2U"
     type: "video"
     date: "2025-04-15"
     ---
     One of the most brilliant tech talks I've ever watched. Code as art, and art as code.
     ```
   - `content/shelf/scaling-memcache-facebook.md`:
     ```markdown
     ---
     title: "Scaling Memcache at Facebook"
     url: "https://research.facebook.com/publications/scaling-memcache-at-facebook/"
     type: "article"
     date: "2025-03-10"
     ---
     A masterclass in distributed systems design. The consistency tradeoffs here are fascinating.
     ```
3. Create `src/components/ShelfEntry.tsx` and `src/components/ShelfEntry.module.css`:
   - Entry is a clickable card (entire area links to external URL)
   - Top-left: Type badge (`article`, `video`, `book`, `podcast`) in JetBrains Mono, `0.75rem`, uppercase, accent-dim background
   - Title: Inter semibold, text-primary, with ↗ arrow
   - Note (if present): Inter regular, text-secondary, `0.9375rem`, max 2-3 lines
   - Date: bottom-right, Inter, `0.8rem`, text-tertiary, formatted as "may 2025" (lowercase month)
   - Card styling: same as ProjectCard (border, padding, hover effect)
4. Create `src/app/shelf/page.tsx` and `src/app/shelf/page.module.css`:
   - Page heading: `shelf` in Inter semibold
   - Subtitle: `things i found interesting.` in text-secondary
   - Entries grouped under year subheadings (`2025`, `2024`, etc.)
   - Year heading: Inter semibold, `1.125rem`, `margin-top: 2.5rem`
   - Apply `.page-enter` animation
5. Add SEO metadata:
   - Title: `Shelf — Soumya Deb`
   - Description: `Articles, videos, books, and podcasts that I found interesting.`

**Do NOT:**
- Add any CMS or admin interface
- Implement search or filtering
- Use MDX or render markdown body as HTML (the note is just plain text)

**Acceptance criteria:**
- [x] Shelf page reads and displays entries from `content/shelf/*.md` files
- [x] Entries are sorted by date (newest first)
- [x] Entries are grouped by year with year headings
- [x] Each entry shows type badge, title, note, and date
- [x] Type badges use monospace font with accent-dim background
- [x] Clicking an entry opens the external URL in a new tab
- [x] Adding a new `.md` file to `content/shelf/` shows up after rebuild
- [x] `pnpm build` succeeds

---

### ✅ Task 2.4: Running Page [COMPLETED]

**Goal:** Build the running stats page with stat cards.

**Context:** Refer to Section 3.5 (Running Page) and Section 4.1 (Data Files — running stats) of `implementation_plan.md`.

**Instructions:**
1. Create `src/components/StatCard.tsx` and `src/components/StatCard.module.css`:
   - Large value: Instrument Serif, `2.5rem`, text-primary
   - Label beneath: Inter, `0.875rem`, text-tertiary, lowercase
   - Card: `padding: 1.5rem`, border `1px solid var(--border)`, `border-radius: 8px`
   - Subtle background: `var(--bg-surface)`
   - No hover effect (these are display-only, not clickable)
2. Create `src/app/running/page.tsx` and `src/app/running/page.module.css`:
   - Page heading: `running` in Inter semibold
   - Subtitle: `i run to think.` in text-secondary
   - 2×2 grid of StatCard components:
     - `1,200` / `km run` (format number with comma separator)
     - `142` / `runs`
     - `5:42` / `avg pace`
     - `21.1` / `longest km`
   - Grid: `grid-template-columns: 1fr 1fr` with `1rem` gap
   - Below grid: `follow me on strava ↗` link in accent color
   - Import stats from `src/data/profile.ts`
   - Apply `.page-enter` animation
3. Add SEO metadata:
   - Title: `Running — Soumya Deb`
   - Description: `My running journey — stats, goals, and the joy of putting one foot in front of the other.`

**Do NOT:**
- Integrate with Strava API (Phase 2 future work)
- Add charts or graphs
- Add activity history

**Acceptance criteria:**
- [x] Running page shows 4 stat cards in a 2×2 grid
- [x] Stat values use large serif font
- [x] Labels are in muted color below the values
- [x] Numbers are formatted correctly (1,200 with comma)
- [x] Strava link opens profile in new tab
- [x] Grid stacks to 2×2 on mobile (not 1 column)
- [x] `pnpm build` succeeds

---

## Phase 3 — Polish

### ✅ Task 3.1: SEO, Favicon & Open Graph [COMPLETED]

**Goal:** Add proper SEO metadata, favicon, and social sharing image.

**Instructions:**
1. Create or source a favicon:
   - Simple: use a text-based favicon with initials "SD" (use an online favicon generator or create a simple SVG)
   - Place `favicon.ico` and `favicon.svg` in `public/`
   - Add `apple-touch-icon.png` (180×180) in `public/`
2. Create Open Graph image:
   - Use the `generate_image` tool to create a 1200×630 OG image
   - Design: dark background (#0A0A0B), name "Soumya Deb" in large serif font, tagline below, minimal
   - Place in `public/og-image.png`
3. Update `src/app/layout.tsx` metadata:
   - Add `icons` configuration for favicon
   - Add default `openGraph` configuration:
     - `siteName: "Soumya Deb"`
     - `type: "website"`
     - `url: "https://soumyadeb.in"`
     - `images: [{ url: "/og-image.png", width: 1200, height: 630 }]`
   - Add `twitter` card configuration (summary_large_image)
   - Add `robots: "index, follow"`
4. Add `robots.txt` to `public/`:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://soumyadeb.in/sitemap.xml
   ```
5. Create sitemap: Add `src/app/sitemap.ts` that generates a sitemap with all 4 pages

**Do NOT:**
- Add analytics or tracking scripts
- Modify page content or styling

**Acceptance criteria:**
- [x] Favicon appears in browser tab
- [x] Sharing a page URL on Twitter/LinkedIn shows correct OG image, title, description
- [x] Each page has unique `<title>` and `<meta description>`
- [x] `robots.txt` is accessible at `/robots.txt`
- [x] Sitemap is generated at `/sitemap.xml` with all pages
- [x] `pnpm build` succeeds

---

### ✅ Task 3.2: Final Polish & Performance [COMPLETED]

**Goal:** Final visual polish, animation refinement, and performance optimization.

**Instructions:**
1. Review all pages for visual consistency:
   - Verify spacing between sections is uniform
   - Verify typography hierarchy (only one `<h1>` per page)
   - Verify all links have proper hover states
   - Verify `<hr>` elements are styled consistently
   - Verify cards have consistent border and padding
2. Add page transition animation:
   - Each page's main content wrapper should have the `.page-enter` class
   - Ensure animation only plays on initial page load (not back/forward navigation if possible)
3. Verify responsive design:
   - Test at 375px width: text doesn't overflow, cards don't break, nav works
   - Test at 768px: layout adjusts gracefully
   - Test at 1440px: content doesn't stretch beyond 680px
4. Performance checks:
   - Ensure no unused CSS or JS is shipped
   - Verify fonts are loaded with `display: swap` (next/font does this)
   - Check that images (if any) are optimized
   - Verify total bundle size is minimal (target: < 100KB first load JS)
5. Accessibility:
   - All images have `alt` text
   - Color contrast ratios meet WCAG AA (especially text-secondary on bg-primary)
   - Focus indicators are visible on all interactive elements
   - Skip-to-content link (optional but nice)
   - Theme toggle has `aria-label`

**Do NOT:**
- Add new features or content
- Change the design system fundamentally
- Add third-party scripts

**Acceptance criteria:**
- [x] All 4 pages pass visual consistency check
- [x] Lighthouse Performance score ≥ 95
- [x] Lighthouse Accessibility score ≥ 95
- [x] No console errors or warnings
- [x] Theme toggle transitions smoothly without flash
- [x] Mobile navigation works flawlessly
- [x] `pnpm build` succeeds with no warnings
- [x] Total static output size is small (< 500KB)

---

## Task Dependency Graph

```mermaid
flowchart TD
    T1.1["1.1 Scaffolding"] --> T1.2["1.2 Design System CSS"]
    T1.2 --> T1.3["1.3 Navigation"]
    T1.3 --> T2.1["2.1 Home Page"]
    T1.3 --> T2.2["2.2 Projects Page"]
    T1.3 --> T2.3["2.3 Shelf Page"]
    T1.3 --> T2.4["2.4 Running Page"]
    T2.1 --> T3.1["3.1 SEO & OG"]
    T2.2 --> T3.1
    T2.3 --> T3.1
    T2.4 --> T3.1
    T3.1 --> T3.2["3.2 Final Polish"]
```

**Key:** All Phase 2 tasks (2.1–2.4) can be done in **parallel** after Task 1.3 is complete. Phase 3 tasks must be done **sequentially** after all pages are built.

---

## How to Use This With Smaller Models

When prompting Sonnet or Gemini Flash with a task:

1. **Include the task description** from above (copy-paste the relevant task section)
2. **Include relevant implementation_plan.md sections** referenced in the task's "Context" field
3. **Include the current file tree** so the model knows what exists
4. **Include any files it needs to import from** (e.g., for Task 2.2, include `src/data/projects.ts` type from Task 2.2 itself, and `src/components/ProjectCard.tsx` built in the same task)
5. **Start with**: "You are implementing Task X.Y of the soumyadeb.in project. Here is the task spec and relevant context..."

> [!TIP]
> For best results, complete tasks in dependency order (see graph above). Tasks 2.1–2.4 can be done in parallel once 1.3 is complete.
