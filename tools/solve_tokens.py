#!/usr/bin/env python3
"""Find replacement tokens for the two pairs that fail, staying in the same hue family."""
import colorsys
from contrast import ratio, lum  # reuse

def hexify(r,g,b): return "#%02X%02X%02X" % (r,g,b)

# ink-400 #676C74 -> cool neutral, slightly blue. Keep hue+sat, raise lightness.
h,l,s = colorsys.rgb_to_hls(0x67/255, 0x6C/255, 0x74/255)
print(f"ink-400 hue={h*360:.1f} sat={s:.3f} light={l:.3f}")
print()
print("=== candidates for metadata-on-dark (need >=4.5 on ink-800 #1C1E22) ===")
print(f"{'hex':9} {'on ink-950':>11} {'on ink-800':>11}  verdict")
best=None
for L in range(40, 86):
    r,g,b = colorsys.hls_to_rgb(h, L/100, s)
    hx = hexify(round(r*255), round(g*255), round(b*255))
    r950, r800 = ratio(hx,"#0B0C0E"), ratio(hx,"#1C1E22")
    ok = r800 >= 4.5
    if ok and best is None:
        best = hx
    if 4.0 <= r800 <= 6.5:
        print(f"{hx:9} {r950:11.2f} {r800:11.2f}  {'PASS' if ok else 'fail'}")
print(f"\n-> lowest-lightness token that passes on BOTH dark surfaces: {best}")
print(f"   {best} on ink-950 = {ratio(best,'#0B0C0E'):.2f}, on ink-800 = {ratio(best,'#1C1E22'):.2f}")
print()
# line #E3E4E0 -> needs a 3:1 sibling for form-input borders (WCAG 1.4.11 non-text)
h2,l2,s2 = colorsys.rgb_to_hls(0xE3/255, 0xE4/255, 0xE0/255)
print("=== candidates for line-strong (need >=3.0 on white, for input borders) ===")
print(f"{'hex':9} {'on white':>9} {'on paper':>9}  verdict")
best2=None
for L in range(30, 72):
    r,g,b = colorsys.hls_to_rgb(h2, L/100, s2)
    hx = hexify(round(r*255), round(g*255), round(b*255))
    rw, rp = ratio(hx,"#FFFFFF"), ratio(hx,"#F4F5F2")
    ok = rw >= 3.0 and rp >= 3.0
    if ok and best2 is None: best2 = hx
    if 2.6 <= rw <= 4.0:
        print(f"{hx:9} {rw:9.2f} {rp:9.2f}  {'PASS' if ok else 'fail'}")
print(f"\n-> lightest token that passes 3:1 on both light surfaces: {best2}")
print(f"   {best2} on white = {ratio(best2,'#FFFFFF'):.2f}, on paper = {ratio(best2,'#F4F5F2'):.2f}")
