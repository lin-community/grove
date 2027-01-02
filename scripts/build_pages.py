#!/usr/bin/env python3
"""Build and verify the lin-community/grove GitHub Pages site into _site/."""

from __future__ import annotations

import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

MODULES = [
    "err",
    "limits",
    "http",
    "config",
    "cli",
    "datetime",
    "html",
    "tmpl",
    "testing",
    "crypto",
    "archive",
    "log",
    "web",
    "fs",
    "id",
    "csv",
    "task",
    "webview",
    "validate",
    "regex",
    "ws",
    "tls",
    "decimal",
    "kv",
    "cron",
    "schema",
    "net",
    "gm",
    "quic",
    "auth",
    "ops",
    "render",
    "gui",
    "stdio",
    "codec",
    "db",
    "security",
    "flow",
]

HOME_URL = "https://lin-community.github.io/grove/"
ALLOWED_EXTERNAL_URLS = {
    "https://linlang-dev.github.io/packages/",
    "https://github.com/lin-community/grove",
    "https://github.com/lin-community/arbor",
    "https://lin-community.github.io/arbor/",
    "https://github.com/lin-community/acorn",
    "https://lin-community.github.io/acorn/",
    "https://github.com/lin-community/grove-pulse",
    "https://github.com/lin-community/create-lin",
    "https://github.com/lin-community/ruoyi-lin",
    "https://github.com/lin-community/local-ai-desk",
    "https://github.com/linlang-dev/lin",
    "https://lin-community.github.io/grove/",
}
FORBIDDEN_SUBSTRINGS = (
    "/Users/",
    "/home/",
    "/tmp/",
    "mogud/lin",
    "guide/index.html",
    "../packages/",
    "__GROVE_VERSION__",
)
TEXT_EXTS = {".html", ".css", ".js", ".txt", ".xml", ".json"}


def read_grove_version(lin_toml: Path) -> str:
    content = lin_toml.read_text(encoding="utf-8")
    in_pkg = False
    for line in content.splitlines():
        stripped = line.strip()
        if stripped.startswith("[") and stripped.endswith("]"):
            in_pkg = stripped == "[package]"
            continue
        if in_pkg:
            m = re.match(r'^version\s*=\s*"([^"]+)"', stripped)
            if m:
                return m.group(1)
    raise RuntimeError(f"Could not find [package].version in {lin_toml}")


def resolve_lin_binary() -> str:
    candidates: list[str] = []
    if os.environ.get("LIN"):
        candidates.append(os.environ["LIN"])
    if os.environ.get("LIN_HOME"):
        candidates.append(str(Path(os.environ["LIN_HOME"]) / "bin" / "lin"))
    which_lin = shutil.which("lin")
    if which_lin:
        candidates.append(which_lin)
    for cand in candidates:
        p = Path(cand)
        if p.is_file() and os.access(p, os.X_OK):
            return str(p)
    raise RuntimeError(
        "Could not locate executable `lin` binary (checked $LIN, $LIN_HOME/bin/lin, PATH)."
    )


def copy_static_site(repo_root: Path, site_dir: Path, version: str) -> None:
    docs_dir = repo_root / "docs"
    if not docs_dir.is_dir():
        raise RuntimeError(f"Missing docs directory: {docs_dir}")

    for src in docs_dir.rglob("*"):
        rel = src.relative_to(docs_dir)
        dst = site_dir / rel
        if src.is_dir():
            dst.mkdir(parents=True, exist_ok=True)
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        if src.suffix in TEXT_EXTS:
            text = src.read_text(encoding="utf-8").replace("__GROVE_VERSION__", version)
            dst.write_text(text, encoding="utf-8")
        else:
            shutil.copy2(src, dst)

    llms_src = repo_root / "llms.txt"
    if not llms_src.is_file():
        raise RuntimeError(f"Missing root llms.txt: {llms_src}")
    shutil.copy2(llms_src, site_dir / "llms.txt")


def generate_api_docs(repo_root: Path, site_dir: Path, lin_bin: str) -> None:
    api_dir = site_dir / "api"
    src_dir = repo_root / "src"
    with tempfile.TemporaryDirectory(prefix="grove-doc-stage-") as tmp:
        stage_grove = Path(tmp) / "grove"
        stage_grove.mkdir(parents=True, exist_ok=True)
        for mod in MODULES:
            mod_src = src_dir / mod
            if not mod_src.is_dir():
                raise RuntimeError(f"Missing module directory: {mod_src}")
            shutil.copytree(mod_src, stage_grove / mod)

        cmd = [
            lin_bin,
            "doc",
            "grove",
            "--format",
            "html",
            "--home-url",
            HOME_URL,
            "-o",
            str(api_dir),
        ]
        res = subprocess.run(cmd, cwd=tmp, text=True, capture_output=True)
        if res.returncode != 0:
            raise RuntimeError(
                f"lin doc failed (exit {res.returncode}):\nSTDOUT:\n{res.stdout}\nSTDERR:\n{res.stderr}"
            )


def patch_api_html(api_dir: Path, version: str) -> int:
    brand_re = re.compile(
        r'<a class="brand" href="(?:\.\./)*index\.html">(.*?)<span>Lin Docs</span><span class="ver-pill">[^<]*</span>(</a>)',
        re.DOTALL,
    )
    nav_re = re.compile(r'<nav class="top-nav">.*?</nav>', re.DOTALL)
    index_href_re = re.compile(r'href="((?:\.\./|\./)*)index\.html([#?][^"]*)?"')

    html_files = sorted(api_dir.rglob("*.html"))
    if not html_files:
        raise RuntimeError(f"No HTML files generated in {api_dir}")

    for path in html_files:
        rel_path = path.relative_to(api_dir)
        depth = len(rel_path.parts) - 1
        to_api_root = "../" * depth
        api_index = f"{to_api_root}index.html"
        api_root_href = to_api_root if depth > 0 else "./"
        to_site_root = "../" * (depth + 1)

        new_nav = (
            '<nav class="top-nav">'
            f'<a href="{to_site_root}">Home</a>'
            f'<a class="active" href="{api_root_href}">API Reference</a>'
            f'<a href="{to_site_root}#builder">Features</a>'
            f'<a href="{to_site_root}llms.txt">llms.txt</a>'
            '<a href="https://linlang-dev.github.io/packages/">Packages</a>'
            '<a href="https://github.com/lin-community/grove">GitHub</a>'
            "</nav>"
        )

        text = path.read_text(encoding="utf-8")

        text, n_brand = brand_re.subn(
            rf'<a class="brand" href="{api_root_href}">\1<span>Grove API</span><span class="ver-pill">{version}</span>\2',
            text,
            count=1,
        )
        if n_brand != 1:
            raise RuntimeError(f"Expected brand anchor in {rel_path}, matched {n_brand}")

        text, n_nav = nav_re.subn(new_nav, text, count=1)
        if n_nav != 1:
            raise RuntimeError(f"Expected top-nav in {rel_path}, matched {n_nav}")

        text = text.replace(
            '<span class="drawer-brand">Lin Docs</span>',
            '<span class="drawer-brand">Grove API</span>',
        )
        text = text.replace(
            '<div class="side-group">Standard Library</div>',
            '<div class="side-group">Grove Modules</div>',
        )
        text = text.replace(
            "<title>Lin API Reference</title>",
            "<title>Grove API Reference</title>",
        )
        text = text.replace("| Lin Docs</title>", "| Grove API</title>")
        text = text.replace(
            f'<div class="crumb"><a href="{api_index}">lin</a>',
            f'<div class="crumb"><a href="{api_root_href}">grove</a>',
        )

        if path == api_dir / "index.html":
            text = text.replace(
                "<h1>Lin API Reference</h1>",
                "<h1>Grove API Reference</h1>",
            )
            text = text.replace(
                "<p>Browse the core and standard libraries. This offline reference is generated from source by <code>lin doc</code>.</p>",
                f"<p>Complete API reference for all {len(MODULES)} pure-Lin <code>grove</code> modules (v{version}), generated directly from source by <code>lin doc</code>.</p>",
            )
            text = text.replace(
                '<h2 class="sec-hdr" id="std">Standard Library</h2>',
                '<h2 class="sec-hdr" id="std">Grove Modules</h2>',
            )
            text = text.replace(
                '<li><a href="#std">Standard Library</a></li>',
                '<li><a href="#std">Grove Modules</a></li>',
            )

        def _clean_index_href(m: re.Match[str]) -> str:
            prefix = m.group(1) or "./"
            suffix = m.group(2) or ""
            return f'href="{prefix}{suffix}"'

        text = index_href_re.sub(_clean_index_href, text)

        path.write_text(text, encoding="utf-8")

    return len(html_files)


def generate_sitemap(site_dir: Path, docs_dir: Path) -> int:
    urls: list[tuple[str, str]] = [
        (HOME_URL, "1.0"),
        (HOME_URL + "zh/", "0.95"),
        (HOME_URL + "vs/go-stdlib-rust-crates/", "0.85"),
        (HOME_URL + "vs/electron-tauri-gpui/", "0.85"),
        (HOME_URL + "guides/http-tls-cli/", "0.85"),
        (HOME_URL + "guides/desktop-gui/", "0.85"),
        (HOME_URL + "guides/web-db-security/", "0.85"),
        (HOME_URL + "guides/stdio-cli-flow/", "0.85"),
        (HOME_URL + "llms.txt", "0.8"),
        (HOME_URL + "api/", "0.8"),
    ]
    for mod in MODULES:
        urls.append((f"{HOME_URL}api/grove.{mod}.html", "0.7"))

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for loc, prio in urls:
        lines.append("  <url>")
        lines.append(f"    <loc>{loc}</loc>")
        lines.append(f"    <priority>{prio}</priority>")
        lines.append("  </url>")
    lines.append("</urlset>")
    xml_text = "\n".join(lines) + "\n"

    (site_dir / "sitemap.xml").write_text(xml_text, encoding="utf-8")
    (docs_dir / "sitemap.xml").write_text(xml_text, encoding="utf-8")
    return len(urls)


class LinkCollector(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.refs: list[tuple[str, str, str, str]] = []
        self.json_ld_blocks: list[str] = []
        self._in_json_ld = False
        self._json_ld_buf: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        t = tag.lower()
        attr_map = {k.lower(): (v or "").strip() for k, v in attrs}
        rel = attr_map.get("rel", "").lower()
        if t == "script" and attr_map.get("type", "").lower() == "application/ld+json":
            self._in_json_ld = True
            self._json_ld_buf = []
        for attr, val in attrs:
            if val is None:
                continue
            al = attr.lower()
            if al in ("href", "src"):
                self.refs.append((t, al, val.strip(), rel))

    def handle_data(self, data: str) -> None:
        if self._in_json_ld:
            self._json_ld_buf.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "script" and self._in_json_ld:
            self._in_json_ld = False
            self.json_ld_blocks.append("".join(self._json_ld_buf).strip())


def verify_png_dimensions(path: Path, expected_w: int, expected_h: int, errors: list[str]) -> None:
    if not path.is_file():
        errors.append(f"Missing PNG asset: {path}")
        return
    data = path.read_bytes()
    if len(data) < 24 or data[:8] != b"\x89PNG\r\n\x1a\n" or data[12:16] != b"IHDR":
        errors.append(f"Invalid PNG header: {path}")
        return
    w, h = struct.unpack(">II", data[16:24])
    if (w, h) != (expected_w, expected_h):
        errors.append(f"Expected {expected_w}x{expected_h} PNG at {path}, got {w}x{h}")


def verify_site(site_dir: Path) -> tuple[int, int]:
    errors: list[str] = []

    required = [
        site_dir / ".nojekyll",
        site_dir / "index.html",
        site_dir / "index.css",
        site_dir / "index.js",
        site_dir / "robots.txt",
        site_dir / "sitemap.xml",
        site_dir / "assets" / "og-card.png",
        site_dir / "zh" / "index.html",
        site_dir / "vs" / "go-stdlib-rust-crates" / "index.html",
        site_dir / "vs" / "electron-tauri-gpui" / "index.html",
        site_dir / "guides" / "http-tls-cli" / "index.html",
        site_dir / "guides" / "desktop-gui" / "index.html",
        site_dir / "guides" / "web-db-security" / "index.html",
        site_dir / "guides" / "stdio-cli-flow" / "index.html",
        site_dir / "llms.txt",
        site_dir / "api" / "index.html",
    ] + [site_dir / "api" / f"grove.{mod}.html" for mod in MODULES]

    for req in required:
        if not req.is_file():
            errors.append(f"Missing required file: {req.relative_to(site_dir)}")

    verify_png_dimensions(site_dir / "assets" / "og-card.png", 1200, 630, errors)

    sitemap_path = site_dir / "sitemap.xml"
    if sitemap_path.is_file():
        try:
            ET.fromstring(sitemap_path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"Invalid sitemap.xml: {exc}")

    site_resolved = site_dir.resolve()
    html_files = sorted(site_dir.rglob("*.html"))
    links_checked = 0

    for html_file in html_files:
        rel_file = html_file.relative_to(site_dir)
        parser = LinkCollector()
        parser.feed(html_file.read_text(encoding="utf-8"))
        for block in parser.json_ld_blocks:
            try:
                json.loads(block)
            except Exception as exc:
                errors.append(f"{rel_file}: invalid JSON-LD block: {exc}")

        for tag, attr, val, rel in parser.refs:
            links_checked += 1
            if not val or val.startswith("#"):
                continue
            if val.startswith("data:"):
                if not val.startswith("data:image/svg+xml"):
                    errors.append(f"{rel_file}: unexpected data URI in <{tag} {attr}>")
                continue
            if val.startswith(("mailto:", "javascript:")):
                errors.append(f"{rel_file}: disallowed scheme in <{tag} {attr}={val!r}>")
                continue
            if val.startswith(("http://", "https://", "//")):
                if tag == "link" and rel in ("canonical", "alternate"):
                    if not val.startswith(HOME_URL):
                        errors.append(f"{rel_file}: canonical/alternate link outside HOME_URL: {val!r}")
                elif tag in ("script", "link", "img", "iframe"):
                    errors.append(f"{rel_file}: forbidden external asset <{tag} {attr}={val!r}>")
                elif val not in ALLOWED_EXTERNAL_URLS:
                    errors.append(f"{rel_file}: non-allowlisted external link <{tag} {attr}={val!r}>")
                continue

            parsed = urlsplit(val)
            rel_target = parsed.path
            if not rel_target:
                continue
            if rel_target.startswith("/"):
                errors.append(f"{rel_file}: root-absolute link not allowed: {val!r}")
                continue
            if attr == "href" and (rel_target == "index.html" or rel_target.endswith("/index.html")):
                errors.append(f"{rel_file}: internal index.html link not allowed: {val!r}")
                continue
            target = (html_file.parent / rel_target).resolve()
            if site_resolved not in target.parents and target != site_resolved:
                errors.append(f"{rel_file}: relative link escapes _site/: {val!r}")
                continue
            if target.is_dir():
                target = target / "index.html"
            if not target.is_file():
                errors.append(f"{rel_file}: broken relative link {val!r} -> {target}")

    for path in sorted(site_dir.rglob("*")):
        if not path.is_file() or path.suffix not in TEXT_EXTS:
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        rel_path = path.relative_to(site_dir)
        for bad in FORBIDDEN_SUBSTRINGS:
            if bad in text:
                errors.append(f"{rel_path}: contains forbidden string {bad!r}")

    if errors:
        msg = "\n".join(f"  - {e}" for e in errors[:50])
        if len(errors) > 50:
            msg += f"\n  ... and {len(errors) - 50} more errors"
        raise RuntimeError(f"Site verification failed with {len(errors)} error(s):\n{msg}")

    return len(html_files), links_checked


def main() -> int:
    repo_root = Path(__file__).resolve().parent.parent
    site_dir = repo_root / "_site"

    version = read_grove_version(repo_root / "lin.toml")
    lin_bin = resolve_lin_binary()

    if site_dir.exists():
        shutil.rmtree(site_dir)
    site_dir.mkdir(parents=True, exist_ok=True)

    copy_static_site(repo_root, site_dir, version)
    generate_api_docs(repo_root, site_dir, lin_bin)
    api_html_count = patch_api_html(site_dir / "api", version)
    sitemap_count = generate_sitemap(site_dir, repo_root / "docs")
    total_html, links_checked = verify_site(site_dir)

    print(
        f"Built Grove {version} Pages site in {site_dir.name}/: "
        f"{len(MODULES)}/{len(MODULES)} modules, {api_html_count} api/*.html files, "
        f"{sitemap_count} sitemap URLs, {total_html} total HTML files, {links_checked} links verified — ALL GATES PASSED."
    )
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
