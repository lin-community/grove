#!/usr/bin/env python3
"""Generate grove/llms.txt across the root module and all 38 submodules using `lin doc --format llms`."""

from __future__ import annotations

import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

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
    raise RuntimeError("Could not locate executable `lin` binary.")


def read_grove_version(lin_toml: Path) -> str:
    in_pkg = False
    for line in lin_toml.read_text(encoding="utf-8").splitlines():
        s = line.strip()
        if s.startswith("[") and s.endswith("]"):
            in_pkg = s == "[package]"
            continue
        if in_pkg:
            m = re.match(r'^version\s*=\s*"([^"]+)"', s)
            if m:
                return m.group(1)
    raise RuntimeError(f"Could not find [package].version in {lin_toml}")


def run_doc_llms(lin_bin: str, target: str, cwd: Path, out_file: Path) -> str:
    res = subprocess.run(
        [lin_bin, "doc", target, "--format", "llms", "-o", str(out_file)],
        cwd=str(cwd),
        text=True,
        capture_output=True,
    )
    if res.returncode != 0:
        raise RuntimeError(f"lin doc {target} failed:\n{res.stdout}\n{res.stderr}")
    return out_file.read_text(encoding="utf-8")


MODULE_HEADING_RE = re.compile(r"^## Module `([^`]+)`", re.MULTILINE)


def parse_module_sections(text: str) -> dict[str, str]:
    matches = list(MODULE_HEADING_RE.finditer(text))
    sections: dict[str, str] = {}
    for i, match in enumerate(matches):
        name = match.group(1)
        start = match.start()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        sections[name] = text[start:end].strip()
    return sections


def rename_module_heading(section: str, old_name: str, new_name: str) -> str:
    old_marker = f"## Module `{old_name}`"
    new_marker = f"## Module `{new_name}`"
    if not section.startswith(old_marker):
        return section
    return section.replace(old_marker, new_marker, 1)


def main() -> int:
    repo_root = Path(__file__).resolve().parent.parent
    lin_bin = resolve_lin_binary()
    version = read_grove_version(repo_root / "lin.toml")
    out_path = repo_root / "llms.txt"

    sections: list[str] = []
    with tempfile.TemporaryDirectory(prefix="grove-llms-") as tmp:
        tmp_dir = Path(tmp)
        root_text = run_doc_llms(lin_bin, ".", repo_root, tmp_dir / "root.txt")
        header_match = MODULE_HEADING_RE.search(root_text)
        header = root_text[: header_match.start()].strip() if header_match else root_text.strip()
        root_sections = parse_module_sections(root_text)

        sections.append(f"# grove {version} — AI Reference (llms.txt)")
        sections.append("")
        sections.append(
            f"> Pure-Lin batteries-included standard extension kit ({len(MODULES)} modules, 38 optional direct deps, zero FFI). "
            "Generated from source by `lin doc --format llms`."
        )
        sections.append("")
        sections.append("## Migration (0.4.x -> 0.5.0)")
        sections.append("")
        sections.append("- `grove.img` -> `lin-community/image` + `lin-community/draw2d`")
        sections.append("- `grove.xlsx` -> `lin-community/xlsx`")
        sections.append("- `grove.xml` -> `lin-community/xml`")
        sections.append("- `grove.gm` -> `lin-community/gm`")
        sections.append("")
        sections.append(header)

        root_mod = root_sections.get("grove")
        if not root_mod and "src" in root_sections:
            root_mod = rename_module_heading(root_sections["src"], "src", "grove")
        if root_mod:
            sections.append("")
            sections.append(root_mod)

        for mod in MODULES:
            canonical = f"grove.{mod}"
            mod_sec = root_sections.get(canonical)
            if not mod_sec:
                # Fallback for older Lin (<0.21.1) where `lin doc .` does not traverse submodules.
                mod_text = run_doc_llms(
                    lin_bin, f"src/{mod}", repo_root, tmp_dir / f"{mod}.txt"
                )
                sub_sections = parse_module_sections(mod_text)
                if canonical in sub_sections:
                    mod_sec = sub_sections[canonical]
                elif f"src.{mod}" in sub_sections:
                    mod_sec = rename_module_heading(sub_sections[f"src.{mod}"], f"src.{mod}", canonical)
                elif "grove" in sub_sections:
                    mod_sec = rename_module_heading(sub_sections["grove"], "grove", canonical)
            if not mod_sec:
                raise RuntimeError(f"Missing module section for {canonical}")
            sections.append("")
            sections.append(mod_sec)

    output = "\n".join(sections) + "\n"
    headings = MODULE_HEADING_RE.findall(output)
    if len(headings) != len(set(headings)):
        raise RuntimeError(f"Duplicate module headings detected in generated llms.txt: {headings}")
    for bad in ("/Users/", "/home/"):
        if bad in output:
            raise RuntimeError(f"Generated llms.txt contains forbidden host path {bad!r}")

    out_path.write_text(output, encoding="utf-8")
    print(f"Generated {out_path.name} ({version}, {len(MODULES) + 1} modules, {len(output)} bytes, 0 path leaks).")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
