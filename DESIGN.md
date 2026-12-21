# Grove Design (Skeleton)

> Status: **G-0 skeleton**. This document will be expanded as `grove.http`, `grove.config`, `grove.cli`, and `grove.img` land.

## Goals

Grove is a pure-Lin, batteries-included high-level toolkit: common everyday tasks should take 3–10 lines of code, with safe defaults and a single unified error model.

## Architectural Principles

1. **Pure Lin only** — non-test source code uses no `std.ffi`, `@Extern`, or `@Link`; all transitive dependencies must be pure Lin.
2. **User-friendly first, safe defaults, then performance** — conservative default limits guard against OOM bombs, stack overflow, and unbounded hangs.
3. **Single repository, multiple submodules** — `entry = "src"`, each submodule lives in its own `src/<module>/` directory and is imported as `grove.<module>`. The root `src/grove.lin` module stays tiny and imports no submodules.
4. **Unified error model** — all public failure paths return `T ! grove.err.GroveError`.
5. **Unified safety limits** — `grove.limits` defines conservative defaults; callers opt into larger limits explicitly.

## Module Layout

```text
src/
  grove.lin        # version metadata only
  err/
    err.lin        # GroveError, GroveErrorKind, New/Wrap/KindName/ToString
    err_test.lin
  limits/
    limits.lin     # default limit constants, Limits, ReadFileBounded
    limits_test.lin
```

Planned submodules (roadmap, not yet present):

- `src/http/` — HTTP/1.1 + TLS 1.3 client
- `src/config/` — unified TOML/YAML/JSON/`.env` configuration loader
- `src/cli/` — declarative CLI parser and terminal UI helpers
- `src/img/` — unified RGBA8 image processing

## Error Model

`GroveError` carries:

- `kind: GroveErrorKind` — machine-matchable category
- `op: String` — operation identifier (e.g. `limits.read_file`)
- `message: String` — human-readable detail

`ToString` formats as:

- `grove.<op> [<Kind>]: <message>` when `op != ""`
- `grove [<Kind>]: <message>` when `op == ""`

## Safety Defaults (`grove.limits`)

| Limit | Default |
| :--- | :--- |
| `maxBytes` | 64 MiB (`67_108_864`) |
| `maxHeaderBytes` | 64 KiB (`65_536`) |
| `maxDepth` | 128 |
| `maxImageDim` | 8192 |
| `maxImagePixels` | 16,777,216 (4096×4096) |
| `connectTimeoutMs` | 10,000 ms |
| `ioTimeoutMs` | 30,000 ms |
| `maxRedirects` | 10 |

`Limits.Validate()` rejects non-positive size/depth/image/timeout limits and negative redirect counts with `.InvalidConfig`.

`ReadFileBounded(path, maxBytes)` reads in bounded chunks, closes the file on every return path, and fails with `.LimitExceeded` as soon as bytes read would exceed `maxBytes` (`.NotFound` / `.Io` on open/read failure).

## Known Limitations

- Lin 0.19.3 `lin test --no-cache .` does not recursively discover tests in submodule directories; CI and local gates check/test each `src/<module>` explicitly.
- Registry versions for `dotenv` and `png` may lag the v0.1 target floors; see `lin.toml` and `lin.lock` for the actually locked versions.
