#!/usr/bin/env python3
"""
Verify the committed font subsets cover every CJK character in the dictionaries.

The subsets are generated from the dictionary files, so adding Chinese copy
without regenerating them makes the new characters render as blank boxes — a
failure that is invisible in code review and easy to ship.

Run after changing any Chinese copy:

    python3 scripts/check-cjk-coverage.py

Exits non-zero and lists the missing characters if any are uncovered. Needs
fonttools + brotli, same as the subsetting script; it is deliberately not part
of `npm run build`, so a checkout without those packages can still build.
"""

from __future__ import annotations

import pathlib
import re
import sys

try:
    from fontTools.ttLib import TTFont
except ImportError:
    print("fonttools not installed — run: pip install fonttools brotli", file=sys.stderr)
    raise SystemExit(2)

ROOT = pathlib.Path(__file__).resolve().parent.parent
I18N = ROOT / "src" / "content" / "i18n"
FONTS = ROOT / "src" / "fonts"

# Must stay in sync with the same pattern in subset-cjk-fonts.py.
CJK_PATTERN = re.compile(
    r"[⺀-⻿　-〿㈀-㋿㐀-䶿"
    r"一-鿿豈-﫿︰-﹏＀-￯]"
)

LOCALES = {
    "zh-hk": (I18N / "zh-hk.ts", ["chiron-sung-hk-subset.woff2", "chiron-hei-hk-subset.woff2"]),
    "zh-cn": (I18N / "zh-cn.ts", ["noto-serif-sc-subset.woff2", "noto-sans-sc-subset.woff2"]),
}


def covered(font_path: pathlib.Path) -> set[int]:
    font = TTFont(str(font_path))
    codepoints: set[int] = set()
    for table in font["cmap"].tables:
        codepoints.update(table.cmap.keys())
    return codepoints


def strip_comments(text: str) -> str:
    """
    Remove JS block and line comments, so the dictionaries' own documentation
    does not count toward required coverage. Those comments cite the other
    locale's wording, which would otherwise demand Traditional glyphs from the
    Simplified fonts. Mirrors subset-cjk-fonts.py — keep the two in step.
    """
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    return re.sub(r"^\s*//.*$", "", text, flags=re.M)


def main() -> int:
    failed = False
    for locale, (dict_path, fonts) in LOCALES.items():
        text = strip_comments(dict_path.read_text(encoding="utf-8"))
        needed = {ord(c) for c in CJK_PATTERN.findall(text)}
        for name in fonts:
            path = FONTS / name
            if not path.exists():
                print(f"MISSING SUBSET: {path}", file=sys.stderr)
                failed = True
                continue
            missing = needed - covered(path)
            status = "ok" if not missing else f"MISSING {len(missing)}"
            print(f"{locale:6} {name:32} {len(needed):4} needed  {status}")
            if missing:
                failed = True
                print("    " + "".join(sorted(chr(c) for c in missing)), file=sys.stderr)

    if failed:
        print("\nRegenerate with: npm run fonts:subset", file=sys.stderr)
        return 1
    print("\nAll CJK characters are covered.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
