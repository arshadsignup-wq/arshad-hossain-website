#!/usr/bin/env python3
"""
Push the sitemap's URLs to IndexNow (Bing, Yandex, Seznam, Naver).

WHY THIS EXISTS

On 1 Dec 2026 a search for this domain returned exactly one page, /about/,
and the copy it returned was the pre-rebuild version: "$250,000 in ad
spend across 40+ client accounts", superseded on 30 Nov. The index was
holding a site that no longer exists, and 160 newer pages were not in it
at all.

Google has no equivalent push API (the Indexing API is job postings and
livestreams only), so for Google the answer is the Search Console property
and nothing else. IndexNow covers the other half: Bing's index, which is
what feeds Microsoft Copilot, and Copilot citations are a stated goal of
this site.

USAGE

  python3 tools/submit_indexnow.py            # submit every sitemap URL
  python3 tools/submit_indexnow.py --dry-run  # print what would be sent
  python3 tools/submit_indexnow.py /about/ /usa/texas/seo/   # just these

Run it AFTER a deploy, never before: IndexNow tells the engine to come and
look, so the URL has to be live and serving its final content.

The key file in public/ is public by design: that is how IndexNow proves
the submitter controls the domain. It is not a secret and does not need
rotating.
"""
from __future__ import annotations

import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://www.arshadhossain.com"
ENDPOINT = "https://api.indexnow.org/IndexNow"


def key() -> str:
    keys = [p for p in (ROOT / "public").glob("*.txt") if re.fullmatch(r"[0-9a-f]{8,128}", p.stem)]
    if not keys:
        sys.exit("No IndexNow key file in public/. Create one: a file named "
                 "<key>.txt containing <key>, where <key> is 8 to 128 hex characters.")
    if len(keys) > 1:
        sys.exit(f"More than one IndexNow key file in public/: {[p.name for p in keys]}. Keep one.")
    return keys[0].stem


def sitemap_urls() -> list[str]:
    sm = ROOT / "dist" / "sitemap-0.xml"
    if not sm.exists():
        sys.exit("No dist/sitemap-0.xml. Run `npm run build` first.")
    return re.findall(r"<loc>([^<]+)</loc>", sm.read_text(encoding="utf-8"))


def main() -> None:
    args = [a for a in sys.argv[1:] if a != "--dry-run"]
    dry = "--dry-run" in sys.argv
    k = key()
    urls = [SITE.rstrip("/") + a if a.startswith("/") else a for a in args] or sitemap_urls()

    payload = {
        "host": "www.arshadhossain.com",
        "key": k,
        "keyLocation": f"{SITE}/{k}.txt",
        "urlList": urls,
    }
    print(f"key {k[:8]}... | {len(urls)} URLs")
    if dry:
        for u in urls[:10]:
            print("  ", u)
        if len(urls) > 10:
            print(f"   ... and {len(urls) - 10} more")
        print("dry run, nothing sent")
        return

    # Guard: submitting a URL that is not live yet teaches the engine the
    # page is a 404. Sample a few before sending the batch. This is why the
    # docstring says run it after the deploy, and why that is enforced
    # rather than trusted.
    import random
    sample = random.sample(urls, min(4, len(urls)))
    dead = []
    for u in sample:
        try:
            with urllib.request.urlopen(urllib.request.Request(u, method="HEAD"), timeout=15) as r:
                if r.status != 200:
                    dead.append(f"{r.status} {u}")
        except Exception as e:  # noqa: BLE001 - any failure means do not submit
            dead.append(f"{type(e).__name__} {u}")
    if dead:
        print("Not submitting. These sampled URLs are not live yet:")
        for d in dead:
            print("  ", d)
        print("Deploy first, then run this again.")
        sys.exit(1)
    print(f"sampled {len(sample)} URLs, all live")

    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            body = r.read().decode(errors="replace")[:300]
            print(f"HTTP {r.status} {body}".strip())
            if r.status in (200, 202):
                print("Accepted. Submission is a hint, not a guarantee of indexing.")
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")[:300]
        print(f"HTTP {e.code}: {body}")
        if e.code == 403 and "SiteVerification" in body:
            print("The key file is live but Bing has not finished verifying it yet.")
            print("This is their async check, not a configuration error. Retry in "
                  "a few minutes; first-ever submission for a host often needs one retry.")
        elif e.code == 422:
            print("422 means the key file is not reachable. Deploy first, then retry.")
        sys.exit(1)


if __name__ == "__main__":
    main()
