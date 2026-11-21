# Personal site: decisions log

Living record of what was decided and why, so we can pick this back up without
re-deriving it. Update this file as decisions change; don't delete superseded
entries, mark them superseded instead.

## Goal

A personal portfolio site that is interactive/animated on scroll rather than
static, representing who Ryan is and what he's capable of. References for
feel: moonshot.ai (cursor movement), careers.kimi.ai/land-on, apple.ca.

## Stack

- Next.js + React. ~~Deployed to Vercel.~~ **Superseded 2026-08-19: deployed
  to Cloudflare instead** — see "Deployment / hosting" below.
- Motion (`motion/react`) for cursor/magnetic/reveal logic in the real build
  (the design-proposal artifact used vanilla JS + Canvas 2D since no
  framework was needed to prototype the visuals).
- Lenis for page-wide smooth scroll (not yet prototyped; doesn't change the
  direction comparison, deferred to the real build).
- GSAP + ScrollTrigger reserved only if a future section needs true
  scroll-pinning; not used for the base motion (cursor/magnetic/reveal).

## Design direction: Signal (chosen)

Explored 5 directions as a live interactive prototype (see artifact link
below), landed on **Signal**, then refined it based on feedback:

- Palette: warm near-black background (`#100d09`), warm off-white text,
  burnt-orange accent (`#e8703c`).
- Type: Space Grotesk (display) + IBM Plex Mono (metadata/readouts).
- Layout: asymmetric hero (headline + monospace readout side by side),
  data-dense work cards.
- Motion, final combination:
  - Cursor-reactive dot grid (dots brighten/enlarge near the pointer) as the
    background, layered with
  - A rotating GPS-style radar sweep in the upper-right, recolored to the
    accent (was hardcoded orange in an earlier pass, now driven by
    `--accent` so it stays correct if the accent ever changes).
  - Two-part custom cursor: small dot tracks the pointer exactly, a larger
    ring trails with lerped easing, both `mix-blend-mode: difference` so
    they stay visible on any background. Falls back to the native cursor on
    touch devices and under `prefers-reduced-motion`.
  - Magnetic pull on primary/secondary buttons within a proximity radius.
  - Scroll-reveal stagger on cards via `IntersectionObserver`.

Rejected: running Quiet, Kinetic, and Signal as three literal sections on one
page (different accent/font/background per section). Reasoning: it would
break color/theme consistency across the page and read as three unfinished
templates stitched together rather than one coherent identity, which is a
real professionalism risk for a portfolio a recruiter skims in seconds.
Decision instead: one identity (Signal) throughout, vary motion intensity and
layout density *by section* for rhythm (livelier hero, calmer about/resume,
more structured project grid), not the whole palette.

Design-proposal artifact (live prototypes, all 5 directions plus the final
Signal refinement): https://claude.ai/code/artifact/dfd0405c-e22d-4391-88c0-de7544f6c7d4

## Content: resume

Source: local canonical resume package at
`/Users/ryan.xu/Documents/TTPS_Preparation/07_Resume/Resumes/`
(NOT copied into this repo directly — treat that path as source of truth,
pull from it, don't fork a stale copy into the site).

Variant chosen for the public site: **North America General → Cloud/Backend/
Production AI Hybrid**
(`04_NORTH_AMERICA_GENERAL/04_Cloud_Backend_Production_AI_Hybrid/03_ATS_TEXT/
Ryan_Xu_North_America_Cloud_Backend_Production_AI_Hybrid.txt`).

Reasoning: broadest audience, blended backend + applied AI positioning, best
fit for a personal site meant to show range rather than target one specific
regional/role posting.

## Content: projects (7 confirmed)

Public GitHub repos (github.com/ryanzhxu):
- `finance-monorepo` — analyst/screener service, Cloudflare Worker API,
  deployed React/Vite frontend.
- `ai-learning-inbox` — captures AI-related social posts, turns them into
  short summaries and why-it-matters notes.
- `badminton-scheduler` — badminton rotation scheduler, live web app.

Private GitHub repos (include on the site, but write original public-facing
blurbs rather than reusing internal README text, since those reference
internal framing not meant for outside readers):
- `career-intel` — career intelligence platform, searches authorized job
  sources, evaluates eligibility with hard gates before similarity matching.
- `personal-finance-hub` — balance-sheet-first personal finance app.
- `position-lens` — read-only portfolio review worker, deterministic
  after-close review from a snapshot, not a trading system.
- `threads-autoposter` — drafting/scheduling/publishing Threads posts with
  Gemini-generated copy, Meta OAuth wiring.

Explicitly excluded (user's call): public-post-image-downloader,
regtech-kyc-aml, local-llm-games, portfolio-workbench, sift, titletrail.

## Project interactivity: "try it live" vs. demo vs. link-only (decided)

Ryan asked whether project frontends could be embedded as microfrontends so
site visitors can click and actually try them, not just read a description.
Decided **not** to build real microfrontend architecture (Module Federation
etc.) — unnecessary complexity for a portfolio. Instead, per-project:

- **`finance-monorepo` — embed live.** Its frontend is already public at
  `https://finance-web-ui.pages.dev` (Cloudflare Pages), a market-research/
  screener tool with no personal data exposed. Safe to iframe on click (lazy,
  not eager-loaded) or link out to directly. Iframe feasibility (whether the
  deployment's response headers even allow framing) still needs a quick
  check — see task list below.
- **`badminton-scheduler` — link out, don't embed interactively.** Frontend
  is live at `https://trulioo-badminton.onrender.com` (a Render static site,
  separate from its Cloudflare Worker API). It's public, but it's Ryan's
  actual badminton group's real schedule — embedding it as "try it" would
  let a stranger edit real data. Link to it as a live example instead of
  making it interactively embedded.
- **`career-intel`, `personal-finance-hub`, `position-lens`,
  `threads-autoposter` — demo only, never live.** These touch real personal
  data, real billing (Stripe on `career-intel`), or real third-party OAuth
  (`threads-autoposter` posts to Ryan's actual Threads account). A recorded
  demo (screenshot sequence or short clip) shows the same capability with
  zero exposure risk and far less engineering than a safe sandboxed demo
  mode would take.
- **`ai-learning-inbox` — demo only.** Labeled "private internal tool" in
  its own README; same reasoning as above.

**Separate finding surfaced while researching this (not yet acted on,
needs Ryan's decision):** four of the "private" tools currently have their
default platform URL publicly reachable even though they're meant to be
private:
- `ai-learning-inbox.rxlab.workers.dev` (Cloudflare Worker subdomain enabled)
- `personal-finance-hub.rxlab.workers.dev` (same)
- `position-lens.rxlab.workers.dev` (same)
- `threads-autoposter.rxlab.workers.dev` (same) — also has a second public
  URL at `https://threads-autoposter.onrender.com` (Render web service)

This is unrelated to the portfolio site itself, but worth flagging: anyone
who guesses or finds these URLs can currently reach the apps. Whether that
matters depends on what's actually reachable pre-authentication — not fixed
here, since disabling a `workers.dev` subdomain or taking a Render service
private is an infrastructure change with its own side effects (e.g. OAuth
callback URLs may depend on the public Render URL for `threads-autoposter`),
and that's Ryan's call, not something to change unilaterally.

## Content: "Beyond the resume" section (new)

Sourced from Ryan's Notion Career Evidence database (data source
`collection://b99c2a35-9be7-485c-a3c0-2fe308c58240`), filtered to
`External Safety = Safe` only (61 entries total), then cross-checked against
the chosen resume variant to remove anything already covered there.

9 items survived as genuinely new material (all "High" confidence, none
carrying the `Metric Status: Exact but sensitive` flag, so no numbers need
softening), grouped into 3 clusters:

**Engineering judgment**
- Predicted a per-test timing effect before implementing it, confirmed the
  measured result matched.
- Ran a related performance experiment that produced no timing benefit,
  reported that honestly.
- Retracted an AI-sourced bug report after verifying the agent had analyzed
  a stale branch.
- Diagnosed an intermittent cancellation-test failure by measuring both code
  paths directly and fixing the underlying race instead of adding retries.

**Signal and noise**
- Changed error-log severity defaults so future error codes stay quiet
  unless deliberately classified as alert-worthy.
- Corrected timeout test scenarios to exercise the real client-timeout path
  rather than only mocked delay behavior.

**Systems and influence**
- Built a reusable scenario-alignment audit workflow spanning canonical
  docs, mock routing, Cypress calls, and assertions.
- Authored the initial UBO Agent guidance and AI-engineering workflows;
  peers later maintained those artifacts as provider/timeout/recovery/
  summary/source-collection behavior evolved.
- Influenced technical decisions through dependency mapping, explicit
  tradeoffs, reproducible investigation, and code review, including
  correcting course when evidence changed.

Section name (chosen from 4 proposed options): **Beyond the resume**.

Items with `Metric Status: Exact but sensitive` (13%/48%/57-execution CI
number, 56/56 regression-gate story, "production generative-AI service"
security work) were excluded from this section because they duplicate
existing resume bullets, not because of the sensitivity flag — worth
remembering if the resume wording ever changes and one of them stops being a
duplicate.

## Mobile requirements

Explicit requirement from Ryan (not just a nice-to-have): the majority of
mobile screens should be able to fit and browse the page without issue. This
raises the bar beyond the implementation plan's original "single-column
fallback at 860px" — it means real testing across common mobile widths
(~360-430px: standard Android and iPhone widths), not just one breakpoint
assumption. Also implies:

- No horizontal scroll or overflow on any section, including the asymmetric
  Signal hero and the monospace readout list.
- A real mobile nav pattern needs to be decided (the plan didn't specify one
  yet — likely a simple hamburger/collapse, not carried over from desktop's
  sticky pill nav).
- The motion pieces (cursor, magnetic buttons) already disable on
  `pointer: coarse` per the implementation plan, so they won't interfere on
  phones — but the background canvas and scroll-reveal still need to look
  right on small screens, not just "not break."
- This becomes an explicit milestone/verification step when implementation
  resumes, not an afterthought pass at the end.

## Domain

Decision: a real, explicit domain is preferred over a default Vercel/
Cloudflare subdomain, since this is a personal/professional site.

Researched via RDAP (Google's registry for `.dev`, Verisign for `.com`) and
classic WHOIS (`.io`, `.me`) on 2026-08-18:

| Domain | Status |
|---|---|
| `ryanxu.dev` | **Available** |
| `ryanzhxu.dev` | Available |
| `ryan-xu.dev` | Available |
| `ryanzhxu.com` | Available |
| `ryanxu.com` | Taken (registered via Alibaba Cloud) |
| `ryanxu.io` | Taken |
| `ryanxu.me` | Taken |

**Recommendation: `ryanxu.dev`.** It's available, it's the shortest/cleanest
option, and it already matches Ryan's existing email identity
(`ryanxu.dev@gmail.com` — the email's local part literally is this string),
so it reinforces an identity he's already using rather than introducing a
new one. `.dev` is also a purpose-built TLD for developers (HSTS-preloaded,
HTTPS-enforced by the registry, no bare-HTTP footgun) and reads naturally
for a software engineer's personal site.

**Registered 2026-08-19 via Cloudflare Registrar.** Confirmed live via the
Cloudflare API: `registrationActive`, registrar Cloudflare, nameservers on
Cloudflare. Term is **1 year** (expires 2027-08-19) with **auto-renew off**
— not the 10-year/always-on-auto-renew setup discussed earlier, likely the
registrar's default at checkout rather than a deliberate choice. Flagged for
Ryan to confirm/fix (either extend the term or at minimum turn on
auto-renew, so it doesn't lapse silently before the site is even live).

Not yet done: pointing `ryanxu.dev` at the deployment. Now simpler than
originally planned — the domain is already registered at Cloudflare with
Cloudflare nameservers, so attaching it to a Cloudflare Worker is a custom-
domain binding on the same account rather than a cross-provider DNS setup.

**Reference facts from the domain discussion, for later:**
- ICANN caps any single domain registration term at **10 years max**, for
  every gTLD including `.dev` — this is a hard registry rule, not a
  registrar choice. "Permanent-looking" domains like google.com just never
  let the registration lapse; there's no such thing as buying a domain
  outright.
- Cloudflare Registrar sells at-cost with no markup — confirmed live via
  their own API: `ryanxu.dev` registration and renewal both price at
  **$12.20 USD/year flat**, so a price never jumps at renewal the way it
  can with intro-rate registrars.

## Deployment / hosting: Cloudflare (chosen, supersedes Vercel)

Ryan asked on 2026-08-19 to deploy to `ryanxu.dev` via Cloudflare instead of
Vercel, and to have the deploy happen automatically rather than as a manual
step. This supersedes the original Vercel line in "Stack".

Why it's a good swap: `ryanxu.dev` is already registered at Cloudflare
Registrar with Cloudflare nameservers (see "Domain"). Hosting on the same
account makes the custom-domain binding a one-step operation instead of
delegating DNS to a second provider. Cloudflare is also already in use
elsewhere in this portfolio — `finance-web-ui.pages.dev` (the project that
gets embedded live) and the `rxlab.workers.dev` tools all run there.

**Build target — CONFIRMED BY RYAN 2026-08-19: option A, static export.**

- **A (CHOSEN): Next.js static export → Cloudflare Workers static
  assets.** `output: 'export'` in `next.config`, upload the built `out/`
  directory. Every piece of the Signal design is client-side (cursor dot
  grid, radar sweep, magnetic buttons, IntersectionObserver reveal, the
  finance-monorepo iframe), so nothing needs a server. Simplest possible
  deploy, effectively no runtime failure modes.
- **B: Full Next.js on Workers via `@opennextjs/cloudflare`.** Keeps SSR,
  ISR, route handlers, middleware available. Costs an adapter dependency,
  Node-compat flags, a bigger build, and adapter-version-drift risk.

Migrating A → B later is a config change, not a rewrite, so starting at A
does not paint us into a corner.

**"Automatically" — what that means concretely.** Two mechanisms, not
mutually exclusive:
- Git-connected builds: connect the GitHub repo to Cloudflare, push to
  `main` triggers a build + deploy. This is the closest equivalent to the
  Vercel model originally assumed, and it depends on the GitHub repo
  question below being settled first.
- `wrangler deploy` from local / GitHub Actions: works without waiting on
  the repo decision, useful for the first deploy.

Ryan authorized the deploy itself in advance ("deploy this on ryanxu.dev
automatically"). Note that first-time DNS binding of the apex domain is an
outward-facing change that makes the site publicly reachable at his real
name — worth a final confirm at the moment it happens, not treated as
open-ended authorization for unrelated infrastructure changes.

## GitHub repo (this project)

Decision: yes, create one. Two reasons: the auto-deploy model expects a
connected GitHub repo (push to `main`, auto-deploy) rather than a manual
upload step — originally reasoned about Vercel, equally true of Cloudflare's
git-connected builds — and a personal site is exactly the kind of project
worth being public — unlike the finance/private tools, there's nothing sensitive in it.

Recommended: **public**, name `ryanzhxu/personal-site` (or
`ryanzhxu/ryanxu-dev` to mirror the domain) — matches the naming pattern of
Ryan's other repos. **Not yet created** — needs Ryan's explicit go-ahead on
name + visibility before anything gets pushed anywhere, since creating a
remote repo and pushing is a shared/external action.

## Repo split (done 2026-08-19)

The planning docs and the site code now live in two separate repos, because
this one contains material that must never enter a public git history: the
reachable `*.rxlab.workers.dev` URLs, an employer name, a Notion data-source
id, local resume paths, and career-evidence reasoning. Deleting files from a
public repo would not remove them from history, so the split happened before
either repo got a remote.

- `personal-site-planning/` (this repo) — PRIVATE. Keeps the full original
  history; all 8 commits were docs anyway.
- `personal-site/` — the Next.js site, started with a **fresh** history so
  none of the above was ever committed there. Intended to be public.

The old `personal-site/.git` and its working files were moved aside rather
than deleted; the authoritative copy is this repo.

## Scaffold status (2026-08-19)

Built and committed in `personal-site/` as one commit. Next.js 16.3 / React
19.2, Tailwind v4, Motion, Lenis — conventions matched to `career-intel`.

Working and verified:
- Signal hero: dot grid + radar sweep, asymmetric headline/readout, magnetic
  CTAs, custom two-part cursor, staggered scroll-reveal.
- Work grid with all 7 projects; finance-monorepo embeds live on click
  (verified the iframe loads and is sandboxed), others link out or show a
  still. Badminton card uses the cropped thumbnail.
- `/resume` route, contact section, sticky nav.
- Mobile: no horizontal overflow at 360 / 390 / 430px, grids collapse to one
  column. This was the explicit requirement, so it was measured, not assumed.
- typecheck, lint, and production build all clean; output is fully static.

Two bugs found and fixed during verification, both worth remembering:
1. In-page anchor links did nothing. `next/link` calls `preventDefault()` to
   run its own routing, and Lenis has taken scrolling away from the browser,
   so nothing scrolled. Fixed with a capture-phase click handler that hands
   same-page hash links to `lenis.scrollTo`. The handler must NOT skip on
   `event.defaultPrevented` — that flag is already true by then, and testing
   for it is exactly what breaks it.
2. Do not import `lenis/dist/lenis.css`. It contains
   `.lenis.lenis-smooth iframe { pointer-events: none }`, which would make
   the live finance-monorepo embed unclickable.

Also worth knowing for future debugging in this setup: an occluded Chrome tab
reports `visibilityState: "hidden"` and the browser suspends
`requestAnimationFrame` entirely. Anything driven by rAF — Lenis, the canvas —
appears completely broken while measured that way. Frames can be pumped
manually (`lenis.raf(t)` with synthetic timestamps) to test the logic.

## Deployment status: STAGED, not yet on the real domain

**Live at https://personal-site.rxlab.workers.dev** as of 2026-08-19.
Cloudflare Workers static assets, deployed with `npm run deploy` (which runs
`next build` then `wrangler deploy` against `./out`). Wrangler was already
authenticated as ryanxu.dev@gmail.com — no login step was needed.

`ryanxu.dev` is **not** bound yet and still resolves to nothing. That binding
was deliberately left as a separate, explicitly-confirmed step, since it is
what makes the site publicly reachable under Ryan's real name.

Verified live: `/` and `/resume/` return 200, the PDF and project images
serve correctly, unknown paths return the custom 404 page, all headers from
`public/_headers` are applied (CSP, HSTS, X-Frame-Options DENY, nosniff,
Referrer-Policy, Permissions-Policy), and the finance-monorepo iframe loads
inside the work card with no CSP violation — the `frame-src` allowance for
`finance-web-ui.pages.dev` is correct.

Note the deployment 404s for roughly the first minute after upload while the
`workers.dev` route propagates. That is expected, not a failed deploy.

To bind the domain when Ryan gives the go-ahead: add a `routes` entry with
`custom_domain: true` for `ryanxu.dev` (and optionally `www`) to
`wrangler.jsonc`, then redeploy. Same Cloudflare account holds the registrar
and the nameservers, so no external DNS step is involved.

## Resume content and contact details (settled 2026-08-19)

- **Variant:** North America General → Cloud/Backend/Production AI Hybrid, as
  originally chosen. Worth noting for the future: this file is **byte-identical
  to the Bay Area variant of the same name** (verified with `diff`), so the
  regional folder makes no difference for this particular variant. Both carry
  the "Open to relocate to the United States" line.
- **Transcribed into the repo** at `src/content/resume.ts`, verbatim. The
  canonical package stays the source of truth; a resume update means re-copying
  by hand.
- **Phone number: omitted from the public page.** Ryan's call. A number on a
  crawled page gets scraped; email plus GitHub are the contact routes. Verified
  absent from the built export and from tracked source, not just from the page.
- **PDF: hosted** at `public/resume/Ryan_Xu_Resume.pdf`, with a download button.
  Ryan accepted that the PDF itself still contains the phone number, so anyone
  who downloads it gets the number. If that ever stops being acceptable, the fix
  is a separate PDF variant, not a site change.
- **Public contact email confirmed:** `ryanxu.dev@gmail.com`.
- **Badminton live link confirmed** as `https://trulioo-badminton.onrender.com/`
  (verified reachable, HTTP 200). The employer-branding concern on that
  destination was raised and accepted; the card thumbnail stays cropped.

### Access note for future sessions

`~/Documents` is blocked for this process by **macOS TCC**, not by the agent
sandbox — `ls ~/Documents` fails even with sandboxing disabled, so it cannot be
granted in conversation. The workaround that worked was Ryan dragging the folder
in Finder into a repo-local, gitignored `resume-dropbox/`. The permanent fix
would be granting Full Disk Access to the terminal app.

`resume-dropbox/` is gitignored and safe to delete once the resume is stable.

## Mobile nav (decided during implementation)

No hamburger. There are only four destinations and they fit as one compact row
at 360px, so a disclosure menu would add a JS state machine and a focus trap to
hide four short words. Verified: no horizontal overflow at 360 / 390 / 430px.

## Round 2 requests (raised 2026-08-19, mostly undecided)

Ryan raised seven items after reviewing the staged deploy. Only one was an
instruction; the rest are open questions.

**Done — project cards open the live app in a new tab.** Replaces the
click-to-load iframe embed, whose small preview button was an awkward click
target. The whole card is the click target for a project with a live URL; the
footer keeps only the Source link. Implemented as a stretched overlay anchor,
since an anchor cannot nest inside the footer's anchor. This supersedes the
"embed finance-monorepo live" decision. Nothing is embedded now, so the
`Presentation` type lost its `embed` value and the CSP lost its `frame-src`.

**Open — light/dark toggle.** Feasible but it is a second design, not a
switch. Signal is dark-committed. Hard finding: **`#e8703c` on white measures
3.08:1, which fails WCAG AA for text** (it passes at 6.29:1 on the dark
ground). A light mode needs a darker accent for text, not the same token.
Also: the canvas dot colour is a hardcoded rgb triple and would have to become
theme-aware, and a static export needs an inline pre-paint script reading
localStorage to avoid a flash of the wrong theme.

**Open — English / Traditional Chinese switch.** The routing is the easy part
(static export cannot use Next's built-in i18n, so use `/` and `/zh-Hant/`
route segments with `generateStaticParams`). The real costs: Space Grotesk and
IBM Plex Mono have **no CJK coverage**, so a Noto TC face is required and the
monospace-readout look does not carry into Chinese the same way; the resume
bullets are claims about real work, so a translation needs Ryan's review, not
just a good draft; and every future content change doubles.

**Open — hover-to-preview clips on project cards.** Understood as the YouTube
hover-preview pattern. Code is routine (muted, playsinline, `preload="none"`,
hover-intent delay, pause and reset on leave, no autoplay under reduced
motion, tap-to-open on touch). **The blocker is content: there are no clips.**
The three public apps can be recorded safely. The four private tools would
need recordings staged with fake data, which is real work and carries the same
exposure risk that made them demo-only in the first place.

**Heads up — a minigame hub project is coming.** Ryan is building it and wants
it on the site. Not yet named, no repo, not yet deployed. Worth noting: a
minigame hub is the one project that would genuinely justify an embedded
"try it here" experience, which is exactly the capability just removed. If it
ships public and safe, revisit embedding for that one card.

**Open — type scale.** Three options put to Ryan at Current / +12.5% / +25%.
Recommendation is +12.5%: the hero is already large and the real readability
issue is the 14px monospace body, which reads smaller than a sans at the same
size. +25% starts pushing the hero toward awkward wrapping on a 13-inch
laptop.

Comparison artifact (live cursor demos + type scale):
https://claude.ai/code/artifact/1efa3380-6a6b-4ca2-904a-ca99720615b9

**Open — cursor alternative.** Six live options built for comparison: the
current dot+ring, an instrument reticle (closest to the radar language already
in the hero), snap-to-target, a comet trail, a spotlight that lights the dot
grid, and the plain system cursor.

## Localisation spec (requirements settled 2026-08-19, not yet built)

Target: **Hong Kong roles specifically.** This drives everything below.

### Hong Kong Traditional is not Taiwan Traditional

Same characters, different vocabulary — and the divergence lands squarely on
software-resume terms. Use HK forms:

| English | HK (use this) | Taiwan (do not) |
|---|---|---|
| software | 軟件 | 軟體 |
| hardware | 硬件 | 硬體 |
| network | 網絡 | 網路 |
| data | 數據 | 資料 |
| project | 項目 | 專案 |
| quality | 質素 | 品質 |

`lang="zh-Hant-HK"`, and **Noto Sans HK** rather than Noto Sans TC — it carries
HKSCS glyph forms. Space Grotesk and IBM Plex Mono have no CJK coverage at all,
so the monospace-readout look does not survive into Chinese unchanged; that is
a design decision still to make, not a font swap.

**CORRECTION (2026-08-19).** An earlier claim here — that HK vocabulary
aligns closely with mainland usage, making zh-Hant-HK → zh-Hans "largely
mechanical character conversion" — was **overstated**. Ryan pushed back and
he was right. Researched properly:

HK matches mainland on some terms and diverges on others, so a character
converter alone produces wrong Simplified copy.

| English | Hong Kong | Mainland | Taiwan | HK = mainland? |
|---|---|---|---|---|
| software | 軟件 | 软件 | 軟體 | yes |
| hardware | 硬件 | 硬件 | 硬體 | yes |
| internet | 互聯網 | 互联网 | 網路 | yes |
| smartphone | 智能手機 | 智能手机 | 智慧型手機 | yes |
| social media | 社交媒體 | 社交媒体 | 社群媒體 | yes |
| **quality** | **質素** | **質量** | 品質 | **no** |
| **resolution** | **解像度** | **分辨率** | 解析度 | **no** |
| **laptop** | **手提電腦** | **笔记本电脑** | 筆記型電腦 | **no** |
| **blog** | **網誌** | **博客** | 部落格 | **no** |

Practical consequence: HK-first is still the right order, but zh-Hans needs a
real vocabulary pass on top of character conversion. Budget for it; do not
run OpenCC and call it done.

**Also found, and directly useful:** Hong Kong professional and UI writing
routinely code-switches — English technical terms are left in English rather
than translated. Taiwan writing prefers fully-Chinese expressions. So the HK
copy should keep terms like "backend", "API", "CI" in English rather than
inventing Chinese equivalents. That matches how a HK engineer actually writes.

Sources: Wikipedia "Hong Kong written Chinese"; "Comparison of national
standards of Chinese"; kargn.as HK-vs-TW UI localisation writeup.

### Settled with Ryan

- **Scope: everything except the resume bullets.** Nav, hero, project blurbs,
  and Beyond-the-resume get translated; `/resume` prose stays English.
  Ryan chose this knowing it reads slightly oddly (Chinese site, English
  resume). Mitigation to build: a short Chinese line at the top of the resume
  page saying the resume is kept in English, so it reads deliberate.
- **Name: "Ryan Xu" in every locale.** An earlier decision had the Simplified
  page use Ryan's Chinese name. **Reversed 2026-08-23 at his request: the
  Chinese name is removed from the site entirely.** Do not reintroduce it.
  Note the name still exists in this repo's git history from when it was
  recorded, which is one more reason this planning repo stays private.
- **English stays the primary version.** Ryan corrected an assumption that HK
  was the main target: `/` is canonical, the Chinese locales are secondary.
  This also means HK CVs are English by default, so the planned "this resume
  is in English" note on the Chinese resume page is unnecessary — dropped.
- **PDF: the existing English PDF on every locale.** No Chinese resume
  document to author. Never machine-translate a resume PDF.
- Ryan will review the translations; drafts are expected, not final copy.

### Implementation shape

Static export cannot use Next's built-in i18n, so: `src/app/[locale]/…` with
`generateStaticParams` emitting `en` and `zh-hk` (later `zh-cn`), typed
dictionaries under `src/content/i18n/`, a locale switcher, and `hreflang`
alternates in metadata. Project names and repo names stay English — they are
proper nouns.

## Typeface research: the MTR font (answered 2026-08-19)

Ryan asked whether the MTR's Traditional Chinese font could be used.

**Short answer: no, and it would not work even if licensable.**

- The real thing is **港鐵宋體 / MTR Sung**, designed by Sammy Or (柯熾堅) in the
  1980s. It is **fully owned by MTR Corporation** and covers roughly **200
  characters** — only what station-name signage needs. It is a display face
  for a fixed word list, not a text face, so it could never set body copy.
- Commercial revivals exist and are **paid**: justfont's "Metro Sung", and the
  independent **MetroSung / 鐵宋** project by Ko Chi Kin Studio (explicitly not
  affiliated with the MTR). Neither publishes plain webfont terms — justfont
  requires a separate licence enquiry for web embedding.

**Recommended free alternative: Chiron Sung HK (昭源宋體).**
- **OFL-1.1**, free for commercial use, **already on Google Fonts**, so it
  loads through the same `next/font/google` path as the existing faces and
  self-hosts into the build (no CSP change needed).
- Same Song/Ming lineage as MTR Sung, so it carries the same character.
- Uses **HK glyph forms and HKSCS coverage** — the actual thing that makes
  type look correct in Hong Kong rather than imported from Taiwan.
- Verified live: the Google Fonts CSS API returns 200 for Chiron Sung HK,
  Chiron Hei HK, and Noto Sans HK.

Design caveat: MTR Sung is signage. A Song/serif face set small on screen is
harder to read than a Hei/sans. Suggested split — **Chiron Sung HK for
headings** (the MTR nod, where it belongs) and **Chiron Hei HK or Noto Sans
HK for body**.

## Orbit — the minigame hub (inspected 2026-08-19)

Local only, at `/Users/ryan.xu/Developer/orbit`. Still being built.

- Pure client-side, **no build step, no backend, no API keys**. Verified: no
  outbound network calls anywhere in `apps/` or `common/`.
- Hub plus 8 apps: Vibe Check, Glow-Up Studio, Cosmic, Pulse, Great Circle,
  Ticker Tape, Skyline, FIRE Lab. Several are daily puzzles seeded from the
  calendar date.
- **Not deployed** — confirmed no `orbit` Worker exists on the Cloudflare
  account.

This is the one project that genuinely earns an embedded "play it here" on the
portfolio: nothing personal, nothing authenticated, nothing to break.

**Two things to handle when it gets embedded:**
1. `apps/glowup` calls `getUserMedia` (on-device selfie analysis). The site's
   `Permissions-Policy` header currently sets `camera=()`, which disables the
   camera outright — an embedded Glow-Up would silently fail. Embedding needs
   both a relaxed Permissions-Policy and `allow="camera"` on the iframe. Worth
   asking whether that app should simply be excluded from the embed instead.
2. Embedding re-introduces `frame-src`, removed from the CSP when the
   finance-monorepo iframe was dropped.

## Vocabulary sourcing — provenance and two corrections (2026-08-19)

Ryan asked where the HK / mainland / Taiwan vocabulary differences came from.
Auditing the table honestly:

**Properly sourced and verified:**
- 軟件 / 軟件 / 軟體 — zh.wikipedia 漢語地區用詞差異列表, and the kargn.as
  HK-vs-TW writeup.
- **解像度 (HK) vs 分辨率 (mainland) vs 解析度 (TW)** — zh.wikipedia, which
  gives HK/Macau its own column. Verified.
- **質素 (HK) vs 質量 (mainland) vs 品質 (TW)** — Wiktionary's 質素 entry
  carries an explicit "(Hong Kong)" label on the "quality" sense, with a
  dialectal-synonym table. Verified.
- 互聯網 / 互聯網 / 網際網路 — zh.wikipedia.

**Corrections to what was told to Ryan:**
1. The mainland forms given for *smartphone*, *social media*, and *blog* were
   not sourced. The kargn.as article compares **Hong Kong against Taiwan
   only** and explicitly does not cover mainland usage. Those mainland cells
   came from the assistant's own knowledge but were presented as sourced.
2. The *laptop* row was wrong. zh.wikipedia lists **手提電腦 among the
   mainland forms** alongside 筆記本電腦, so it does not demonstrate HK
   diverging from mainland at all.

**Net effect:** the conclusion survives — 解像度 and 質素 both show HK
diverging from mainland, so character conversion alone still yields wrong
Simplified copy — but it rests on two verified rows, not eight. Do not repeat
the wider claim without checking each term.

Note zh.wikipedia groups Hong Kong with Macau (港澳) rather than giving HK its
own column, which limits how much can be read off it for HK specifically.

## Standing rule: follow Hong Kong local practice

Ryan's instruction, 2026-08-19: **always follow HK local practices** for the
Chinese content. Concretely, and confirmed by the research:
- Keep English technical terms in English (backend, API, CI, React). HK
  professional and UI writing code-switches; Taiwan writing prefers fully
  Chinese equivalents. Do not invent Chinese terms for tooling.
- Use HK vocabulary, never Taiwan's: 軟件 not 軟體, 解像度 not 解析度,
  質素 not 品質, 網誌 not 部落格, 互聯網 not 網際網路.
- HK CVs are English by default, so the English resume on the Chinese pages
  needs no apology or explanatory note.

## CJK type treatment (options put to Ryan 2026-08-19)

Study artifact, real HK copy in four treatments:
https://claude.ai/code/artifact/ad9a63b7-4c90-4dc7-ba23-a9400c5e9b4c

- **A (recommended)** — Chiron Sung HK headings + Chiron Hei HK body. Sung
  carries the Hong Kong character where it is seen large; Hei keeps
  paragraphs readable.
- **B** — Chiron Hei HK throughout. Safe; matches the English pages' weight.
- **C** — Chiron Sung HK throughout. Most distinctive, most tiring to read.
- **D** — Noto Sans HK throughout. Works, but discards the reason to pick a
  HK face at all.

**The monospace problem, which no treatment avoids:** IBM Plex Mono has no CJK
glyphs, so any Chinese inside the readout strip falls back to a system face —
two unrelated faces on one line. Resolution: CJK renders in Chiron Hei HK and
monospace is reserved for Latin values only, which is where HK code-switching
leaves English anyway. Awaiting Ryan's pick.

## Orbit embedding: exclude Glow-Up

Ryan's decision, 2026-08-19: **`apps/glowup` is excluded from the embedded
build.** It is the only app calling `getUserMedia`, so excluding it means the
site's `Permissions-Policy` can keep `camera=()` and the iframe needs no
camera allowance. The other seven apps embed with no permission changes.

## Localisation: BUILT (2026-08-19)

Treatment A chosen. All three locales live on the staging deploy.

Routes: `/` (en, canonical) · `/zh-hk/` · `/zh-cn/`, each with a `/resume/`.
Explicit route segments rather than a `[locale]` param, because static export
supports neither rewrites nor middleware, and English had to stay at `/`.

**Findings worth keeping:**

1. **`next/font` does fetch CJK, but the cost is enormous.** 240 `.ttf`
   slices, ~42MB on disk, and roughly 500KB of unicode-range CSS per family
   pair. Declared in the root layout, that stylesheet shipped on the **English**
   pages too. Fixed by importing the fonts only from the localised route
   layouts. English CSS: 22.6KB. zh-hk: 519KB. zh-cn: 386KB.
2. **Keep each locale's fonts in their own module.** Both pairs in one file put
   them in one chunk, so every Chinese page downloaded both (882KB each).
   Separate modules fixed it.
3. **Simplified must not use the Hong Kong faces.** HK and mainland draw some
   characters differently, so `zh-Hans` uses Noto Serif/Sans SC (GB forms)
   while `zh-Hant-HK` uses Chiron Sung/Hei HK. Setting Simplified in a HK face
   is the same category of error as setting HK copy in a Taiwan face.
4. **`<html lang>` cannot vary per route** under static export — the root
   layout owns it. Each locale declares `lang` on the subtree it renders, and
   `hreflang` alternates carry the signal for search engines. Assistive tech
   honours the nearest `lang`, so this is correct for screen readers.
5. **CJK headlines need `line-break: strict` and a smaller size.** Without it
   the browser broke 金/融 across lines. `text-wrap: balance` does not help —
   it evens line lengths, it does not prevent a break inside a compound.
6. Monospace is applied only to strings with no CJK characters (see
   `src/lib/script.ts`), since Plex Mono has no CJK glyphs. This is what keeps
   `Backend / Platform` in mono while the Chinese around it uses Hei.

**Caught while verifying:** adding the three-item language switcher pushed the
header past 390px, inside the required phone range. The header now wraps.

**Still open:** the export is ~57MB, almost all CJK `.ttf` slices. Browsers
only fetch the slices they need, so user-facing cost is bounded, but deploys
are slow. Subsetting to the characters actually used (the Chinese copy is a
known, small set) would cut this to a few hundred KB. Worth doing before
launch, not blocking.

**Translations are drafts pending Ryan's review.**

## LIVE at ryanxu.dev (2026-08-19)

Bound with a `custom_domain` route in `wrangler.jsonc`, apex only. Verified on
the real domain: all six pages 200, PDF serves, custom 404, and every security
header from `public/_headers` applied.

- **www is deliberately unbound.** A second hostname serving identical pages
  splits the site across two origins for no gain, and canonical URLs already
  point at the apex.
- **Side effect: the workers.dev route is now disabled**, so
  `personal-site.rxlab.workers.dev` returns 404. Binding a custom domain turns
  it off. Anyone with that URL bookmarked needs the new one.
- `.dev` is HSTS-preloaded at the TLD, so browsers force HTTPS regardless.

**Auto-renew stays OFF** — Ryan's decision, reaffirmed after the risk was
raised. Term expires 2027-08-19. Not to be re-litigated; just know the domain
lapses unless renewed manually.

## Orbit added as the eighth project

Live at **https://playorbit.pages.dev/** — Orbit shipped while this was being
built. Checked for framing restrictions: none, so it stays embeddable if an
embed is ever reintroduced. Added as a normal card (opens in a new tab), with
blurbs in all three locales and a captured thumbnail. Project count copy went
from seven to eight in each dictionary.

## Orbit promo clips: reviewed, and they are not demos

Eight clips at `/Users/ryan.xu/Developer/orbit-promo/out`, one per app.

Technical: **1080x1920 portrait (9:16)**, 10.0s each, H.264 + AAC audio,
~2.1-2.3MB each, 17MB total.

**Finding — these are advertisements, not demonstrations.** Frames sampled at
3s, 6s, 7s, 8s and 9s (via AVFoundation, since the browser tab freezes) show
the same composed promo card throughout with only a slow zoom: app icon,
name, tagline, a Wordle-style result grid, a "Play free" button, and the
`playorbit.pages.dev` URL. **No gameplay is shown at any point.**

Consequences:
1. They do **not** satisfy the original request — hover previews that show how
   an app works. Nothing in them shows an app working.
2. Two format mismatches: they are 9:16 portrait against 16:10 landscape
   cards, and they carry an audio track that must be muted for autoplay.
3. They are extremely inefficient for what they contain — 2.2MB of video for
   what is effectively one static image with a zoom. A still would do the same
   job at roughly 5% of the weight.

**What they are genuinely good for:** an Orbit showcase strip presenting them
as phone-shaped cards, which is what they were designed to be, and which suits
a mobile-first app hub. Recommended, but it is a different feature from the
hover-preview request and should be decided as one. Not built — awaiting Ryan.

## Answer: a private repo does NOT block auto-deploy

Cloudflare's GitHub integration connects to private repositories through the
Cloudflare GitHub App. Repository visibility is irrelevant to git-connected
builds. The public-vs-private question is purely about whether the code is a
public work sample.

## Font subsetting: DONE (2026-08-19)

The CJK faces are now self-hosted subsets containing only the characters the
dictionaries use, loaded through `next/font/local`.

| | before | after |
|---|---|---|
| export total | 57 MB | **3.7 MB** |
| font files | 240 | **17** |
| font bytes | 42 MB | **1.2 MB** |
| zh-hk CSS | 519 KB | **23.4 KB** |
| zh-cn CSS | 386 KB | **23.5 KB** |

zh-hk uses 393 distinct CJK characters, zh-cn 407 — against Google's ~20,000.

Two scripts live in the repo and are wired to npm:
- `npm run fonts:subset` — regenerates the subsets from the dictionaries.
  **Must be re-run whenever Chinese copy changes**, or new characters render
  as blank boxes.
- `npm run fonts:check` — fails if the dictionaries contain a character the
  committed subsets do not cover. Deliberately not part of `npm run build`, so
  a checkout without fonttools can still build.

Source fonts (~120MB of variable TTFs from google/fonts, all OFL) are
gitignored under `.font-sources/`.

**Trap worth remembering:** `next/font/local` names the CSS `font-family` after
the *variable it is assigned to*. Consts named `serif` and `sans` produced
families literally called "serif" and "sans", colliding with the CSS generic
keywords. Always give these consts unambiguous names.

## Hover-to-preview clips: component built, awaiting recordings

Ryan chose **(b) — record real gameplay clips**, not the portrait promo clips.
The component is built and deployed; a project gains a preview simply by
setting `clip` on its entry in `projects.ts`. Nothing changes until clips
exist, so this is safe to sit in place.

Behaviour: 180ms hover intent before anything downloads, `preload="none"`,
muted/loop/playsInline, no preview on coarse pointers (tapping opens the real
app, which is better) or under reduced motion, and the still stays in the DOM
for crawlers. CSP needed no change — `media-src` falls back to
`default-src 'self'` and the clips are self-hosted.

**What is still needed from Ryan: the recordings.** Guidance:
- **Landscape**, roughly 16:10, to match the cards. The existing promo clips
  are 9:16 portrait and cannot be used here.
- **3-6 seconds**, showing the app *being used* — a hand playing a round, a
  screener returning results. Title cards show nothing.
- Muted or silent; audio is stripped at playback anyway.
- Target a few hundred KB each. H.264 MP4 is fine; a WebM alongside is
  optional.
- Drop them in `public/projects/` and set `clip` on the project.

Orbit is the easiest to record — pure client-side, nothing personal on screen.
The four private tools remain the hard case, and recording them still means
staging fake data.

## GitHub repo: private (decided 2026-08-19)

Ryan chose **private**. Confirmed beforehand that this does not block
auto-deploy: Cloudflare's GitHub App connects to private repositories, and
visibility is irrelevant to git-connected builds. It only changes whether the
code is a public work sample.

**Created 2026-08-20: `ryanzhxu/personal-site`, PRIVATE.** Name confirmed by
Ryan. Pushed `main` (61 files) after auditing the full history for the material
that motivated the repo split — no hits for the `rxlab.workers.dev` URLs, the
phone number, the Notion data-source id, the local resume paths, or the
planning docs. The only `resume-dropbox` matches are the `.gitignore` line
itself; no resume source files were ever committed.

Deploys still run from local `wrangler deploy`. Git-connected auto-deploy is
now *possible* but is not set up — that is a separate step in the Cloudflare
dashboard (connect the GitHub App to this repo), not something wrangler does.

## Clip brief handed to the Orbit session (2026-08-20)

Ryan is having the clips produced by another session that owns the Orbit app —
the same one that made the existing promo clips. A self-contained brief was
written to `/Users/ryan.xu/Developer/orbit-promo/PORTFOLIO-CLIP-BRIEF.md`.

Key points it specifies, so they are not lost if the file is:
- **One required deliverable: `orbit.mp4`.** Orbit is a single card on the
  portfolio, so one clip is what is actually needed. Eight per-app clips are
  listed as optional and explicitly deprioritised.
- 1280x720, 16:9, 4-6s, 30fps, H.264, yuv420p, faststart, **no audio track**,
  target under 400KB.
- **Must show the app being used.** The brief states plainly that the existing
  `out/*.mp4` promo clips were checked frame-by-frame and contain no gameplay,
  and instructs the agent not to reuse or adapt them.
- No logos, taglines, URLs, or text overlays — the card already carries the
  name, description and link.
- Nothing personal on screen; clear localStorage so no real streak history
  shows.
- **`apps/glowup` excluded** — it requests camera access and would put a real
  face on a public site.
- A self-check block with ffprobe commands, including extracting frames at
  25/50/75% and confirming they differ from the first frame.

Site-side, the preview component was pinned to a **fixed 16:9 box** so the
still and the clip occupy the same space — otherwise starting a preview
shifts the card layout mid-hover. That is why the brief specifies 16:9 exactly.

## Orbit clip: delivered and live (2026-08-20)

`orbit.mp4` produced by the Orbit session and wired to the Orbit card. Live at
https://ryanxu.dev — hover the Orbit card.

Verified against the brief rather than taken on trust:

| Requirement | Delivered |
|---|---|
| 1280x720, 16:9 | yes |
| 4-6s | 5.2s |
| H.264 | yes |
| no audio track | 1 video track, 0 audio |
| under 400KB | 58KB |
| frames differ from first | yes — globe rotates, bearing marker appears, input focuses |

Hover behaviour verified in the built output: the intent delay creates the
element, leaving pauses and resets it and restores the still, and an 80ms
sweep across the card creates no video at all.

**Honest caveats on the content, for whoever revisits this:**
- It records **Great Circle only**, not the hub-to-game journey the brief
  suggested. Acceptable — it does show the app being used.
- The motion is **subtle**. 58KB for 5s of 720p is very low bitrate, which is
  itself evidence of how little changes frame to frame. On a ~380px card
  against a near-black page, a slowly rotating dark globe may read as almost
  static to a passing visitor.
- **No guess is ever typed or submitted** — the input keeps its placeholder
  throughout. The clip shows the globe moving, not a round being played.

None of that is wrong enough to reject, and it is a clear improvement on the
portrait promo cards. But if the preview ever looks underwhelming in practice,
the fix is a re-record with a completed interaction, not a code change.

Actual playback could not be confirmed here: the automated browser tab reports
`visibilityState: "hidden"`, and media loading is suspended in hidden tabs
(`readyState: 0`). The wiring is verified; the motion needs a human eye.

## Bug: hover previews never fired on a live card (fixed 2026-08-20)

Ryan reported nothing happening on hover. Cause, confirmed with
`document.elementFromPoint` at the centre of the preview box: it returned the
**stretched link overlay**, not the preview.

A live project card lays an anchor across itself at `absolute inset-0 z-10` so
that clicking anywhere opens the app. That anchor sits on top of the preview
box, so a real pointer never enters the preview subtree, and a React
`onPointerEnter` bound there never fires.

Fix: bind the listeners to the enclosing `<article>` instead.
`pointerenter`/`pointerleave` do not bubble, but they do fire when the pointer
moves into or out of any *descendant* — and the overlay is a descendant of the
card. Hovering anywhere on the card now starts the preview, which is also
better behaviour than requiring the pointer to be over the image specifically.

**Testing lesson worth keeping.** The original verification passed while the
feature was broken, because it dispatched a synthetic `pointerover` directly
on the preview box — bypassing the exact overlay that breaks it. Synthetic
events aimed at the element you expect to receive them will not reveal a
hit-testing bug. Verify hover behaviour with a **real** browser hover at real
coordinates, and use `elementFromPoint` to check what a pointer would actually
hit.

Re-verified after the fix with a genuine browser hover: the video element is
created, no other card creates one, and moving the pointer away pauses it,
resets it to 0, and restores the still.

## The exposed worker URLs: what was actually found (2026-08-20)

Ryan asked what is actually wrong with these being reachable. Probed the
landing response of each — read-only, his own infrastructure:

| Service | Pre-auth response | Verdict |
|---|---|---|
| `personal-finance-hub` | 4.3KB, "Sign in" | **gated** |
| `position-lens` | renders ~1.2K chars of chrome, asks for an access token / passkey | **gated** |
| `threads-autoposter` | ~1.0K chars, full nav (Overview/Drafts/Schedules/History/Settings), no auth signal | **needs a look** |
| `ai-learning-inbox` | **~13K chars of rendered text**, describes itself as a "Private learning journal", no sign-in wall | **needs a look** |

So the earlier blanket flag was too broad — two of the four are properly
gated. The honest concerns are:

1. **`ai-learning-inbox` renders substantial content with no gate.** Anyone
   with the URL reads it. Whether that content is sensitive is Ryan's call,
   but a thing calling itself a private journal should probably not be
   world-readable.
2. **`threads-autoposter` is the higher-severity one** despite serving less
   HTML, because of what it *can do*: it holds Meta OAuth and can publish to
   Ryan's real Threads account. The exposed surface is the app shell; whether
   its API routes are authenticated was **not** tested and should be.
3. `*.workers.dev` hostnames are guessable and get scanned; obscurity is not
   a control.

**Only landing pages were checked. API routes were not probed** — deliberately,
since that shades into testing rather than observing.

Suggested fix, no code change: put **Cloudflare Access** in front of the
workers.dev routes (free tier, email-based). Alternative: disable the
workers.dev subdomain and reach them only on a bound domain. Note
`threads-autoposter`'s OAuth callback may depend on its public URL, so check
that before disabling anything.

## Light/dark theme: shipped (2026-08-20)

Dark remains the identity and the default; light is a **designed second
palette**, not an inversion.

| | dark #100d09 | light #f7f4ee |
|---|---|---|
| text | #f3f1ea 17.15:1 | #221f1a 14.96:1 |
| muted | #a8a49b 7.80:1 | #5c554a 6.70:1 |
| muted-dim | #847f75 4.87:1 | #6e6659 5.16:1 |
| accent | #e8703c 6.29:1 | #a63710 6.02:1 |

**The accent cannot be shared.** `#e8703c` on the light ground measures
2.81:1 — a clear AA failure — which is why light gets its own darker burnt
orange. A new `--accent-ink` token carries whatever text sits on an accent
fill, replacing a hardcoded `#0b0b0c` that was wrong in light mode.

**Pre-existing bug found and fixed:** the dark `--muted-dim` was `#7d7970` at
**4.47:1**, just under AA. An earlier note in this file claiming all the greys
passed was wrong — it had never been measured per-token. Now `#847f75`.

Implementation notes: theme is seeded by an inline pre-paint script (a static
export has no server to read the preference); tokens are defined for both
system-light and an explicit stamp so the toggle wins either way; the canvas
re-reads `--accent` and `--dot-rgb` on theme change, since the dot colour was
a hardcoded light triple that would have been invisible on paper; the toggle
uses `useSyncExternalStore` because the theme is external state and reading it
in an effect trips React 19's set-state-in-effect rule.

## Auto-deploy: workflow committed, secrets pending

`.github/workflows/deploy.yml` runs typecheck, lint, build, then deploys via
`cloudflare/wrangler-action` on every push to `main`. Uses `npm ci` so a deploy
cannot build against different dependencies than were tested, and a concurrency
group so a newer push supersedes an in-flight one.

**Blocked on two repo secrets that Ryan must add** — writing them was refused
here, correctly, since they are credentials:

    gh secret set CLOUDFLARE_ACCOUNT_ID --body d44dbde9f9651ba103e8df4204017aec
    gh secret set CLOUDFLARE_API_TOKEN   # from the Cloudflare dashboard

The API token needs the "Edit Cloudflare Workers" template. Until both exist
the workflow will run and fail at the deploy step; local `wrangler deploy`
keeps working regardless.

Chosen over the Cloudflare dashboard's git integration because that requires
an OAuth flow in the dashboard, and this way the same checks that run locally
gate the deploy.

## Other resolutions

- **`resume-dropbox/` deleted** (1.0MB, 30 files). Resume is fully transcribed
  and the PDF is in `public/resume/`; originals untouched in ~/Documents.
- **Orbit's Source link removed.** `github.com/ryanzhxu/orbit` returns 404 —
  the repo has never been pushed, so the card was linking to a dead page.
  Restore the `repoUrl` line once Orbit is on GitHub.
- **The eight portrait promo clips are parked** for social/promo use. They
  remain unsuitable for the site: 9:16 against 16:9 cards, and no gameplay.

## Auto-deploy: matched to the house convention (2026-08-21)

Replaced the bespoke `deploy.yml` with a `ci.yml` shaped like the other repos'
workflows. `ai-learning-inbox` already did exactly this and already has both
Cloudflare secrets set, so the pattern and the credentials both existed —
there was no reason to invent a second shape.

Shape now shared across repos: `verify` job on every push and PR, `deploy` job
gated on `needs: verify` plus push-to-main, Node 22, `npm ci`, and
`npx wrangler deploy` with `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` as
env — not the marketplace action. This repo's deploy job additionally runs the
build, because the site ships a static export and wrangler only uploads `./out`.

Verified by an actual run: `verify` passed, `deploy` reached the final step and
failed with "necessary to set a CLOUDFLARE_API_TOKEN". The pipeline is correct;
only the secrets are missing.

    gh secret set CLOUDFLARE_ACCOUNT_ID --repo ryanzhxu/personal-site --body d44dbde9f9651ba103e8df4204017aec
    gh secret set CLOUDFLARE_API_TOKEN  --repo ryanzhxu/personal-site

**Why the Cloudflare MCP connection does not cover this:** three separate
credential contexts. MCP authenticates *this assistant session* on Ryan's Mac.
`wrangler deploy` uses an OAuth token stored on Ryan's Mac. GitHub Actions runs
on GitHub's own servers and has access to neither. Secrets are also write-only,
so the token in `ai-learning-inbox` cannot be copied out — reuse the original
or mint a new one.

## Pre-launch basics added (2026-08-21)

Five things that were never set up, each of which is hit before a visitor
reaches any content:

- **`src/app/icon.svg`** — the hero's radar mark reduced to two rings plus the
  sweep, since three rings merge into a smudge at 16px. Deliberately no
  background plate: it sits on the browser's own tab bar, which may be light
  or dark, and a dark plate would show as a black square in a light tab strip.
- **`public/og.png`** — 1200x630, drawn by `scripts/make-og-image.swift` with
  the real Space Grotesk and IBM Plex Mono. **Rendered, not screenshotted:**
  the browser screenshot path downscales (~0.59x here), and an upscaled OG card
  is soft in the one place it is ever seen. The script is committed so the card
  is regenerable; the source TTFs are not (the shipped woff2 cannot be
  registered with CoreText).
- **`sitemap.xml`** — six URLs, 18 hreflang alternates, generated from the same
  locale helpers the pages use, so it cannot drift from the routes.
- **`robots.txt`** — nothing to hide; its only job is pointing at the sitemap.
- **`not-found.tsx`** — replaces Next's bare default. English only, because a
  static export serves one `404.html` for every unmatched path and cannot know
  the intended locale.

All verified live on ryanxu.dev.

## Still open: the mobile header

Deliberately NOT changed. The sticky header is ~148px and three rows on a
phone, having grown a row when the locale switcher was added and another when
the theme toggle was. It does not overflow and everything is reachable, but it
takes ~18% of a phone viewport.

The fix is the hamburger that was argued against early on — and the argument
has genuinely changed: it was four links then, and it is four links plus three
locales plus a toggle now. Left for Ryan to decide rather than quietly
reversing a documented decision.

## Open items

- [x] Domain registration — done, see "Domain" above. Follow-up: confirm
      term length / auto-renew setting.
- [x] Confirm build target A vs B for the Cloudflare deploy — Ryan chose
      **A, static export**, 2026-08-19.
- [ ] Bind `ryanxu.dev` to the Cloudflare Worker once the site is deployed.
- [ ] Decide how to handle the employer branding on the *live*
      `badminton-scheduler` deployment (the thumbnail was cropped, but the
      link still lands on a Trulioo-branded "Internal Tools" page) — see
      `PROJECT-DEMOS-TASKS.md` T3.
- [ ] GitHub repo for this project itself: decided to create one, see
      "GitHub repo" above — name/visibility not yet finalized with Ryan.
- [x] Next.js scaffold — done 2026-08-19, see "Scaffold status" above.
- [x] Resume content — transcribed 2026-08-19, see above.
- [x] Public contact email — confirmed `ryanxu.dev@gmail.com`.
- [x] Deploy to Cloudflare — staged at `personal-site.rxlab.workers.dev`.
- [ ] Bind `ryanxu.dev` to the Worker. Needs Ryan's explicit go-ahead; this
      is the step that makes the site public under his real name.
- [ ] **Domain auto-renew is still OFF** (term expires 2027-08-19). Unrelated
      to the build, but it would silently lose the domain. Worth fixing.
- [ ] Writing pass on the 4 private-repo project blurbs — currently
      first-draft copy, flagged as such in `src/content/projects.ts`.
- [ ] Contact/links section content not yet discussed.
- [ ] Real profile photo / hero visual not yet sourced (design proposals used
      generative canvas art instead of a photo).
- [ ] Mobile nav pattern not yet designed (see "Mobile requirements" above).

---

# Open-items audit (2026-11-21)

Added during the merge of `personal-site-planning` into this repo. The list
above is left exactly as it was — this section supersedes it rather than
editing it, so the original reasoning stays readable.

Each item below was checked against the shipped code or the live network, not
against memory. The source of truth is named so this can be re-checked.

## Closed — verified done

- **Bind `ryanxu.dev` to the Worker.** Live, and since extended: the site
  serves `ryanxu.dev` plus `lab.ryanxu.dev` with its own pointer and
  keyboard/tick navigation (`git log`, c7fd607).
- **Employer branding on the `badminton-scheduler` card.** Resolved by the
  August 2026 rename: the product became Courtly on `courtly.ryanxu.dev`
  with a designed OG card, and `src/content/projects.ts:131` documents it.
  The full decision trail moved to
  `badminton-scheduler/docs/portfolio-card-history.md`.
- **GitHub repo for the planning project.** Moot — the planning repo is
  merged into this one and archived. Never had a remote.
- **Contact/links section content.** Shipped as
  `src/components/site/contact-section.tsx`.
- **Staging deployment URL.** `personal-site.rxlab.workers.dev` now returns
  404; the staging surface is retired.

## Closed — decided, not built

- **Mobile nav pattern.** `src/components/site/header.tsx:21` records the
  call explicitly: *"Deliberately not a hamburger: a disclosure menu would
  add a JavaScript state…"*. The three-row sticky header is the decision,
  not an outstanding task. Reopen only if the row count grows again.

## Still open — confirmed

- [ ] **`ryanxu.dev` auto-renew is OFF**, term expires **2027-08-19**. The
      highest-consequence item on this list and the only one with a hard
      deadline: it loses the domain silently. Cloudflare Registrar is
      at-cost ($12.20/yr flat), so there is no reason not to extend the term
      as well.
- [ ] **Résumé PDF variants.** The site ships one
      `public/resume/Ryan_Xu_Resume.pdf`; `ASK-CHATGPT-PDF-PIPELINE.md` was
      written to recover how 16 regional variants were produced and shows no
      sign of ever being answered.
- [ ] **Real profile photo / hero visual** still not sourced; `public/` has
      no portrait.
- [ ] **T5–T8 captures** (the 4 private tools) still not run. The hold is
      the deliberate pre-auth privacy review, not tooling.
- [ ] **Project blurbs.** Changed shape rather than getting resolved: six
      entries in `src/content/projects.ts` now carry `blurb: ""` and the
      real copy lives in `src/content/i18n/*.ts`. Whether the intended
      writing pass actually happened needs a read, not a grep.

## Reopened — and more serious than when it was filed

- [ ] **`threads-autoposter.rxlab.workers.dev` is still ungated, and has
      grown.** Re-probed 2026-11-21: **HTTP 200, 37 KB** (it was ~1 KB of
      app shell when first flagged on 2026-08-20). It now serves the
      **Flywheel** dashboard to anonymous visitors — full nav (Compose,
      Traffic, Products, Links, Drafts, Schedules, History, Settings), draft
      post text, and a rendered **"Approve"** control in an approval queue.
      The app states its own safeguard — *"Nothing publishes without an
      approval, and an approval covers exactly one post"* — but that
      approval UI is itself exposed, and this deployment holds Meta OAuth
      for a real Threads account.

      **Whether an anonymous visitor can actually approve a post was NOT
      tested** — testing it would mean publishing to the real account. That
      is the open question, and it is the whole severity of the item.

      Suggested fix, unchanged from August and still no code change needed:
      Cloudflare Access (free, email-based) in front of the `workers.dev`
      route, or disable the `workers.dev` subdomain and reach it only on a
      bound domain. Check `threads-autoposter`'s OAuth callback URL before
      disabling anything.

- The other two flagged deployments **fixed themselves**: both
  `ai-learning-inbox` (the ungated "private learning journal") and
  `position-lens` now return 404. `personal-finance-hub` returns 302, i.e.
  still gated.
