# Chinese (zh) i18n notes

Reconstructed 2026-11-08 from a summary saved during a Developer-folder cleanup — the original full report (`CHINESE-I18N-REPORT.md`) was deleted along with the archive folder it lived in before this summary was relocated here. This captures the three load-bearing rules from it; the original's full worked examples/code did not survive.

## The three rules

1. **Do not generate Simplified from Traditional with OpenCC (or the reverse).** They are different vocabularies, not just different glyphs — a glyph-level converter will produce text that's technically readable but linguistically wrong.
2. **"Traditional Chinese" is not one thing.** Hong Kong and Taiwan differ on exactly the words a software UI is made of (menus, buttons, common technical nouns). Pick one — zh-Hant-HK or zh-Hant-TW — and commit; don't try to serve a single "Traditional Chinese" locale to both audiences.
3. **Hong Kong writing keeps English technical terms in English.** Translating words like "backend" or "API" into Chinese reads as foreign/unnatural to an HK audience — leave them in English inside otherwise-Chinese UI copy.

## Why this is here
If a Chinese-language version of this site or `/lab` experiments is ever added, apply these three rules rather than re-deriving them from scratch.
