# rxlab Studio Showcase (`lab.ryanxu.dev`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a new route, `lab.ryanxu.dev`, inside the existing `personal-site` repo — a one-app-per-screen, Apple/Tesla-style scrollytelling showcase of rxlab's 6 public apps, reachable as a subdomain with no new domain purchase.

**Architecture:** A new `src/app/lab/*` route tree in the existing Next.js static-export site, served from the same Cloudflare Worker/assets deployment. A new minimal Worker (`src/worker.ts`) sits in front of the static assets and rewrites requests whose `Host` is `lab.ryanxu.dev` onto the `/lab` subtree, so one build and one deploy serve both hostnames with different content at `/`.

**Tech Stack:** Next.js 16 (static export, `output: "export"`), React 19, Tailwind v4, `motion` (Framer Motion fork), Cloudflare Workers + Static Assets, `wrangler`.

**Spec:** `docs/superpowers/specs/2026-10-26-rxlab-lab-page-design.md`

## Global Constraints

- No new domain purchase — `lab.ryanxu.dev` is a subdomain of the `ryanxu.dev` zone already bound in `wrangler.jsonc`.
- English only for v1 — no zh-hk/zh-cn routes under `/lab`.
- No resume content, tech stack mentions, or employer-oriented framing anywhere on `/lab`.
- No "in development" status badges — only already-live apps are shown.
- Dark palette only on `/lab`: background `#05050a`, single accent `#5b8bff`. No theme toggle.
- All 6 apps appear, in this fixed order: Quirky, Courtly, Neon Keep, MapleBenefits, Vancouver Bus Map, Personality.
- Ken Burns backgrounds use freshly captured high-res images, not the existing `public/projects/*` OG crops (those top out at 1512×805 and go soft when stretched full-viewport).
- `/lab` is indexed normally — no `noindex`, has its own `robots.ts`/`sitemap.ts`.

## Review Focus

- A visitor with `prefers-reduced-motion` must see static content immediately — no Ken Burns pan, no nav fade-in animation. (Task 5, Task 6)
- A request to `ryanxu.dev` (not `lab.ryanxu.dev`) must never get `/lab` prepended by the worker. (Task 2)
- A request to `lab.ryanxu.dev` whose path already starts with `/lab` (e.g. a retried/cached URL) must not get double-prefixed into a 404 loop. (Task 2)
- A 375px-wide viewport must keep the overlay text readable and un-clipped on every app section. (Task 5)
- `lab.ryanxu.dev/robots.txt` and `/sitemap.xml` must resolve to the lab-specific files, naming `lab.ryanxu.dev`, not the root site's. (Task 4)

---

### Task 1: Capture high-res source assets

**Files:**
- Create: `public/lab/courtly.png`, `public/lab/neon-keep.png`, `public/lab/maplebenefits.png`, `public/lab/vancouver-bus-map.png`, `public/lab/personality.png`
- Create: `public/lab/quirky.mp4` (copy of the existing `public/projects/quirky.mp4` — Quirky already has usable video, this just moves it into the new asset folder)
- Create: `public/lab/logo-mark.png` (rxlab icon-only, dark-bg, exported from Canva)

**Interfaces:**
- Produces: five PNGs at ≥1920×1080, one MP4, one logo PNG — all consumed by Task 3's `labApps` data and Task 5's `AppSection`.

- [ ] **Step 1: Capture the 5 live apps at high resolution**

Run, for each live URL (add `--wait-for-timeout=3000` for Courtly, MapleBenefits, and Vancouver Bus Map so data/map tiles finish loading before the shot):

```bash
npx -y playwright screenshot --viewport-size=1920,1080 --wait-for-timeout=3000 https://courtly.ryanxu.dev/ public/lab/courtly.png
npx -y playwright screenshot --viewport-size=1920,1080 https://neon-keep.ryanxu.dev/ public/lab/neon-keep.png
npx -y playwright screenshot --viewport-size=1920,1080 --wait-for-timeout=3000 https://maplebenefits.pages.dev/ public/lab/maplebenefits.png
npx -y playwright screenshot --viewport-size=1920,1080 --wait-for-timeout=3000 https://vanbus.ryanxu.dev/ public/lab/vancouver-bus-map.png
npx -y playwright screenshot --viewport-size=1920,1080 https://personality.ryanxu.dev/ public/lab/personality.png
```

- [ ] **Step 2: Verify resolution**

Run: `sips -g pixelWidth -g pixelHeight public/lab/*.png`
Expected: every file reports `pixelWidth: 1920` and `pixelHeight: 1080`.

- [ ] **Step 3: Copy the existing Quirky clip into the new asset folder**

Run: `cp public/projects/quirky.mp4 public/lab/quirky.mp4`

- [ ] **Step 4: Export the rxlab logo marks from Canva**

Use the Canva MCP tools to search for the rxlab logo design (the on-file asset IDs — `MAHYaMfpdv8`, `MAHYaPwph4Q`, etc. — are profile-picture IDs, not design IDs, so search by name/recent designs first to find the real design IDs). Export two versions, both dark-background: the icon-only mark, saved to `public/lab/logo-mark.png`, and the icon+wordmark lockup, saved to `public/lab/logo-lockup.png` (consumed by Task 4's OG image).

- [ ] **Step 5: Verify the logo files**

Run: `sips -g pixelWidth -g pixelHeight public/lab/logo-mark.png public/lab/logo-lockup.png`
Expected: both report dimensions, each ≥512px on its shorter side.

- [ ] **Step 6: Commit**

```bash
git add public/lab/
git commit -m "Add high-res lab-page source assets"
```

---

### Task 2: Worker host rewrite + routing config

**Files:**
- Create: `src/worker.ts`
- Modify: `wrangler.jsonc`

**Interfaces:**
- Produces: a deployed Worker that serves `src/app/lab`'s static output at `lab.ryanxu.dev/*`, and the existing root site unchanged at `ryanxu.dev/*`.

- [ ] **Step 1: Write `src/worker.ts`**

```ts
export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname === "lab.ryanxu.dev" && !url.pathname.startsWith("/lab")) {
      url.pathname = `/lab${url.pathname}`;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
```

- [ ] **Step 2: Wire the worker and the second custom domain into `wrangler.jsonc`**

Add a `main` entry pointing at `src/worker.ts`, add `"binding": "ASSETS"` inside the existing `assets` block, and add a second entry to `routes` for `lab.ryanxu.dev` (`custom_domain: true`, same as the existing `ryanxu.dev` entry).

- [ ] **Step 3: Verify locally with `wrangler dev`**

Run: `npm run build && npx wrangler dev --port 8787` (leave running), then in another shell:

```bash
curl -s http://localhost:8787/ | grep -o "Ryan Xu"
curl -s -H "Host: lab.ryanxu.dev" http://localhost:8787/ | grep -o "rxlab"
curl -s -H "Host: lab.ryanxu.dev" http://localhost:8787/lab/ | grep -o "rxlab"
```

Expected: first command prints `Ryan Xu` (root site unchanged), second and third both print `rxlab` (host rewrite works, and does not double-prefix a path that already starts with `/lab`). This also covers the two Review Focus items about the worker.

- [ ] **Step 4: Commit**

```bash
git add src/worker.ts wrangler.jsonc
git commit -m "Add host-based worker rewrite for lab.ryanxu.dev"
```

---

### Task 3: Lab content model

**Files:**
- Create: `src/content/lab.ts`

**Interfaces:**
- Produces: `labSite: { name: string; tagline: string; url: string; resumeSiteUrl: string; social: { instagram: string; threads: string } }`, `type LabApp`, `labApps: LabApp[]` (length 6, fixed order per Global Constraints) — consumed by Task 4, 5, 6, 7, 8.

- [ ] **Step 1: Write the file**

```ts
export type LabBackground =
  | { type: "video"; src: string }
  | { type: "image"; src: string };

export type LabApp = {
  slug: string;
  name: string;
  oneLiner: string;
  liveUrl: string;
  background: LabBackground;
};

export const labSite = {
  name: "rxlab",
  tagline: "An independent studio building AI-native software for everyday decisions.",
  url: "https://lab.ryanxu.dev",
  resumeSiteUrl: "https://ryanxu.dev",
  social: {
    instagram: "https://instagram.com/heyrxlab",
    threads: "https://www.threads.net/@heyrxlab",
  },
} as const;

export const labApps: LabApp[] = [
  {
    slug: "quirky",
    name: "Quirky",
    oneLiner: "A new daily puzzle, every day. No account, no download.",
    liveUrl: "https://quirky.gg/",
    background: { type: "video", src: "/lab/quirky.mp4" },
  },
  {
    slug: "courtly",
    name: "Courtly",
    oneLiner: "Fill a badminton court in two taps. No sign-up, no spreadsheet.",
    liveUrl: "https://courtly.ryanxu.dev/",
    background: { type: "image", src: "/lab/courtly.png" },
  },
  {
    slug: "neon-keep",
    name: "Neon Keep",
    oneLiner: "A dungeon that glows in the dark. Built for one quiet evening.",
    liveUrl: "https://neon-keep.ryanxu.dev/",
    background: { type: "image", src: "/lab/neon-keep.png" },
  },
  {
    slug: "maplebenefits",
    name: "MapleBenefits",
    oneLiner: "Every benefit you qualify for, found in one search.",
    liveUrl: "https://maplebenefits.pages.dev",
    background: { type: "image", src: "/lab/maplebenefits.png" },
  },
  {
    slug: "vancouver-bus-map",
    name: "Vancouver Bus Map",
    oneLiner: "Every bus in Vancouver, moving in real time.",
    liveUrl: "https://vanbus.ryanxu.dev/",
    background: { type: "image", src: "/lab/vancouver-bus-map.png" },
  },
  {
    slug: "personality",
    name: "Personality",
    oneLiner: "Discover your personality type in minutes.",
    liveUrl: "https://personality.ryanxu.dev/",
    background: { type: "image", src: "/lab/personality.png" },
  },
];
```

> The three one-liners for MapleBenefits, Vancouver Bus Map, and Personality are this plan's best guess at tone from the repo alone — sanity-check them against the real product copy before shipping.

- [ ] **Step 2: Verify**

Run: `npm run typecheck`
Expected: passes with no errors. (No test runner exists in this repo — see note below.)

> **Note on verification throughout this plan:** `personal-site` has no test runner configured (no Jest/Vitest, `npm run check` is `typecheck` + `lint` only). Rather than introduce one for a handful of presentational components, this plan follows the repo's existing convention: `npm run typecheck` is the automated gate for data/type-shaped tasks, and a manual browser check (per this user's own standing instruction to verify UI changes in a running browser, not just by type-checking) is the gate for visual tasks. The one place wrong behavior would be silent and costly — the host-rewrite worker — gets an explicit `curl`-based behavioral check in Task 2.

- [ ] **Step 3: Commit**

```bash
git add src/content/lab.ts
git commit -m "Add rxlab lab-page content model"
```

---

### Task 4: Lab layout, metadata, robots, sitemap

**Files:**
- Create: `src/app/lab/layout.tsx`
- Create: `src/app/lab/robots.ts`
- Create: `src/app/lab/sitemap.ts`
- Create: `public/lab/og.png` (reuse the exported Canva wordmark lockup from Task 1, or a simple dark card with the rxlab mark and tagline — exact design left to whoever builds it, dimensions must be 1200×630 to match the root site's OG convention)

**Interfaces:**
- Consumes: `labSite` from `src/content/lab.ts` (Task 3).
- Produces: a `layout.tsx` whose `metadataBase` is `https://lab.ryanxu.dev` (so relative OG/image URLs resolve against the subdomain, not the root site) — read by Task 8's `page.tsx`.

- [ ] **Step 1: Write `src/app/lab/layout.tsx`**

```tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { labSite } from "@/content/lab";

export const metadata: Metadata = {
  metadataBase: new URL(labSite.url),
  title: labSite.name,
  description: labSite.tagline,
  openGraph: {
    title: labSite.name,
    description: labSite.tagline,
    url: labSite.url,
    siteName: labSite.name,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: labSite.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: labSite.name,
    description: labSite.tagline,
    images: ["/og.png"],
  },
};

export default function LabLayout({ children }: { children: ReactNode }) {
  return children;
}
```

- [ ] **Step 2: Write `src/app/lab/robots.ts`**

```ts
import type { MetadataRoute } from "next";
import { labSite } from "@/content/lab";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${labSite.url}/sitemap.xml`,
  };
}
```

- [ ] **Step 3: Write `src/app/lab/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";
import { labSite } from "@/content/lab";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: labSite.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
```

- [ ] **Step 4: Produce `public/lab/og.png`**

A 1200×630 PNG: dark background, rxlab mark, tagline. Assembled from `public/lab/logo-lockup.png` (Task 1), cropped/padded to 1200×630.

- [ ] **Step 5: Verify**

Run: `npm run typecheck`. After Task 8 makes `/lab` a real route, also run `npm run build` and confirm `out/lab/robots.txt` and `out/lab/sitemap.xml` exist and name `lab.ryanxu.dev`, not `ryanxu.dev` (covers the Review Focus item on this).

- [ ] **Step 6: Commit**

```bash
git add src/app/lab/layout.tsx src/app/lab/robots.ts src/app/lab/sitemap.ts public/lab/og.png
git commit -m "Add lab-page layout, metadata, robots, and sitemap"
```

---

### Task 5: `AppSection` component

**Files:**
- Create: `src/components/lab/app-section.tsx`
- Modify: `src/app/globals.css` (add a `@keyframes ken-burns` rule and a `.ken-burns` class)

**Interfaces:**
- Consumes: `LabApp` type and `useMotionPreference()` from `@/components/motion/use-motion-preference` (existing).
- Produces: `AppSection({ app: LabApp }): JSX.Element` — a full-viewport (`h-screen`), `snap-start` section with a video or Ken-Burns-animated image background, a scrim, overlay text (name + one-liner), and an "Explore →" link to `app.liveUrl` (`target="_blank" rel="noopener noreferrer"`) — consumed by Task 8's `page.tsx`.

- [ ] **Step 1: Add the lab color variables and Ken Burns keyframes to `globals.css`**

```css
:root {
  --lab-bg: #05050a;
  --lab-accent: #5b8bff;
}

@keyframes ken-burns {
  from { transform: scale(1); }
  to { transform: scale(1.08); }
}
.ken-burns {
  animation: ken-burns 20s ease-out both alternate;
}
```

`--lab-bg` and `--lab-accent` are consumed by `AppSection`'s scrim and "Explore →" link color below, and by `Hero`, `LabNav`, and `ClosingSection` in Tasks 6–7 (page/section backgrounds use `var(--lab-bg)`, every accent — the scroll hint, the "Explore →" links, the active nav mark — uses `var(--lab-accent)`).

- [ ] **Step 2: Write `AppSection`**

`"use client"` component. Renders a `<video autoPlay muted loop playsInline>` when `app.background.type === "video"`, otherwise an `<img>` with `className="ken-burns"` applied only when `useMotionPreference()` reports `reduceMotion: false` (render the plain `<img>` with no class, and no animation, when `preference` is `null` or `reduceMotion: true` — covers the Review Focus item on reduced motion). Overlay text sits in an `absolute bottom-0` block with responsive padding/font-size (smaller at `sm:` down to a 375px-safe minimum) over a scrim that fades from transparent to `var(--lab-bg)` (e.g. `bg-gradient-to-t` with a `background-image` override using `var(--lab-bg)` as the dark stop, rather than a hardcoded black, so the section edge matches the page background exactly). The "Explore →" link uses `color: var(--lab-accent)`.

- [ ] **Step 3: Verify in the browser**

Run: `npm run dev`, open `http://localhost:3000/lab/` once Task 8 exists (or temporarily render one `<AppSection app={labApps[0]} />` on any existing page to check in isolation before Task 8 lands). Resize to 375px wide and confirm the name, one-liner, and "Explore →" link all stay fully visible and unclipped. Toggle "Reduce motion" in OS accessibility settings (or `prefers-reduced-motion` in Chrome DevTools' Rendering tab) and confirm the background image no longer animates.

- [ ] **Step 4: Commit**

```bash
git add src/components/lab/app-section.tsx src/app/globals.css
git commit -m "Add AppSection component for the lab page"
```

---

### Task 6: `Hero` and `LabNav` components

**Files:**
- Create: `src/components/lab/hero.tsx`
- Create: `src/components/lab/lab-nav.tsx`

**Interfaces:**
- Consumes: `labSite` from `@/content/lab`, `useMotionPreference()`.
- Produces: `Hero(): JSX.Element` (full-viewport intro, `id="lab-hero"`, rxlab mark + `labSite.tagline` + a scroll-down cue); `LabNav(): JSX.Element` (sticky top nav showing only the rxlab mark, hidden until the hero scrolls out of view) — both consumed by Task 8's `page.tsx`.

- [ ] **Step 1: Write `Hero`**

Full-height (`h-screen`, `snap-start`) centered flex column: `/lab/logo-mark.png`, `labSite.name`, `labSite.tagline`, small "↓ scroll" hint. Root element carries `id="lab-hero"` so `LabNav` can observe it.

- [ ] **Step 2: Write `LabNav`**

`"use client"` component. Uses an `IntersectionObserver` on `document.getElementById("lab-hero")` to toggle a `visible` state: nav is `opacity-0 pointer-events-none` while the hero is intersecting, `opacity-100` once it's scrolled past. Under `useMotionPreference().reduceMotion`, skip the transition and just show the nav at `opacity-100` immediately (no observer needed).

- [ ] **Step 3: Verify in the browser**

Run: `npm run dev`, open `/lab/` once Task 8 exists. Confirm the nav is invisible over the hero and fades in once scrolled past it.

- [ ] **Step 4: Commit**

```bash
git add src/components/lab/hero.tsx src/components/lab/lab-nav.tsx
git commit -m "Add Hero and LabNav components for the lab page"
```

---

### Task 7: `ClosingSection` component

**Files:**
- Create: `src/components/lab/closing-section.tsx`

**Interfaces:**
- Consumes: `labSite` from `@/content/lab`.
- Produces: `ClosingSection(): JSX.Element` — full-viewport (`h-screen`, `snap-start`) closing screen with links to `labSite.social.instagram`, `labSite.social.threads`, and `labSite.resumeSiteUrl` — consumed by Task 8's `page.tsx`.

- [ ] **Step 1: Write the component**

Centered content: "Follow `@heyrxlab`" with Instagram and Threads links, and below it "Built by Ryan Xu — see the engineering behind it →" linking to `labSite.resumeSiteUrl`. All external links use `target="_blank" rel="noopener noreferrer"`.

- [ ] **Step 2: Verify in the browser**

Run: `npm run dev`, open `/lab/` once Task 8 exists, confirm both social links and the ryanxu.dev link open the correct destinations in a new tab.

- [ ] **Step 3: Commit**

```bash
git add src/components/lab/closing-section.tsx
git commit -m "Add ClosingSection component for the lab page"
```

---

### Task 8: Page composition

**Files:**
- Create: `src/app/lab/page.tsx`

**Interfaces:**
- Consumes: `Hero`, `LabNav`, `AppSection`, `ClosingSection` (Tasks 5–7), `labApps` (Task 3).
- Produces: the assembled `/lab` route.

- [ ] **Step 1: Write the page**

```tsx
import { labApps } from "@/content/lab";
import { Hero } from "@/components/lab/hero";
import { LabNav } from "@/components/lab/lab-nav";
import { AppSection } from "@/components/lab/app-section";
import { ClosingSection } from "@/components/lab/closing-section";

export default function LabPage() {
  return (
    <div className="h-screen snap-y snap-mandatory overflow-y-scroll">
      <LabNav />
      <Hero />
      {labApps.map((app) => (
        <AppSection key={app.slug} app={app} />
      ))}
      <ClosingSection />
    </div>
  );
}
```

- [ ] **Step 2: Verify end-to-end in the browser**

Run: `npm run dev`, open `http://localhost:3000/lab/`. Confirm: hero appears first, scrolling snaps through all 6 apps in the fixed order (Quirky, Courtly, Neon Keep, MapleBenefits, Vancouver Bus Map, Personality), each "Explore →" opens the correct live app in a new tab, and the closing section appears last.

- [ ] **Step 3: Verify the production build**

Run: `npm run build`
Expected: succeeds, and `out/lab/index.html` exists.

- [ ] **Step 4: Commit**

```bash
git add src/app/lab/page.tsx
git commit -m "Compose the lab page route"
```

---

### Task 9: Cross-link from ryanxu.dev to lab.ryanxu.dev

**Files:**
- Modify: `src/content/i18n/types.ts` (`Dictionary.nav` gains `lab: string`)
- Modify: `src/content/i18n/en.ts`, `src/content/i18n/zh-hk.ts`, `src/content/i18n/zh-cn.ts` (each gains `nav: { ..., lab: "rxlab" }`)
- Modify: `src/components/site/header.tsx`

**Interfaces:**
- Produces: a 6th nav item, "rxlab," on every locale of the root site, linking externally to `https://lab.ryanxu.dev`.

- [ ] **Step 1: Add `lab: string` to the `nav` field of `Dictionary` in `src/content/i18n/types.ts`**

- [ ] **Step 2: Add `lab: "rxlab"` to the `nav` object in `en.ts`, `zh-hk.ts`, and `zh-cn.ts`**

The brand name doesn't translate, same treatment as other proper nouns in this repo.

- [ ] **Step 3: Add the nav item in `header.tsx`**

In the `items` array, add `{ label: dict.nav.lab, href: "https://lab.ryanxu.dev", external: true }` after the Contact item, and render items whose `href` starts with `https` as `<a target="_blank" rel="noopener noreferrer">` instead of the internal `<Link>` used for the other five.

- [ ] **Step 4: Verify**

Run: `npm run typecheck` — this fails loudly if any of the three locale files is missing the new `nav.lab` key, since `Dictionary` now requires it everywhere. Then `npm run dev`, confirm the header shows an "rxlab" link that opens `lab.ryanxu.dev` in a new tab, on `/`, `/zh-hk/`, and `/zh-cn/`.

- [ ] **Step 5: Commit**

```bash
git add src/content/i18n/types.ts src/content/i18n/en.ts src/content/i18n/zh-hk.ts src/content/i18n/zh-cn.ts src/components/site/header.tsx
git commit -m "Link ryanxu.dev's header to lab.ryanxu.dev"
```
