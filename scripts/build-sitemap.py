#!/usr/bin/env python3
"""Generate a reproducible sitemap from canonical page metadata.

Article lastmod mirrors the editorial dateModified in JSON-LD, not a
Git/checkout timestamp. When no editorial date is declared, omit lastmod.
The published alternates are those declared on each canonical HTML page.
"""
from datetime import date, datetime
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from xml.sax.saxutils import escape, quoteattr

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://accountingsl.com"

class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_json = False
        self.scripts = []
        self.alternates = []
        self.canonical = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.in_json = True
            self.scripts.append("")
        if tag == "link":
            if attrs.get("rel") == "canonical":
                self.canonical = attrs.get("href")
            if attrs.get("rel") == "alternate" and attrs.get("hreflang") and attrs.get("href"):
                self.alternates.append((attrs["hreflang"], attrs["href"]))

    def handle_data(self, data):
        if self.in_json:
            self.scripts[-1] += data

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_json = False

def objects(value):
    if isinstance(value, list):
        for item in value:
            yield from objects(item)
    if isinstance(value, dict):
        yield value
        yield from objects(value.get("@graph"))

def publication_date(value):
    if not isinstance(value, str):
        raise ValueError("dateModified must use ISO format")
    if re.fullmatch(r"\d{4}-\d\d-\d\d", value):
        return date.fromisoformat(value).isoformat()
    return datetime.fromisoformat(value.replace("Z", "+00:00")).date().isoformat()

def metadata(f, loc):
    parser = Metadata()
    parser.feed((ROOT / f).read_text(encoding="utf-8"))
    if parser.canonical != BASE + loc:
        raise ValueError(f"{f}: canonical does not match sitemap URL")
    dates = set()
    for script in parser.scripts:
        for obj in objects(json.loads(script)):
            kind = obj.get("@type", [])
            kinds = {kind} if isinstance(kind, str) else set(kind)
            if kinds.intersection({"Article", "BlogPosting", "NewsArticle", "WebPage", "WebApplication"}) and obj.get("dateModified"):
                dates.add(publication_date(obj["dateModified"]))
    if len(dates) > 1:
        raise ValueError(f"{f}: conflicting dateModified values")
    return next(iter(dates), None), parser.alternates

# (ruta URL, archivo, prioridad, changefreq)
STATIC = [
    ("/",                                                "index.html",                                              "1.0",  "monthly"),
    ("/planillas-puerto-rico/",                          "planillas-puerto-rico/index.html",                           "0.9", "monthly"),
    ("/contable-en-caguas/",                             "contable-en-caguas/index.html",                              "0.85", "monthly"),
    ("/servicios/",                                      "servicios/index.html",                                    "0.9",  "monthly"),
    ("/contabilidad-mensual-corporaciones/",             "contabilidad-mensual-corporaciones/index.html",           "0.9",  "monthly"),
    ("/clientes-atrasados/",                             "clientes-atrasados/index.html",                           "0.85", "monthly"),
    ("/contable-en-puerto-rico/",                        "contable-en-puerto-rico/index.html",                      "0.85", "monthly"),
    ("/nosotros/",                                       "nosotros/index.html",                                     "0.7",  "monthly"),
    ("/contacto/",                                       "contacto/index.html",                                     "0.8",  "monthly"),
    ("/herramientas/calculadora-alivio-contributivo-2025/", "herramientas/calculadora-alivio-contributivo-2025/index.html", "0.8", "yearly"),
    ("/herramientas/calendario-contributivo-pr/",        "herramientas/calendario-contributivo-pr/index.html",      "0.8",  "monthly"),
]

def url_entry(loc, f, priority, changefreq):
    lm, alternates = metadata(f, loc)
    lines = ["  <url>", f"    <loc>{escape(BASE + loc)}</loc>"]
    if lm:
        lines.append(f"    <lastmod>{lm}</lastmod>")
    lines += [f"    <changefreq>{changefreq}</changefreq>", f"    <priority>{priority}</priority>"]
    for hreflang, href in alternates:
        lines.append(f'    <xhtml:link rel="alternate" hreflang={quoteattr(hreflang)} href={quoteattr(href)}/>')
    lines.append("  </url>")
    return "\n".join(lines)

entries = [url_entry(loc, f, prio, freq) for loc, f, prio, freq in STATIC]
entries.append(url_entry("/blog/", "blog/index.html", "0.8", "weekly"))
entries.append(url_entry("/blog/en/", "blog/en/index.html", "0.8", "weekly"))

for art in sorted(p for p in (ROOT / "blog").iterdir() if p.is_dir() and p.name != "en" and (p / "index.html").exists()):
    slug = art.name
    entries.append(url_entry(f"/blog/{slug}/", f"blog/{slug}/index.html", "0.75", "monthly"))
    en_file = f"blog/en/{slug}/index.html"
    if (ROOT / en_file).exists():
        entries.append(url_entry(f"/blog/en/{slug}/", en_file, "0.75", "monthly"))

xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
       '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
       '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n\n'
       + "\n\n".join(entries) + "\n\n</urlset>\n")

(ROOT / "sitemap.xml").write_text(xml, encoding="utf-8")
print(f"sitemap.xml generado — {len(entries)} URLs")
