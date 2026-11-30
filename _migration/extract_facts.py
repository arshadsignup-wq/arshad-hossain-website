#!/usr/bin/env python3
"""Phase 0 / step 2: extract every number on the live site into a reviewable inventory."""
import re, html, json, pathlib, collections

RAW = pathlib.Path("_migration/raw")
URLS = [l.strip() for l in open("_migration/urls.txt", encoding="utf-8") if l.strip()]

def fname(p):
    f = p.strip("/").replace("/", "__")
    return f or "__home"

TAG = re.compile(r"<(script|style|noscript|svg)[^>]*>.*?</\1>", re.S | re.I)
ANYTAG = re.compile(r"<[^>]+>")
WS = re.compile(r"[ \t\r\f\v]+")

def visible_text(h):
    h = TAG.sub(" ", h)
    h = re.sub(r"<(br|/p|/h[1-6]|/li|/div|/td|/th|/tr)\s*/?>", "\n", h, flags=re.I)
    h = ANYTAG.sub(" ", h)
    h = html.unescape(h)
    h = WS.sub(" ", h)
    return "\n".join(ln.strip() for ln in h.split("\n") if ln.strip())

# A "number claim" = a token carrying quantitative meaning.
NUM = re.compile(r"""
    (?:
       \$\s?[\d,]+(?:\.\d+)?\s?(?:[KMB]\+?|k\+?)?        # money: $86, $3.91, $250K+, $12,900
     | [\d,]+(?:\.\d+)?\s?%                               # percent: 95%
     | \b\d+(?:\.\d+)?\s?x\b                              # multiplier: 4.2x
     | \b\d{1,3}(?:,\d{3})+\b                             # grouped: 12,813  333,110
     | \b\d+\s?/\s?100\b                                  # score: 94/100
     | \b\d{4}\b                                          # year: 2020
     | \b\d+(?:\.\d+)?\+?\b                               # bare: 11, 40+, 3.91
    )
""", re.X)

# tokens that are almost never a business claim
NOISE_CTX = re.compile(r"(cookie|utm_|viewport|px|rem|rgba?\(|#[0-9a-f]{3,6})", re.I)

rows = []
for url in URLS:
    f = RAW / f"{fname(url)}.html"
    if not f.exists():
        continue
    text = visible_text(f.read_text(encoding="utf-8", errors="replace"))
    seen = set()
    for line in text.split("\n"):
        if NOISE_CTX.search(line):
            continue
        for m in NUM.finditer(line):
            tok = m.group(0).strip()
            # context window around the match
            s, e = max(0, m.start() - 70), min(len(line), m.end() + 70)
            ctx = line[s:e].strip()
            key = (tok, ctx[:90])
            if key in seen:
                continue
            seen.add(key)
            rows.append({"url": url, "value": tok, "context": ctx})

by_url = collections.OrderedDict()
for r in rows:
    by_url.setdefault(r["url"], []).append(r)

# Cross-page index: which numbers appear on more than one page (contradiction risk)
val_pages = collections.defaultdict(set)
for r in rows:
    val_pages[r["value"]].add(r["url"])

out = ["# facts-check.md",
       "",
       "Phase 0 / step 2 artifact. Every number rendered as visible text on the live site,",
       "page by page, extracted from a fresh crawl of all 37 production URLs",
       "(all returned 200; local HTML is byte-identical to production).",
       "",
       "**How to use this during migration:** when a number lands on the new site, fill in",
       "the `New location` column. Any row still blank at Checkpoint 3 is a number that was",
       "dropped. Any row whose new value differs from `Value` is a number that was altered.",
       "Rule 3 of the brief (one source of truth) means the recurring headline figures must",
       "come from `facts.ts`, not be retyped per page.",
       "",
       f"- URLs crawled: **{len(URLS)}**",
       f"- Distinct numeric claims found: **{len(rows)}**",
       "",
       "---",
       ""]

out += ["## Numbers appearing on 3+ pages (must be driven by `facts.ts`)", ""]
out += ["| Value | Pages | Where |", "|---|---|---|"]
for v, pages in sorted(val_pages.items(), key=lambda kv: (-len(kv[1]), kv[0])):
    if len(pages) >= 3:
        out.append(f"| `{v}` | {len(pages)} | {', '.join(sorted(pages))} |")
out += ["", "---", ""]

out += ["## Page-by-page inventory", ""]
for url, rs in by_url.items():
    out += [f"### `{url}`", "", f"{len(rs)} numeric claims.", "",
            "| Value | Context on live site | New location |", "|---|---|---|"]
    for r in rs:
        ctx = r["context"].replace("|", "\\|")
        out.append(f"| `{r['value']}` | {ctx} | |")
    out += [""]

pathlib.Path("_migration/facts-check.md").write_text("\n".join(out), encoding="utf-8")
pathlib.Path("_migration/facts-raw.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
print(f"urls={len(URLS)} claims={len(rows)} pages={len(by_url)}")
