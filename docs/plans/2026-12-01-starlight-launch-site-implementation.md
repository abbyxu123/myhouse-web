# Starlight Gravity Launch Site Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Turn the existing company homepage into a public-safe, bilingual, high-end launch page for international business events and QR traffic, while preserving the full site for later expansion.

**Architecture:** Keep the current Next.js App Router and typed static content model. Add a launch-specific bilingual content module, refactor the homepage into editorial sections using existing approved media and project records, and continue filtering founder/contact facts through approval gates. Preserve all essential content as prerendered HTML and keep the video as progressive enhancement.

**Tech Stack:** Next.js App Router, TypeScript, React, CSS, Vitest, Testing Library, Playwright, Vercel.

---

### Task 1: Add public-safe bilingual launch content

**Files:**
- Create: `content/launch.ts`
- Modify: `content/types.ts`
- Test: `tests/content/launch.test.ts`

**Step 1: Write the failing test**

Test that launch content contains English and Chinese positioning, four capability pairs, three published project IDs, no unapproved founder name, no raw email, no phone number and no customer claims.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/content/launch.test.ts`  
Expected: FAIL because `content/launch.ts` does not exist.

**Step 3: Implement minimal typed content**

Create stable bilingual content IDs and public-safe copy. Reuse existing verified legal name and project IDs. Keep founder name and contact methods absent until approved.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/content/launch.test.ts`  
Expected: PASS.

**Step 5: Commit**

```bash
git add content/launch.ts content/types.ts tests/content/launch.test.ts
git commit -m "feat: add public launch content"
```

### Task 2: Build the editorial launch homepage

**Files:**
- Create: `components/launch-capabilities.tsx`
- Create: `components/launch-founder.tsx`
- Create: `components/launch-contact.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Test: `tests/routes/launch-home.test.tsx`

**Step 1: Write the failing route test**

Assert that the homepage renders the English and Chinese hero positioning, four bilingual capability headings, the three project links, a founder-method section and a contact CTA without unapproved personal facts.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/routes/launch-home.test.tsx`  
Expected: FAIL because launch sections are not present.

**Step 3: Implement the page structure**

Replace repeated marketing blocks with an editorial flow: hero, capability index, selected work, founder method and conversation CTA. Reuse `HeroMedia` and `ProjectGrid`. Keep `main` HTML semantic and touch targets at least 44×44 px.

**Step 4: Implement responsive editorial styling**

Use asymmetric grid lines, large display type, restrained glass surfaces and existing brand gradients. Keep mobile content linear and readable.

**Step 5: Run tests**

Run: `npm test -- --run tests/routes/launch-home.test.tsx tests/smoke/home.test.tsx`  
Expected: PASS.

**Step 6: Commit**

```bash
git add components/launch-*.tsx app/page.tsx app/globals.css tests/routes/launch-home.test.tsx
git commit -m "feat: build bilingual launch homepage"
```

### Task 3: Make hero media QR-friendly

**Files:**
- Modify: `components/hero-media.tsx`
- Modify: `app/globals.css`
- Test: `tests/components/hero-media.test.tsx`

**Step 1: Add a failing mobile-media test**

Test that mobile-width and Save-Data modes render the poster without inserting the video element, while desktop motion-enabled mode retains muted looping video.

**Step 2: Run test to verify it fails**

Run: `npm test -- --run tests/components/hero-media.test.tsx`  
Expected: FAIL for mobile poster-only behavior.

**Step 3: Implement the media preference**

Extend the external-store preference to include a desktop media query. Keep server output poster-first and video decorative.

**Step 4: Run test to verify it passes**

Run: `npm test -- --run tests/components/hero-media.test.tsx`  
Expected: PASS.

**Step 5: Commit**

```bash
git add components/hero-media.tsx app/globals.css tests/components/hero-media.test.tsx
git commit -m "perf: keep mobile hero poster-first"
```

### Task 4: Prepare metadata and public navigation

**Files:**
- Modify: `app/layout.tsx`
- Modify: `components/site-header.tsx`
- Modify: `components/site-footer.tsx`
- Modify: `content/config.ts`
- Test: `tests/components/site-shell.test.tsx`
- Test: `tests/metadata/routes.test.ts`

**Step 1: Write failing shell and metadata expectations**

Expect bilingual launch metadata, social preview image, concise public navigation and `https://www.techtechtown.top` canonical URLs. Ensure incomplete profile data is not a primary launch navigation item.

**Step 2: Run tests to verify failure**

Run: `npm test -- --run tests/components/site-shell.test.tsx tests/metadata/routes.test.ts`  
Expected: FAIL on launch navigation and metadata.

**Step 3: Implement metadata and navigation**

Add the approved poster as Open Graph image, keep the Chinese legal company name in the footer and make the homepage launch flow the primary navigation.

**Step 4: Run tests**

Run: `npm test -- --run tests/components/site-shell.test.tsx tests/metadata/routes.test.ts`  
Expected: PASS.

**Step 5: Commit**

```bash
git add app/layout.tsx components/site-header.tsx components/site-footer.tsx content/config.ts tests/components/site-shell.test.tsx tests/metadata/routes.test.ts
git commit -m "feat: prepare launch metadata and navigation"
```

### Task 5: Validate the first public release

**Files:**
- Modify: `tests/e2e/site-path.spec.ts`
- Modify: `README.md`
- Modify: `docs/DEPLOYMENT_CHECKLIST.md`

**Step 1: Extend E2E coverage**

Verify the QR/mobile first view, English positioning, selected projects, reduced motion, no horizontal overflow and the absence of unapproved public contact details.

**Step 2: Run full verification**

Run: `npm run verify`  
Expected: all unit tests, lint and production build pass.

Run: `npm run test:e2e`  
Expected: all browser paths pass.

**Step 3: Capture review screenshots**

Capture 1200×675, 675×1200 and mobile screenshots for user review.

**Step 4: Document release approvals**

Record that public name, portrait, one public email and one work QR remain required before binding the production domain.

**Step 5: Commit**

```bash
git add tests/e2e/site-path.spec.ts README.md docs/DEPLOYMENT_CHECKLIST.md
git commit -m "test: verify public launch experience"
```

### Task 6: Create preview deployment and prepare the domain

**Files:**
- Modify only if required: deployment documentation and platform configuration

**Step 1: Push the verified branch**

Push `codex/official-company-site-impl` to the existing GitHub remote without rewriting history.

**Step 2: Create a Vercel Preview deployment**

Use the existing logged-in Vercel account or request daytime login handoff if no authenticated session is available.

**Step 3: Verify preview URLs**

Check homepage, project details, poster/video behavior, HTTPS and mobile layout.

**Step 4: Gate production domain binding**

Do not attach `www.techtechtown.top` until the user confirms public name, portrait, email/QR and final copy. Once confirmed, use the exact DNS values reported by Vercel and add them in Alibaba Cloud DNS.

**Step 5: Record deployment state**

Document the preview URL or the exact remaining login/DNS action. Never store tokens or credentials in the repository.
