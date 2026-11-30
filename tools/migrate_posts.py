#!/usr/bin/env python3
"""
Migrate the 8 blog posts from the Phase 0 crawl into MDX.

Brief 10.7 and 6.6: keep every argument, number, quote and link identical.
So this CONVERTS the real published HTML rather than rewriting from memory -
the only safe way to guarantee nothing is altered. The US-spelling and
banned-phrase pass runs afterwards, as a reviewable diff.
"""
import re, html, json, pathlib, datetime

RAW = pathlib.Path("_migration/raw")
OUT = pathlib.Path("src/content/posts")
OUT.mkdir(parents=True, exist_ok=True)

CATEGORY = {
    "facebook-ads-audit": "Meta Ads",
    "facebook-ads-vs-google-ads": "Strategy",
    "freelancer-vs-agency-vs-in-house": "Strategy",
    "local-seo-clinic-page-one": "SEO",
    "messenger-ads-bangladesh": "Messenger",
    "meta-ads-cost-per-lead": "Meta Ads",
    "organic-vs-paid-social": "Strategy",
    "white-label-facebook-ads": "Strategy",
}
RELATED_CASE = {
    "meta-ads-cost-per-lead": "scalp-shop",
    "local-seo-clinic-page-one": "alami-clinic",
    "messenger-ads-bangladesh": "wardrobe-by-syra",
}

def inner(tag_html):
    m = re.search(r"<div class=\"prose\"[^>]*>(.*)", tag_html, re.S)
    return m.group(1) if m else ""

def to_md(h):
    """HTML -> Markdown, keeping structure and links intact."""
    h = re.sub(r"<(script|style|svg|noscript)[^>]*>.*?</\1>", "", h, flags=re.S | re.I)
    # The "Where these numbers come from" callout is a required pattern
    # (brief content rules). Convert it to a blockquote so it survives as
    # something the template can style, rather than melting into prose.
    def callout(m):
        body = m.group(1)
        body = re.sub(r'<p class="callout-label"[^>]*>(.*?)</p>', r"**\1**\n\n", body, flags=re.S | re.I)
        # Convert inline tags BEFORE the blanket strip below. This ran the
        # other way round on the first pass and silently deleted 13 links
        # and 2 emphases inside the callouts, leaving sentences ending
        # "the narrative version is here ." on six of the eight posts.
        # The relative-link rewrite at the end of to_md() fixes the ../../
        # hrefs these emit.
        body = re.sub(r"<(strong|b)[^>]*>(.*?)</\1>", r"**\2**", body, flags=re.S | re.I)
        body = re.sub(r"<(em|i)[^>]*>(.*?)</\1>", r"*\2*", body, flags=re.S | re.I)
        body = re.sub(r"<code[^>]*>(.*?)</code>", r"`\1`", body, flags=re.S | re.I)
        body = re.sub(r"<a [^>]*href=\"([^\"]+)\"[^>]*>(.*?)</a>", r"[\2](\1)", body, flags=re.S | re.I)
        body = re.sub(r"<[^>]+>", " ", body)
        body = html.unescape(body)
        body = re.sub(r"[ \t]+", " ", body).strip()
        lines = [l.strip() for l in body.split("\n") if l.strip()]
        return "\n\n" + "\n".join(f"> {l}" for l in lines) + "\n\n"
    h = re.sub(r'<div class="callout"[^>]*>(.*?)</div>', callout, h, flags=re.S | re.I)

    # figures -> keep caption text as an italic line
    h = re.sub(r"<figcaption[^>]*>(.*?)</figcaption>", r"\n\n*\1*\n\n", h, flags=re.S | re.I)
    h = re.sub(r"<figure[^>]*>|</figure>", "\n\n", h, flags=re.I)
    h = re.sub(r"<img[^>]*>", "", h, flags=re.I)
    # headings
    for n in (4, 3, 2):
        h = re.sub(rf"<h{n}[^>]*>(.*?)</h{n}>", lambda m, n=n: f"\n\n{'#'*n} {m.group(1).strip()}\n\n", h, flags=re.S | re.I)
    # inline
    h = re.sub(r"<(strong|b)[^>]*>(.*?)</\1>", r"**\2**", h, flags=re.S | re.I)
    h = re.sub(r"<(em|i)[^>]*>(.*?)</\1>", r"*\2*", h, flags=re.S | re.I)
    h = re.sub(r"<code[^>]*>(.*?)</code>", r"`\1`", h, flags=re.S | re.I)
    h = re.sub(r"<a [^>]*href=\"([^\"]+)\"[^>]*>(.*?)</a>", r"[\2](\1)", h, flags=re.S | re.I)
    # lists
    h = re.sub(r"<li[^>]*>(.*?)</li>", r"\n- \1", h, flags=re.S | re.I)
    h = re.sub(r"</?(ul|ol)[^>]*>", "\n\n", h, flags=re.I)
    # tables -> pipe tables
    def table(m):
        rows = re.findall(r"<tr[^>]*>(.*?)</tr>", m.group(0), re.S | re.I)
        out, head = [], True
        for r in rows:
            cells = [re.sub(r"<[^>]+>", "", c).strip() for c in re.findall(r"<t[hd][^>]*>(.*?)</t[hd]>", r, re.S | re.I)]
            if not cells:
                continue
            out.append("| " + " | ".join(cells) + " |")
            if head:
                out.append("| " + " | ".join("---" for _ in cells) + " |")
                head = False
        return "\n\n" + "\n".join(out) + "\n\n"
    h = re.sub(r"<table[^>]*>.*?</table>", table, h, flags=re.S | re.I)
    # blocks
    h = re.sub(r"</(p|div|section|blockquote)>", "\n\n", h, flags=re.I)
    h = re.sub(r"<br\s*/?>", "\n", h, flags=re.I)
    h = re.sub(r"<[^>]+>", "", h)
    h = html.unescape(h)
    # The old pages used relative links (../../about/). Absolute paths
    # are correct here because posts render at /blog/<slug>/.
    h = re.sub(r"\]\(\.\./\.\./\)", "](/)", h)
    h = re.sub(r"\]\(\.\./\.\./", "](/", h)
    h = re.sub(r"\]\(\.\./", "](/blog/", h)
    h = re.sub(r"[ \t]+", " ", h)
    h = re.sub(r"\n{3,}", "\n\n", h)
    return h.strip()

written = []
for slug, cat in CATEGORY.items():
    f = RAW / f"blog__{slug}.html"
    raw = f.read_text(encoding="utf-8", errors="replace")

    title = re.search(r"<title>([^<]*)</title>", raw)
    title = html.unescape(title.group(1)).split("|")[0].strip() if title else slug
    desc = re.search(r'<meta name="description" content="([^"]*)"', raw)
    desc = html.unescape(desc.group(1)).strip() if desc else ""
    pub = re.search(r'datePublished"\s*:\s*"([^"]+)"', raw)
    mod = re.search(r'dateModified"\s*:\s*"([^"]+)"', raw)

    # Take only the article body. Everything before the first <div
    # class="prose"> is breadcrumb, H1, lede, byline and dates - all of
    # which the template renders from frontmatter, so pulling it into the
    # content would duplicate it (and would have carried a stale
    # "$250K+ managed ad spend" byline into every post).
    art = re.search(r'<article class="post-wrap".*?</article>', raw, re.S)
    body_html = art.group(0) if art else raw
    body_html = re.sub(r'<div class="post-cta".*?</div>', "", body_html, flags=re.S)

    first = body_html.find('<div class="prose"')
    if first > 0:
        body_html = body_html[first:]
    md = to_md(body_html)

    fm = {
        "title": title,
        "description": desc[:155],
        "category": cat,
        "publishedDate": (pub.group(1) if pub else "2026-01-01"),
    }
    if mod:
        fm["updatedDate"] = mod.group(1)
    if slug in RELATED_CASE:
        fm["relatedCase"] = RELATED_CASE[slug]

    lines = ["---"]
    for k, v in fm.items():
        lines.append(f'{k}: "{v}"' if isinstance(v, str) else f"{k}: {v}")
    lines.append("---")
    lines.append("")
    lines.append(md)

    (OUT / f"{slug}.mdx").write_text("\n".join(lines) + "\n", encoding="utf-8")
    written.append((slug, len(md.split()), fm["publishedDate"], fm.get("updatedDate", "-")))

print(f"{'slug':40} {'words':>6}  published    updated")
for s, w, p, u in written:
    print(f"{s:40} {w:6d}  {p}   {u}")
