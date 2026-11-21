# Project-demo capture: task list

**Note on necessity (added after Ryan pushed back on scope):** T2/T3
(finance-monorepo and badminton-scheduler thumbnails) are polish, not a
requirement — added unprompted for visual consistency across project cards,
not something Ryan asked for. `finance-monorepo` gets embedded live via
iframe, so a thumbnail only matters as a preview before someone clicks;
`badminton-scheduler` is link-out only, so a thumbnail is a nice-to-have
preview, not a functional necessity. Ryan chose to keep them anyway for
visual consistency across all 7 project cards. T5-T8 (the 4 private tools)
are the ones that actually matter functionally — without those, there's no
way to show what those tools do at all, since they're intentionally not
exposed live.

**Blocker cleared (2026-08-19):** browser tools became available and T2 and
T3 both ran successfully via Haiku subagents. See their results below. The
held tasks T5-T8 are no longer blocked *technically* — the remaining hold on
them is the deliberate pre-auth privacy review, not tooling.

Companion to the "Project interactivity" section in `DECISIONS.md`. Each
task below is written to be atomic and unambiguous enough for a Haiku
subagent to execute with no judgment calls — exact URL, exact action, exact
output path, exact stop condition. Do not expand scope beyond what's written
here when executing one of these.

Status key: **ready** = no blocker, can run now. **blocked** = needs
something else first (noted).

Output directory for all captures: `/Users/ryan.xu/Developer/personal-site/assets-staging/`
(create it if it doesn't exist — this is a staging area, not final site
content; final placement happens once the Next.js scaffold exists).

---

### T1 — Check iframe feasibility for finance-monorepo [done]

Result: no `X-Frame-Options` header, no `Content-Security-Policy` header.
Nothing blocks cross-domain iframing today — `finance-web-ui.pages.dev` can
be embedded on `ryanxu.dev` as-is.

Original task spec:
1. Run: `curl -sI https://finance-web-ui.pages.dev`
2. Report the exact values (or "not present") of the `X-Frame-Options` and
   `Content-Security-Policy` response headers.
3. If `Content-Security-Policy` is present, specifically extract and report
   the `frame-ancestors` directive if it exists.
4. Do not modify anything. This is a read-only check.
5. Output: a short plain-text report of the two header values and whether
   they would block the page from being embedded in an `<iframe>` on a
   different domain (`ryanxu.dev`).

### T2 — Screenshot finance-monorepo's public homepage [done]

Result: captured 2026-08-19. Saved to
`assets-staging/finance-monorepo-homepage.png`, 1512x805, 141 KB.
Viewport capture of the landing view (the browser tool does viewport, not
full-page). No cookie/consent banner appeared. Nothing was clicked.

Content check (verified by looking at the image, not just the subagent's
report): shows the "Market Analysis Console" landing view — header, the
Analyze/Screener/Research/Health tabs, an empty watchlist panel, and a
symbol field pre-filled with `NVDA`. No personal data, no account
information, own project branding only. **Safe for public use.**

Original task spec:
1. Use browser automation to navigate to `https://finance-web-ui.pages.dev`.
2. Wait for the page to finish loading.
3. Take one full-page screenshot.
4. Save it to `/Users/ryan.xu/Developer/personal-site/assets-staging/finance-monorepo-homepage.png`.
5. Do not click into any sub-page, do not enter any input, do not submit any
   form. Screenshot the landing view only.
6. Output: confirmation the file was saved, plus the file size.

### T3 — Screenshot badminton-scheduler's public homepage [done — but see finding]

Result: captured 2026-08-19. Saved to
`assets-staging/badminton-scheduler-homepage.png`, 1456x814, 99 KB.
Viewport capture of the landing view. Nothing was clicked, no schedule entry
touched, no form submitted.

Privacy check — **passed**: the page loads as an empty Setup tab (court
count, an empty "type a name" player input, "No conflict rules set"). No
player names, emails, or phone numbers are visible. The real schedule data
lives behind the other tabs, which were deliberately not opened.

**FINDING — needs Ryan's decision before this image goes on the site.** The
page header carries the **Trulioo wordmark** and the label
`INTERNAL TOOLS · V1.7.0`, and the deployment URL is
`trulioo-badminton.onrender.com`. This was not caught by the subagent, which
was only asked about personal data. Three concerns with publishing it as-is
on a personal portfolio:
1. It displays an employer's trademark on a personal commercial-ish site,
   which can read as implied endorsement.
2. The "Internal Tools" label makes a personal side project look like
   company-internal work product, muddying who owns it.
3. It invites the question of whether this was built on company time or with
   company resources — a question a portfolio should not raise unprompted.

**Resolved: Ryan chose (a) — crop the header.** Done 2026-08-19: top 64px
removed, leaving `1456x750`. Wordmark and `INTERNAL TOOLS` label are fully
gone with no leftover sliver; the tab bar and the Setup UI are intact.
Uncropped capture preserved at
`assets-staging/badminton-scheduler-homepage-original.png` in case the
decision is revisited.

Options that were on the table and not chosen: (b) re-capture a locally-run
build with neutral branding, (c) publish as-is, (d) drop the thumbnail and
keep the project link-out-only.

**Still open — the crop fixes the image, not the link.** `DECISIONS.md`
plans to put the live link on the site, and that URL is still
`trulioo-badminton.onrender.com`, landing on a page that shows the employer
wordmark and "INTERNAL TOOLS" to anyone who clicks through. Cropping the
thumbnail does not address that. Worth deciding separately whether to
rebrand the deployed app, move it to a neutral URL, or present the project
without a live link.

Tooling note for future crops: `sips -c ... --cropOffset` silently no-ops on
this macOS build (returns the source unchanged, exit code 0). ImageMagick,
ffmpeg, and PIL are all absent. What works is a small Swift/CoreGraphics
script — kept at `scratchpad/crop.swift` for the session, trivial to
recreate: `CGImageSourceCreateWithURL` -> `img.cropping(to:)` ->
`CGImageDestinationCreateWithURL`.

Original task spec:
1. Use browser automation to navigate to `https://trulioo-badminton.onrender.com`.
2. Wait for the page to finish loading.
3. Take one full-page screenshot.
4. Save it to `/Users/ryan.xu/Developer/personal-site/assets-staging/badminton-scheduler-homepage.png`.
5. **Do not click any button, do not edit any schedule entry, do not submit
   any form.** This is a real, currently-in-use schedule — view only.
6. Output: confirmation the file was saved, plus the file size.

---

### T4 — Screenshot career-intel's landing/login screen only [blocked]

Blocked: no live deployment URL found for `career-intel` (not in the
Cloudflare Pages/Workers list, not in the Render services list). Before this
task can run, confirm with Ryan whether `career-intel` is deployed anywhere
publicly. If not, this becomes "run it locally with `npm run dev` and
screenshot `localhost:3000`" instead — a different task, not written yet.

### T5 — Screenshot personal-finance-hub's landing/login screen only [held]

Held, not blocked — technically executable (`https://personal-finance-hub.rxlab.workers.dev`
is reachable), but deliberately not handed to a subagent yet. This touches a
real personal finance app; before delegating even a "stop at the login
screen" task, want to manually confirm the pre-auth screen doesn't already
leak anything (e.g., an account name, email, or balance preview) before a
subagent screenshots it. Will scope this narrowly and re-status once
checked.

### T6 — Screenshot position-lens's landing/login screen only [held]

Same reasoning and same hold as T5. URL: `https://position-lens.rxlab.workers.dev`.

### T7 — Screenshot threads-autoposter's landing/login screen only [held]

Same reasoning and same hold as T5. Two candidate URLs exist —
`https://threads-autoposter.onrender.com` and
`https://threads-autoposter.rxlab.workers.dev` — need to confirm which one
is the actual current deployment before choosing either.

### T8 — Screenshot ai-learning-inbox's landing screen only [held]

Same reasoning and same hold as T5. URL: `https://ai-learning-inbox.rxlab.workers.dev`.

---

## Shared blocker: RESOLVED

Browser automation is available and working as of 2026-08-19. T2 and T3 both
completed. Notes for whoever runs T4-T8 later:
- The screenshot tool returns **JPEG** bytes. Both files initially landed as
  JPEG data with a `.png` extension; they were re-encoded to real PNG after
  the fact. Future capture tasks should either expect `.jpg` or include the
  re-encode step.
- The tool captures the **viewport**, not the full page. Ask for a viewport
  capture at a stated size rather than specifying "full-page".
- Subagents answer exactly the question asked. T3's agent correctly reported
  "no personal data" and simultaneously missed the employer-branding issue
  entirely. Always eyeball the resulting image before it ships.

## Not yet written (depend on the Next.js scaffold existing)

The following only make sense once the parked implementation plan
(`/Users/ryan.xu/.claude/plans/purrfect-soaring-pixel.md`) is actually
built: the `ProjectCard` component variant that embeds the finance-monorepo
iframe on click, and the component that displays the captured demo images
for the other projects. Not broken into tasks yet since there's no codebase
for a subagent to work in.
