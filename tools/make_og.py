#!/usr/bin/env python3
"""
Generate /og-default.png for the social preview.

The old image had to be rebuilt because it was wrong twice over: it carried
the superseded figures ($250K+ ad spend, 40+ accounts, "US, Canada &
Singapore") and it was drawn in the previous Fraunces/Inter Tight light
palette, which no longer matches anything on the site.

Regenerate with:  python3 tools/make_og.py

CLAUDE.md warns this file is generated, not photographed: if the palette
changes again, run this again or the preview reverts to a stale design.
Fonts are read from public/fonts and instanced on the fly, so this has no
dependency on anything outside the repo except fonttools and Pillow.
"""
import pathlib
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og-default.png"

# Straight from src/styles/global.css. Keep in step with it.
PAPER = (246, 241, 234)
PEACH = (255, 230, 218)
INK = (38, 38, 38)
MUTED = (108, 103, 96)
ORANGE_INK = (189, 57, 0)
LINE = (226, 217, 204)

W, H = 1200, 630
PAD = 80


def static(name: str, **axes) -> pathlib.Path:
    """Pin a variable font to one instance Pillow can render."""
    src = ROOT / "public" / "fonts" / f"{name}.woff2"
    f = TTFont(src)
    f = instancer.instantiateVariableFont(f, axes, inplace=True)
    f.flavor = None
    out = pathlib.Path(tempfile.gettempdir()) / f"og-{name}-{'-'.join(map(str, axes.values()))}.ttf"
    f.save(out)
    return out


def main() -> int:
    display = static("bricolage", wght=800, opsz=96)
    body_400 = static("figtree", wght=400)
    body_600 = static("figtree", wght=600)

    h1 = ImageFont.truetype(display, 76)
    metric = ImageFont.truetype(display, 54)
    lead = ImageFont.truetype(body_400, 30)
    label = ImageFont.truetype(body_600, 19)
    small = ImageFont.truetype(body_400, 20)

    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)

    # A soft peach wash in the top right, echoing the site's tinted sections.
    wash = Image.new("RGB", (W, H), PAPER)
    ImageDraw.Draw(wash).ellipse([W - 430, -290, W + 250, 390], fill=PEACH)
    img = Image.blend(img, wash, 0.55)
    d = ImageDraw.Draw(img)

    y = PAD
    d.text((PAD, y), "ARSHADHOSSAIN.COM", font=label, fill=MUTED)

    # Headline. Two lines, the second in the text-safe accent.
    y += 62
    d.text((PAD, y), "Meta Ads & SEO for", font=h1, fill=INK)
    y += 86
    d.text((PAD, y), "medspas and clinics", font=h1, fill=ORANGE_INK)

    y += 112
    d.text((PAD, y), "Independent specialist. $1M+ ad spend managed", font=lead, fill=MUTED)
    y += 42
    d.text((PAD, y), "for 30+ clients across 15+ countries.", font=lead, fill=MUTED)

    # Rule, then the three figures.
    y += 76
    d.line([(PAD, y), (PAD + 150, y)], fill=LINE, width=2)

    y += 40
    figures = [
        ("$3.91", "best cost per lead"),
        ("12,813", "messages at $0.04"),
        ("#1", "clinic rankings in 3 months"),
    ]
    x = PAD
    for value, caption in figures:
        d.text((x, y), value, font=metric, fill=ORANGE_INK)
        d.text((x, y + 66), caption, font=small, fill=MUTED)
        x += max(
            260,
            int(d.textlength(caption, font=small)) + 46,
        )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
