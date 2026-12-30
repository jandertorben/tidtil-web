"""Check rendered or public homepages together with their assets and legal notices."""
import argparse
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen

ORIGIN = "https://tidtil.app"
LANGUAGES = {
    "/": ("de", "/impressum/", "/datenschutz/"),
    "/en/": ("en", "/en/legal-notice/", "/en/privacy/"),
    "/da/": ("da", "/da/juridisk/", "/da/privatliv/"),
}

class Document(HTMLParser):
    def __init__(self, data):
        super().__init__()
        self.tags = []
        self.feed(data.decode("utf-8"))

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--public", type=Path)
    args = parser.parse_args()

    @lru_cache(maxsize=None)
    def read(path):
        if args.public:
            file = args.public / path.lstrip("/")
            if file.is_dir():
                file /= "index.html"
            return file.read_bytes()
        client = Request(ORIGIN + path, headers={"User-Agent": "TidTil site check"})
        with urlopen(client, timeout=20) as response:
            if urlsplit(response.url).hostname != "tidtil.app":
                raise ValueError(f"{path} redirected outside tidtil.app")
            return response.read()

    def check_home(home, lang, imprint, privacy):
        page = Document(read(home))
        tags = page.tags
        ids = {a["id"] for _, a in tags if "id" in a}
        hrefs = {a["href"] for t, a in tags if t == "a" and "href" in a}
        assert any(t == "html" and a.get("lang") == lang for t, a in tags), home
        assert {"alltag", "bei-oma", "erinnern", "zu-zweit", "testen", "film", "einblicke", "faq"} <= ids, home
        assert {imprint, privacy, imprint + "#media"} <= hrefs, (home, hrefs)
        assert any(a.get("id") == "media" for _, a in Document(read(imprint)).tags), imprint
        assert len(read(privacy)) > 1000, privacy
        asset_paths = set()
        for tag, a in tags:
            a = {**a, "srcset": a.get("srcset", "").split(" ")[0]}
            for key in ["src", "data-image", "data-portrait", "srcset"] + (["href"] if tag == "link" and a.get("rel") in ("preload", "stylesheet", "icon", "apple-touch-icon") else []):
                if a.get(key):
                    url = urlsplit(urljoin(ORIGIN + home, a[key]))
                    assert url.hostname == "tidtil.app", url
                    asset_paths.add(url.path)
        for ref in hrefs:
            link = urlsplit(urljoin(ORIGIN + home, ref))
            if link.hostname != "tidtil.app":
                continue
            if link.path == home and link.fragment:
                assert link.fragment in ids, (home, ref)
            if args.public:
                read(link.path)
        for path in list(asset_paths):
            data = read(path)
            assert data, path
            if path.endswith(".css"):
                for font in re.findall(r'url\(([^)]+)\)', data.decode()):
                    asset_paths.add(urlsplit(urljoin(ORIGIN + path, font.strip('"\''))).path)
        sizes = [(p, len(read(p))) for p in sorted(asset_paths)]
        print(f"{home} ({lang}) OK: {len(read(home)):,} B HTML, {len(sizes)} assets checked; " +
              f"hero {len(read(f'/start/bilder/app-tag-{lang}.webp')):,} B", flush=True)

    for home, (lang, imprint, privacy) in LANGUAGES.items():
        check_home(home, lang, imprint, privacy)

if __name__ == "__main__":
    main()
