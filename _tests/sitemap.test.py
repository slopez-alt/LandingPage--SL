from pathlib import Path
import subprocess
import unittest
import xml.etree.ElementTree as ET
import re
import json
from collections import Counter

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://accountingsl.com"
NS = {"map": "http://www.sitemaps.org/schemas/sitemap/0.9", "alt": "http://www.w3.org/1999/xhtml"}

class SitemapTest(unittest.TestCase):
    def test_editorial_dates_and_page_metadata(self):
        urls = ET.parse(ROOT / "sitemap.xml").findall("map:url", NS)
        locations = [url.findtext("map:loc", namespaces=NS) for url in urls]
        self.assertEqual(len(locations), len(set(locations)))
        self.assertIn(BASE + "/herramientas/calendario-contributivo-pr/", locations)
        dates = 0
        inbound = Counter()
        for url, loc in zip(urls, locations):
            path = loc.removeprefix(BASE).lstrip("/")
            page = (ROOT / path / "index.html").read_text()
            self.assertIn(f'rel="canonical" href="{loc}"', page)
            actual = sorted((n.attrib["hreflang"], n.attrib["href"]) for n in url.findall("alt:link", NS))
            expected = sorted(re.findall(r'<link rel="alternate" hreflang="([^"]+)"\s+href="([^"]+)"',page))
            self.assertEqual(actual, expected, loc)
            for script in re.findall(r'<script type="application/ld\+json">(.*?)</script>', page, re.S):
                data = json.loads(script)
                if isinstance(data, dict) and data.get("@type") in ("Article", "BlogPosting"):
                    self.assertEqual(url.findtext("map:lastmod", namespaces=NS), data["dateModified"][:10], loc)
                    dates += 1
            for href in set(re.findall(r'<a\b[^>]+href="(/[^"#?]+/)"', page)):
                if BASE + href != loc:
                    inbound[BASE + href] += 1
        self.assertGreaterEqual(dates, 38)
        self.assertTrue(all(inbound[loc] for loc in locations if loc != BASE + "/"))

if __name__ == "__main__":
    unittest.main()
