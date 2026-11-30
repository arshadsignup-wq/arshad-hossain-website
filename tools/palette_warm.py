#!/usr/bin/env python3
"""Measure the webbplus-derived warm palette before adopting it."""
import colorsys
from contrast import ratio

T = {
 "paper":   "#F6F1EA",  # main background
 "peach":   "#FFE6DA",  # tinted section
 "white":   "#FFFFFF",
 "ink":     "#262626",  # primary text
 "ink-mid": "#6F6A63",  # muted text (from their oklch 46%)
 "line":    "#E2D9CC",
 "orange":  "#FF7F47",  # the accent
 "inverse": "#2A2724",  # dark section bg (their oklch 18%)
 "on-ink":  "#F6F1EA",
}

def v(r, large=False):
    need = 3.0 if large else 4.5
    return f"{r:6.2f}  {'PASS' if r>=need else 'FAIL'} (needs {need})"

print("TEXT ON LIGHT SURFACES")
for bg in ["paper", "peach", "white"]:
    for fg in ["ink", "ink-mid", "orange"]:
        print(f"  {fg+' on '+bg:22} {v(ratio(T[fg], T[bg]))}")
    print()

print("TEXT ON THE DARK SURFACE")
for fg in ["on-ink", "orange", "line"]:
    print(f"  {fg+' on inverse':22} {v(ratio(T[fg], T['inverse']))}")
print()

print("ORANGE AS A BACKGROUND (how webbplus actually uses it)")
for fg in ["ink", "white"]:
    print(f"  {fg+' on orange':22} {v(ratio(T[fg], T['orange']))}")
print()

print("NON-TEXT / UI (needs 3:1)")
for a, b, n in [("orange","paper","orange UI on paper"),
                ("line","paper","hairline on paper"),
                ("ink","paper","control border on paper")]:
    print(f"  {n:22} {v(ratio(T[a], T[b]), large=True)}")
print()

# An orange dark enough to use as TEXT on paper, same hue.
h, l, s = colorsys.rgb_to_hls(0xFF/255, 0x7F/255, 0x47/255)
print(f"ORANGE IS hue={h*360:.0f} sat={s:.2f} light={l:.2f} - too light for text on cream.")
print("Searching the same hue for a text-safe variant (>=4.5 on paper):")
best = None
for L in range(50, 18, -1):
    r, g, b = colorsys.hls_to_rgb(h, L/100, s)
    hx = "#%02X%02X%02X" % (round(r*255), round(g*255), round(b*255))
    rp = ratio(hx, T["paper"])
    if 3.6 <= rp <= 6.2:
        print(f"    {hx}  on paper {rp:5.2f}  on white {ratio(hx,'#FFFFFF'):5.2f}")
    if rp >= 4.5 and best is None:
        best = hx
print(f"\n  -> text-safe accent: {best}  ({ratio(best,T['paper']):.2f} on paper, {ratio(best,'#FFFFFF'):.2f} on white)")
