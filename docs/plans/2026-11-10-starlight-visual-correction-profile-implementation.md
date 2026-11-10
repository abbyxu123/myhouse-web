# Starlight Visual Correction and Profile Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Restore the approved poster/video visual system, add a shareable dual-purpose founder profile, and connect the NoonNoon HOTEL case study to `noonnoon.live` without publishing unverified personal facts.

**Architecture:** Keep the existing Next.js static-first content model. Replace the reconstructed hero layers with an approved video/poster pair controlled by the existing reduced-motion and Save-Data client logic, extend typed project and founder content, and add a statically generated `/profile` page. All visible copy stays in HTML and all public facts remain approval-gated.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, CSS, Vitest, Testing Library, Playwright, macOS media tooling.

---

### Task 1: Prepare the approved hero media

**Files:**
- Create: `public/media/brand/hero-loop.m4v`
- Create: `public/media/brand/hero-poster.jpg`
- Modify: `content/media.ts`
- Modify: `docs/ASSET_PROVENANCE.md`
- Test: `tests/content/media.test.ts`

**Step 1: Write the failing registry test**

Add assertions that `media.heroLoop.src` and `media.heroPoster.src` are repository-relative, approved public media paths and that the poster has useful alt metadata only when it is content rather than decoration.

**Step 2: Run the test and verify failure**

Run: `npm test -- --run tests/content/media.test.ts`

Expected: FAIL because the hero media records do not exist.

**Step 3: Generate public derivatives**

Use the supplied `/Users/beibeixv/Desktop/视频.mp4` as the source. Transcode with the available macOS tool to a fast-start 720p web derivative when possible; otherwise retain the original codec in an `.mp4` derivative and record the 6.7 MB exception. Generate a clean poster from the supplied video rather than using the text-baked poster, then compress it to JPEG. Do not modify either source file.

Target commands:

```bash
avconvert --source /Users/beibeixv/Desktop/视频.mp4 --preset PresetAppleM4V720pHD --output /private/tmp/starlight-hero-loop.m4v --replace --progress
qlmanage -t -s 1400 -o /private/tmp /Users/beibeixv/Desktop/视频.mp4
sips -s format jpeg -s formatOptions 82 /private/tmp/视频.mp4.png --out /private/tmp/starlight-hero-poster.jpg
```

Copy only the finished derivatives into `public/media/brand/` and verify dimensions and byte sizes. The browser element must remain `muted` even if the source contains an audio track.

**Step 4: Register media and provenance**

Add:

```ts
heroLoop: {
  src: "/media/brand/hero-loop.m4v",
  source: "User-supplied /Users/beibeixv/Desktop/视频.mp4",
  alt: "",
  decorative: true,
  approvedForPublic: true,
},
heroPoster: {
  src: "/media/brand/hero-poster.jpg",
  source: "Poster derived from the user-supplied hero loop",
  alt: "",
  decorative: true,
  approvedForPublic: true,
},
```

Record source, derivative, conversion method, date, approval basis, dimensions, and size in `docs/ASSET_PROVENANCE.md`.

**Step 5: Run tests and inspect footprint**

Run:

```bash
npm test -- --run tests/content/media.test.ts
du -sh public/media/brand
```

Expected: PASS; no original PNG poster or unrelated source package is copied into the repository.

**Step 6: Commit**

```bash
git add public/media/brand content/media.ts docs/ASSET_PROVENANCE.md tests/content/media.test.ts
git commit -m "feat: add approved looping hero media"
```

### Task 2: Restore the poster-led dynamic hero

**Files:**
- Modify: `components/hero-media.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Modify: `tests/components/hero-media.test.tsx`
- Modify: `tests/smoke/home.test.tsx`

**Step 1: Replace the layered-art expectations with failing video/fallback tests**

Test that motion-enabled rendering produces a video with `autoPlay`, `muted`, `loop`, `playsInline`, source, and poster. Test that reduced motion and Save-Data render the poster but no `<video>`. Test that the home page passes the registered hero video and poster and exposes exactly the two approved calls to action.

**Step 2: Run the focused tests and verify failure**

Run:

```bash
npm test -- --run tests/components/hero-media.test.tsx tests/smoke/home.test.tsx
```

Expected: FAIL because `HeroMedia` still renders reconstructed image layers and the home page does not pass the new media.

**Step 3: Implement the media container**

`HeroMedia` should always render a poster layer and conditionally render the video:

```tsx
<div className="hero-media" aria-hidden="true">
  <Image className="hero-media__poster" src={posterSrc} fill sizes="100vw" alt="" priority />
  {motionAllowed ? (
    <video
      className="hero-media__video"
      src={videoSrc}
      poster={posterSrc}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      tabIndex={-1}
    />
  ) : null}
</div>
```

Remove the current jellyfish/UFO/chip/pedestal/ribbon reconstruction from the hero only; retain those assets for other approved sections if useful.

**Step 4: Match the approved composition**

Use `object-fit: cover` and a desktop `object-position` that keeps the left sky readable and the right-side subjects intact. Restyle the homepage header through `body:has(.home-page) .site-header` so it sits transparently over the hero on desktop. Position the HTML title, subtitle, and buttons against the poster reference at 1200×675 and 1672×941.

The CTA order and wording should match the approved poster intent:

```tsx
<Link href="/about">了解我们</Link>
<Link href="/projects">查看项目</Link>
```

**Step 5: Run focused tests**

Run: `npm test -- --run tests/components/hero-media.test.tsx tests/smoke/home.test.tsx`

Expected: PASS.

**Step 6: Capture and inspect desktop/mobile screenshots**

Use Chrome at 1200×675, 1672×941, 675×1200, and 390×844. Verify that the desktop view resembles the supplied poster, text does not cover the chip, and vertical views have no horizontal overflow.

**Step 7: Commit**

```bash
git add components/hero-media.tsx app/page.tsx app/globals.css tests/components/hero-media.test.tsx tests/smoke/home.test.tsx
git commit -m "feat: restore poster-led dynamic hero"
```

### Task 3: Carry the approved visual system through the homepage

**Files:**
- Modify: `app/globals.css`
- Modify: `components/capability-grid.tsx`
- Modify: `components/project-card.tsx`
- Modify: `components/founder-teaser.tsx`
- Test: `tests/routes/company-pages.test.tsx`

**Step 1: Add a failing founder-entry assertion**

Assert that the homepage/company component exposes a `/profile` link named `查看个人主页` while continuing to avoid unresolved names.

**Step 2: Run and verify failure**

Run: `npm test -- --run tests/routes/company-pages.test.tsx`

Expected: FAIL because the link does not exist.

**Step 3: Retheme the sections**

Replace near-black section transitions with a continuous violet/pink atmospheric background, pearl borders, translucent glass surfaces, restrained cyan data accents, and warm pink highlights. Keep text contrast at accessible levels. Do not add more decorative assets to the hero.

Update the founder teaser CTA to `/profile`; retain a separate `/about` link for the company/founder method narrative.

**Step 4: Run test and visually inspect**

Run: `npm test -- --run tests/routes/company-pages.test.tsx`

Expected: PASS.

**Step 5: Commit**

```bash
git add app/globals.css components tests/routes/company-pages.test.tsx
git commit -m "feat: align homepage with approved visual system"
```

### Task 4: Add the NoonNoon HOTEL external site

**Files:**
- Modify: `content/types.ts`
- Modify: `content/projects.ts`
- Modify: `components/project-hero.tsx`
- Modify: `tests/content/projects.test.ts`
- Modify: `tests/routes/projects.test.tsx`

**Step 1: Write failing URL and rendering tests**

Assert that only the NoonNoon record has `externalUrl: "https://noonnoon.live"`. Render its detail page and expect a link named `访问项目网站` with `target="_blank"` and `rel` containing `noopener`.

**Step 2: Run and verify failure**

Run:

```bash
npm test -- --run tests/content/projects.test.ts tests/routes/projects.test.tsx
```

Expected: FAIL because the typed field and button are absent.

**Step 3: Implement the optional external URL**

Add `externalUrl?: `https://${string}`` to `ProjectRecord`, configure NoonNoon, and conditionally render the external button in `ProjectHero`. Preserve the internal case-study route.

**Step 4: Run tests**

Expected: PASS.

**Step 5: Commit**

```bash
git add content components/project-hero.tsx tests
git commit -m "feat: link NoonNoon project website"
```

### Task 5: Build the approval-gated dual-purpose profile page

**Files:**
- Modify: `content/types.ts`
- Modify: `content/founder.ts`
- Create: `app/profile/page.tsx`
- Create: `components/profile-hero.tsx`
- Create: `components/profile-timeline.tsx`
- Create: `components/profile-contact.tsx`
- Modify: `app/globals.css`
- Test: `tests/routes/profile.test.tsx`

**Step 1: Write failing profile route tests**

Test that `/profile` renders a founder/product/creative-technology positioning, the four safe capability directions, selected project links, a CV section, and contact status. Assert that unresolved names, education, awards, email, phone, and PDF download links are not rendered.

**Step 2: Run and verify failure**

Run: `npm test -- --run tests/routes/profile.test.tsx`

Expected: FAIL because the route does not exist.

**Step 3: Extend the founder content model**

Add approval-gated arrays for experience, education, honors, skills, and resume media. Each fact item must carry publication state or be filtered through `getPublicEntries`. Keep the current top-level founder record private until the user confirms the public name and identity relationship.

**Step 4: Implement `/profile`**

Build the final visual structure now, but use factual neutral headings and an explicit local-review placeholder where private facts will appear. Reuse the public capability and project content rather than inventing CV items. Only render download and contact actions when approved records exist.

**Step 5: Run tests and keyboard-check the page**

Run: `npm test -- --run tests/routes/profile.test.tsx`

Expected: PASS.

**Step 6: Commit**

```bash
git add content app/profile components app/globals.css tests/routes/profile.test.tsx
git commit -m "feat: add approval-gated founder profile"
```

### Task 6: Connect navigation, metadata, and the company story

**Files:**
- Modify: `components/site-header.tsx`
- Modify: `components/site-footer.tsx`
- Modify: `app/about/page.tsx`
- Modify: `app/sitemap.ts`
- Modify: `tests/components/site-shell.test.tsx`
- Modify: `tests/metadata/routes.test.ts`

**Step 1: Write failing navigation and sitemap tests**

Assert that header/footer or the company page exposes `个人主页` at `/profile`, and that the sitemap contains `https://www.techtechtown.top/profile`.

**Step 2: Run and verify failure**

Run:

```bash
npm test -- --run tests/components/site-shell.test.tsx tests/metadata/routes.test.ts
```

Expected: FAIL because `/profile` is not connected.

**Step 3: Implement route connections**

Keep the poster-style desktop navigation compact. Add the personal page to the mobile menu and to the company/founder narrative. Give `/profile` independent metadata suitable for sharing with recruiters and partners without claiming an unconfirmed public name.

**Step 4: Run tests**

Expected: PASS.

**Step 5: Commit**

```bash
git add components app/about app/sitemap.ts tests
git commit -m "feat: connect profile across the site"
```

### Task 7: Full verification and local review checkpoint

**Files:**
- Modify: `tests/e2e/site-path.spec.ts`
- Modify: `README.md`
- Modify: `docs/DEPLOYMENT_CHECKLIST.md`

**Step 1: Extend the E2E path**

Test:

1. Home hero is visible at 1200×675.
2. `查看项目` reaches `/projects`.
3. NoonNoon detail exposes `https://noonnoon.live` without navigating the current test tab.
4. Home founder entry reaches `/profile`.
5. Profile and contact routes render safe pending states.
6. Reduced motion has no video element.
7. 675×1200 has no horizontal overflow.

**Step 2: Run the complete checks**

Run:

```bash
npm run verify
npm run test:e2e
npm audit --omit=dev
```

Expected: unit tests, lint, static build, browser tests, and production dependency audit all pass.

**Step 3: Perform visual review**

Capture desktop and touch screenshots. Compare the desktop hero side-by-side with `/Users/beibeixv/Desktop/星光引力公司官网/web/星光引力海报.png`. Confirm that the dynamic background and HTML overlay read as the same design.

**Step 4: Update handoff documentation**

Document the hero media behavior, `/profile`, `noonnoon.live`, and the still-required public approvals: display name, identity relationship, portrait, CV facts, email/QR, and resume PDF.

**Step 5: Commit**

```bash
git add tests/e2e/site-path.spec.ts README.md docs/DEPLOYMENT_CHECKLIST.md
git commit -m "test: verify corrected site experience"
```

**Step 6: Review checkpoint**

Keep the local preview running and ask the user to review the corrected hero, homepage flow, project external link, and profile structure before public deployment.
