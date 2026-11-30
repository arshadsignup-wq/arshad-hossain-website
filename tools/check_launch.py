#!/usr/bin/env python3
"""
Pre-deploy gate. Run against dist/ after `npx astro build`.

This exists because the first crosscheck before launch found 34 of the 37
old URLs returning 404 - a failure that no build error would have caught,
because the build was perfectly happy producing a site with most of the
pages missing. Everything here is a check the build itself cannot make.

  python3 tools/check_launch.py

Exit 0 = safe to push. Exit 1 = do not.
"""
from __future__ import annotations

import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SITE = "https://www.arshadhossain.com"

failures: list[str] = []
warnings: list[str] = []


def fail(msg: str) -> None:
    failures.append(msg)


def warn(msg: str) -> None:
    warnings.append(msg)


def pages() -> dict[str, str]:
    """Every built page, keyed by its URL path."""
    out = {}
    for p in DIST.rglob("*.html"):
        rel = str(p.relative_to(DIST))
        if rel == "404.html":
            out["/404"] = p.read_text(encoding="utf-8")
        elif rel.endswith("index.html"):
            url = "/" + rel.removesuffix("index.html")
            out[url] = p.read_text(encoding="utf-8")
    return out


INTERNAL = {"/styleguide/"}

P = pages()
TEXT = {u: html.unescape(re.sub(r"<[^>]+>", " ", t)) for u, t in P.items()}


# ---------------------------------------------------------------- 1. URLs
def redirect_sources() -> set[str]:
    """Literal redirect sources in vercel.json.

    An old URL may be retired rather than rebuilt, as long as the same
    commit sends it somewhere with a 301 (CLAUDE.md, deployment rules).
    Patterns with a capture group are ignored: only an exact source can
    be proved to cover a specific old URL.
    """
    vercel = ROOT / "vercel.json"
    if not vercel.exists():
        return set()
    cfg = json.loads(vercel.read_text(encoding="utf-8"))
    return {r["source"] for r in cfg["redirects"] if "(" not in r["source"]}


def check_old_urls() -> None:
    required = set()
    for line in (ROOT / "_migration" / "urls.txt").read_text().split():
        required.add("/" if line == "/" else "/" + line.lstrip("/"))
    redirected = redirect_sources()
    for u in sorted(required - set(P)):
        if u in redirected:
            continue
        fail(f"old URL missing from build, with no redirect: {u}")


# ------------------------------------------------- 2. internal links resolve
def check_internal_links() -> None:
    known = set(P) | {"/404"}
    files = {"/" + str(p.relative_to(DIST)) for p in DIST.rglob("*") if p.is_file()}
    for url, body in P.items():
        for href in set(re.findall(r'href="(/[^"#?]*)', body)):
            target = href if href.endswith("/") else href
            if target in known or target in files:
                continue
            if target.rstrip("/") + "/" in known:
                continue
            fail(f"{url} links to {href}, which does not exist")


# ---------------------------------------------- 3. noindex vs sitemap agree
def check_sitemap() -> None:
    sm = DIST / "sitemap-0.xml"
    if not sm.exists():
        fail("sitemap-0.xml not generated")
        return
    listed = {
        loc.removeprefix(SITE)
        for loc in re.findall(r"<loc>([^<]+)</loc>", sm.read_text(encoding="utf-8"))
    }
    for url, body in P.items():
        noindexed = 'name="robots"' in body and "noindex" in body
        if noindexed and url in listed:
            fail(f"{url} is noindex but appears in the sitemap")
        if not noindexed and url not in listed and url != "/404":
            fail(f"{url} is indexable but missing from the sitemap")


# --------------------------------------------------------- 4. head hygiene
def check_heads() -> None:
    titles: dict[str, str] = {}
    descs: dict[str, str] = {}
    for url, body in P.items():
        t = re.search(r"<title>(.*?)</title>", body, re.S)
        d = re.search(r'<meta name="description" content="(.*?)"', body, re.S)
        c = re.search(r'<link rel="canonical" href="(.*?)"', body)

        if not t:
            fail(f"{url} has no <title>")
        else:
            title = html.unescape(t.group(1))
            # 60, not 70: Google truncates the SERP title around there, and
            # Base.astro appends " | Arshad Hossain" (17 chars) to every
            # page title, so `seoTitle` has a 43-character budget. The
            # content schema caps it at 43; this catches the .astro pages
            # the schema cannot see. 23 titles were over on 1 Dec 2026.
            if len(title) > 60:
                fail(f"{url} title is {len(title)} chars (max 60): {title!r}")
            if url != "/404" and title in titles:
                fail(f"{url} duplicates the title of {titles[title]}: {title!r}")
            titles[title] = url

        if not d:
            fail(f"{url} has no meta description")
        else:
            desc = html.unescape(d.group(1))
            if len(desc) > 160:
                fail(f"{url} description is {len(desc)} chars (max 160)")
            if url != "/404" and url not in INTERNAL and desc in descs:
                warn(f"{url} duplicates the description of {descs[desc]}")
            descs[desc] = url

        if not c:
            fail(f"{url} has no canonical")
        elif url != "/404" and c.group(1) != SITE + url:
            fail(f"{url} canonical points at {c.group(1)}")

        if body.count("<h1") != 1:
            fail(f"{url} has {body.count('<h1')} <h1> elements, expected 1")

        if 'property="og:image"' not in body:
            fail(f"{url} has no og:image")


# --------------------------------------------------------- 5. JSON-LD valid
def check_schema() -> None:
    for url, body in P.items():
        for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', body, re.S):
            try:
                graph = json.loads(m.group(1))
            except json.JSONDecodeError as e:
                fail(f"{url} has invalid JSON-LD: {e}")
                continue
            for node in graph.get("@graph", []):
                if node.get("@type") != "FAQPage":
                    continue
                for q in node["mainEntity"]:
                    probe = q["acceptedAnswer"]["text"][:45]
                    if probe not in TEXT[url]:
                        fail(f"{url} FAQ schema marks up an answer not visible on the page: {probe!r}")


# ------------------------------------------------------ 6. no stale figures
def check_stale_numbers() -> None:
    """The old site's superseded claims must not survive anywhere."""
    banned = {
        "$250K": "superseded by $1M+",
        "$250,000": "superseded by $1M+",
        "40+ account": "superseded by 30+ clients",
        "40+ client": "superseded by 30+ clients",
        "12 documented case": "there are 11",
        "[TODO": "unresolved placeholder",
    }
    for url, text in TEXT.items():
        if url in INTERNAL:
            continue
        for needle, why in banned.items():
            if needle in text:
                fail(f"{url} still contains {needle!r} ({why})")


# --------------------------------------------------------- 6b. house style
def check_house_style() -> None:
    """
    The old site uses zero em dashes across ~16,000 words. That is a
    deliberate house style, so a new one is almost always an import from
    generated copy rather than a decision.

    The hero's simulated Google result is the one exception: an em dash in
    a SERP title is correct typography for the thing being imitated.
    """
    for url, body in P.items():
        if url in INTERNAL:
            continue
        for m in re.finditer(r".{60}\u2014.{60}", html.unescape(re.sub(r"<[^>]+>", " ", body))):
            if "Your clinic" in m.group(0):
                continue
            warn(f"{url} contains an em dash: ...{m.group(0).strip()}...")


# ------------------------------------------------------------ 7. form wiring
def check_forms() -> None:
    for url, body in P.items():
        if url in INTERNAL:
            continue
        for form in re.findall(r"<form\b.*?</form>", body, re.S):
            if "formspree.io" not in form:
                fail(f"{url} has a form that does not post to Formspree")
            if 'name="_gotcha"' not in form:
                fail(f"{url} has a form with no honeypot")
            if 'name="_next"' not in form:
                fail(f"{url} has a form with no _next, so no-JS submits leave the site")
            for tag in re.findall(r"<(?:input|textarea|select)\b[^>]*>", form):
                # Hidden fields carry no UI, so they need no label.
                if 'type="hidden"' in tag:
                    continue
                m = re.search(r'id="([^"]+)"', tag)
                if m and f'for="{m.group(1)}"' not in form:
                    fail(f"{url} field #{m.group(1)} has no <label for>")


# --------------------------------------------------- 8. launch files present
def check_assets() -> None:
    for f in [
        "robots.txt",
        "llms.txt",
        "favicon.ico",
        "favicon.svg",
        "favicon-32.png",
        "apple-touch-icon.png",
        "icon-192.png",
        "icon-512.png",
        "og-default.png",
        "site.webmanifest",
        "404.html",
        "sitemap-index.xml",
    ]:
        if not (DIST / f).exists():
            fail(f"missing launch file: /{f}")

    vercel = ROOT / "vercel.json"
    if not vercel.exists():
        fail("vercel.json missing")
        return
    cfg = json.loads(vercel.read_text(encoding="utf-8"))
    for r in cfg["redirects"]:
        dest = r["destination"].split("#")[0]
        if dest.endswith((".xml", ".txt")):
            if not (DIST / dest.lstrip("/")).exists():
                fail(f"redirect {r['source']} points at missing {dest}")
        elif dest not in P:
            fail(f"redirect {r['source']} points at missing page {dest}")


# -------------------------------------------------- 9b. near-duplicate pages
def check_duplicate_bodies() -> None:
    """
    No two indexable pages may be near-copies of each other.

    This exists because of the location pages. The first draft of
    /uae/<emirate>/<track>/ reused four whole shared sections, which put
    two same-track pages at 81% textual similarity while the rest of the
    site sat near 20%. Sixteen pages differing only in a place name is
    the doorway-page pattern, and the brief that asked for 45 districts
    would have produced a hundred of them.

    The build cannot see this. A page that is 95% identical to another
    builds perfectly and ranks for nothing, so it is checked here.

    Measured as 8-gram containment against the smaller page, which
    ignores length differences and catches a page padded with one unique
    paragraph.

    CALIBRATION, measured 1 Dec 2026 rather than guessed:

      91%  a find-and-replace district page (the failure mode)
      73%  two same-tier US city pages on the same track
      68%  two Northern Emirates SEO pages
      60%  two US city pages in different competition tiers
      33%  the highest pair anywhere else on the site

    The 73% pairs carry about 500 words each of genuinely local argument
    and share a conversion form, a proof bar, a scope list, a case study,
    the method and a CTA, which are identical because the offer is
    identical. That is not the doorway pattern, so the warning line sits
    at 76% rather than flagging every one of them. The failure line stays
    at 80%, which still leaves a wide margin to the 91% case.

    If you find yourself wanting to raise these numbers to make a build
    pass, that is the signal to write more local content or delete a page,
    not to move the line.
    """
    import itertools

    def shingles(text: str, n: int = 8) -> set[str]:
        w = text.split()
        return {" ".join(w[i : i + n]) for i in range(len(w) - n + 1)}

    bodies = {}
    for url, body in P.items():
        if url == "/404" or url in INTERNAL:
            continue
        if 'name="robots"' in body and "noindex" in body:
            continue
        stripped = re.sub(r"<script.*?</script>|<style.*?</style>", " ", body, flags=re.S)
        sh = shingles(re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", stripped))))
        if sh:
            bodies[url] = sh

    for (ua, a), (ub, b) in itertools.combinations(bodies.items(), 2):
        overlap = len(a & b) / min(len(a), len(b))
        if overlap >= 0.80:
            fail(f"{ua} and {ub} are {overlap:.0%} the same page. Give one a reason to exist or delete it")
        elif overlap >= 0.76:
            warn(f"{ua} and {ub} are {overlap:.0%} the same page, which is close to the limit")


# ---------------------------------------------------------- 9. GA4 placement
def check_analytics() -> None:
    for url, body in P.items():
        has_ga = "googletagmanager.com/gtag" in body
        noindexed = "noindex" in body and 'name="robots"' in body
        if noindexed and has_ga:
            warn(f"{url} is noindex but still loads GA4")
        if not noindexed and not has_ga and url != "/404":
            fail(f"{url} is indexable but has no GA4 tag")


for check in (
    check_old_urls,
    check_internal_links,
    check_sitemap,
    check_heads,
    check_schema,
    check_stale_numbers,
    check_house_style,
    check_forms,
    check_assets,
    check_analytics,
    check_duplicate_bodies,
):
    check()

print(f"checked {len(P)} pages\n")
for w in warnings:
    print(f"  warn  {w}")
if warnings:
    print()
for f in failures:
    print(f"  FAIL  {f}")

if failures:
    print(f"\n{len(failures)} failure(s). Do not deploy.")
    sys.exit(1)
print(f"All checks passed ({len(warnings)} warning(s)). Safe to deploy.")
