#!/usr/bin/env python3
"""
Subset the CJK webfonts to only the characters this site actually uses.

Why this exists
---------------
Loading the CJK families through next/font/google pulls Google's full
unicode-range slicing: ~240 .ttf files and ~42MB in the build output, plus
roughly 500KB of @font-face CSS per family pair on every Chinese page. That is
coverage for ~20,000 characters. This site's Chinese copy uses a few hundred.

Subsetting to the characters in the dictionaries cuts that to a handful of
small woff2 files, which are then self-hosted through next/font/local.

IMPORTANT
---------
The subset is derived from the dictionary files. **Re-run this script whenever
Chinese copy changes**, or newly added characters will render as blank boxes.
`npm run fonts:check` fails the build if the dictionaries contain a character
the current subsets do not cover.

Usage
-----
    pip install fonttools brotli
    python3 scripts/subset-cjk-fonts.py --source-dir /path/to/source/fonts

Source fonts (variable .ttf, all OFL) come from google/fonts:
    ofl/chironsunghk/ChironSungHK[wght].ttf
    ofl/chironheihk/ChironHeiHK[wght].ttf
    ofl/notoserifsc/NotoSerifSC[wght].ttf
    ofl/notosanssc/NotoSansSC[wght].ttf
They are deliberately not committed — they are ~120MB together.
"""

from __future__ import annotations

import argparse
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
I18N = ROOT / "src" / "content" / "i18n"
OUT = ROOT / "src" / "fonts"

# Each locale's dictionary is subset into its own region's faces, so the Hong
# Kong pages never carry mainland-only glyphs and vice versa.
LOCALES = {
    "zh-hk": {
        "dict": I18N / "zh-hk.ts",
        "fonts": {"ChironSungHK": "chiron-sung-hk", "ChironHeiHK": "chiron-hei-hk"},
    },
    "zh-cn": {
        "dict": I18N / "zh-cn.ts",
        "fonts": {"NotoSerifSC": "noto-serif-sc", "NotoSansSC": "noto-sans-sc"},
    },
}

# Anything outside Basic Latin that the CJK faces may need to draw: ideographs,
# the CJK punctuation the copy uses, and full-width forms.
CJK_PATTERN = re.compile(
    r"[⺀-⻿　-〿㈀-㋿㐀-䶿"
    r"一-鿿豈-﫿︰-﹏＀-￯]"
)


def strip_comments(text: str) -> str:
    """
    Remove JS block and line comments.

    Needed because the dictionaries document their own translation choices in
    comments, and those tables cite the *other* locale's wording — zh-cn.ts
    lists 履歷 → 简历 and friends to explain why it is not a character
    conversion of the HK file. Scanning raw file text therefore baked 26
    Traditional glyphs into the Simplified subset that no page ever renders,
    and 6 the other way. Documentation should not cost font bytes.

    Textual rather than a real parser: verified that no dictionary string
    contains "//" or "/*", so nothing inside quotes is at risk.
    """
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    return re.sub(r"^\s*//.*$", "", text, flags=re.M)


def chars_for(dict_path: pathlib.Path) -> set[str]:
    """Every CJK character the dictionary actually renders."""
    text = strip_comments(dict_path.read_text(encoding="utf-8"))
    return set(CJK_PATTERN.findall(text))


def subset(source: pathlib.Path, dest: pathlib.Path, characters: set[str], pyftsubset: str) -> int:
    dest.parent.mkdir(parents=True, exist_ok=True)
    # Basic Latin is included so the face can still render digits and
    # punctuation if it is ever hit as a fallback mid-sentence.
    text = "".join(sorted(characters)) + "".join(chr(c) for c in range(0x20, 0x7F))
    cmd = [
        pyftsubset,
        str(source),
        f"--output-file={dest}",
        "--flavor=woff2",
        f"--text={text}",
        "--layout-features=*",
        "--drop-tables+=DSIG",
        "--name-IDs=*",
        "--notdef-outline",
        "--recalc-bounds",
    ]
    subprocess.run(cmd, check=True, capture_output=True)
    return dest.stat().st_size


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--source-dir", required=True, type=pathlib.Path)
    ap.add_argument("--pyftsubset", default="pyftsubset")
    args = ap.parse_args()

    total = 0
    for locale, spec in LOCALES.items():
        characters = chars_for(spec["dict"])
        print(f"\n{locale}: {len(characters)} distinct CJK characters")
        for family, slug in spec["fonts"].items():
            source = args.source_dir / f"{family}.ttf"
            if not source.exists():
                print(f"  MISSING SOURCE: {source}", file=sys.stderr)
                return 1
            dest = OUT / f"{slug}-subset.woff2"
            size = subset(source, dest, characters, args.pyftsubset)
            total += size
            before = source.stat().st_size
            print(f"  {slug:18} {before/1_000_000:7.1f}MB -> {size/1024:7.1f}KB")

    print(f"\ntotal subset payload: {total/1024:.1f} KB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
