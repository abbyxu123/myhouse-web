# Starlight Gravity Official Site Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a production-ready local preview of the Starlight Gravity official company website with a flowing homepage, shareable project pages, safe content approval rules, responsive layouts, and a clear path to Vercel deployment.

**Architecture:** Use Next.js App Router with TypeScript and static-first content. Store verified content in typed local modules, render all essential information as HTML, and use CSS plus lightweight client components only where navigation, video fallback, or motion requires browser state. Keep media derivatives in `public/media/`, while source assets remain outside the repository.

**Tech Stack:** Next.js, React, TypeScript, CSS, Vitest, Testing Library, Playwright, Vercel.

---

### Task 1: Bootstrap the application and test harness

**Files:**
- Create: `package.json`
- Create: `pnpm-lock.yaml`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `eslint.config.mjs`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Test: `tests/smoke/home.test.tsx`

**Step 1: Initialize dependencies**

Run:

```bash
pnpm add next@latest react@latest react-dom@latest
pnpm add -D typescript @types/node @types/react @types/react-dom eslint eslint-config-next vitest jsdom @testing-library/react @testing-library/jest-dom @playwright/test
```

Expected: `package.json` and `pnpm-lock.yaml` are created without peer dependency errors.

**Step 2: Write the failing home smoke test**

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

it("renders the company name and primary project link", () => {
  render(<HomePage />);
  expect(screen.getByText("星光引力")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "查看项目" })).toHaveAttribute("href", "/projects");
});
```

**Step 3: Run the test and verify failure**

Run: `pnpm vitest run tests/smoke/home.test.tsx`

Expected: FAIL because the app and Vitest aliases are not configured.

**Step 4: Add minimal Next.js and Vitest configuration**

Create a root layout with `lang="zh-CN"`, import `app/globals.css`, and implement a minimal home page containing `星光引力` and a `/projects` link. Configure `@/*` to resolve to the repository root and load `@testing-library/jest-dom` from `vitest.setup.ts`.

**Step 5: Run checks**

Run:

```bash
pnpm vitest run tests/smoke/home.test.tsx
pnpm next build
```

Expected: PASS and a successful production build.

**Step 6: Commit**

```bash
git add package.json pnpm-lock.yaml next.config.ts tsconfig.json next-env.d.ts eslint.config.mjs vitest.config.ts vitest.setup.ts app tests/smoke/home.test.tsx
git commit -m "feat: scaffold official website"
```

### Task 2: Add typed, approval-gated content

**Files:**
- Create: `content/types.ts`
- Create: `content/site.ts`
- Create: `content/projects.ts`
- Create: `content/founder.ts`
- Create: `content/contact.ts`
- Create: `lib/public-content.ts`
- Test: `tests/content/public-content.test.ts`

**Step 1: Write failing approval tests**

```ts
import { getPublicEntries } from "@/lib/public-content";

it("returns only verified and public entries", () => {
  const entries = [
    { id: "safe", verified: true, approvedForPublic: true },
    { id: "draft", verified: false, approvedForPublic: true },
    { id: "private", verified: true, approvedForPublic: false },
  ];

  expect(getPublicEntries(entries).map((entry) => entry.id)).toEqual(["safe"]);
});
```

**Step 2: Run the test and verify failure**

Run: `pnpm vitest run tests/content/public-content.test.ts`

Expected: FAIL because `getPublicEntries` does not exist.

**Step 3: Implement the minimal approval model**

```ts
export type PublicationState = {
  id: string;
  verified: boolean;
  approvedForPublic: boolean;
  sourceVersion: number;
  lastReviewedAt: string | null;
};

export function getPublicEntries<T extends PublicationState>(entries: readonly T[]): T[] {
  return entries.filter((entry) => entry.verified && entry.approvedForPublic);
}
```

Create typed records for the three known projects. Use neutral, factual copy only. Do not include unconfirmed awards, clients, dates, outcomes, the formal English company name, or a public founder name. Mark confirmed display content explicitly; keep unresolved fields absent rather than guessed.

**Step 4: Run tests**

Run: `pnpm vitest run tests/content/public-content.test.ts`

Expected: PASS.

**Step 5: Commit**

```bash
git add content lib/public-content.ts tests/content/public-content.test.ts
git commit -m "feat: add approval-gated site content"
```

### Task 3: Prepare a minimal public media set

**Files:**
- Create: `public/media/brand/hero-loop.mp4`
- Create: `public/media/brand/hero-poster.png`
- Create: `public/media/brand/star.svg`
- Create: `public/media/projects/nunu/robot-cat.webp`
- Create: `public/media/projects/nunu/agent-ring.webp`
- Create: `public/media/projects/living-canvas/finished-frame.webp`
- Create: `public/media/projects/living-canvas/system-stack.webp`
- Create: `public/media/projects/noonnoon-hotel/hotel-building.webp`
- Create: `public/media/projects/noonnoon-hotel/hotel-key.webp`
- Create: `public/media/environment/data-ribbon.webp`
- Create: `content/media.ts`
- Create: `docs/ASSET_PROVENANCE.md`
- Test: `tests/content/media.test.ts`

**Step 1: Write the failing media registry test**

```ts
import { media } from "@/content/media";

it("uses repository-relative public media paths", () => {
  for (const item of Object.values(media)) {
    expect(item.src).toMatch(/^\/media\//);
    expect(item.source).toBeTruthy();
  }
});
```

**Step 2: Run the test and verify failure**

Run: `pnpm vitest run tests/content/media.test.ts`

Expected: FAIL because the media registry does not exist.

**Step 3: Copy only the selected derivatives**

Use the user-supplied loop video and selected WebP/SVG files. Keep the full 76 MB source package outside the repository. Record each derivative as user-supplied AI-generated artwork, the known generation tool when available, the local source filename, the derivative filename, and a public-approval field.

For local preview, retain the source video if transcoding tools are unavailable. Before production deployment, replace it with a muted, fast-start, lower-bitrate derivative. Extract a no-text poster from the video.

**Step 4: Implement the registry and pass the test**

Run: `pnpm vitest run tests/content/media.test.ts`

Expected: PASS.

**Step 5: Verify media footprint**

Run: `du -sh public/media && find public/media -type f -maxdepth 4 -print`

Expected: only the selected assets are present; the complete source package is absent.

**Step 6: Commit**

```bash
git add public/media content/media.ts docs/ASSET_PROVENANCE.md tests/content/media.test.ts
git commit -m "feat: add curated website media"
```

### Task 4: Build the accessible site shell

**Files:**
- Create: `components/site-header.tsx`
- Create: `components/mobile-menu.tsx`
- Create: `components/site-footer.tsx`
- Create: `components/brand-mark.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Test: `tests/components/site-header.test.tsx`

**Step 1: Write failing navigation tests**

```tsx
import { render, screen } from "@testing-library/react";
import { SiteHeader } from "@/components/site-header";

it("exposes all primary destinations as links", () => {
  render(<SiteHeader />);
  for (const name of ["首页", "能力", "项目", "关于", "联系合作"]) {
    expect(screen.getByRole("link", { name })).toBeInTheDocument();
  }
});
```

**Step 2: Run and verify failure**

Run: `pnpm vitest run tests/components/site-header.test.tsx`

Expected: FAIL because the component does not exist.

**Step 3: Implement semantic navigation**

Use real links, a skip link, a visible focus style, and a mobile menu button with `aria-expanded` and `aria-controls`. Keep the logo and text separate so the brand name remains readable without images.

**Step 4: Run tests**

Run: `pnpm vitest run tests/components/site-header.test.tsx`

Expected: PASS.

**Step 5: Commit**

```bash
git add components app/layout.tsx app/globals.css tests/components/site-header.test.tsx
git commit -m "feat: add accessible site shell"
```

### Task 5: Build the dynamic homepage

**Files:**
- Create: `components/hero-media.tsx`
- Create: `components/section-heading.tsx`
- Create: `components/capability-grid.tsx`
- Create: `components/project-card.tsx`
- Create: `components/project-grid.tsx`
- Create: `components/founder-teaser.tsx`
- Create: `components/contact-cta.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Test: `tests/components/hero-media.test.tsx`
- Test: `tests/smoke/home.test.tsx`

**Step 1: Write failing hero fallback tests**

Test that the component renders a poster, renders a muted looping inline video when motion is allowed, and can render poster-only mode when reduced motion or Save-Data is active.

**Step 2: Run and verify failure**

Run: `pnpm vitest run tests/components/hero-media.test.tsx`

Expected: FAIL because `HeroMedia` does not exist.

**Step 3: Implement the hero and homepage sections**

Render the hero video as decorative media with `autoPlay`, `muted`, `loop`, `playsInline`, and a poster. Overlay a left-to-right readability gradient. Keep the title, value proposition, body copy, “查看项目”, and “联系合作” as HTML. Below the hero, render capabilities, the three project cards, a working-method section, a founder teaser without unverified claims, and the contact call to action.

**Step 4: Add responsive and reduced-motion CSS**

Use CSS custom properties for the brand palette. Avoid continuous JavaScript animation. Disable transform animations under `prefers-reduced-motion`; keep section content fully visible.

**Step 5: Run tests and build**

Run:

```bash
pnpm vitest run tests/components/hero-media.test.tsx tests/smoke/home.test.tsx
pnpm next build
```

Expected: PASS and successful build.

**Step 6: Commit**

```bash
git add components app/page.tsx app/globals.css tests/components/hero-media.test.tsx tests/smoke/home.test.tsx
git commit -m "feat: build branded homepage"
```

### Task 6: Build project overview and static detail routes

**Files:**
- Create: `app/projects/page.tsx`
- Create: `app/projects/[slug]/page.tsx`
- Create: `components/project-hero.tsx`
- Create: `components/project-story.tsx`
- Create: `components/media-gallery.tsx`
- Create: `app/not-found.tsx`
- Test: `tests/routes/projects.test.tsx`
- Test: `tests/content/projects.test.ts`

**Step 1: Write failing route-data tests**

Test that all three slugs are unique, `getProjectBySlug` returns the correct project, and unknown slugs return `undefined`.

**Step 2: Run and verify failure**

Run: `pnpm vitest run tests/content/projects.test.ts`

Expected: FAIL because the query functions are absent.

**Step 3: Implement static route helpers**

Add `getProjectBySlug`, `getPublishedProjects`, and `generateStaticParams`. Each detail page must render project definition, problem, solution, implementation status, role/contribution placeholders only when approved, gallery media, and links back to `/projects` and onward to `/contact`.

**Step 4: Implement project pages**

Use the same structural components for all projects while allowing asset and accent-color differences. Never derive facts from the visual artwork.

**Step 5: Run tests and build**

Run:

```bash
pnpm vitest run tests/routes/projects.test.tsx tests/content/projects.test.ts
pnpm next build
```

Expected: PASS; build output contains all three project routes.

**Step 6: Commit**

```bash
git add app/projects app/not-found.tsx components/project-hero.tsx components/project-story.tsx components/media-gallery.tsx content/projects.ts tests/routes/projects.test.tsx tests/content/projects.test.ts
git commit -m "feat: add project pages"
```

### Task 7: Build capabilities, about, and contact pages

**Files:**
- Create: `app/capabilities/page.tsx`
- Create: `app/about/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `components/contact-methods.tsx`
- Test: `tests/routes/company-pages.test.tsx`

**Step 1: Write failing page tests**

Test that capabilities describe product definition, software/AI experience, intelligent hardware, original IP, and commercialization without claiming unverified outcomes. Test that the contact page does not render a telephone link. Test that the about page does not render unresolved public-name variants.

**Step 2: Run and verify failure**

Run: `pnpm vitest run tests/routes/company-pages.test.tsx`

Expected: FAIL because the pages do not exist.

**Step 3: Implement the pages**

Render verified content only. If the public founder identity or contact method is not yet approved, show a restrained “资料确认中” or “合作方式即将更新” state instead of a fabricated value.

**Step 4: Run tests**

Run: `pnpm vitest run tests/routes/company-pages.test.tsx`

Expected: PASS.

**Step 5: Commit**

```bash
git add app/capabilities app/about app/contact components/contact-methods.tsx tests/routes/company-pages.test.tsx
git commit -m "feat: add company information pages"
```

### Task 8: Add metadata, sitemap, robots, and error states

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/projects/[slug]/page.tsx`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`
- Create: `app/error.tsx`
- Test: `tests/metadata/routes.test.ts`

**Step 1: Write failing metadata tests**

Test that the canonical routes include the homepage, company pages, project index, and all published projects. Test that private or draft entries never enter the sitemap.

**Step 2: Run and verify failure**

Run: `pnpm vitest run tests/metadata/routes.test.ts`

Expected: FAIL because route metadata helpers do not exist.

**Step 3: Implement metadata**

Use `techtechtown.top` as the production metadata base only through a single configuration value. Add unique page titles and descriptions. Do not create unsupported social claims or organization schema fields.

**Step 4: Run tests and build**

Run:

```bash
pnpm vitest run tests/metadata/routes.test.ts
pnpm next build
```

Expected: PASS and successful build.

**Step 5: Commit**

```bash
git add app content tests/metadata/routes.test.ts
git commit -m "feat: add site metadata and fallbacks"
```

### Task 9: Add end-to-end responsive and navigation checks

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/core-path.spec.ts`
- Create: `tests/e2e/responsive.spec.ts`
- Create: `tests/e2e/reduced-motion.spec.ts`
- Modify: `package.json`

**Step 1: Write failing end-to-end tests**

Cover this path:

1. Open `/`.
2. Follow “查看项目”.
3. Open each project detail URL.
4. Return to the project list.
5. Open `/about` and `/contact`.
6. Repeat the core path in a mobile viewport.
7. Emulate reduced motion and confirm content remains visible.

**Step 2: Install the browser runtime**

Run: `pnpm exec playwright install chromium`

Expected: Chromium installation succeeds.

**Step 3: Run and verify failures**

Run: `pnpm exec playwright test`

Expected: initial failures identify missing selectors or responsive defects.

**Step 4: Fix the minimal issues**

Adjust semantic labels, focus order, menu state, overflow, and reduced-motion CSS. Do not add test-only IDs when a semantic role is sufficient.

**Step 5: Run the complete verification**

Run:

```bash
pnpm vitest run
pnpm exec playwright test
pnpm next build
```

Expected: all tests pass and production build succeeds.

**Step 6: Commit**

```bash
git add playwright.config.ts tests/e2e package.json pnpm-lock.yaml app components
git commit -m "test: verify official site core experience"
```

### Task 10: Prepare local preview handoff

**Files:**
- Modify: `README.md`
- Create: `docs/LOCAL_PREVIEW_CHECKLIST.md`

**Step 1: Document local commands**

Add:

```bash
pnpm install
pnpm dev
```

Document the local URL, production build command, test commands, content approval rules, media replacement locations, and the fact that deployment has not yet occurred.

**Step 2: Start the local server**

Run: `pnpm dev`

Expected: local server starts and responds on the printed localhost URL.

**Step 3: Check the user path manually**

Verify homepage, projects, each project detail, about, contact, mobile navigation, keyboard navigation, and reduced motion. Record only real remaining issues.

**Step 4: Run final repository checks**

Run:

```bash
git status --short
pnpm vitest run
pnpm exec playwright test
pnpm next build
```

Expected: only intentional changes; all automated checks pass.

**Step 5: Commit**

```bash
git add README.md docs/LOCAL_PREVIEW_CHECKLIST.md
git commit -m "docs: add local preview handoff"
```

### Task 11: Deploy only after user review

**Files:**
- Possible create: `vercel.json` only if actual routing requires it
- Modify: `README.md`

**Step 1: Obtain explicit production approval**

Confirm the user has reviewed the local site and approved public display of the selected assets and facts.

**Step 2: Push the reviewed branch**

Push only after local verification and user approval.

**Step 3: Create the Vercel project and preview deployment**

Use the GitHub repository integration. Do not place tokens in the repository.

**Step 4: Verify preview deployment**

Check every core route, media request, HTTPS, mobile layout, and content approval state.

**Step 5: Add domains**

Add `techtechtown.top` and `www.techtechtown.top` in Vercel. Copy the exact DNS records Vercel displays into Alibaba Cloud DNS. Do not guess record values.

**Step 6: Verify production**

Confirm HTTPS, canonical redirect behavior, sitemap, robots, media loading, and the contact path.

**Step 7: Commit deployment documentation if it changed**

```bash
git add README.md vercel.json
git commit -m "docs: record production deployment"
```
