#!/usr/bin/env python3
"""Generate grove/llms.txt across the root module and all 26 submodules using `lin doc --format llms`."""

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


def extract_module_section(text: str, old_name: str, new_name: str) -> str:
    marker = f"## Module `{old_name}`"
    idx = text.find(marker)
    if idx < 0:
        return ""
    sec = text[idx:].replace(marker, f"## Module `{new_name}`", 1).strip()
    return sec


def main() -> int:
    repo_root = Path(__file__).resolve().parent.parent
    lin_bin = resolve_lin_binary()
    version = read_grove_version(repo_root / "lin.toml")
    out_path = repo_root / "llms.txt"

    sections: list[str] = []
    with tempfile.TemporaryDirectory(prefix="grove-llms-") as tmp:
        tmp_dir = Path(tmp)
        root_text = run_doc_llms(lin_bin, ".", repo_root, tmp_dir / "root.txt")
        header_idx = root_text.find("## Module ")
        header = root_text[:header_idx].strip() if header_idx >= 0 else root_text.strip()
        sections.append(f"# grove {version} — AI Reference (llms.txt)")
        sections.append("")
        sections.append(
            f"> Pure-Lin batteries-included standard extension kit ({len(MODULES)} modules, 16 direct deps, zero FFI). "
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
        root_mod = extract_module_section(root_text, "src", "grove")
        if root_mod:
            sections.append("")
            sections.append(root_mod)

        for mod in MODULES:
            mod_text = run_doc_llms(
                lin_bin, f"src/{mod}", repo_root, tmp_dir / f"{mod}.txt"
            )
            mod_sec = extract_module_section(mod_text, f"src.{mod}", f"grove.{mod}")
            if not mod_sec:
                raise RuntimeError(f"Missing module section for grove.{mod}")
            sections.append("")
            sections.append(mod_sec)

    output = "\n".join(sections) + "\n"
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
