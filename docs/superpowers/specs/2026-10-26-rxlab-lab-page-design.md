# rxlab studio showcase — `lab.ryanxu.dev`

## Intent and why

Ryan rebranded his social presence to **rxlab**, an independent studio
identity distinct from both "Ryan Xu the job-seeking engineer" (ryanxu.dev)
and "Quirky" (quirky.gg, one specific product). `@heyrxlab` is already live
on Instagram and Threads, but both bio links are currently blank — there is
no destination that represents the studio itself. Pointing the bio link at
quirky.gg would re-introduce the identity mixup the rebrand was meant to end
(a different name, different voice, no mention of rxlab anywhere). This page
is that destination.

It is explicitly **not** a second resume/portfolio site. ryanxu.dev already
does that job for an employer audience. This page is for the audience that
follows `@heyrxlab` on social — people discovering the studio's apps, not
evaluating Ryan as a hire.

## Goals

- Showcase the 6 public, link-safe products also listed on ryanxu.dev:
  Quirky, Courtly, MapleBenefits, Vancouver Bus Map, Neon Keep, Personality.
- Feel exploratory and attractive to click into — "browse something
  interesting," not "review a list of projects."
- Clean, elegant, Apple/Tesla-style visual language: one app fills the
  screen at a time, big type, minimal text, scroll to advance.
- Each app section links out to the live app in a new tab.
- A closing section links to `@heyrxlab` (Instagram + Threads) and back to
  ryanxu.dev.
- ryanxu.dev also links to `lab.ryanxu.dev` — discoverability is two-way,
  not just lab → resume. Exact placement (nav, footer, projects section)
  left to the builder.
- Minimal persistent chrome — just the rxlab mark.

## Non-goals (v1)

- No resume content, tech stack, "beyond resume," contact form, or
  colophon — that is ryanxu.dev's territory, not duplicated here.
- No multi-locale support, even though the rest of this repo is trilingual
  (en/zh-hk/zh-cn). English only for v1. **My call — flag if wrong.**
- No "in development" status badges. All 6 featured apps are already live,
  so the workshop-log status-tag idea from the brainstorm isn't needed here.
- No new domain or DNS zone. Ships as a subdomain of the existing
  `ryanxu.dev` Cloudflare custom domain.

## Anti-goals

Would make this a failure even if it technically works:

- Reading as a clone of the ryanxu.dev projects grid.
- Confusing a visitor into thinking rxlab *is* Quirky. Quirky keeps its own
  distinct brand; it appears here as one of six sections, not the whole
  page, and its section still links out to the separately-branded
  quirky.gg.
- Feeling like a resume or portfolio — no project blurbs, no "built with,"
  no employer-oriented framing anywhere on the page.

## Constraints

- No new domain purchase. Lives at `lab.ryanxu.dev`, a subdomain of the
  domain already bound in this repo's `wrangler.jsonc`.
- Lives in this repo (`personal-site`), not a new one — reuses the existing
  Next.js static-export + Cloudflare Pages/Workers pipeline.
- Only Quirky has real video (`quirky.mp4`). The existing stills for the
  other 5 apps in `public/projects/` are OG-card crops (~630px tall) — too
  low-res to stretch full-viewport and Ken-Burns-zoom without visible
  softness. **Decided: always capture fresh high-res shots for the Ken
  Burns treatment** rather than reuse the existing OG crops — new capture
  work for Courtly, MapleBenefits, Vancouver Bus Map, Neon Keep, and
  Personality is in scope for this build.
- rxlab logo: Canva asset IDs on file are profile-picture IDs, not the
  design IDs needed for export. **Decided: locate the actual Canva design
  (via Canva MCP search) and export the SVG/PNG logo files into this
  repo's `public/` as part of this build** — not a prerequisite the user
  handles separately.

## Decided (from the brainstorm)

- **Visual direction:** mockup option **A, "Overlay"** — full-bleed
  background per section (video for Quirky, Ken-Burns-animated still for
  the rest), large bold type over a scrim, one short evocative sentence
  (not a blurb), a small "Explore →" link to the live app.
- **Palette:** dark, near-black background (~`#05050a`), rxlab's existing
  brand blue (`#5b8bff`) as the single accent, generous whitespace, the
  same bold geometric sans used in the rxlab wordmark.
- **Rhythm:** hero (rxlab mark + tagline: "An independent studio building
  AI-native software for everyday decisions") → one full-viewport section
  per app → closing section with `@heyrxlab` social links and a link back
  to ryanxu.dev.
- **Scroll-snap** per section (CSS `scroll-snap-type`), so the page
  advances section-by-section rather than free-scrolling.
- **Sticky nav:** just the rxlab mark, fades in after the hero is scrolled
  past.
- **All 6 apps, no status badges** — everything shown is live.
- **Per-app content model:** name, one short sentence in showcase voice
  (not resume voice), background treatment, link to the live URL. Drafted
  during the brainstorm as examples:
  - Quirky — "A new daily puzzle, every day. No account, no download."
  - Courtly — "Fill a badminton court in two taps. No sign-up, no
    spreadsheet."
  - Neon Keep — "A dungeon that glows in the dark. Built for one quiet
    evening."
- **Indexing:** indexed normally, no `noindex`. It's a legitimate public
  destination and its showcase-voice copy differs enough from ryanxu.dev's
  resume-voice copy that duplicate-content concern is minor. **My call.**

## Left to the builder

- Final order of the 6 sections. Lean: Quirky first (it has the strongest
  asset — real video — so it makes the strongest opening), then alternate
  playful/utility for rhythm, e.g. Quirky → Courtly → Neon Keep →
  MapleBenefits → Vancouver Bus Map → Personality. Not fixed.
- One-line showcase-voice copy for MapleBenefits, Vancouver Bus Map, and
  Personality (three are drafted above as reference tone).
- Exact subdomain routing mechanism within the existing Next.js +
  Cloudflare Pages/Workers setup (host-based middleware vs. a second
  custom-domain binding routed to a dedicated route group) — mechanical,
  not a design decision.
- Mobile layout behavior: how the overlay treatment stacks on narrow
  viewports, and whether scroll-snap still applies there.
- Exact closing-section wording, and whether the ryanxu.dev link carries
  any credit text or stays link-only.
- Placement of the new ryanxu.dev → lab.ryanxu.dev link (nav vs. footer vs.
  projects section).
- How the fresh high-res captures get taken (e.g. Playwright screenshots of
  each live app at a large viewport) — mechanical, not a design decision.
- Whether to add zh-hk/zh-cn locales later. Not ruled out permanently, just
  out of scope for v1.
