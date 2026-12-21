# Grove Design (0.1.0)

Grove is a pure-Lin, batteries-included standard extension kit. Everyday tasks should take 3–10 lines of code, with safe defaults, a single error model, and no FFI or external process calls.

## Layering

```text
grove
├─ core       grove.err, grove.limits            (no submodule imports; shared by everything)
├─ zero-dep   grove.datetime, grove.html, grove.tmpl   (pure Lin logic; only grove.err/limits + std)
├─ IO/network grove.http, grove.config            (depend on url/tls/gzip/bytes/toml/yaml/dotenv + std.fs/os)
├─ terminal   grove.cli                           (wraps ansi/table/progress; headless prompts via std.io)
└─ media      grove.img                           (bridges png/image; no font in 0.1.0)
```

Root `src/grove.lin` only exposes `VERSION` / `Version()` and imports no submodules. Every submodule lives in `src/<module>/` and is imported directly as `import grove.<module>`.

## Module Responsibilities

| Module | Responsibility |
| :--- | :--- |
| `grove.err` | `GroveErrorKind` (12 categories), `GroveError(kind, op, message)`, `New`, `Wrap`, `KindName`, `ToString`. |
| `grove.limits` | Default safety constants, `Limits` struct + validation, `ReadFileBounded` (32 KiB chunks, close on every path). |
| `grove.http` | HTTP/1.1 + TLS 1.3 client: `Headers`, `ClientOptions`, `Client`, `RequestBuilder`, `Response`; redirects, retries, bounded gzip, in-memory cookies, package-level `Get`/`PostJson`/`PostForm`/`Put`/`Delete`. |
| `grove.config` | `ConfigFormat`, `ConfigValue` tree, `Config` dotted-path accessors, `Load`/`LoadFile`/`LoadWith`/`LoadFiles`/`LoadOptional`/`Parse`, deep `Merge`, env overrides (`WithEnv`, `WithEnvKeys`, `WithEnvMap`). |
| `grove.cli` | Declarative `App`/`Command`/`FlagSpec`/`ArgSpec`/`Matches` parser with help/version, plus UI helpers (`Success`…`Bold`, tables, bar/spinner) and testable prompts (`AskWith`, `ConfirmWith`, `SelectWith`). |
| `grove.img` | RGBA8 `Image` invariant (`width > 0`, `height > 0`, `pixels.Len() == width * height * 4`), `Color`/`Format`/`Filter`, transforms, SrcOver shapes, PNG/JPEG/WebP codec and file IO. |
| `grove.datetime` | Hinnant civil calendar helpers, `Date`/`Time`/`Span`/`Weekday`, fixed `Offset`, immutable `DateTime` with RFC 3339/pattern parse/format and calendar arithmetic. |
| `grove.html` | Tolerant HTML parser into an arena `Document` (`Element` handles), `Escape`/`Unescape`, CSS selector matching (tags, `#id`, `.class`, attributes, combinators, groups). |
| `grove.tmpl` | Lexer/parser/evaluator for `{{ }}`/`{% %}`/`{# #}`; `Value`, `Context`, `Template`, `RenderOptions`, filters, conditionals, array loops, bounded output. |

## Error Model

All fallible public APIs return `T ! grove.err.GroveError`. `GroveError` carries:

- `kind: GroveErrorKind` — `InvalidInput`, `InvalidConfig`, `NotFound`, `Parse`, `LimitExceeded`, `Io`, `Network`, `Timeout`, `Tls`, `Http`, `Unsupported`, `Internal`
- `op: String` — operation identifier, e.g. `http.request`, `config.load`, `img.decode`
- `message: String` — human-readable detail, optionally wrapped with context

`Wrap(kind, op, context, cause)` joins flow context with the cause. `ToString()` renders `grove.<op> [<Kind>]: <message>` (or `grove [<Kind>]: <message>` when `op == ""`).

Dependency error mapping:

- **fs / limits**: `fs.File.Open` `.NotFound` maps to `.NotFound`, other open/read failures to `.Io`; `ReadFileBounded` emits `.LimitExceeded`; config wraps read failures with `GroveError.Wrap` preserving the kind.
- **parsers** (`toml`, `yaml`, `dotenv`, HTML selectors, templates): syntax failures become `.Parse`; config depth/size overflow becomes `.LimitExceeded`.
- **network/TLS** (`http`): DNS/connect failures `.Network`; timeout messages `.Timeout` (including TLS handshake timeouts); handshake/CA failures `.Tls`; non-2xx `Response.EnsureOk()` and bad redirects `.Http`; unsupported schemes/transfer encodings `.Unsupported`.
- **image**: `png` error kinds map to `.Parse` (signature/format/chunk/CRC/zlib/filter), `.Unsupported` (`UnsupportedFeature`), `.InvalidInput` (`OutOfBounds`), `.Io`; JPEG/WebP codec errors map to `.Parse` or `.Unsupported`; argument/limit failures use `.InvalidInput`/`.LimitExceeded`/`.InvalidConfig`.

## Safety Budgets

`grove.limits` defaults:

| Limit | Default | Enforced by |
| :--- | :--- | :--- |
| `maxBytes` | 64 MiB (`67_108_864`) | `ReadFileBounded`, config parse/load, image encoded input, HTML input, template source/output |
| `maxHeaderBytes` | 64 KiB (`65_536`) | HTTP response headers and chunked trailer budget |
| `maxDepth` | 128 | config value nesting, HTML element nesting, template block/expression nesting |
| `maxImageDim` | 8192 | image creation, decode, resize |
| `maxImagePixels` | 16,777,216 | image creation, decode, resize |
| `connectTimeoutMs` | 10,000 ms | HTTP/TLS connect |
| `ioTimeoutMs` | 30,000 ms | HTTP read/write and TLS stream |
| `maxRedirects` | 10 | HTTP redirect loop |

Notes:

- `Limits.Validate()` rejects non-positive byte/header/depth/image/timeout values and negative `maxRedirects` with `.InvalidConfig`. `ReadFileBounded` also rejects negative `maxBytes` with `.InvalidInput`.
- **Files**: `ReadFileBounded` reads in 32 KiB chunks, retries `Interrupted`, stops as soon as the next chunk would exceed `maxBytes`, and closes the file on every return path. Config and image file loaders use it.
- **HTTP**: request header names/values reject CR/LF/NUL (header injection); request targets are validated; response head/body/chunked/close-delimited reads are bounded by `maxHeaderBytes`/`maxResponseBytes`; gzip decompression uses `GzipDecompressWithLimit`; redirects cap at `maxRedirects`, resolve relative `Location`, and strip `Authorization`/`Cookie` (and stale `Host`) across origins; retries apply only to idempotent `GET`/`HEAD`/`OPTIONS` with capped linear backoff.
- **Images**: dimensions validated with division (`width > maxImagePixels / height`) plus a 64-bit byte-size overflow guard, avoiding overflowing multiplication; encoded input capped by `maxBytes`; PNG IHDR dimensions and IDAT decompressed scanline volume pre-validated with `gzip.ZlibDecompressWithLimit` before decode; JPEG/WebP frame dimensions pre-parsed from headers and validated before decode; pixel writes/shapes clip to bounds and safe-add/sub guards prevent coordinate overflow; SrcOver rounding matches `draw2d.AlphaBlendRgba`.
- **HTML / templates**: input and rendered output are capped by `maxBytes`; template nesting and expression depth by `maxDepth`; HTML `ParseWith` validates limits and input size.
- **CLI**: parser is pure (no OS dependency, `ParseArgs` is deterministic); interactive prompts read/write via `std.io.Reader`/`Writer` for headless tests, never spawning `stty`.

## Pure-Lin Boundary and Dependencies

- Non-test source contains no `std.ffi`, `@Extern`, `@Link`, no `curl`, and no `stty`; all dependencies are pure Lin.
- Dependency edges: `err` (none), `limits` (`std.fs`), `http` (`url`, `tls`, `gzip`, `bytes`, `yaml`, `std.net`, `std.encoding`, `std.strings`, `std.json`, `std.time`), `config` (`toml`, `yaml`, `dotenv`, `std.fs/os/path/json`), `cli` (`ansi`, `table`, `progress`, `std.io/os`), `img` (`png`, `image`, `std.fs/path`), `datetime` (`std.time`, `std.strings`), `html`/`tmpl` (`std.strings`).
- **No `font` dependency in 0.1.0** (see Known Limitations).
- Target gating: HTTP client is `@file:When(BuildTarget.HAS_NET)`; file/process helpers are `@When(BuildTarget.HAS_FS)` / `@When(BuildTarget.HAS_PROCESS)` so zero-dep modules remain usable on restricted targets.

## Known Limitations

- **`grove.img` text drawing is deferred to `0.1.1`**: `LoadFont`, `MeasureText`, and `DrawText` are absent in `0.1.0`; they will land after `lin-community/font` index registration (`linlang-dev/packages#37`). `0.1.0` only ships shape rasterization.
- HTTP/1.1 only: no HTTP/2, HTTP/3, proxies, chunked uploads, or persistent disk cookies; cookies are in-memory and opt-in.
- HTML parser is tolerant but not a full HTML5 tree-construction implementation (no implicit insertion/foster parenting/adoption agency); entity table is limited to `amp`, `lt`, `gt`, `quot`, `apos`, `nbsp` plus numeric references.
- `datetime` covers `0001..9999` with fixed offsets only (no tzdb/DST).
- `config.WithEnv` cannot discover env-only keys on Lin 0.19.x (no `std.os.Environ()`); use `WithEnvKeys`/`WithEnvMap`. `.env` parsing normalizes syntax for locked `dotenv 0.1.2`. `LoadFiles` uses default limits.
- `tmpl` has no inheritance/include/macros or map iteration; `for` over non-array uses the `else` branch.
- `img` decode pre-validates PNG IHDR plus IDAT scanline volume (via `gzip.ZlibDecompressWithLimit`) and JPEG/WebP header dimensions before decode because `png 0.1.0` lacks `DecodeWithLimit`; encoded bytes remain bounded by `maxBytes`.
- Lin 0.19.x `lin test --no-cache .` does not recurse into submodule test directories; run per `src/<mod>`. Release targets Lin 0.19.x (`>=0.19.3`, verified on `0.19.4`), not 0.20-dev APIs.
