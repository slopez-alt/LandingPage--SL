#!/usr/bin/env python3
"""Public, read-only checks for accountingsl.com. Does not query Google indexing."""
import argparse
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass, field
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from urllib.parse import urljoin, urlsplit, urlunsplit, unquote
from urllib.robotparser import RobotFileParser
import xml.etree.ElementTree as ET
from uuid import uuid4

ORIGIN = "https://accountingsl.com"
SITEMAP = ORIGIN + "/sitemap.xml"
ROBOTS = ORIGIN + "/robots.txt"
NS = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "h": "http://www.w3.org/1999/xhtml"}

def site_url(raw, base):
    if not raw or raw.startswith(("mailto:", "tel:", "sms:")):
        return None
    u = urlsplit(urljoin(base, raw))
    if u.scheme not in ("http", "https") or u.netloc != "accountingsl.com":
        return None
    return urlunsplit(("https", u.netloc, u.path or "/", "", ""))

@dataclass
class Response:
    status: int = 0
    effective: str = ""
    headers: str = ""
    body: str = ""
    error: str = ""

def fetch(url, temp):
    # Don't follow redirects to domains outside the site's allowlist.
    current = url
    for _ in range(4):
        if site_url(current, ORIGIN) != current:
            return Response(effective=current, error="external or unclean redirect")
        target = Path(temp) / (uuid4().hex + ".headers")
        proc = subprocess.run(
            ["curl", "-sS", "--max-time", "12", "-D", str(target), "-w", "\nSL_HTTP_CODE\t%{http_code}", current],
            capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        if proc.returncode or "\nSL_HTTP_CODE\t" not in proc.stdout:
            return Response(effective=current, error=(proc.stderr.strip() or "curl error"))
        body, code = proc.stdout.rsplit("\nSL_HTTP_CODE\t", 1)
        headers = target.read_text(encoding="iso-8859-1") if target.exists() else ""
        status = int(code.strip())
        loc = re.findall(r"^location:[ \t]*([^\r\n]+)", headers, flags=re.I | re.M)
        if status in (301, 302, 303, 307, 308) and loc:
            current = urljoin(current, loc[-1].strip())
            continue
        return Response(status, current, headers, body)
    return Response(effective=current, error="redirect limit exceeded")

@dataclass
class Page(HTMLParser):
    title: str = ""
    description: str = ""
    canonical: list = field(default_factory=list)
    robots: list = field(default_factory=list)
    alternates: set = field(default_factory=set)
    links: list = field(default_factory=list)
    ids: set = field(default_factory=set)
    structured_errors: list = field(default_factory=list)
    structured_count: int = 0
    _title: bool = False
    _schema: list | None = None

    def __post_init__(self):
        HTMLParser.__init__(self, convert_charrefs=True)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "title":
            self._title = True
        if tag == "meta":
            name = (a.get("name") or "").lower()
            if name == "description":
                self.description = a.get("content") or ""
            if name in ("robots", "googlebot"):
                self.robots.append(a.get("content") or "")
        if tag == "link":
            if a.get("rel") == "canonical":
                self.canonical.append(a.get("href") or "")
            if a.get("rel") == "alternate" and a.get("hreflang"):
                self.alternates.add((a.get("hreflang"), a.get("href")))
        if tag == "script" and a.get("type") == "application/ld+json":
            self._schema = []
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])

    def handle_data(self, data):
        if self._title:
            self.title += data
        if self._schema is not None:
            self._schema.append(data)

    def handle_endtag(self, tag):
        if tag == "title":
            self._title = False
        if tag == "script" and self._schema is not None:
            self.structured_count += 1
            try:
                obj = json.loads("".join(self._schema))
                if not isinstance(obj, (dict, list)):
                    self.structured_errors.append("expected JSON object or array")
            except json.JSONDecodeError as e:
                self.structured_errors.append(f"invalid JSON at line {e.lineno}")
            self._schema = None

def duplicates(values):
    groups = defaultdict(list)
    for url, value in values:
        if value.strip():
            groups[" ".join(value.lower().split())].append(url)
    return [urls for urls in groups.values() if len(urls) > 1]

def audit(limit=120):
    with TemporaryDirectory() as tmp, ThreadPoolExecutor(max_workers=6) as pool:
        responses = list(pool.map(lambda u: fetch(u, tmp), (SITEMAP, ROBOTS)))
        sitemap, rob = responses
        if sitemap.status != 200:
            raise RuntimeError(f"sitemap HTTP {sitemap.status}: {sitemap.error}")
        root = ET.fromstring(sitemap.body)
        expected = {
            item.findtext("s:loc", namespaces=NS): {(alt.get("hreflang"), alt.get("href")) for alt in item.findall("h:link", NS)}
            for item in root.findall("s:url", NS)
        }
        if not expected or any(site_url(u, ORIGIN) != u for u in expected):
            raise RuntimeError("unexpected sitemap origin or empty sitemap")
        if len(expected) > limit:
            raise RuntimeError("sitemap exceeds explicit fetch limit")
        parsed, rows, edges, fragments = {}, [], set(), set()
        robot = RobotFileParser()
        if rob.status == 200:
            robot.parse(rob.body.splitlines())
        live = dict(zip(expected, pool.map(lambda u: fetch(u, tmp), list(expected))))
        for url, res in live.items():
            p = Page()
            if res.status == 200:
                p.feed(res.body)
            parsed[url] = p
            for link in p.links:
                target = site_url(link, url)
                if target:
                    if url != target:
                        edges.add((url, target))
                    fragment = unquote(urlsplit(link).fragment)
                    if fragment:
                        fragments.add((url, target, fragment))
            flags = []
            if res.status != 200 or res.effective != url:
                flags.append("http_or_redirect")
            if p.canonical != [url]:
                flags.append("canonical")
            header_robot = re.findall(r"^x-robots-tag:[ \t]*([^\r\n]+)", res.headers, flags=re.I | re.M)
            if any("noindex" in s.lower() for s in p.robots + header_robot):
                flags.append("noindex")
            if rob.status == 200 and not robot.can_fetch("Googlebot", url):
                flags.append("robots_block")
            if p.alternates != expected[url]:
                flags.append("hreflang_sitemap_mismatch")
            if any(peer in expected and url not in {back for _, back in expected[peer]}
                   for _, peer in p.alternates if peer != url):
                flags.append("hreflang_no_reciprocal")
            if not p.title.strip() or not p.description.strip():
                flags.append("missing_metadata")
            if p.structured_errors:
                flags.append("structured_data_syntax")
            rows.append({"url": url, "http": res.status, "effective": res.effective, "canonical": p.canonical,
                         "alternate_count": len(p.alternates), "json_ld_count": p.structured_count,
                         "issues": flags, "error": res.error or None})
        incoming = {dest for _, dest in edges}
        outgoing = sorted(incoming - set(expected))
        remaining = max(0, limit - len(expected))
        extras = dict(zip(outgoing[:remaining], pool.map(lambda u: fetch(u, tmp), outgoing[:remaining])))
        broken = [{"source": src, "destination": dst, "http": extras[dst].status} for src, dst in sorted(edges)
                  if dst in extras and (extras[dst].error or extras[dst].status >= 400)]
        missing_fragment = [{"source":src,"destination":dst,"fragment":f} for src,dst,f in sorted(fragments)
                            if dst in parsed and live[dst].status == 200 and f not in parsed[dst].ids and not f.startswith(":~:text=")]
        return {"checked_at_utc": datetime.now(timezone.utc).isoformat(), "homepage": ORIGIN,
                "sitemap": SITEMAP, "robots_http": rob.status, "rows": rows,
                "sitemap_count": len(expected), "orphan_sitemap_urls": sorted(set(expected) - incoming - {ORIGIN + "/"}),
                "duplicate_titles": duplicates((u,p.title) for u,p in parsed.items()),
                "duplicate_descriptions": duplicates((u,p.description) for u,p in parsed.items()),
                "broken_links": broken, "missing_fragments": missing_fragment,
                "non_sitemap_targets_checked": len(extras), "non_sitemap_targets_unchecked": len(outgoing) - len(extras),
                "indexing": "not_checked; requires Search Console",
                "structured_validation": "JSON syntax only; does not validate Google rich result eligibility"}

def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--output", type=Path, help="Write JSON to this path (no changes to the website)")
    cli.add_argument("--limit", type=int, default=120)
    args = cli.parse_args()
    if not 1 <= args.limit <= 150:
        cli.error("limit must be between 1 and 150")
    text = json.dumps(audit(args.limit), ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.write_text(text, encoding="utf-8")
    else:
        print(text, end="")

if __name__ == "__main__":
    main()
