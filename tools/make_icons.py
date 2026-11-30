#!/usr/bin/env python3
"""
Generate the favicon set and the web app manifest icons.

Carried over in spirit from the old site - a lowercase "a" reversed out of
the accent - but redrawn in Bricolage Grotesque on #bd3900 rather than
Inter Tight on #c44020, so the tab icon matches the rebuilt palette and
typeface. PNG rather than SVG for platform compatibility, which is the
same call the old site made.

Regenerate with:  python3 tools/make_icons.py
"""
import pathlib
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = ROOT / "public"

ORANGE_INK = (189, 57, 0)
PAPER = (246, 241, 234)


def static(name: str, **axes) -> pathlib.Path:
    f = TTFont(ROOT / "public" / "fonts" / f"{name}.woff2")
    f = instancer.instantiateVariableFont(f, axes, inplace=True)
    f.flavor = None
    out = pathlib.Path(tempfile.gettempdir()) / f"icon-{name}.ttf"
    f.save(out)
    return out


def glyph(size: int, radius_ratio: float, supersample: int = 4) -> Image.Image:
    """The 'a' mark at one size. Drawn large and downsampled for clean edges."""
    s = size * supersample
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    radius = int(s * radius_ratio)
    if radius:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=radius, fill=ORANGE_INK)
    else:
        d.rectangle([0, 0, s - 1, s - 1], fill=ORANGE_INK)

    font = ImageFont.truetype(static("bricolage", wght=800, opsz=96), int(s * 0.62))
    # Centre on the glyph's own ink box, not on its metrics: "a" has no
    # ascender, so metric-centring parks it visibly low in the square.
    box = d.textbbox((0, 0), "a", font=font)
    d.text(
        ((s - (box[2] - box[0])) / 2 - box[0], (s - (box[3] - box[1])) / 2 - box[1]),
        "a",
        font=font,
        fill=PAPER,
    )
    return img.resize((size, size), Image.LANCZOS)


def main() -> int:
    PUB.mkdir(parents=True, exist_ok=True)

    # Square, full-bleed: iOS masks it itself and a pre-rounded corner
    # leaves a pale rim inside the mask.
    glyph(180, 0.0).convert("RGB").save(PUB / "apple-touch-icon.png", optimize=True)
    glyph(512, 0.18).save(PUB / "icon-512.png", optimize=True)
    glyph(192, 0.18).save(PUB / "icon-192.png", optimize=True)
    glyph(32, 0.18).save(PUB / "favicon-32.png", optimize=True)

    # Multi-resolution .ico for legacy browser chrome.
    ico = glyph(64, 0.18)
    ico.save(PUB / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

    # Modern browsers prefer this and it scales cleanly in a tab strip.
    (PUB / "favicon.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'
        '<rect width="100" height="100" rx="18" fill="#bd3900"/>'
        '<text x="50" y="50" fill="#f6f1ea" font-family="Bricolage Grotesque,system-ui,sans-serif"'
        ' font-size="70" font-weight="800" text-anchor="middle" dominant-baseline="central">a</text>'
        "</svg>\n",
        encoding="utf-8",
    )

    for f in ["apple-touch-icon.png", "icon-512.png", "icon-192.png", "favicon-32.png", "favicon.ico", "favicon.svg"]:
        print(f"  {f:24} {(PUB / f).stat().st_size // 1024 or 1} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
