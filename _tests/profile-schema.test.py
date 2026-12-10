from pathlib import Path
import json
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]

def schemas(raw):
    for block in re.findall(r'<script[^>]+type="application/ld\+json"[^>]*>([\s\S]*?)</script>', raw):
        item = json.loads(block)
        yield from (item if isinstance(item, list) else item.get("@graph", [item]))

class ProfileSchema(unittest.TestCase):
    def test_profile_uses_displayed_name_and_site_business(self):
        profile_raw = (ROOT / "nosotros/index.html").read_text()
        [profile] = [obj for obj in schemas(profile_raw) if obj.get("@type") == "ProfilePage"]
        name = profile["mainEntity"]["name"]
        self.assertIn(name, re.sub(r"<script[\s\S]*?</script>", "", profile_raw))
        self.assertEqual(profile["mainEntity"]["@type"], "Person")
        entity = profile["mainEntity"]["affiliation"]["@id"]
        home = list(schemas((ROOT / "index.html").read_text()))
        self.assertTrue(any(o.get("@id") == entity and o.get("@type") == "AccountingService" for o in home))
        image = profile["mainEntity"]["image"]
        self.assertTrue(image.startswith("https://accountingsl.com/"))
        self.assertTrue((ROOT / image.removeprefix("https://accountingsl.com/")).is_file())
        articles = [schema for f in (ROOT / "blog").rglob("index.html") for schema in schemas(f.read_text())
                    if schema.get("@type") in ("Article", "BlogPosting")]
        self.assertGreaterEqual(len(articles), 38)
        self.assertTrue(all(a.get("author", {}).get("url") == profile["url"] for a in articles))

if __name__ == "__main__":
    unittest.main()
