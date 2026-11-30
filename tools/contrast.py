#!/usr/bin/env python3
"""WCAG 2.x contrast for the brief's Section 7.2 palette. Measured, never estimated."""

def srgb_to_lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def lum(hexs):
    h = hexs.lstrip("#")
    r, g, b = (int(h[i:i+2], 16) for i in (0, 2, 4))
    return 0.2126*srgb_to_lin(r) + 0.7152*srgb_to_lin(g) + 0.0722*srgb_to_lin(b)

def ratio(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

T = {
 "ink-950": "#0B0C0E", "ink-800": "#1C1E22", "ink-600": "#4A4E55",
 "ink-400": "#676C74", "ink-300": "#80868E", "line": "#E3E4E0",
 "paper": "#F4F5F2", "white": "#FFFFFF", "signal-600": "#087A55",
 "signal-400": "#34D399", "highlight": "#FFE45C", "before": "#C2410C",
}
LIGHT_BG = ["white", "paper"]
DARK_BG  = ["ink-950", "ink-800"]
FG_LIGHT = ["ink-950", "ink-800", "ink-600", "ink-400", "signal-600", "before"]
FG_DARK  = ["white", "paper", "line", "signal-400", "ink-300"]

def verdict(r, large=False):
    need = 3.0 if large else 4.5
    return ("PASS" if r >= need else "FAIL") + f" (needs {need})"

print(f"{'pair':38} {'ratio':>6}  normal-text        large/UI")
print("-" * 78)
fails = []
for bg in LIGHT_BG + DARK_BG:
    fgs = FG_LIGHT if bg in LIGHT_BG else FG_DARK
    for fg in fgs:
        if fg == bg: continue
        r = ratio(T[fg], T[bg])
        n, l = verdict(r), verdict(r, True)
        print(f"{fg+' on '+bg:38} {r:6.2f}  {n:18} {l}")
        if r < 4.5:
            fails.append((fg, bg, r))
    print()

print("=== white text on the primary button ===")
r = ratio(T["white"], T["signal-600"])
print(f"{'white on signal-600':38} {r:6.2f}  {verdict(r):18} {verdict(r, True)}")
r2 = ratio(T["ink-950"], T["highlight"])
print(f"{'ink-950 on highlight (marker)':38} {r2:6.2f}  {verdict(r2):18} {verdict(r2, True)}")
r3 = ratio(T["line"], T["white"])
print(f"{'line on white (hairline, non-text)':38} {r3:6.2f}  decorative - no text requirement")

print()
print("=== pairs failing normal-text AA (4.5:1) ===")
print("(ink-400 is excluded from dark surfaces by design: it measures 3.70 on")
print(" ink-950 and 3.16 on ink-800. ink-300 replaces it there.)")
if not fails:
    print("  none")
for fg, bg, r in fails:
    print(f"  {fg} on {bg}: {r:.2f}")
