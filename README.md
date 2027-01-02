# grove

English | [简体中文](README.zh-CN.md)

Pure-Lin batteries-included standard extension kit for Lin: structured logging, HTTP/HTTPS client with Keep-Alive pooling, a safe web framework, unified configuration, CLI toolkit, image I/O and text rendering, datetime, HTML DOM/selectors, templates, rich test assertions/fixtures, high-level crypto primitives, and safe archive utilities — built on one error model and one set of conservative safety limits.

面向 Lin 的纯 Lin 一站式高层开发套件：结构化日志、带 Keep-Alive 连接池的 HTTP/HTTPS 客户端、安全 Web 框架、统一配置加载、CLI 工具箱、图像处理与文字渲染、日期时间、HTML DOM/选择器、模板引擎、富诊断测试断言/夹具、高层密码学原语与安全归档工具，共享统一的错误模型与保守的安全上限。

> Status: `0.10.0` — **38 modules / 65 optional direct pure-Lin deps / `0 unsafe` across all 38 modules / `4/4` targets incl. `wasm32-wasi`** (`17` default-tier + `21` v0.8.0 opt-in + `27` v0.10.0 opt-in: `err`, `limits`, `http`, `config`, `cli`, `datetime`, `html`, `tmpl`, `testing`, `crypto`, `archive`, `log`, `web`, `fs`, `id`, `csv`, `task`, `webview`, `validate`, `regex`, `ws`, `tls`, `decimal`, `kv`, `cron`, `schema`, plus opt-in `net`, `gm`, `quic`, `auth`, `ops`, `render`, and v0.10.0 `gui`, `stdio`, `codec`, `db`, `security`, `flow`). Forest-universe companion to **[`arbor`](https://lin-community.github.io/arbor/)** ([GitHub](https://github.com/lin-community/arbor) — opinionated full-stack Lin web framework) and **[`acorn`](https://lin-community.github.io/acorn/)** ([GitHub](https://github.com/lin-community/acorn) — pure-Lin 7z-class self-healing archiver & zero-FFI desktop GUI `acorn gui`). Pure Lin: no FFI, no `curl`/`stty` subprocesses, no `std.ffi`/`@Extern`/`@Link` in non-test source. Release `0.10.0` adds 6 S-tier pure-Lin opt-in domain modules (`gui`, `stdio`, `codec`, `db`, `security`, `flow`) spanning 27 newly verified pure-Lin crates (zero FFI, zero unsafe, zero breaking changes vs `0.9.0`), splits `HAS_THREADS`/`HAS_NET` guards across `webview`/`task`/`tls` so all **38/38** modules compile cleanly on `wasm32-wasi --features full`, and refreshes all 81 locked dependencies to `Lin 0.22.0` GA releases (`0` unsafe, `<= 600` LOC across every non-test `.lin` file).

## Migration (`0.4.x` → `0.5.0`)

Four vertical modules were extracted so `grove` stays lean (`28/19 → 26/16`). Their standalone pure-Lin repositories continue to be maintained independently:

| Removed module | Removed dep(s) | Direct replacement |
| :--- | :--- | :--- |
| `grove.img` | `image`, `font` | `lin-community/image` + `lin-community/draw2d` (includes `@NoGC` SDF `*AA` & 5×7 bitmap text) |
| `grove.xlsx` | `xlsx` | `lin-community/xlsx` |
| `grove.xml` | `xml` | `lin-community/xml` |
| `grove.gm` | `gm` | `lin-community/gm` (SM2/SM3/SM4) |

## Installation & Native `[features]`

Requires Lin `>=0.22.0`. Grove is a 100% pure-Lin package: every transitive dependency is pure Lin (`"pure": true`, zero FFI) and all 65 direct dependencies are marked `optional = true` under `[features]`.

- **Batteries-included slim default** (omitting `features` enables `[features].default` = the 15 classic domain features; keeps builds fast & lightweight):

```toml
[dependencies]
"lin-community/grove" = ">=0.10.0"
```

- **Full pure-Lin suite or modular opt-in via native Lin `[features]`** (in Lin, passing explicit `features = [...]` replaces `"default"` — do **not** write `default-features = false`):

```toml
[dependencies]
# Zero-external-dependency core (err, limits, fs, id, html, tmpl, csv, validate, testing, task, tls, log, datetime civil/RFC3339):
grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = [] }

# Everything (default + all 14 opt-in pure-Lin domain features):
# grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = ["full"] }

# Or pick only the domain features you need (additive union across edges):
# grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = ["http", "tls-native", "auth", "ops", "db", "codec"] }
# grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = ["gui", "stdio", "flow", "security"] }
```

**Default features (15)**: `http` (`bytes`, `gzip`, `url`), `web` (`router`, `url`, `gzip`, `ws`, `datetime`), `smart_http` (`web`, `dep_smart_http` opt-in `SmartHttpServerAdapter`), `webview` (`web`, `crypto`), `ws`, `cli` (`progress`, `table`), `config` (`toml`, `yaml`), `archive` (`gzip`, `tar`), `datetime` (`tzdb` IANA zones), `decimal`, `kv`, `cron`, `regex`, `schema`, `crypto` (`bytes`).

**Opt-in `v0.8.0` pure-Lin features (8 + `full`)**:
- `net` (`lin-community/smart-socket`): `grove.net` TCP/TLS reactor, `SessionHub`, `SharedBytes`, framing protocols, `WriteVectored`/`SendFile`
- `tls-native` (`lin-community/tls`): `grove.tls` native pure-Lin RFC 8446 TLS 1.3, mTLS, ECDSA P-256, `X25519MLKEM768` post-quantum hybrid KEM
- `gm` (`lin-community/gm`, `lin-community/tlcp`): `grove.gm` SM2/SM3/SM4 cryptography & GM/T 0024-2014 dual-certificate TLCP 1.1
- `quic` (`lin-community/quic`): `grove.quic` RFC 9000 QUIC v1, RFC 9114 HTTP/3, QPACK, and native batch UDP helpers
- `auth` (`lin-community/jwt`, `lin-community/argon2`, `lin-community/blake3`): `grove.auth` Argon2id password hashing, JWT/JWS sign/verify, BLAKE3 audit digests
- `ops` (`lin-community/resilience`, `lin-community/cache`, `lin-community/prometheus`, `lin-community/otel`): `grove.ops` circuit-breaker/retry/bulkhead/keyed-limiter, LRU/TinyLFU cache, Prometheus metrics, OpenTelemetry tracing
- `compress-extra` (`archive`, `lin-community/zstd-pure`, `lin-community/brotli`, `lin-community/lz4`, `lin-community/zip`): `grove.archive` Zstandard, Brotli, LZ4 block/frame, and streaming ZIP64
- `render` (`lin-community/markdown`, `lin-community/highlight`, `lin-community/svg`, `lin-community/chart`, `lin-community/loom-ui`): `grove.render` zero-CDN Markdown, syntax highlighting, SVG sanitize/raster, SVG/PNG charts, Loom UI SSR
- **Opt-in `v0.10.0` pure-Lin S-tier features (6)**:
  - `gui` (`gui`, `gui-kit`, `font`, `text`, `vector-gpu`, `draw2d`, `image`, `ime`, `pinyin`, `i18n`, `input`, `anim`): `grove.gui` zero-unsafe GPUI widget kit, 2D canvas, vector tessellation, BiDi text, image codec, IME/Pinyin/i18n/input/anim
  - `stdio` (`lin-community/stdio`): `grove.stdio` formatted I/O (`Format`, `FormatInto`, `Fmt`) and bounded streaming `Scanner`
  - `codec` (`json-tape`, `cbor`, `msgpack`, `protobuf`): `grove.codec` zero-DOM JSON tape/patch, RFC 8949 deterministic CBOR, MessagePack, and Protobuf wire + `.proto` schema parser
  - `db` (`sql-builder`, `db`, `orm`): `grove.db` injection-safe SQL builder, pooled database abstraction (`MockDriver` for Track A), and tenant-scoped `OrmSession`
  - `security` (`pki`, `hpke`, `pqc`): `grove.security` Internal CA & SPIFFE X.509-SVID, RFC 9180 HPKE, and NIST FIPS 203/204 `X25519MLKEM768` + `ML-DSA-65`
  - `flow` (`dag-flow`, `rule-stream`, `diff`, `text-rope`): `grove.flow` checkpointed DAG workflows, streaming CEP alarm rules, Myers/Patience diff, and piece-tree `TextRope`
- `full`: convenience bundle enabling `default` + all 14 opt-in pure-Lin features.

> **Intentional self-contained parallel subsets (7)**: To keep the core dependency graph minimal and unified under `grove.err` / `grove.limits`, seven focused subsets live inline instead of pulling L3 packages: `archive/zip.lin` (vs `lin-community/zip`), `config/dotenv_parse.lin` (vs `dotenv`), `cli/ansi_internal.lin` (vs `ansi`), `task/resilience.lin` (vs `resilience`), `crypto/auth.lin` (vs `jwt`), `csv` (vs `lin-community/csv`), and `id` (vs `uuid`/`ulid`/`snowflake`).

## Modules

Import only the submodules you need. The root `grove` module is intentionally tiny and imports no submodules.

| Module | Description |
| :--- | :--- |
| `grove` | Package metadata (`VERSION`, `Version()`) |
| `grove.err` | Unified `GroveError` / `GroveErrorKind` error model |
| `grove.limits` | Conservative safety limits, `Limits` validation, bounded file reader (bulk chunk append) |
| `grove.http` | Pure-Lin HTTP/1.1 + TLS 1.3 client (`Client`, `RequestBuilder`, `Response`, `Headers`), Keep-Alive pool (`PoolOptions`, `ClientOptions.pool`), strict `std.json` decoding (no YAML), IPv6/zero-copy transport, one-line `GetText`/`GetJson`/`PostJsonDecode` helpers |
| `grove.config` | Unified TOML / YAML / strict JSON / `.env` loader with dotted paths, merge, env overrides, and `*Strict` optional accessors |
| `grove.cli` | Declarative CLI parser with subcommands/help, `NO_COLOR`-aware terminal UI (`Panel`, `KeyValue`, `Divider`), headless prompts, `App.RunArgs`/`RunArgsWith`/`RunArgsWithOut`/`Run` runner, and `Matches.Provided` |
| `grove.datetime` | Proleptic Gregorian `Date`/`Time`/`Span`, fixed `Offset`, `DateTime` parse/format/arithmetic, embedded IANA timezones & DST resolution (`tzdb`: `LoadZone`, `LoadSystemZone`, `ListZones`, `NowInZone`, `InZone`, `InZoneName`, `ResolveLocalInZone`, `FormatRelative`) |
| `grove.html` | Tolerant HTML parser, arena DOM (`Document`, `Element`), CSS selector matching, entities, RCDATA `<title>`/`<textarea>` |
| `grove.tmpl` | Template engine (`Template`, `Context`, `Value`) with auto-escape, loops, conditionals, filters, immutable `With*` builders, and `Value.From*` conversions |
| `grove.testing` | Rich diagnostic assertions (`Eq`, `BytesEq`, `Ok`, `ErrKind`, …), `TempWorkspace`, golden `AssertSnapshot`, `LoopbackServer` HTTP fixture, and `HAS_NET` helpers (`FindFreePort`, `WaitPortReady`) |
| `grove.crypto` | Hashes, HMAC, OS CSPRNG, XChaCha20-Poly1305/AES-256-GCM AEAD, HKDF/PBKDF2, Ed25519 signatures, and strict hex helpers (`HexEncode`/`HexDecode`/`SignHex`/`VerifyHex`) |
| `grove.archive` | Safe ZIP/TAR/TAR.GZ/GZIP detect/list/pack/extract with path validation and byte/entry budgets; built-in pure-Lin ZIP codec and real `fs.Lstat` symlink rejection; zero-copy `*Slice` helpers + opt-in `compress-extra` adding Zstd (`0.2.6`, `9.38%` ratio / `444 MiB/s` dec), Brotli (`0.1.5`, `252 MiB/s`), LZ4 (`0.1.5`, `1,031 MiB/s`), streaming ZIP64 (`0.1.4`), and unified `*DecompressBounded` bomb defense |
| `grove.log` | Zero-external-dependency structured logger: `Logger`/`Level`/`Field`/`LogOptions`, Pretty terminal output (compact timestamp, fixed 5-char semantic badges, soft `key=value`, `NO_COLOR` aligned) and strict NDJSON, immutable `With`, 8-coroutine safe |
| `grove.web` | FastAPI/Flask-style web framework on `router` + `std.http.Server` (with opt-in `SmartHttpServerAdapter` via feature `smart_http` on `smart-http ^0.2.0`, direct zero-copy dispatch `1.0 us / 2 allocs` + `SendFileRange` for verified static files): `App`/`Group`/`Context`, `HEAD`/`OPTIONS`, zero-port `App.Dispatch`, `Start`/`Serve`/`RunningServer`, `App.SmartHttpAdapter()`, middleware (`AccessLog`, `RequestId`, `SecurityHeaders`, strict `CORS`, `BodyLimit`, `Recovery`, `Gzip`, `BearerAuth`, `BasicAuth`, bounded `RateLimit`), `HealthHandler`, secure static files, 10 MiB body cap, hidden internal errors |
| `grove.fs` | Pure Sans-IO DP `GlobMatch` (zero ReDoS) + `HAS_FS` `WriteAtomic`/`WriteTextAtomic` (C13), symlink-safe `WalkDir`/`CopyDir`, and idempotent `TempDir` |
| `grove.id` | OS CSPRNG monotonic `UuidV7`, `UuidV4`, `Ulid`, unbiased rejection-sampled `NanoId`/`NanoIdWithAlphabet`, `SecureToken`, `@NoGC` `IsValidUuid`/`IsValidUlid` |
| `grove.csv` | Pure Sans-IO strict RFC 4180 CSV/TSV `Parse`/`ParseWith`/`ParseRecords`/`Encode`/`EncodeWith`/`EncodeRowInto` |
| `grove.task` | Fixed worker pool `MapConcurrent`, lock-free backoff `Retry`, monotonic `TtlCache[V]` (LRU + expiry), token-bucket `RateLimiter`, three-state `CircuitBreaker`, and counting `Semaphore` |
| `grove.webview` | 100% pure-Lin WebView shell core (renamed from `grove.desktop`): fail-closed `Capability`, 256-bit `LaunchToken`, loopback Host/Origin checks, `SseGuarded` event bus, zero-Base64 binary IPC, embedded assets (`Range 206`/`ETag 304`), `ApprovalHook`, `CancelCommand`, atomic `Metrics()`, `WebViewDriver` + `WindowController`, `WebViewApp`, `MockWebViewDriver` |
| `grove.validate` | Pure Sans-IO `IsEmail`/`IsHttpUrl`/`IsIpv4`/`IsIpv6`/`IsAsciiAlphaNum`, Windows-safe `SanitizeFilename`, `Slugify`, case converters, `MaskEmail`/`MaskPhone`/`MaskSecret` |
| `grove.regex` | Bounded linear-time Thompson NFA regex (`RegexLimits`, `Preset`, `CompiledRegex`, `MatchPreset`) |
| `grove.ws` | Fail-closed RFC 6455 WebSocket (`WsLimits` with separate `readTimeoutMs`/`writeTimeoutMs`, `DialOptions` forwarding `headers` with `tlsPolicy`, `PreEncodeServerText`/`Binary`, `SendBinarySlice`, `SendPreEncoded*`, `SendPong`, `Set*TimeoutMs`, `Shutdown`, `Raw`) over `std.tls` |
| `grove.tls` | TLS policy, mTLS (`std.crypto.PrivateKey.ParsePem`), `CertBundle`, `CertProvider`/`TlsTransport` traits, P8 lock-free `HotReloadCertStore`, `SessionTicketCache`, `VerifyPeerPinning`, loopback-only `GenerateLocalDevCert`; opt-in `tls-native` adds pure-Lin TLS 1.3 + mTLS + ECDSA P-256 + `X25519MLKEM768` PQC |
| `grove.decimal` | Arbitrary-precision `Decimal`/`BigInt` aliases, `ParseDecimal`, `ParseBigInt`, `RoundHalfEven`, `FormatMoney` |
| `grove.kv` | Embedded CRC32C-verified append-only key/value store facade (`Store`: `Open`, `OpenWith`, `Put`/`PutString`, `Get`/`GetString`, `Delete`, `Has`, `Keys`, `Len`, `Compact`, `Sync`, `Close`; `HAS_FS`) backed by `lin-community/kv` |
| `grove.cron` | Thin pure-Lin cron expression parser, deterministic next-run evaluator, and explicit-whitelist `Scheduler` (`Parse`, `ParseWithOffset`, `NextAfter`, `NextN`, `MatchesAt`, `NewScheduler`) backed by `lin-community/cron` |
| `grove.schema` | Thin pure-Lin JSON Schema Draft 2020-12 compiler, strict validator, and RFC 6901 pointer resolver (`Compile`, `Validate`, `ValidateJson`, `ValidateText`, `ResolvePointer`) backed by `lin-community/json-schema` |
| `grove.net` | Opt-in (`net`): pure-Lin TCP/TLS reactor (`QuickServer`, `QuickClient`, `SessionHub`, `SharedBytes`, framing protocols), zero-alloc frozen `ByteTree` (`5.52×`), and zero-copy `WriteVectoredPair`/`WriteVectoredHeadShared`/`WriteVectoredPairTcp`/`WriteAllVectoredTls`/`SendFile`/`SendFileTcp`/`SpliceTcp`/`SpliceHijacked` backed by `lin-community/smart-socket` (`0.2.6`) |
| `grove.gm` | Opt-in (`gm`): pure-Lin SM2/SM3/SM4 cryptography (`9.06×` SM4-CBC, SM3/HMAC/HKDF/PBKDF2, SM4-GCM/CBC/CTR, SM2 sign/encrypt/DER) and GM/T 0024-2014 dual-certificate TLCP 1.1 backed by `lin-community/gm` (`0.3.3`) + `lin-community/tlcp` (`0.1.5`) |
| `grove.quic` | Opt-in (`quic`): pure-Lin RFC 9000/9001 QUIC v1, RFC 9114 HTTP/3, QPACK, Retry tokens, and native batch UDP (`BindUdp`/`SendUdpBatch`/`RecvUdpBatch`) backed by `lin-community/quic` |
| `grove.auth` | Opt-in (`auth`): pure-Lin RFC 9106 Argon2id password hashing, RFC 7519/7515 JWT/JWS (`HS256`/`EdDSA`/`ES256`, cached `Ed25519Signer`, `ParseJwkSet`, `VerifyJwsWithJwks`, `ExtractBearer`), and `1,655 MiB/s` NEON BLAKE3 audit-chain digests backed by `argon2` + `jwt` (`0.4.3`) + `blake3` (`0.1.3`) |
| `grove.ops` | Opt-in (`ops`): pure-Lin circuit-breaker, exponential retry, bulkhead, keyed rate limiter, LRU/TinyLFU `Cache` & lock-striped `ShardedCache` (`6.67M ops/s`, `6.81×`), Prometheus metrics registry, OpenTelemetry W3C tracing, and `std.runtime.SetMemoryLimit` / `LIN_MEMLIMIT` helpers (`ParseMemoryLimit`, `SetMemoryLimitMiB`, `ApplyMemoryLimitFromEnv`) backed by `resilience` + `cache` (`0.2.3`) + `prometheus` + `otel` |
| `grove.render` | Opt-in (`render`): pure-Lin zero-CDN CommonMark/GFM Markdown, syntax highlighting (HTML + 24-bit ANSI), SVG XSS/SSRF sanitizer & PNG rasterizer, SVG/PNG charts, and Loom UI SSR components |
| `grove.gui` | Opt-in (`gui`): pure-Lin zero-unsafe headless GPUI/gui-kit, 2D software `CanvasRgba`, `vector-gpu` tessellation, font/BiDi text layout, image decode, IME, Pinyin, i18n, input, and easing/tween animations (12 crates) |
| `grove.stdio` | Opt-in (`stdio`): pure-Lin formatted I/O (`Format`, `FormatInto`, `Fmt`, `Fixed`, `Hex`) and bounded `ScanBoundedLines` streaming scanner |
| `grove.codec` | Opt-in (`codec`): pure-Lin zero-DOM `json-tape` validation & RFC 6902 patch, RFC 8949 deterministic CBOR, MessagePack, and Protobuf wire codec + `.proto` schema parser |
| `grove.db` | Opt-in (`db`): pure-Lin injection-safe SQL builder (`SelectFrom`, `InsertInto`, `DeleteFrom`, `QuoteIdent`), `MockDriver`/pooled `Database`, and tenant-scoped `OrmSession` |
| `grove.security` | Opt-in (`security`): pure-Lin Internal CA & SPIFFE X.509-SVID (`pki`), RFC 9180 HPKE (`hpke`), and FIPS 203/204 `X25519MLKEM768` + `ML-DSA-65` (`pqc`) |
| `grove.flow` | Opt-in (`flow`): pure-Lin checkpointed DAG workflows (`dag-flow`), streaming CEP rules (`rule-stream`), Myers/Patience line & word diff (`diff`), and piece-tree `TextRope` (`text-rope`) |

Some APIs are target-gated by `BuildTarget`: `grove.http` and `grove.web` require `HAS_NET` (and `grove.web` also `HAS_THREADS`); `grove.config` file loading, `grove.kv`, and `grove.limits.ReadFileBounded` require `HAS_FS`; `grove.config.WithEnv*` process-env helpers require `HAS_PROCESS`; `grove.log` global helpers (`SetDefault`, top-level `Trace`/`Debug`/`Info`/`Warn`/`Error`) require `HAS_PROCESS && HAS_THREADS` (`Logger.NewWithWriter` remains usable on every target); `grove.testing.LoopbackServer` requires `HAS_NET && HAS_THREADS`. `grove.testing.TempWorkspace` and `grove.archive` file helpers use `std.fs` directly at runtime.

## What's New in 0.3.0

- **Structured logging (`grove.log`)**: zero-external-dependency `Logger` with `Level` (`Trace`/`Debug`/`Info`/`Warn`/`Error`, `Parse`/`Name`/`Rank`), variadic `...Field` helpers (`Str`/`Int`/`Float`/`Bool`/`Err`), `LogOptions` (`Default`/`Json`, `color`, `utc`/`offsetSec`, `maxRecordBytes` default 64 KiB), immutable `With`/`WithFields`/`WithLevel`, `LogFields`, and gated global shortcuts. Pretty output renders a dark-gray compact `HH:MM:SS.mmm` timestamp, a fixed 5-byte semantic badge (`TRACE` gray / `DEBUG` cyan / `INFO` green / `WARN` yellow / `ERROR` bold red), escaped single-line message, and soft-colored `key=value` fields; `NO_COLOR=1` or `color=false` degrades to plain text with identical column alignment. JSON mode emits strict single-line NDJSON: key dedup (last value wins, reserved `time`/`level`/`msg` moved under `field.*`), `NaN`/`±Inf` → `null`, control-byte escaping, UTF-8-safe `maxRecordBytes` truncation, and whole-record writes under a lock so concurrent coroutines never interleave.
- **Web framework (`grove.web`)**: built on pure-Lin `router` and the official `std.http.Server` handle. `App`/`Group` route registration (`GET`/`POST`/`PUT`/`PATCH`/`DELETE`), middleware chains, `Context` (`Method`/`Path`/`Param`/`Query`/`Header`/`BodyJson`/`SetHeader`/`Text`/`Html`/`Json`/`JsonRaw`/`Bytes`/`Redirect`/`NoContent`), zero-port `App.Dispatch(TestRequest)`, and real `Start()`/`Serve()` with `RunningServer.Close()` (<500 ms, idempotent). Built-in `RequestIdMiddleware`, `AccessLogMiddleware(logger)`, `SecurityHeadersMiddleware`, strict `CorsMiddleware` (wildcard `*` never combined with `Allow-Credentials`), `BodyLimitMiddleware`, and `RecoveryMiddleware`. Defaults: `exposeInternalErrors=false`, 10 MiB body cap → `413`, static directory serving via `fs.Lstat`/`fs.ReadLink` rejecting traversal/encoded traversal/NUL/backslash/drive colons/symlinks and never listing directories.
- **HTTP Keep-Alive pool + Lin 0.20 transport (`grove.http`)**: `PoolOptions` (`enabled`, `maxIdlePerHost`, `maxIdleTotal`, `idleTimeoutMs`), `ClientOptions.pool`, `Client.CloseIdleConnections()`, `Client.IdleConnectionCount()`. Pool keys isolate scheme/host/port/TLS verification/custom CA hash/socket timeouts; only known-framing HTTP/1.1 connections are reused (`Connection: close`, HTTP/1.0 without keep-alive, and close-delimited bodies are never pooled); stale-connection retry is limited to one transparent attempt for `GET`/`HEAD`/`OPTIONS`, and `POST`/`PUT`/`PATCH`/`DELETE` are never replayed. Strict `std.json.JsonValue.Parse` rejects duplicate keys, trailing commas, raw control bytes, and trailing garbage — `import yaml` is gone from `src/http`. Transport uses `net.Resolve` + `TcpStream.ConnectWith`, `io.WriteAll`, zero-copy `tcp.Read`, and bracketed IPv6 (`[::1]`).
- **Removed in 0.5.0**: `grove.img`, `grove.xlsx`, `grove.xml`, and `grove.gm` moved out to their standalone packages (`lin-community/image` + `lin-community/draw2d`, `xlsx`, `xml`, `gm`) to keep Grove lean at 26 modules / 16 direct deps. See the migration table at the top of this README.
- **Dogfood refinements**: `cli.App.RunArgsWithOut` (writer handed to handler) and `Matches.Provided`; `config.IntStrict`/`FloatStrict`/`BoolStrict` (missing → `.Ok(.None)`, invalid/whitespace → `.Err(.InvalidConfig)`); `html` RCDATA parsing for `<title>`/`<textarea>` (entities decoded, markup kept as text); `crypto.HexEncode`/`HexDecode`/`SignHex`/`VerifyHex`/`SigningKey.PublicKeyHex`; `archive.ArchiveFormat.Name`/`ParseFormat`/`ParseArchiveFormat`; `testing.LoopbackServer` (`Start`/`BaseUrl`/`Port`/`RequestCount`/`Close`); `tmpl.Value.FromStrMap`/`FromMap`/`FromList`.
- **Base hardening**: `grove.archive` embeds a pure-Lin ZIP EOCD/Central-Directory/Local-Header codec (using `gzip` + `std.hash.Crc32` + `core.bits`) and removes the `lin-community/zip` dependency; `PackDir` uses `fs.Lstat`/`fs.ReadLink` to reject real file/directory symlinks and symlinked roots with `.Unsupported`. `grove.config` JSON uses strict `std.json`. `grove.http` strict JSON replaces the old YAML bridge.
- **Benchmark lock**: nine test-only `@Bench` suites (`img`, `html`, `tmpl`, `crypto`, `archive`, `cli`, `log`, `http`, `web`) — see [Performance Baselines](#performance-baselines).

## What's New in 0.3.3 (20 Modules Permanently Frozen, +0 Dependencies)

- **6 new zero-dep submodules**: `grove.fs` (DP `GlobMatch`, `WriteAtomic`/`WriteTextAtomic`, `WalkDir`, `CopyDir`, `TempDir`), `grove.id` (monotonic CSPRNG `UuidV7`, `UuidV4`, `Ulid`, unbiased `NanoId`, `SecureToken`, `@NoGC` validators), `grove.csv` (strict RFC 4180 `Parse`/`ParseWith`/`ParseRecords`/`Encode`/`EncodeWith`/`EncodeRowInto`), `grove.task` (`MapConcurrent`, lock-free `Retry`, monotonic `TtlCache[V]`, `Semaphore`), `grove.desktop` (100% pure-Lin fail-closed capability shell, 256-bit `LaunchToken`, loopback Host/Origin check, `WebViewDriver`, `MockWebViewDriver`), and `grove.validate` (formats, Windows-safe `SanitizeFilename`, `Slugify`, case converters, masking).
- **5 module enhancements (+0 deps)**:
  - `grove.web`: `Head`/`Options`, `GzipMiddleware`, `BearerAuthMiddleware`, `BasicAuthMiddleware`, `RateLimitOptions`/`RateLimitMiddleware` (`trustProxyHeaders: false` default), `HealthHandler`.
  - `grove.http`: `Client.Head`, O(1) 32 KiB streaming `Client.DownloadToFile`, `ClientOptions.proxyUrl`/`useEnvProxy` (`HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY`, HTTPS `CONNECT` TLS tunnel, isolated `Proxy-Authorization`, hashed proxy creds in pool key).
  - `grove.crypto`: `HashPassword`/`VerifyPassword` (PBKDF2-HMAC-SHA256 `>=10k` iters), `Base64*` thin wrappers, algorithm-locked `JwtSignHs256`/`JwtVerifyHs256`/`JwtSignEdDsa`/`JwtVerifyEdDsa`.
  - `grove.datetime`: RFC 9110 `DateTime.FormatHttpDate`/`ParseHttpDate`, `FormatDurationHuman`.
  - `grove.cli`: `TreeNode`/`RenderTree` (`NO_COLOR` aware), `CompletionShell`/`GenerateCompletion`.
- **Previously in 0.3.2**: strict `ParamIntStrict`/`QueryIntStrict`/`QueryIntOr`/`QueryBoolOr`, weak `ETag`/`304`, single-byte `Range` `206`/`416`, zero-glue `AppendSseEvent`, pre-allocated `ReadFileBounded`, and byte-cursor `ParseSseStream`.

```lin
import grove.err
import grove.log

pub fun Main() -> I64 ! err.GroveError {
	let logger = try log.Logger.New(log.LogOptions{ level: .Info; format: .Pretty })
	let req = logger.With(log.Str("svc", "api"))
	req.Info("ready", log.Int("port", 8080))
	let jsonLog = req.WithLevel(.Debug)
	jsonLog.Debug("filtered at Info")
	.Ok(0)
}
```

```lin
import grove.cron
import grove.err
import grove.schema

pub fun Main() -> I64 ! err.GroveError {
	let nextRun = try cron.NextAfter("*/15 * * * *", 1_700_000_000)
	let compiled = try schema.Compile("{\"type\":\"object\",\"required\":[\"name\"],\"properties\":{\"name\":{\"type\":\"string\"}}}")
	let res = try schema.ValidateJson(compiled, "{\"name\":\"grove\"}")
	Println("next=" + nextRun.ToString() + " valid=" + res.valid.ToString())
	.Ok(0)
}
```

## Quickstart

### Web service

```lin
import grove.err
import grove.log
import grove.web
import std.json

pub fun Main() -> I64 ! err.GroveError {
	let logger = try log.Logger.New(log.LogOptions{ level: .Info; format: .Json })
	var app = web.App.New()
	app.Use(web.RequestIdMiddleware())
	app.Use(web.AccessLogMiddleware(logger))
	app.Get("/health", (ctx: ^web.Context) => {
		let obj: Map[String, json.Value] = [:]
		obj.Set("status", json.Value.Str("ok"))
		ctx.Json(200, json.Value.Obj(obj))
		.Ok(.())
	})
	// Zero-port test dispatch:
	let resp = app.Dispatch(web.TestRequest{ method: "GET"; path: "/health" })
	Println(resp.Text())
	// Or bind 127.0.0.1:0 and serve:
	let srv = try app.Start()
	Println(srv.BaseUrl())
	srv.Close()
	.Ok(0)
}
```

### HTTP

```lin
import grove.err
import grove.http as gh // avoids `std.http` alias collision with transitive `tls` deps

pub fun Main() -> I64 {
	match gh.Get("https://example.com/") {
		.Ok(resp) => {
			match resp.EnsureOk() {
				.Ok(ok) => Println(ok.Text())
				.Err(e) => Println(e.ToString())
			}
		}
		.Err(e) => Println(e.ToString())
	}
	0
}
```

Keep-Alive pooling is on by default; configure or observe it explicitly:

```lin
import grove.err
import grove.http as gh // avoids `std.http` alias collision with transitive `tls` deps

pub fun Main() -> I64 ! err.GroveError {
	let opts = gh.ClientOptions{ pool: gh.PoolOptions{ maxIdlePerHost: 4; maxIdleTotal: 32 } }
	let client = try gh.Client.New(opts)
	let resp = try client.Get("https://example.com/")
	Println("status=" + resp.status.ToString() + " idle=" + client.IdleConnectionCount().ToString())
	client.CloseIdleConnections()
	.Ok(0)
}
```

### Config + CLI

```lin
import grove.cli
import grove.config
import grove.err

pub fun Main() -> I64 {
	var app = cli.App.New("demo", "0.1.0", "Demo CLI")
	app = app.Flag(cli.FlagSpec{ name: "config"; short: "c"; kind: .Str; defaultVal: "app.toml"; help: "config path" })
	app = app.Arg(cli.ArgSpec{ name: "name"; required: true; help: "greeting target" })
	let m = match app.Parse() {
		.Ok(v) => v
		.Err(e) => {
			Println(e.ToString())
			return 1
		}
	}
	if m.HelpRequested() {
		Println(app.HelpText())
		return 0
	}
	let cfg = match config.Load(m.StrOr("config", "app.toml")) {
		.Ok(c) => c
		.Err(e) => {
			Println(e.ToString())
			return 1
		}
	}
	let name = match m.Arg("name") {
		.Ok(v) => v
		.Err(_) => ""
	}
	let port = match cfg.IntStrict("server.port") {
		.Ok(.Some(v)) => v
		.Ok(.None) => 8080
		.Err(e) => {
			Println(e.ToString())
			return 1
		}
	}
	Println("hello " + name + ", port=" + port.ToString())
	0
}
```

### Cron + Schema + Datetime + HTML + Template

```lin
import grove.cron
import grove.datetime
import grove.html
import grove.schema
import grove.tmpl

pub fun Main() -> I64 {
	let nextTs = match cron.NextAfter("0 9 * * *", 1_700_000_000) {
		.Ok(ts) => ts
		.Err(e) => {
			Println(e.ToString())
			return 1
		}
	}
	match schema.ValidateText("{\"type\":\"object\",\"required\":[\"ok\"]}", "{\"ok\":true}") {
		.Ok(res) => Println("schema valid=" + res.valid.ToString() + " next=" + nextTs.ToString())
		.Err(e) => Println(e.ToString())
	}
	let doc = match html.Parse("<title>Grove</title><ul><li class=\"item\">A</li></ul>") {
		.Ok(d) => d
		.Err(_) => return 1
	}
	var ctx = tmpl.Context.New()
	ctx.SetStr("title", doc.Title())
	ctx.SetStr("date", datetime.DateTime.NowUtc().FormatDate())
	ctx.SetStr("msg", "groves")
	ctx.SetValue("user", tmpl.Value.FromStrMap(["name": "Ada"]))
	match tmpl.RenderText("{{ title }} @ {{ date }}: {{ msg | upper }} ({{ user.name }})", ctx) {
		.Ok(s) => Println(s)
		.Err(e) => Println(e.ToString())
	}
	0
}
```

### Testing + Crypto + Archive

```lin
@file:When(BuildTarget.IS_TEST)

import grove.testing
import std.testing

@Test
fun TestGreeting(t: ^testing.Test) {
	let ws = testing.TempWorkspace.New(t)
	let path = match testing.Ok(t, ws.WriteText("data/greeting.txt", "hello"), "write greeting") {
		.Some(v) => v
		.None => ""
	}
	let text = match ws.ReadText("data/greeting.txt") {
		.Ok(v) => v
		.Err(_) => ""
	}
	testing.Eq(t, text, "hello", "read back")
	testing.Contains(t, path, "greeting.txt", "path suffixed")
	testing.ErrKind(t, ws.ReadText("../escape"), .InvalidInput, "traversal rejected")
}

@Test
fun TestLoopback(t: ^testing.Test) {
	let srv = match testing.LoopbackServer.Start((req: testing.MockRequest) => testing.MockResponse{ body: "ok:" + req.path }) {
		.Ok(v) => v
		.Err(e) => {
			t.Fail(e.ToString())
			return
		}
	}
	let base = srv.BaseUrl()
	// Use grove.http.Get(base + "/ping") from the test, then:
	srv.Close()
}
```

```lin
import grove.crypto
import grove.err

pub fun Main() -> I64 ! err.GroveError {
	let key = try crypto.GenerateKey()
	let token = try crypto.EncryptText(key, "secret message")
	let plain = try crypto.DecryptText(key, token)
	Println("plain=" + plain + " sha256=" + crypto.Sha256Text(plain))
	Println("hmac=" + crypto.HmacSha256Text("key", plain))
	let sk = try crypto.GenerateSigningKey()
	let sig = try crypto.SignHex(sk.seed, [104u8, 105u8])
	Println("pub=" + sk.PublicKeyHex() + " sig=" + sig)
	Println("hex=" + crypto.HexEncode(try crypto.HexDecode("0aff")))
	.Ok(0)
}
```

```lin
import grove.archive
import grove.err

pub fun Main() -> I64 ! err.GroveError {
	let fmt = try archive.ParseFormat("targz")
	Println(fmt.Name())
	let entries = [archive.ArchiveEntry{ path: "docs/hello.txt"; data: [104u8, 105u8] }]
	let zipBytes = try archive.PackBytes(entries, .Zip)
	let listed = try archive.ListEntries(zipBytes, .Auto)
	Println("entry=" + listed[0])
	let out = try archive.UnpackBytes(zipBytes, .Auto, archive.ExtractOptions.Default())
	Println("bytes=" + out[0].data.Len().ToString())
	.Ok(0)
}
```

More complete, per-module examples live in [`examples/`](examples/):

- `examples/01_http_json.lin` — `gh.GetJson` / `GetText` / `PostJsonDecode` one-liners
- `examples/02_config_env.lin` — optional TOML config + `APP_*` environment overrides
- `examples/03_cli_tool.lin` — `App.RunArgs` runner with `Panel` / `KeyValue` summary
- `examples/05_html_tmpl_datetime.lin` — HTML parsing, immutable `Context.WithStr` chain, datetime formatting
- `examples/06_log.lin` — structured `grove.log` Pretty/NDJSON output with derived fields
- `examples/07_web.lin` — `grove.web` routes, middleware, zero-port `Dispatch`, and graceful `Close`
- `examples/08_v08_features.lin` — `grove.auth`, `grove.ops`, and `grove.render` (`--features full`)

For AI-assisted coding, see [`llms.txt`](llms.txt) (compact verified API signatures and recipes). Export full generated docs per module:

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|datetime|html|tmpl|testing|crypto|archive|log|web|fs|id|csv|task|webview|validate|regex|ws|tls|decimal|kv|cron|schema
```

## Known Limitations

- **HTTP/1.1 scope only.** No HTTP/2, HTTP/3, chunked request uploads, or persistent/on-disk cookies (`HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY` and HTTPS `CONNECT` tunneling are supported via `ClientOptions.proxyUrl`/`useEnvProxy`). Cookies are opt-in in-memory (`ClientOptions.enableCookies`). Redirects are capped by `maxRedirects`; cross-origin redirects drop `Authorization` and `Cookie`. The Keep-Alive pool reuses only known-framing HTTP/1.1 responses, never `close-delimited` or `Connection: close` connections, and never replays non-idempotent methods. JSON decoding is strict `std.json` (duplicate keys, trailing commas, raw control bytes, and trailing garbage rejected); `grove.http` has no YAML dependency.
- **`grove.web` scope.** No ORM, session store, OpenAPI generation, HTTP/2, or ACME (WebSocket upgrade is provided via `grove.ws` + `ctx.Hijack()`); responses are fully buffered in memory and capped by `maxBodyBytes` (default 10 MiB → `413`). `SseResponse` emits batch SSE frames (for long-lived streaming, use `std.http.OpenStream` / `TlsStream` + `io.BufReader`). `Static`, `StaticSpa`, and `SendFile` support weak `ETag`/`If-None-Match` (`304`) and single-byte `Range` (`206`/`416`), while multi-range `multipart/byteranges` falls back to `200 OK` per RFC 9110 §14.2. Because `std.http.Response.headers` is a single-valued `Map[String, String]` (and rejects CR/LF), the real `std.http.Server` wire path emits only the last `Set-Cookie` header when `SetCookie` is called multiple times (never comma-joined or CRLF-smuggled); `App.Dispatch` preserves every `Set-Cookie` value in `TestResponse.cookies`. Static serving and `StaticSpa` never list directories and reject traversal, encoded traversal, backslashes, NUL/control bytes, drive colons, and symbolic links (including symlinked roots). CORS rejects `allowCredentials=true` combined with `"*"`. Internal errors and panics are hidden unless `exposeInternalErrors=true`. `RunningServer.Close()` closes the official `std.http.Server` handle and joins the accept loop.
- **`grove.log` scope.** Zero external dependencies; `Pretty` and strict single-line `Json` (NDJSON) only. `Field` is a flat key/value record (raw JSON scalars for `Int`/`Float`/`Bool`), not nested structured values. `maxRecordBytes` (default 64 KiB, must be `> 0`) truncates on a UTF-8 boundary with `...(truncated)`; write failures are ignored because the logging API is non-fallible. Global helpers are gated by `HAS_PROCESS && HAS_THREADS`; use `Logger.NewWithWriter` on restricted targets. `RotatingFileWriter` boxes mutable state in `^RotatingState` with a `Channel[Bool]` write lock and calls `Sync()` → `Close()` → `fs.Rename` on rotation; on platforms where `std.fs.File.Sync()` only calls `fflush` without OS `fsync`, power-loss durability is not guaranteed. No sampling or async sink.
- **HTML parser is tolerant, not a full HTML5 tree builder.** It handles comments, doctype, void/raw-text tags (`script`/`style`), RCDATA `<title>`/`<textarea>` (entities decoded, internal markup kept as text, no child elements), attributes, and common entities (`amp`, `lt`, `gt`, `quot`, `apos`, `nbsp`, plus numeric references); it does not implement implicit tag insertion, foster parenting, or the adoption agency algorithm.
- **`grove.datetime` scope.** Supported calendar range is `0001-01-01` through `9999-12-31`. Core (`--features ""`) provides fixed `Offset` (`-86400..+86400`s) and RFC 3339/HTTP-date formatting; enabling feature `datetime` embeds the IANA timezone database (`tzdb`) with DST transition resolution.
- **`grove.config.WithEnv` only overrides existing leaf paths.** Lin `0.20.x` `std.os` still has no `Environ()` enumeration; use `WithEnvKeys` or `WithEnvMap` to inject keys absent from the file. `IntStrict`/`FloatStrict`/`BoolStrict` distinguish missing (`.Ok(.None)`) from invalid (`.Err(.InvalidConfig)`), including whitespace. `LoadFiles` uses default limits. JSON config uses strict `std.json`.
- **`grove.tmpl` is intentionally small.** Supports `{{ expr }}`, `{% if/elif/else/endif %}`, `{% for x in arr %}` (with optional `else`), `{# comments #}`, `-` whitespace trim, filters (`upper`, `lower`, `trim`, `length`, `default`, `join`, `replace`, `escape`, `safe`), and `loop.index/index0/first/last/length`. It has no template inheritance/include/macros or map iteration.
- **`grove.archive` built-in ZIP and symlinks.** Grove reads/writes ZIP EOCD, central directory, and local headers itself (with opt-in streaming ZIP64 via `compress-extra`), inflating deflate with bounded `gzip.DecompressBounded` plus CRC/size checks and enforcing LFH/CD consistency and budgets. Extraction always rejects symlink entries and rejects `allowSymlinks=true` with `.Unsupported`. `PackDir` uses `fs.Lstat`/`fs.ReadLink` to reject real file symlinks, directory symlinks, and symlinked source roots with `.Unsupported`. Registry floors are `tar >=0.2.2` and `gzip >=0.3.2`.
- **`grove.testing` diagnostics.** `Eq` requires `T: Eq` (Lin primitives lack `ToString` trait impls); use `EqFormatted` with a custom formatter for structs, while primitive values are formatted via dynamic downcasts. `LoopbackServer` is gated by `HAS_NET && HAS_THREADS` and serves `MockRequest`/`MockResponse` over `127.0.0.1:0`.
- **`grove.crypto` scope.** Ed25519 only; AEAD requires 32-byte keys and uses fresh random nonces (24-byte for XChaCha20-Poly1305, 12-byte for AES-256-GCM). Decryption failures intentionally return a uniform `.InvalidInput` message; PBKDF2 rejects fewer than 10,000 iterations. `HexDecode` is strict (even length, hex digits only, no whitespace trimming).
- **Lin test discovery.** `lin test --no-cache .` does not recursively discover tests in submodule directories; run checks/tests per `src/<mod>`. `lin bench .` similarly reports zero benchmarks in this package layout — invoke `lin bench src/<mod>`.
- **Target baseline.** This release targets Lin `>=0.22.0`.

## Development Gates

```bash
lin --version   # requires >= 0.22.0
lin fetch --features full .
lin fmt --check src examples
lin check --bare --deny-warnings .
lin check --deny-warnings --features "" .
lin check --deny-warnings --include-tests .
lin check --deny-warnings --include-tests --features full .
for m in err limits http config cli datetime html tmpl testing crypto archive log web fs id csv task webview validate regex ws tls decimal kv cron schema net gm quic auth ops render; do
  lin check --deny-warnings --include-tests --features full src/$m && lin test --no-cache --features full src/$m || exit 1
done
for m in net tls gm quic auth ops archive render web ws task log; do lin test --no-cache --race --features full src/$m || exit 1; done
for ex in examples/*.lin; do lin check --deny-warnings --features full "$ex" || exit 1; done
```

All **32 modules** pass `lin fmt --check`, `lin check --deny-warnings` (native + `x86_64-linux` + `--bare` + zero-dep `--features ""`), `lin test --no-cache`, and `--race` on concurrent/IO modules. All examples (`01`–`08`) type-check cleanly under `--deny-warnings`.

## Performance Baselines

### `grove@0.10.0` New Domain Modules (`Lin 0.22.0 --opt speed --samples 3 --time 100ms`, Apple Silicon `aarch64-macos`, `0 unsafe`, `4/4` targets incl. `wasm32-wasi`)

| Benchmark | Module | Median | Mean | Throughput | B/op | allocs/op |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| `src.stdio.BenchStdioFormatAndScan` | `grove.stdio` | **5.8 us** | 6.1 us | 5.1 MB/s | 5.1 KB | 37 |
| `src.codec.BenchCodecJsonTapeValidate` | `grove.codec` | **546.2 ns** | 558.8 ns | **115.2 MB/s** | **0 B** | **0** |
| `src.codec.BenchCodecCborAndMsgpackRoundTrip` | `grove.codec` | **4.9 us** | 4.9 us | - | 1.3 KB | 24 |
| `src.codec.BenchCodecProtobufWireRoundTrip` | `grove.codec` | **817.3 ns** | 822.2 ns | - | 145 B | 5 |
| `src.db.BenchDbSelectBuildParameterized` | `grove.db` | **2.6 us** | 2.7 us | - | 1.0 KB | 11 |
| `src.db.BenchDbQuoteIdentAndOrmCheck` | `grove.db` | **495.6 ns** | 495.8 ns | - | 111 B | 3 |
| `src.security.BenchSecurityHpkeSealOpen` | `grove.security` | **976.6 us** | 977.5 us | - | **0 B** | **0** |
| `src.security.BenchSecurityHybridKemEncapsDecaps` | `grove.security` | **1.0 ms** | 1.0 ms | - | 16.5 KB | 43 |
| `src.flow.BenchFlowDiffLines` | `grove.flow` | **5.0 us** | 5.4 us | 18.1 MB/s | 2.9 KB | 22 |
| `src.flow.BenchFlowTextRopeEditUndo` | `grove.flow` | **2.4 us** | 2.4 us | - | 1.2 KB | 14 |
| `src.gui.BenchGuiVectorFillTessellate` | `grove.gui` | **5.4 us** | 5.7 us | - | 1.9 KB | 35 |
| `src.gui.BenchGuiPinyinAndLocaleNegotiate` | `grove.gui` | **90.8 us** | 90.8 us | - | 75.3 KB | 32 |

### `grove@0.9.0` Highlights (`Lin 0.22.0 --opt speed --samples 3 --time 100ms`, Apple Silicon `aarch64-macos`, `0 unsafe`)

| Benchmark | `0.8.5` (`pre_opt`) | `0.9.0` Median | Delta | Throughput | B/op | allocs/op | Notes |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| `src.log.BenchRotatingLogWrite` | 235.1 us (`17a`) | **601.6 ns** | **-99.7%** | **104.6 MB/s** | **32 B** | **1** | `BufWriter` (8 KiB) + `std.sync.RwLock` (0 `Channel[Bool](1)`) |
| `src.ws.BenchWsValidateUpgradeRequest` | 4.2 us (`19a`) | **1.2 us** | **-71.4%** | - | **110 B** | **2** | Single-pass zero-alloc ASCII-fold + RFC 6455 version/key guard |
| `src.http.BenchHttpsKeepAliveReuseGet` | 63.6 us | **39.5 us** | **-37.9%** | - | **1.9 KB** | **30** | Zero-alloc `ParseChunkSizeSlice` + `WriteAllVectored` |
| `src.http.BenchHttpKeepAliveReuseGet` | 47.7 us | **31.0 us** | **-35.0%** | - | 17.6 KB | 30 | Zero-alloc chunked framing + `WriteAllVectored` |
| `src.task.BenchTaskTtlCacheHit` | 193.0 ns | **132.6 ns** | **-31.3%** | - | **0 B** | **0** | Boxed `core.sync.SpinLock` (0 `Channel[Bool](1)`) |
| `src.log.BenchLogJsonStructured` | 1.8 us | **1.3 us** | **-28.2%** | - | 259 B | 3 | Native cooperative `Mutex[Bool]` (0 `Channel[Bool](1)`) |
| `src.schema.BenchSchemaValidateJson` | 8.6 us | **6.7 us** | **-21.7%** | **20.6 MB/s** | 1.9 KB | 15 | Updated `json-schema` + `0.22.0` GA |
| `src.web.BenchGroveSmartHttpAdapterServeHttp` | 1.05 us (`370 B / 2a`) | **871.1 ns** | **-17.2%** | - | **326 B** | **1** | Zero-alloc `ExecuteWebAppPipelineOnContext` + `@Cold` err paths |
| `src.crypto.BenchSha256_64KiB` | 20.4 us | **18.4 us** | **-10.0%** | **3.32 GB/s** | **0 B** | **0** | Hardware-accelerated SHA-256 (`0 unsafe`) |
| `src.csv.BenchCsvParseEach1kRows` | 129.5 us | **124.7 us** | **-3.7%** | **289.2 MB/s** | **0 B** | **0** | Safe SIMD `U8x16.LoadSlice` (`0 unsafe`) |

### Historical Full-Suite Baseline (`grove@0.6.2`, `Lin 0.21.3`)

Measured on 2026-12-25 with isolated official **Lin 0.21.3** (`aarch64-macos`, Apple M6, quiet solo run) on `grove@0.6.2`, `--samples 5`, `--time 200ms` via `lin bench ./src/... --time 200ms --samples 5` (all **57** `@Bench` entries across **23** modules, unfiltered; compared against `Lin 0.21.0` baseline where matched):

| Benchmark | `0.21.0` Median | `0.21.3` Median | +/- | Throughput | `0.21.3` B/op | allocs/op | Speedup |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `src.archive.BenchZipRoundTrip` | 722.5 us | 784.0 us | 11.1% | 19.9 MB/s | 455.1 KB | 152 | 0.92× |
| `src.archive.BenchTarGzRoundTrip` | 447.0 us | 469.1 us | 1.7% | 33.3 MB/s | 695.2 KB | 103 | 0.95× |
| `src.archive.BenchZipPack` | 592.1 us | 599.7 us | 0.9% | 26.1 MB/s | 407.5 KB | 96 | 0.99× |
| `src.archive.BenchZipUnpack` | 132.1 us | 142.7 us | 3.5% | 109.5 MB/s | 47.6 KB | 56 | 0.93× |
| `src.cli.BenchCliParseAndRenderPanelTable` | 7.85 us | 13.0 us | 11.1% | 1.5 MB/s | 1.9 KB | 17 | 0.60× |
| `src.config.BenchConfigParseMergeAndGet` | - | 228.3 us | 7.9% | 1.3 MB/s | 27.9 KB | 309 | new |
| `src.config.BenchConfigLookupHotPath` | - | 10.0 us | 0.2% | - | 670 B | 12 | new |
| `src.cron.BenchCronParseAndNextN` | - | 7.4 us | 7.4% | - | 449 B | 10 | new |
| `src.cron.BenchCronScheduleNextN` | - | 2.8 us | 0.1% | - | 128 B | 2 | new |
| `src.crypto.BenchSha256_64KiB` | 223.2 us | 186.4 us | 7.8% | 335.4 MB/s | 102 B | 2 | 1.20× |
| `src.crypto.BenchXChaCha20EncryptDecrypt_4KiB` | 257.0 us | 118.0 us | 0.3% | 33.1 MB/s | 12.3 KB | 8 | 2.18× |
| `src.crypto.BenchSha256File1MB` | 3.02 ms | 3.0 ms | 0.3% | 335.9 MB/s | 32.1 KB | 3 | 1.01× |
| `src.csv.BenchCsvParse1kRows` | 997.9 us | 1.4 ms | 0.9% | 25.9 MB/s | 119.0 KB | 2009 | 0.71× |
| `src.csv.BenchCsvParseEach1kRows` | 204.2 us | 204.8 us | 46.8% | 176.0 MB/s | 267 B | 6 | 1.00× |
| `src.datetime.BenchDatetimeParseAndZoneConvert` | - | 22.3 us | 0.6% | 1.0 MB/s | 1.5 KB | 48 | new |
| `src.datetime.BenchDatetimeResolveLocalDst` | - | 2.7 us | 0.8% | - | 0 B | 0 | new |
| `src.decimal.BenchDecimalCalcAndFormat` | - | 12.8 us | 9.3% | - | 658 B | 22 | new |
| `src.decimal.BenchDecimalArithmeticRound` | - | 6.2 us | 0.3% | - | 352 B | 12 | new |
| `src.fs.BenchFsGlobMatch1k` | 276.8 us | 273.7 us | 15.7% | - | 0 B | 0 | 1.01× |
| `src.html.BenchHtmlParseDocument` | 474.0 us | 711.9 us | 12.5% | 5.6 MB/s | 154.0 KB | 891 | 0.67× |
| `src.html.BenchHtmlSelectDescendant` | 405.1 us | 551.7 us | 0.4% | - | 43.0 KB | 647 | 0.73× |
| `src.http.BenchHttpKeepAliveReuseGet` | 58.55 us | 71.3 us | 4.0% | - | 17.9 KB | 33 | 0.82× |
| `src.http.BenchHttpNewConnectionGet` | 110.2 us | 128.6 us | 15.1% | - | 35.0 KB | 35 | 0.86× |
| `src.http.BenchHttpsKeepAliveReuseGet` | 104.4 us | 91.4 us | 7.6% | - | 2.7 KB | 60 | 1.14× |
| `src.http.BenchHttpsNewConnectionGet` | 14.68 ms | 5.3 ms | 6.1% | - | 50.1 KB | 671 | 2.77× |
| `src.id.BenchIdUuidV7Generate` | 2.27 us | 3.3 us | 0.8% | - | 145 B | 4 | 0.69× |
| `src.kv.BenchKvPut256B` | - | 2.5 us | 3.6% | 97.8 MB/s | 368 B | 2 | new |
| `src.kv.BenchKvGet256B` | - | 2.8 us | 2.1% | 88.4 MB/s | 304 B | 2 | new |
| `src.log.BenchLogDisabledLevelFastPath` | 22.90 ns | 23.4 ns | 10.6% | - | 0 B | 0 | 0.98× |
| `src.log.BenchLogJsonStructured` | 2.34 us | 2.7 us | 0.7% | - | 224 B | 2 | 0.87× |
| `src.log.BenchLogJsonStructuredWithFieldBuild` | 4.17 us | 5.0 us | 1.1% | - | 351 B | 6 | 0.83× |
| `src.log.BenchLogPrettyStructured` | 2.22 us | 2.6 us | 0.2% | - | 224 B | 2 | 0.85× |
| `src.log.BenchRotatingLogWrite` | 241.2 us | 235.2 us | 0.9% | 0.3 MB/s | 1.3 KB | 21 | 1.03× |
| `src.regex.BenchRegexCompileAndMatch` | - | 235.7 us | 0.6% | 0.3 MB/s | 17.5 KB | 314 | new |
| `src.regex.BenchRegexFindAllPrecompiled` | - | 4.8 ms | 5.0% | 0.2 MB/s | 319.9 KB | 6487 | new |
| `src.schema.BenchSchemaCompile` | - | 291.6 us | 4.3% | 1.8 MB/s | 32.2 KB | 295 | new |
| `src.schema.BenchSchemaValidateJson` | - | 58.2 us | 0.3% | 2.4 MB/s | 4.4 KB | 58 | new |
| `src.task.BenchTaskTtlCacheHit` | 265.31 ns | 282.2 ns | 4.9% | - | 0 B | 0 | 0.94× |
| `src.tls.BenchTlsVerifyPeerPinning` | - | 2.6 us | 0.7% | 101.5 MB/s | 96 B | 2 | new |
| `src.tls.BenchTlsCertStoreResolve` | - | 2.6 us | 0.9% | - | 84 B | 4 | new |
| `src.tmpl.BenchTmplRenderList100` | 129.6 us | 135.5 us | 5.2% | - | 12.4 KB | 211 | 0.96× |
| `src.validate.BenchValidateSanitizeAndCase1k` | 492.1 us | 507.9 us | 9.3% | - | 23.6 KB | 1007 | 0.97× |
| `src.web.BenchWebDispatchJsonRoute` | 6.34 us | 9.2 us | 2.3% | - | 1.1 KB | 11 | 0.69× |
| `src.web.BenchWebDispatchParamRoute` | 14.98 us | 21.5 us | 2.3% | - | 3.4 KB | 29 | 0.70× |
| `src.web.BenchWebMiddlewareChain` | 18.07 us | 23.4 us | 1.1% | - | 2.5 KB | 32 | 0.77× |
| `src.web.BenchWebStaticFileServe` | 21.52 us | 24.4 us | 7.1% | 20.0 MB/s | 1.9 KB | 14 | 0.88× |
| `src.web.BenchWebDispatchNotFound` | 12.99 us | 18.3 us | 0.5% | - | 2.9 KB | 25 | 0.71× |
| `src.web.BenchParseMultipart64KB` | 134.7 us | 137.3 us | 1.5% | 457.0 MB/s | 65.8 KB | 25 | 0.98× |
| `src.web.BenchFormatParseSse100` | 116.0 us | 117.9 us | 1.0% | - | 25.8 KB | 110 | 0.98× |
| `src.web.BenchWebRangeAndEtag304` | 59.22 us | 66.2 us | 6.3% | - | 11.1 KB | 35 | 0.89× |
| `src.webview.BenchWebViewInvokeDispatch` | 1.58 us | 2.1 us | 8.5% | - | 0 B | 0 | 0.75× |
| `src.webview.BenchDispatchBinary64K` | 7.61 us | 8.0 us | 1.6% | - | 64.0 KB | 2 | 0.95× |
| `src.webview.BenchEmitNoSub` | 78.95 ns | 78.9 ns | 0.2% | - | 0 B | 0 | 1.00× |
| `src.webview.BenchMetricsSnapshot` | 12.78 ns | 13.0 ns | 21.6% | - | 0 B | 0 | 0.98× |
| `src.webview.BenchEmbeddedAssetHit` | 6.49 us | 7.0 us | 0.4% | - | 577 B | 13 | 0.93× |
| `src.ws.BenchWsPreEncodeDecodeText1KiB` | - | 4.6 us | 0.5% | 211.0 MB/s | 2.3 KB | 4 | new |
| `src.ws.BenchWsValidateUpgradeRequest` | - | 23.7 us | 0.2% | - | 1.0 KB | 34 | new |

## License

Apache-2.0
