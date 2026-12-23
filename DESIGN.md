# Grove Design (0.3.0)

Grove is a pure-Lin, batteries-included standard extension kit. Everyday tasks should take 3–10 lines of code, with safe defaults, a single error model, and no FFI or external process calls. The current package version is `0.3.0`; the API surface covers all 14 modules.

## Layering

```text
grove
├─ core       grove.err, grove.limits                     (no submodule imports; shared by everything)
├─ zero-dep   grove.datetime, grove.html, grove.tmpl      (pure Lin logic; grove.err/limits + std)
├─ logging    grove.log                                   (zero external deps; grove.err/datetime + std.io/os/strings)
├─ testing    grove.testing                               (grove.err/limits + std.testing/fs/path/strings; LoopbackServer adds grove.http + std.http/net)
├─ IO/network grove.http, grove.config, grove.web         (http: url/tls/gzip/bytes + std.net/json; config: toml/yaml/dotenv; web: router + grove.http/log + std.http)
├─ terminal   grove.cli                                   (wraps ansi/table/progress; headless prompts via std.io)
├─ media      grove.img                                   (Canvas + png/image/font; 5×7 ASCII + TrueType AA text)
├─ security   grove.crypto                                (wraps crypto/bytes + std.rand/encoding)
└─ archive    grove.archive                               (tar/gzip + grove.limits + std.fs/hash; built-in pure-Lin ZIP codec, no zip dep)
```

Root `src/grove.lin` only exposes `VERSION` / `Version()` and imports no submodules. Every submodule lives in `src/<module>/` and is imported directly as `import grove.<module>`.

## Module Responsibilities

| Module | Responsibility |
| :--- | :--- |
| `grove.err` | `GroveErrorKind` (12 categories), `GroveError(kind, op, message)`, `New`, `Wrap`, `KindName`, `ToString`. |
| `grove.limits` | Default safety constants, `Limits` struct + validation, `ReadFileBounded` (size-hint pre-allocated direct `File.Read` into `out`, per-read `maxBytes` enforcement, close on every path). |
| `grove.http` | HTTP/1.1 + TLS 1.3 client: `Headers`, `PoolOptions`, `ClientOptions`, `Client` (incl. `PostMultipart`), `RequestBuilder`, `Response`, `SseEvent`, `ParseSseStream` (single-pass byte-cursor scanner over `raw.Bytes()`, `\r\n`/`\n`/`\r` + UTF-8 BOM tolerant); redirects, retries, bounded gzip, in-memory cookies, strict `std.json` decoding (no YAML), bracketed IPv6/zero-copy transport (`net.Resolve`/`ConnectWith`/`io.WriteAll`/`tcp.Read`), Keep-Alive idle pool (`CloseIdleConnections`/`IdleConnectionCount`, dynamic `SetReadTimeout`/`SetWriteTimeout` via `tls >=0.2.1`), package-level `Get`/`PostJson`/`PostForm`/`Put`/`Delete` plus one-line `GetText`/`GetJson`/`PostJsonDecode` (`std.json.JsonValue`). |
| `grove.config` | `ConfigFormat`, `ConfigValue` tree, `Config` dotted-path accessors including `IntStrict`/`FloatStrict`/`BoolStrict`, `Keys`/`Sub`/`ValidateRequired`, `Load`/`LoadFile`/`LoadWith`/`LoadFiles`/`LoadOptional`/`Parse`, deep `Merge`, env overrides (`WithEnv`, `WithEnvKeys`, `WithEnvMap`). TOML/YAML via registry parsers, strict `std.json` for JSON. |
| `grove.cli` | Declarative `App`/`Command`/`FlagSpec`/`ArgSpec`/`Matches` parser with help/version and `Matches.Provided`; `NO_COLOR`-aware UI (`ColorEnabled`, `Success`…`Bold`, `Panel`/`PanelWith`, `KeyValue`, `Divider` via `table.DisplayWidth`), tables/bar/spinner, testable prompts + stdio wrappers (`AskWith`/`Ask`, `ConfirmWith`/`Confirm`, `SelectWith`/`Select`), `App.StyledHelpText`/`RunArgsWith`/`RunArgsWithOut`/`RunArgs`/`Run`. |
| `grove.img` | RGBA8 `Image` invariant (`width > 0`, `height > 0`, `pixels.Len() == width * height * 4`), mutable in-place `Canvas` (zero per-shape copies), `Color`/`Format`/`Filter`, transforms, SrcOver shapes including `FillCircle`/`FillRoundedRect`/`FillLinearGradient`/`DrawLineAA`/`DrawCircleAA`, 5×7 ASCII `MeasureAsciiText`/`DrawAsciiText`, TrueType `LoadFont`/`LoadFontBytes`/`MeasureText`/`DrawText` (smooth alpha coverage), PNG/JPEG/WebP codec and file IO. |
| `grove.datetime` | Hinnant civil calendar helpers, `Date`/`Time`/`Span`/`Weekday`, fixed `Offset`, immutable `DateTime` with RFC 3339/pattern parse/format and calendar arithmetic. |
| `grove.html` | Tolerant HTML parser into an arena `Document` (`Element` handles), `Escape`/`Unescape`, CSS selector matching (tags, `#id`, `.class`, attributes, combinators, groups), RCDATA handling for `<title>`/`<textarea>`. |
| `grove.tmpl` | Lexer/parser/evaluator for `{{ }}`/`{% %}`/`{# #}`; `Value` with `FromStrMap`/`FromMap`/`FromList`, immutable `Context.With*` builders (cloned vars) plus compatible `Set*`, `Template`, `RenderOptions`, filters, conditionals, array loops, bounded output. |
| `grove.testing` | Diagnostic assertions (`Eq`, `Ne`, `EqFormatted`, `ApproxEq`, `Contains`, `StartsWith`, `EndsWith`, `BytesEq`, `Ok`, `Err`, `ErrKind`, `Some`, `None`) with expected/actual, line-diff and hex-context messages; `TempWorkspace` safe relative paths; `AssertSnapshot` golden update/compare; `MockRequest`/`MockResponse`/`LoopbackServer` deterministic loopback fixture. |
| `grove.crypto` | Hashes (`Sha256*`/`Sha256File`/`Sha512*`), HMAC-SHA256 + generic `ConstantTimeEqual` + `ZeroizeBytes`, OS CSPRNG (`GenerateKey`, `RandomBytes`, `RandomHex`), random-nonce XChaCha20-Poly1305 and AES-256-GCM AEAD, HKDF/PBKDF2, Ed25519 `SigningKey`/`Sign`/`Verify`, strict `HexEncode`/`HexDecode`/`SignHex`/`VerifyHex`/`PublicKeyHex`. |
| `grove.archive` | `ArchiveFormat` (`Auto/Zip/Tar/TarGz/Gz`) with `Name`/`ParseFormat`, `ArchiveEntry`, `ExtractOptions`; `DetectFormat`, `ListEntries`, `PackBytes`, `UnpackBytes`, `PackDir`, `ExtractFile`/`ExtractFileWith`, bounded `GzipBytes`/`GunzipBytes`; built-in pure-Lin ZIP codec and real `fs.Lstat`/`fs.ReadLink` symlink rejection. |
| `grove.log` | Zero-external-dependency `Level`, `LogFormat` (`Pretty`/`Json`), `Field` + `Str`/`Int`/`Float`/`Bool`/`Err`, `LogOptions` (`Default`/`Json`, color, UTC/offset, `maxRecordBytes`), `Logger` (`New`/`NewWithWriter`/`With`/`WithFields`/`WithLevel`/`Enabled`/`Log`/`LogFields`/`Trace`…`Error`), gated global `SetDefault`/`Trace`…`Error`, `MultiWriter`, `RotatingFileWriter` (`RotatingOptions`, C13 `Sync()`→`Close()`→`fs.Rename`). |
| `grove.web` | `ServerOptions`, `CorsOptions`, `Handler`/`Middleware`, `TestRequest`/`TestResponse` (incl. `cookies`), `Context` (incl. `ParamIntStrict`/`QueryIntStrict`/`QueryIntOr`/`QueryBoolOr`, `ParseMultipart`/`ParseMultipartWith`/`Form`/`Cookie`/`SetCookie`/`SseResponse`/`SendFile`), `AppendSseEvent`/`FormatSseEvent`, `ByteRangeResult`/`ParseSingleByteRange`, `App`/`Group`/`RunningServer`, built-in middleware (`RequestId`, `AccessLog`, `SecurityHeaders`, strict `CORS`, `BodyLimit`, `Recovery`), secure `Static` & `StaticSpa` (incl. weak `ETag`/`304`, single-byte `Range` `206`/`416`, `.woff/.woff2/.ttf/.eot/.map`), zero-port `App.Dispatch`, `std.http.Server`-backed `Start`/`Serve`. |

## Request, Logging, Image, and Archive Pipelines

### HTTP client + Keep-Alive pool (`grove.http`)

1. `Client.Request(method, url)` validates the method/target and builds a `RequestBuilder`; options and the pool handle are shared by value (pool state is a managed reference).
2. Before dialing, the client computes a strict pool key: `scheme | host | port | TLS verification policy | sha256(customRootCasPem) | connect/io timeouts`. Different CA bundles or `insecureSkipVerify` settings can never reuse each other's sockets.
3. `PoolBorrow` takes the mutex only to evict expired entries and pop the newest matching idle connection; all dialing, writing, reading, and closing happen outside the lock.
4. A pooled connection is reused only when the previous exchange had known framing (exact `Content-Length` or complete `chunked`) with no extra bytes and the response did not request close. `Connection: close`, HTTP/1.0 without explicit keep-alive, and `close-delimited` bodies are never returned to the pool.
5. A stale pooled connection is retried transparently **once** only for idempotent `GET`/`HEAD`/`OPTIONS` (or when the first request byte was not yet written); `POST`/`PUT`/`PATCH`/`DELETE` are never replayed.
6. Transport uses `net.Resolve` + `TcpStream.ConnectWith` (IPv6 `[::1]` supported), `io.WriteAll` for requests, and zero-copy `tcp.Read` append semantics for responses. `Response.Json()`/`GetJson`/`PostJsonDecode` use strict `std.json.JsonValue.Parse` (duplicate keys, trailing commas, raw control bytes, trailing garbage rejected). `Client.CloseIdleConnections()` drains and closes pooled FDs outside the lock.

### Web framework (`grove.web`)

```text
std.http.Server / App.Dispatch
        │
        ▼
  router (trie, params, normalization, strict percent-decoding)
        │
        ▼
  Context (method/path/query/headers/body, response builder)
        │
        ▼
  app middleware (registration order) → group middleware → body-limit guard → handler
        │
        ▼
  error mapping (InvalidInput/Parse→400, NotFound→404, LimitExceeded→413,
                 Timeout→504, Unsupported→415, other→500) + panic recovery
        │
        ▼
  http.Response → std.http.Server / TestResponse
```

- **Zero-port parity**: `App.Dispatch(TestRequest)` runs the same router, middleware chain, body cap, error mapping, and recovery as the real server without opening a socket.
- **Real server**: `App.Start()` binds `addr` (supporting `127.0.0.1:0`, hostnames, and bracketed IPv6), uses the official `std.http.Server` handle, and returns a `RunningServer`; `Close()` closes the server handle and joins the accept loop in well under 500 ms (idempotent). `App.Serve()` binds and serves until closed.
- **Built-in middleware**: `RequestIdMiddleware` propagates or generates a safe `X-Request-Id`; `AccessLogMiddleware(logger)` emits one `http_request` record with `method`, `path`, `status`, `latency_ms`, `req_id`; `SecurityHeadersMiddleware` adds `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`; `CorsMiddleware` validates configuration up front and answers preflight with `204` + `Vary: Origin`; `BodyLimitMiddleware` enforces declared `Content-Length` and in-memory body limits; `RecoveryMiddleware` converts panics to `500`.
- **Static serving**: `App.Static(urlPrefix, rootDir)` validates the root (must exist, be a directory, not be a symlink), then at request time rejects unsafe segments (`..`, `.`, backslashes, NUL/control bytes, drive/ADS colons, `%` re-encoding, absolute paths) via zero-split path scanning, walks every component with `fs.Lstat` (rejecting symlinks, confirmed with `fs.ReadLink`), rejects directories with `404` (no listing), bounds reads by the effective `maxBodyBytes` (`413`), and re-checks the final `Lstat` after reading to catch symlink swaps. Strictly after all `fs.Lstat` and limit checks succeed, `Static`, `StaticSpa`, and `SendFile` emit `Accept-Ranges: bytes` and deterministic weak `ETag` (`W/"<len>-<fnv64hex>"`), answer matching `If-None-Match` (single, comma-separated list, or `*`) with `304 Not Modified`, serve single byte ranges (`bytes=start-end`, `bytes=start-`, `bytes=-suffix`) as `206 Partial Content` with `Content-Range`, reject out-of-bounds/empty ranges with `416 Range Not Satisfiable`, and ignore multi-range or malformed headers back to `200 OK`.
- **Strict request parsing & SSE zero-glue formatting**: `Context.ParamIntStrict`/`QueryIntStrict`/`QueryIntOr`/`QueryBoolOr` reject surrounding whitespace, empty values, malformed text, and `I64` overflow with `.Err(.InvalidInput)` (never trimming or silently falling back on invalid values). `AppendSseEvent(var sb, ev)` writes SSE frames directly into a caller `StringBuilder` with `AppendSlice`/`AppendI64` and backs both `FormatSseEvent` and `Context.SseResponse`.
- **Error/secret hygiene**: `exposeInternalErrors` defaults to `false`; internal errors and panics are logged server-side and clients receive only `{"error":"internal server error"}`. Header names/values and redirect locations reject CR/LF/NUL/control bytes (response splitting protection).
- **CORS strictness**: `allowCredentials=true` combined with wildcard `"*"` origin/method/header is rejected at construction with `.InvalidConfig`; wildcard responses never emit `Access-Control-Allow-Credentials`.

### Structured logging (`grove.log`)

1. **Level short-circuit**: `Enabled(level)` compares `Level.Rank()` with the cached `minRank`; disabled calls return before field merging, timestamp formatting, or allocation. `BenchLogDisabledLevelFastPath` is ~28–31 ns with 0 B/0 allocs.
2. **Field merge and normalization**: `With`/`WithFields` clone the base field list; later duplicate keys replace earlier values while preserving first-seen order. Reserved JSON keys `time`/`level`/`msg` are normalized to `field.time`/`field.level`/`field.msg`.
3. **Pretty format**: fixed layout `HH:MM:SS.mmm LEVEL message key=value ...` — compact dark-gray timestamp (ANSI 90), fixed 5-byte badge (`TRACE` gray 90, `DEBUG` cyan 36, `INFO` green 32 padded to 5, `WARN` yellow 33 padded to 5, `ERROR` bold red 1;31), escaped single-line message (`\r`/`\n`/tabs/control bytes/backslash), and soft-colored (`2;37m`) fields. `NO_COLOR` (non-empty) or `opts.color=false` disables ANSI while keeping identical visible columns.
4. **NDJSON format**: strict single-line RFC 8259 JSON with `time` (RFC 3339 UTC or fixed offset), `level`, `msg`, and fields in deterministic order. Raw scalar fields (`Int`/`Float`/`Bool`) are validated as JSON tokens; `NaN`/`±Inf` become `null`; malformed raw tokens fall back to quoted strings so the stream stays parseable. JSON string escaping covers quotes, backslash, and control bytes.
5. **Record cap and atomic sink**: `maxRecordBytes` (default 64 KiB, validated `> 0`) includes the trailing newline; overlong records truncate on a UTF-8 boundary and append `...(truncated)` when it fits. The final record is written under a channel-backed write lock (no-op lock on single-threaded targets) with full-write looping, so concurrent coroutines never interleave partial lines. `Logger.NewWithWriter` accepts any `dyn io.Writer`; `Logger.New` writes to stderr by default.

### Image text and Canvas (`grove.img`)

- **In-place `Canvas`**: owns `{width, height, pixels, consumed}` with the RGBA8 invariant and `Limits` validation. Drawing (`SetPixel`/`BlendPixel`/`FillRect`/`DrawRect`/`DrawLine`/`DrawLineAA`/`FillCircle`/`DrawCircle`/`DrawCircleAA`/`FillRoundedRect`/`FillLinearGradient`/`Overlay`/`DrawAsciiText`/`DrawText`) mutates the single pixel buffer with clipping and Porter-Duff SrcOver; no per-shape full-image copy. `FillRoundedRect` clamps radius to `[0, min(w, h)/2]` and visits each covered pixel once; `DrawLineAA` (Xiaolin Wu) and `DrawCircleAA` (distance-field smooth edge) reject NaN/Inf and clip bounds first. `ToImage` copies into a new `Image` and leaves the canvas usable; `IntoImage` transfers the pixel list with zero copy, marks `consumed = true`, and turns later draws into safe no-ops while `ToImage`/`IntoImage` return `.InvalidInput`.
- **Immutable `Image` wrappers** route through `Canvas.FromImage(self)` → draw → `IntoImage()`, preserving `Image` immutability while sharing one rasterizer.
- **ASCII bitmap text**: `.rodata` `Array[U8, 475]` table for 95 printable ASCII glyphs (5×7 columns, 6 px advance, 1 px gap). `MeasureAsciiText(text, scale)` clamps `scale` to `1..16` and returns `(n*6-1)*scale × 7*scale` (or `(0,0)` for empty). `DrawAsciiText` clips safely, maps non-`0x20..0x7E` bytes to `?`, and uses SrcOver blending (zero allocations).
- **TrueType/OpenType text**: `LoadFontBytes` parses via `lin-community/font >=0.1.1` (`LoadFont` reads with `ReadFileBounded` under `HAS_FS`); `MeasureText` sums rounded glyph advances and uses ascent+descent for the line height; `Canvas.DrawText`/`Image.DrawText` treat `(x, y)` as the top-left of that layout box (matching `MeasureText` for exact centering/right alignment), reuse a call-local `Map[U32, CachedGlyph]` raster cache per invocation (zero global mutable state, `--race` safe), and composite each glyph's rasterized coverage bitmap with per-pixel alpha (SrcOver), producing smooth intermediate coverage values rather than binary dots. `size <= 0`, non-finite, or oversized sizes return `.InvalidInput`; malformed fonts map to `.Parse`/`.LimitExceeded`/`.InvalidInput`; empty text is a no-op and out-of-bounds pixels clip safely.

### Archive built-in ZIP and symlink safety (`grove.archive`)

- **No `zip` dependency**: ZIP support is implemented in-tree using EOCD → central directory → local header parsing and writing, with `gzip.DeflateDecompressWithLimit`/`gzip` for deflate, `std.hash.Crc32` for checksums, and `core.bits.ReadU16LE`/`ReadU32LE` for little-endian fields. Encrypted entries are rejected with `.Unsupported`; LFH/CD consistency (names, methods, sizes, CRC) is verified; declared sizes are prechecked and actual inflate is bounded by remaining budget; CRC/size mismatches return `.Parse`.
- **Symlink rejection**: `PackDir` uses `fs.Lstat` on the source root and every traversed entry; real file symlinks, directory symlinks, and symlinked roots return `.Unsupported` (with `fs.ReadLink` target detail), and no archive is produced. Extraction always rejects symlink entries and rejects `allowSymlinks=true` with `.Unsupported`.
- **Formats**: `ArchiveFormat` (`Auto/Zip/Tar/TarGz/Gz`) supports `Name()` and `ParseFormat`/`ParseArchiveFormat` (`auto/zip/tar/targz/tar.gz/tgz/gz/gzip`, ASCII case-insensitive, no trimming). `PackDir` chooses format from the output suffix (`.zip`/`.tar`/`.tar.gz`/`.tgz`), walks to `maxDepth` 128, caps 10,000 entries and 64 MiB per file, and bounds archive input/output.

## Error Model

All fallible public APIs return `T ! grove.err.GroveError`. `GroveError` carries:

- `kind: GroveErrorKind` — `InvalidInput`, `InvalidConfig`, `NotFound`, `Parse`, `LimitExceeded`, `Io`, `Network`, `Timeout`, `Tls`, `Http`, `Unsupported`, `Internal`
- `op: String` — operation identifier, e.g. `http.request`, `config.load`, `img.decode`, `log.new`, `web.start`
- `message: String` — human-readable detail, optionally wrapped with context

`Wrap(kind, op, context, cause)` joins flow context with the cause. `ToString()` renders `grove.<op> [<Kind>]: <message>` (or `grove [<Kind>]: <message>` when `op == ""`).

Dependency error mapping:

- **fs / limits**: `fs.File.Open` `.NotFound` maps to `.NotFound`, other open/read failures to `.Io`; `ReadFileBounded` emits `.LimitExceeded`; config wraps read failures with `GroveError.Wrap` preserving the kind.
- **parsers** (`toml`, `yaml`, `dotenv`, strict JSON, HTML selectors, templates): syntax failures become `.Parse`; config depth/size overflow becomes `.LimitExceeded`; strict JSON duplicate keys/trailing commas/raw control bytes/trailing garbage become `.Parse`.
- **network/TLS** (`http`): DNS/connect failures `.Network`; timeout messages `.Timeout` (including TLS handshake timeouts); handshake/CA failures `.Tls`; non-2xx `Response.EnsureOk()` and bad redirects `.Http`; unsupported schemes/transfer encodings `.Unsupported`; invalid client/pool options `.InvalidConfig`.
- **image**: `png` error kinds map to `.Parse` (signature/format/chunk/CRC/zlib/filter), `.Unsupported` (`UnsupportedFeature`), `.InvalidInput` (`OutOfBounds`), `.Io`; JPEG/WebP codec errors map to `.Parse` or `.Unsupported`; font parse/load errors map to `.InvalidInput` (empty input), `.Parse` (malformed/truncated), `.LimitExceeded` (glyph bitmap cap), `.NotFound` (missing glyph when surfaced), `.Io` (file read); argument/limit failures use `.InvalidInput`/`.LimitExceeded`/`.InvalidConfig`.
- **logging**: invalid level names `.InvalidInput`; `maxRecordBytes <= 0` or out-of-range `offsetSec` `.InvalidConfig`; logging itself is non-fallible (sink write failures are ignored).
- **web**: invalid server/CORS/static configuration `.InvalidConfig`; malformed headers/bodies/redirects `.InvalidInput`/`.Parse`; missing static files/unknown routes `.NotFound` (`404`); over-limit bodies/files `.LimitExceeded` (`413`); panics/internal failures map to hidden `500` responses unless `exposeInternalErrors=true`.
- **testing**: workspace path validation returns `.InvalidInput`; file operations map `.NotFound`/`.InvalidInput`/`.Io`; snapshot I/O maps `.InvalidInput`/`.Io`; assertion failures report through `t.Fail`; `LoopbackServer.Start` bind failure maps to `.Network`.
- **crypto**: key/length/range/iteration validation returns `.InvalidInput`; strict hex decode failures return `.InvalidInput`; decryption and HMAC/signature verification failures return uniform vague `.InvalidInput` (or `false` for non-fallible `Verify`/`VerifyHex`); OS CSPRNG failure maps to `.Internal`.
- **archive**: unsafe paths/symlinks/invalid options `.InvalidInput`; `PackDir` symlink rejection and `allowSymlinks=true` `.Unsupported`; entry/total/entry-count budgets `.LimitExceeded`; corrupt headers/CRC/size mismatches `.Parse`; unsupported method/format `.Unsupported`; missing directory `.NotFound`; filesystem failures `.Io`.

## Safety Budgets

`grove.limits` defaults:

| Limit | Default | Enforced by |
| :--- | :--- | :--- |
| `maxBytes` | 64 MiB (`67_108_864`) | `ReadFileBounded`, config parse/load, image encoded input, HTML input, template source/output, font file load |
| `maxHeaderBytes` | 64 KiB (`65_536`) | HTTP response headers and chunked trailer budget; web server header cap |
| `maxDepth` | 128 | config value nesting, HTML element nesting, template block/expression nesting, `PackDir` walk |
| `maxImageDim` | 8192 | image creation, decode, resize |
| `maxImagePixels` | 16,777,216 | image creation, decode, resize |
| `connectTimeoutMs` | 10,000 ms | HTTP/TLS connect |
| `ioTimeoutMs` | 30,000 ms | HTTP read/write and TLS stream |
| `maxRedirects` | 10 | HTTP redirect loop |

Notes:

- `Limits.Validate()` rejects non-positive byte/header/depth/image/timeout values and negative `maxRedirects` with `.InvalidConfig`. `ReadFileBounded` also rejects negative `maxBytes` with `.InvalidInput`.
- **Files**: `ReadFileBounded` queries `fs.Stat` for a size hint, pre-allocates `out` to `min(size, maxBytes) + 1`, reads directly into `out` via `File.Read`, retries `Interrupted`, enforces `maxBytes` on every actual read (safe for growing or special files), and closes the file on every return path via `defer`. Config, static serving, and image file loaders use it.
- **HTTP**: request header names/values reject CR/LF/NUL (header injection); request targets are validated; response head/body/chunked/close-delimited reads are bounded by `maxHeaderBytes`/`maxResponseBytes`; gzip decompression uses `GzipDecompressWithLimit`; redirects cap at `maxRedirects`, resolve relative `Location`, and strip `Authorization`/`Cookie` (and stale `Host`) across origins; retries apply only to idempotent `GET`/`HEAD`/`OPTIONS` with capped linear backoff; pool defaults: `maxIdlePerHost=8`, `maxIdleTotal=64`, `idleTimeoutMs=60_000`, negative values rejected with `.InvalidConfig`.
- **Web**: default `maxBodyBytes=10_485_760` (10 MiB), `readTimeoutMs`/`writeTimeoutMs=15_000`, `addr="127.0.0.1:8080"`, `exposeInternalErrors=false`; non-positive caps/timeouts or empty/invalid addresses return `.InvalidConfig`/`.Network`. Header name/value and redirect locations reject CR/LF/NUL/control bytes. `CorsOptions` rejects negative `maxAgeSeconds` and wildcard+credentials combinations with `.InvalidConfig`. Static files reject traversal/symlink escapes and cap reads at the effective body limit.
- **Images**: dimensions validated with division (`width > maxImagePixels / height`) plus a 64-bit byte-size overflow guard, avoiding overflowing multiplication; encoded input capped by `maxBytes`; PNG IHDR dimensions and IDAT decompressed scanline volume pre-validated with `gzip.ZlibDecompressWithLimit` before decode; JPEG/WebP frame dimensions pre-parsed from headers and validated before decode; pixel writes/shapes clip to bounds and safe-add/sub guards prevent coordinate overflow; SrcOver rounding matches `draw2d.AlphaBlendRgba`; TrueType sizes validate positive finite values and cap at a safe em limit (`1_000_000.0`), and glyph rasterization is bounded by the font package.
- **HTML / templates**: input and rendered output are capped by `maxBytes`; template nesting and expression depth by `maxDepth`; HTML `ParseWith` validates limits and input size; `<title>`/`<textarea>` parse as RCDATA up to the matching close tag without creating child elements.
- **CLI**: parser is pure (no OS dependency, `ParseArgs` is deterministic); interactive prompts read/write via `std.io.Reader`/`Writer` for headless tests, never spawning `stty`. `UiReadLine` enforces `limits.DEFAULT_MAX_HEADER_BYTES` (64 KiB) per line (`.LimitExceeded`); `Ask`/`Confirm`/`Select` flush stdout and are `HAS_PROCESS`-gated; `Panel`/`KeyValue`/`Divider` measure widths via `table.DisplayWidth` and honor `NO_COLOR`.
- **Logging**: `maxRecordBytes` default 65,536 including newline; `maxRecordBytes <= 0` or `offsetSec` outside `-86400..86400` returns `.InvalidConfig`; Pretty escapes `\r`/`\n`/control bytes to prevent forged lines; JSON escapes all control bytes and normalizes reserved/duplicate keys; `NaN`/`±Inf` become `null`; truncation is UTF-8-boundary safe.
- **Testing**: `TempWorkspace` resolves relative paths under `t.TempDir()`, rejecting empty paths, NUL bytes, absolute paths, Windows drive prefixes, and `..` segments; snapshot helpers require non-empty, NUL-free paths; `LoopbackServer` binds `127.0.0.1:0` and closes deterministically in `<500 ms`.
- **Crypto**: keys are strictly 32 bytes; `RandomBytes` allows `1..1_048_576`; HKDF length `1..8160`; PBKDF2 rejects `iterations < 10_000` and length outside `1..1_048_576`; Ed25519 seeds are 32 bytes and signatures 64 bytes; `VerifyHmacSha256Hex` strictly hex-decodes before `ConstantTimeEqual`; `HexDecode` rejects odd length, whitespace, and non-hex characters.
- **Archive**: `ExtractOptions.Default()` enforces 64 MiB per entry, 256 MiB total expanded bytes, 10,000 entries, and rejects symlinks. Every extraction path validates all entries and budgets before any file write; paths reject empty/absolute/backslash/control/NUL/drive-colon/`..`. TAR.GZ gunzip is bounded by `maxTotalBytes + maxEntries * 1024` with saturating arithmetic; ZIP declared sizes are prechecked and actual inflate is bounded per remaining budget with size and CRC checks; `ExtractFileWith` bounds archive input by `maxTotalBytes + 4096 + maxEntries * 2048`; `PackBytes` uses the default 64 MiB/256 MiB/10k budgets; `PackDir` walks to `maxDepth` 128, caps entries at 10,000 with 64 MiB per file, and rejects symlinks via `fs.Lstat`/`fs.ReadLink`.

## Pure-Lin Boundary and Dependencies

- Non-test source contains no `std.ffi`, `@Extern`, `@Link`, no `curl`, and no `stty`; all dependencies are pure Lin.
- **Dependency graph (no `zip`, no YAML in `http`)**:
  - `err` (none), `limits` (`std.fs`)
  - `log` (`grove.err`, `grove.datetime`, `std.io`, `std.os`, `std.strings`; zero external packages)
  - `http` (`url`, `tls`, `gzip`, `bytes`, `std.net`, `std.hash`, `std.encoding`, `std.strings`, `std.json`, `std.time`; **no `yaml`**)
  - `config` (`toml`, `yaml`, `dotenv`, `std.fs`, `std.os`, `std.path`, `std.json`, `std.strings`)
  - `cli` (`ansi`, `table`, `progress`, `std.io`, `std.os`, `std.strings`)
  - `img` (`png`, `image`, `font`, `gzip`, `std.fs`, `std.path`; font added for TrueType)
  - `datetime` (`std.time`, `std.strings`)
  - `html`/`tmpl` (`std.strings`)
  - `testing` (`grove.err`, `grove.limits`, `grove.http`, `std.testing`, `std.fs`, `std.path`, `std.strings`, `std.http`, `std.net`, `std.time`)
  - `crypto` (`crypto`, `bytes`, `std.rand`, `std.encoding`)
  - `archive` (`tar`, `gzip`, `grove.err`, `grove.limits`, `std.fs`, `std.path`, `std.hash`, `core.bits`; **no `zip`**)
  - `web` (`router`, `grove.err`, `grove.limits`, `grove.http`, `grove.log`, `std.http`, `std.json`, `std.net`, `std.fs`, `std.time`, `std.strings`)
- **Dependency floors**: `lin.toml` declares 16 direct registry dependencies (`ansi >=0.1.2`, `bytes >=0.3.2`, `crypto >=0.1.7`, `dotenv >=0.1.3`, `font >=0.1.1`, `gzip >=0.2.3`, `image >=0.1.2`, `png >=0.1.1`, `progress >=0.1.4`, `router >=0.1.8`, `table >=0.1.3`, `tar >=0.1.8`, `tls >=0.1.9`, `toml >=0.1.5`, `url >=0.1.5`, `yaml >=0.1.3`). `lin.lock` resolves 18 packages including transitive `hmac` and `pqc`; all registry, zero path dependencies. `lin-community/zip` is removed; `grove.archive` ships its own ZIP codec.
- **Target gating**: HTTP client is `@file:When(BuildTarget.HAS_NET)`; web is `@file:When(BuildTarget.HAS_NET && BuildTarget.HAS_THREADS)`; file/process helpers are `@When(BuildTarget.HAS_FS)` / `@When(BuildTarget.HAS_PROCESS)`; log global helpers require `HAS_PROCESS && HAS_THREADS` with a single-threaded write-lock fallback; testing `LoopbackServer` requires `HAS_NET && HAS_THREADS`.

## Performance and Benchmark Methodology

- Nine test-only `*_bench_test.lin` files define official `@Bench` functions: `img` (Canvas batch shapes, bilinear resize, PNG round-trip, gradient fill, ASCII text, TrueType text), `html` (parse, descendant select), `tmpl` (list render), `crypto` (SHA-256 64 KiB, XChaCha20-Poly1305 4 KiB encrypt+decrypt), `archive` (ZIP round-trip/pack/unpack, TAR.GZ round-trip), `cli` (parse + Panel/Table render), `log` (disabled fast path, Pretty, NDJSON, NDJSON with field construction), `http` (HTTP/HTTPS keep-alive reuse vs new connection loopback servers), and `web` (Dispatch JSON/param, middleware chain, static file, not-found).
- Run per module with `lin bench src/<mod> --samples 5 --time 200ms` on an isolated official Lin 0.20.2 toolchain. `lin bench .` reports zero benchmarks in this package layout; CI and docs always invoke module paths.
- Benchmarks must remain compiling in normal `lin test` discovery. Allocation metrics (`B/op`, `allocs/op`) are the stable regression signal; wall times vary with host load (especially `img` memory bandwidth, TLS handshakes, and concurrent workspace jobs).
- Baseline numbers and the dependency-publication caveat (published `crypto 0.1.7` wraps `hmac`; built-in ZIP uses published `gzip 0.2.3`, pending Stage 0 dependency performance publication) are recorded in `README.md` / `README.zh-CN.md` → Performance Baselines.
- The zero-copy invariants are locked by benchmarks: `BenchCanvas200Shapes512`, `BenchFillLinearGradient512`, and `BenchDrawAsciiText512` report `0 B/op` and `0 allocs/op`; `BenchLogDisabledLevelFastPath` targets `<50 ns` / `0 allocs`; Keep-Alive reuse must beat fresh connections (especially HTTPS handshakes, ~30× on loopback).

## Known Limitations

- **`grove.img` text scope**: single-line 5×7 ASCII (`0x20..0x7E`, non-ASCII → `?`, scale clamped `1..16`) plus single-line TrueType via `font >=0.1.1` with smooth alpha coverage AA; no shaping/kerning/ligatures/bidi/wrapping. `Canvas.IntoImage` consumes the canvas; `ToImage` copies.
- HTTP/1.1 only: no HTTP/2, HTTP/3, proxies, chunked uploads, or persistent disk cookies; cookies are in-memory and opt-in. Pool never reuses close-delimited/`Connection: close` connections and never replays non-idempotent methods. Strict JSON rejects duplicate keys/trailing commas/control bytes/trailing garbage.
- `grove.web`: no ORM/session/OpenAPI/HTTP2/WebSocket/ACME; buffered responses capped at 10 MiB by default; `SseResponse` emits batch frames; single-byte `Range` (`206`/`416`) and weak `ETag`/`304` are supported (multi-range `multipart/byteranges` falls back to `200 OK`); static serving rejects symlinks and never lists directories; CORS rejects wildcard+credentials; internal errors hidden by default.
- `grove.log`: flat `Field` key/value model, Pretty/NDJSON only, non-fallible sink writes, UTF-8-safe truncation at `maxRecordBytes`, global helpers gated by process+threads; no async sink/sampling/rotation.
- HTML parser is tolerant but not a full HTML5 tree-construction implementation (no implicit insertion/foster parenting/adoption agency); RCDATA covers `<title>`/`<textarea>`, RAWTEXT covers `script`/`style`; entity table is limited to `amp`, `lt`, `gt`, `quot`, `apos`, `nbsp` plus numeric references.
- `datetime` covers `0001..9999` with fixed offsets only (no tzdb/DST).
- `config.WithEnv` cannot discover env-only keys on Lin 0.20.x (no `std.os.Environ()`); use `WithEnvKeys`/`WithEnvMap`. `LoadFiles` uses default limits. Strict JSON for `.json`; `*Strict` accessors distinguish missing vs invalid.
- `tmpl` has no inheritance/include/macros or map iteration; `for` over non-array uses the `else` branch.
- `img` decode pre-validates PNG IHDR plus IDAT scanline volume (via `gzip.ZlibDecompressWithLimit`) and JPEG/WebP header dimensions before decode because `png 0.1.1` lacks `DecodeWithLimit`; encoded bytes remain bounded by `maxBytes`.
- `archive`: built-in ZIP replaces the `zip` dependency; encrypted entries and symlink entries rejected; `PackDir` rejects real file/dir symlinks and symlinked roots via `fs.Lstat`/`fs.ReadLink`; `tar >=0.1.8`, `gzip >=0.2.3`.
- `testing.Eq` is bounded by `T: Eq` because Lin primitives lack `ToString` trait impls (`LIN_ISSUES.md#ISSUE-042`); custom structs use `EqFormatted` with a formatter.
- `crypto` ships Ed25519 signatures only; AEAD requires 32-byte keys with fresh random nonces and returns uniform `.InvalidInput` on decryption failure; PBKDF2 enforces `iterations >= 10_000`; `HexDecode` is strict (no trimming).
- Lin 0.20.x `lin test --no-cache .` does not recurse into submodule test directories; run per `src/<mod>`. Release targets Lin `>=0.20.0` (verified on official `0.20.2`), not 0.21-dev APIs.
