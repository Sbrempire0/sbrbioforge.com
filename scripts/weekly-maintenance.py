from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
import re
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
BASE_URL = "https://sbrbioforge.com/"


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in {"href", "src"} and value:
                self.links.append(value)


def collect_links():
    links = []
    for filename in ("index.html", "privacy.html"):
        parser = LinkParser()
        parser.feed((ROOT / filename).read_text(encoding="utf-8"))
        links.extend((filename, value) for value in parser.links)
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    links.extend(("README.md", value.rstrip(".,);`")) for value in re.findall(r"https?://[^\s<>]+", readme))
    return links


def verify_link(source, value):
    if value.startswith(("mailto:", "tel:", "data:")) or value.startswith("#"):
        return
    absolute = urljoin(BASE_URL, value)
    parsed = urlparse(absolute)
    if parsed.scheme not in {"http", "https"}:
        raise ValueError(f"{source}: unsupported link {value}")
    if parsed.netloc == urlparse(BASE_URL).netloc:
        target = (ROOT / parsed.path.lstrip("/")).resolve()
        if not target.is_relative_to(ROOT) or not target.exists():
            raise FileNotFoundError(f"{source}: broken local link {value}")
        return

    request = Request(absolute, headers={"User-Agent": "SBRBioForge-Weekly-Link-Check/1.0"})
    try:
        with urlopen(request, timeout=20) as response:
            if response.status >= 400:
                raise RuntimeError(f"{source}: {absolute} returned HTTP {response.status}")
    except (HTTPError, URLError, TimeoutError) as error:
        raise RuntimeError(f"{source}: could not verify {absolute}: {error}") from error


def update_cache_version():
    path = ROOT / "sw.js"
    source = path.read_text(encoding="utf-8")
    version = datetime.now(timezone.utc).strftime("%Y%m%d%H%M")
    updated, count = re.subn(
        r'const CACHE_NAME = "sbr-bioforge-shell-[^"]+";',
        f'const CACHE_NAME = "sbr-bioforge-shell-{version}";',
        source,
        count=1,
    )
    if count != 1:
        raise RuntimeError("Could not locate the service-worker cache version.")
    path.write_text(updated, encoding="utf-8")


if __name__ == "__main__":
    for source, link in collect_links():
        verify_link(source, link)
    update_cache_version()
