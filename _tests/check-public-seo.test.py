import runpy
from pathlib import Path
import unittest

module = runpy.run_path(str(Path(__file__).resolve().parents[1] / "scripts" / "check-public-seo.py"))
Page = module["Page"]

class PublicSEO(unittest.TestCase):
    def test_parse_index_signals_and_fragments(self):
        p = Page()
        p.feed('''<title>Title</title><meta name="description" content="A summary"><meta name="googlebot" content="noindex"><link rel="canonical" href="https://accountingsl.com/"><link rel="alternate" hreflang="es-PR" href="https://accountingsl.com/"><a id="intro" href="#intro">Intro</a><script type="application/ld+json">{"@type":"Article"}</script>''')
        self.assertEqual(p.title, "Title")
        self.assertEqual(p.description, "A summary")
        self.assertEqual(p.robots, ["noindex"])
        self.assertEqual(p.canonical, ["https://accountingsl.com/"])
        self.assertEqual(p.alternates, {("es-PR", "https://accountingsl.com/")})
        self.assertEqual(p.ids, {"intro"})
        self.assertEqual(p.structured_count, 1)
        self.assertEqual(p.structured_errors, [])

    def test_invalid_schema_is_distinct_from_no_schema(self):
        p = Page()
        p.feed('<script type="application/ld+json">{broken}</script>')
        self.assertGreaterEqual(len(p.structured_errors), 1)

    def test_site_allowlist_and_normalized_duplicate(self):
        site_url = module["site_url"]
        self.assertIsNone(site_url("https://accountingsl.com.example.net/", "https://accountingsl.com/"))
        self.assertEqual(site_url("/servicios/#planillas", "https://accountingsl.com/"), "https://accountingsl.com/servicios/")
        self.assertEqual(module["duplicates"]([("a", "Plano   A"), ("b", " plano a "), ("c", "new")]), [["a", "b"]])

if __name__ == "__main__":
    unittest.main()
