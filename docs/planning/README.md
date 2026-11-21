# Planning record for ryanxu.dev

Merged here 2026-11-21 from the standalone `personal-site-planning` repo,
which is now archived at `~/Developer/_archive/personal-site-planning/` with
its git history intact.

## Why the split ended

The split existed for one stated reason: `personal-site` was "the one
intended to be public," so anything unpublishable was kept out of its git
history. That premise stopped being true the day after the split —
`DECISIONS.md` itself records "GitHub repo: private (decided 2026-08-19)" —
and the separate repo was never given a remote, so 60 KB of decision history
sat unbacked-up on one laptop while all newer planning went into
`docs/superpowers/` here. Two places, one of them stale since 2026-08-23.

## ⚠️ This repo must stay private

The merge put unpublishable material into this repo's permanent git history.
Specifically, `DECISIONS.md` contains:

- a probe of four `*.rxlab.workers.dev` deployments and which were ungated
- a Notion data-source ID
- absolute local filesystem paths to a résumé package
- reasoning about which career metrics are and aren't safe to publish

Git history is permanent. Deleting these files later would **not** make this
repo safe to open-source — it would need history rewriting or a fresh repo.
If making `personal-site` public ever comes back on the table, that is the
constraint to start from.

(The employer-name concern that originally drove the split is moot: the live
site ships `public/logos/trulioo.svg` and names Trulioo in
`src/content/experience.ts`.)

## What's here

| File | What it is |
|---|---|
| `DECISIONS.md` | The living decisions log, 2026-08-18 → 08-23. Source of truth for *why* the site is the way it is. Append-only by nature — superseded entries are kept deliberately, because that's where the reasoning lives. |
| `PROJECT-DEMOS-TASKS.md` | Capture tasks T1–T8 and their results. T5–T8 were never run; they're held on a privacy review, not on tooling. |
| `CHINESE-I18N-NOTES.md` | Three load-bearing rules for any future Chinese locale work. Reconstructed, the original was lost in a cleanup. |
| `ASK-CHATGPT-PDF-PIPELINE.md` | An unsent/unanswered prompt asking how 16 résumé PDF variants were generated. Still a live to-do — the site ships only one PDF. |

Newer planning does **not** live here. Designs and plans written after
2026-08-23 follow the house convention:

- `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`
- `docs/superpowers/plans/YYYY-MM-DD-<topic>.md`

`DECISIONS.md` was not extended past 2026-08-23. Decisions from Sept–Nov
2026 — the `/lab` page, `lab.ryanxu.dev`, the light/dark work, the locale
switcher — are recorded in those spec/plan docs and in git commit messages
instead. Read `git log` alongside this folder, not instead of it.

## What was removed in the merge

- `TRULIOO-COOP-EVIDENCE-PROMPT.md` — already actioned; its output is the
  `trulioo-coop` entry in `src/content/experience.ts`.
- `assets-staging/` (3 PNGs) — one was a byte-identical duplicate of the
  shipped `public/projects/finance-monorepo-homepage.png`; two were
  pre-rename badminton screenshots, including the uncropped employer-branded
  one. The badminton decision trail moved to that project's own repo at
  `badminton-scheduler/docs/portfolio-card-history.md`.
- the old `README.md` — described a split that no longer exists; replaced by
  this file.
