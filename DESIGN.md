# Grove Design (0.1.0)

Grove is a pure-Lin, batteries-included standard extension kit. Everyday tasks should take 3–10 lines of code, with safe defaults, a single error model, and no FFI or external process calls.

## Layering

```text
grove
├─ core       grove.err, grove.limits            (no submodule imports; shared by everything)
├─ zero-dep   grove.datetime, grove.html, grove.tmpl   (pure Lin logic; only grove.err/limits + std)
├─ testing    grove.testing                        (grove.err/limits + std.testing/fs/path/strings)
├─ IO/network grove.http, grove.config            (depend on url/tls/gzip/bytes/toml/yaml/dotenv + std.fs/os)
├─ terminal   grove.cli                           (wraps ansi/table/progress; headless prompts via std.io)
├─ media      grove.img                           (bridges png/image; no font in 0.1.0)
├─ security   grove.crypto                        (wraps crypto/bytes + std.rand/encoding)
└─ archive    grove.archive                       (wraps zip/tar/gzip + grove.limits + std.fs/path)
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
| `grove.testing` | Diagnostic assertions (`Eq`, `Ne`, `EqFormatted`, `ApproxEq`, `Contains`, `StartsWith`, `EndsWith`, `BytesEq`, `Ok`, `Err`, `ErrKind`, `Some`, `None`) with expected/actual, line-diff and hex-context messages; `TempWorkspace` safe relative paths; `AssertSnapshot` golden update/compare. |
| `grove.crypto` | Hashes (`Sha256*`/`Sha512*`), HMAC-SHA256 + constant-time verify, OS CSPRNG (`GenerateKey`, `RandomBytes`, `RandomHex`), random-nonce XChaCha20-Poly1305 and AES-256-GCM AEAD, HKDF/PBKDF2, Ed25519 `SigningKey`/`Sign`/`Verify`. |
| `grove.archive` | `ArchiveFormat` (`Auto/Zip/Tar/TarGz/Gz`), `ArchiveEntry`, `ExtractOptions`; `DetectFormat`, `ListEntries`, `PackBytes`, `UnpackBytes`, `PackDir`, `ExtractFile`/`ExtractFileWith`, bounded `GzipBytes`/`GunzipBytes`. |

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
- **testing**: workspace path validation returns `.InvalidInput`; file operations map `.NotFound`/`.InvalidInput`/`.Io`; snapshot I/O maps `.InvalidInput`/`.Io`; assertion failures report through `t.Fail`.
- **crypto**: key/length/range/iteration validation returns `.InvalidInput`; decryption and HMAC/signature verification failures return uniform vague `.InvalidInput` (or `false` for non-fallible `Verify`); OS CSPRNG failure maps to `.Internal`.
- **archive**: unsafe paths/symlinks/invalid options `.InvalidInput`; entry/total/entry-count budgets `.LimitExceeded`; corrupt headers/CRC/size mismatches `.Parse`; unsupported method/format `.Unsupported`; missing directory `.NotFound`; filesystem failures `.Io`.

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
- **Testing**: `TempWorkspace` resolves relative paths under `t.TempDir()`, rejecting empty paths, NUL bytes, absolute paths, Windows drive prefixes, and `..` segments; snapshot helpers require non-empty, NUL-free paths.
- **Crypto**: keys are strictly 32 bytes; `RandomBytes` allows `1..1_048_576`; HKDF length `1..8160`; PBKDF2 rejects `iterations < 10_000` and length outside `1..1_048_576`; Ed25519 seeds are 32 bytes and signatures 64 bytes; `VerifyHmacSha256Hex` strictly hex-decodes before `ConstantTimeEqual`.
- **Archive**: `ExtractOptions.Default()` enforces 64 MiB per entry, 256 MiB total expanded bytes, 10,000 entries, and rejects symlinks. Every extraction path validates all entries and budgets before any file write; paths reject empty/absolute/backslash/control/NUL/drive-colon/`..`. TAR.GZ gunzip is bounded by `maxTotalBytes + maxEntries * 1024` with saturating arithmetic; ZIP declared sizes are prechecked and actual inflate is bounded per remaining budget with size and CRC checks; `ExtractFileWith` bounds archive input by `maxTotalBytes + 4096 + maxEntries * 2048`; `PackBytes` uses the default 64 MiB/256 MiB/10k budgets; `PackDir` walks to `maxDepth` 128 and caps entries at 10,000 with 64 MiB per file.

## Pure-Lin Boundary and Dependencies

- Non-test source contains no `std.ffi`, `@Extern`, `@Link`, no `curl`, and no `stty`; all dependencies are pure Lin.
- Dependency edges: `err` (none), `limits` (`std.fs`), `http` (`url`, `tls`, `gzip`, `bytes`, `yaml`, `std.net`, `std.encoding`, `std.strings`, `std.json`, `std.time`), `config` (`toml`, `yaml`, `dotenv`, `std.fs/os/path/json`), `cli` (`ansi`, `table`, `progress`, `std.io/os`), `img` (`png`, `image`, `std.fs/path`), `datetime` (`std.time`, `std.strings`), `html`/`tmpl` (`std.strings`), `testing` (`grove.err`, `grove.limits`, `std.testing/fs/path/strings`), `crypto` (`crypto`, `bytes`, `std.rand/encoding`), `archive` (`zip`, `tar`, `gzip`, `grove.err/limits`, `std.fs/path`).
- Published dependency floors: `crypto >=0.1.3`, `tar >=0.1.6`, `zip >=0.1.0`, `gzip >=0.2.1` (published `tar 0.1.6`/`gzip 0.2.1` sit below the 15c spec targets `tar >=0.1.7`/`gzip >=0.2.2`; `zip 0.1.0` lacks `ReadEntryWithLimit`/`IsSymlink`, so archive handles bounded ZIP reads/symlink checks itself). **No `font` dependency in 0.1.0** (see Known Limitations).
- Target gating: HTTP client is `@file:When(BuildTarget.HAS_NET)`; file/process helpers are `@When(BuildTarget.HAS_FS)` / `@When(BuildTarget.HAS_PROCESS)` so zero-dep modules remain usable on restricted targets.

## Known Limitations

- **`grove.img` text drawing is deferred to `0.1.1`**: `LoadFont`, `MeasureText`, and `DrawText` are absent in `0.1.0`; they will land after `lin-community/font` index registration (`linlang-dev/packages#37`). `0.1.0` only ships shape rasterization.
- HTTP/1.1 only: no HTTP/2, HTTP/3, proxies, chunked uploads, or persistent disk cookies; cookies are in-memory and opt-in.
- HTML parser is tolerant but not a full HTML5 tree-construction implementation (no implicit insertion/foster parenting/adoption agency); entity table is limited to `amp`, `lt`, `gt`, `quot`, `apos`, `nbsp` plus numeric references.
- `datetime` covers `0001..9999` with fixed offsets only (no tzdb/DST).
- `config.WithEnv` cannot discover env-only keys on Lin 0.19.x (no `std.os.Environ()`); use `WithEnvKeys`/`WithEnvMap`. `.env` parsing normalizes syntax for locked `dotenv 0.1.2`. `LoadFiles` uses default limits.
- `tmpl` has no inheritance/include/macros or map iteration; `for` over non-array uses the `else` branch.
- `img` decode pre-validates PNG IHDR plus IDAT scanline volume (via `gzip.ZlibDecompressWithLimit`) and JPEG/WebP header dimensions before decode because `png 0.1.0` lacks `DecodeWithLimit`; encoded bytes remain bounded by `maxBytes`.
- `archive` published-package limits: `zip 0.1.0` has no `ReadEntryWithLimit`/`IsSymlink`, so Grove parses ZIP local headers itself, inflates deflate with bounded `gzip.DeflateDecompressWithLimit` plus CRC/size checks, and identifies symlinks from external attributes. `std.fs` in Lin 0.19.4 exposes no `lstat`, so `PackDir` cannot distinguish symlinks from their targets before traversal (broken links are skipped); extraction always rejects symlink entries and rejects `allowSymlinks=true` with `.Unsupported`.
- `testing.Eq` is bounded by `T: Eq` because Lin 0.19.4 primitives lack `ToString` trait impls (`LIN_ISSUES.md#ISSUE-042`); custom structs use `EqFormatted` with a formatter.
- `crypto` ships Ed25519 signatures only; AEAD requires 32-byte keys with fresh random nonces and returns uniform `.InvalidInput` on decryption failure; PBKDF2 enforces `iterations >= 10_000`.
- Lin 0.19.x `lin test --no-cache .` does not recurse into submodule test directories; run per `src/<mod>`. Release targets Lin 0.19.x (`>=0.19.3`, verified on `0.19.4`), not 0.20-dev APIs.
