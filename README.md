# grove

Pure-Lin batteries-included standard extension kit for Lin: structured logging, HTTP/HTTPS client with Keep-Alive pooling, a safe web framework, unified configuration, CLI toolkit, image I/O and text rendering, datetime, HTML DOM/selectors, templates, rich test assertions/fixtures, high-level crypto primitives, and safe archive utilities — built on one error model and one set of conservative safety limits.

面向 Lin 的纯 Lin 一站式高层开发套件：结构化日志、带 Keep-Alive 连接池的 HTTP/HTTPS 客户端、安全 Web 框架、统一配置加载、CLI 工具箱、图像处理与文字渲染、日期时间、HTML DOM/选择器、模板引擎、富诊断测试断言/夹具、高层密码学原语与安全归档工具，共享统一的错误模型与保守的安全上限。

> Status: `0.5.0` — **26 modules / exact 16/16 direct pure-Lin deps** (`err`, `limits`, `http`, `config`, `cli`, `datetime`, `html`, `tmpl`, `testing`, `crypto`, `archive`, `log`, `web`, `fs`, `id`, `csv`, `task`, `webview`, `validate`, `regex`, `ws`, `tls`, `decimal`, `kv`, `cron`, `schema`). Pure Lin: no FFI, no `curl`/`stty` subprocesses, no `std.ffi`/`@Extern`/`@Link` in non-test source. In `0.5.0`, four vertical modules (`img`, `xlsx`, `xml`, `gm`) moved back to their standalone pure-Lin repos (`-5` heavy deps), while `grove.cron` (`lin-community/cron`) and `grove.schema` (`lin-community/json-schema`), zero-dep `RateLimiter`/`CircuitBreaker` (`grove.task`), zero-dep `FindFreePort`/`WaitPortReady` (`grove.testing`), and `grove.ws` timeout/header fixes + pre-encoded broadcast APIs were added. All non-test source files are semantically modularized at `<= 600` lines.

## Migration (`0.4.x` → `0.5.0`)

Four vertical modules were extracted so `grove` stays lean (`28/19 → 26/16`). Their standalone pure-Lin repositories continue to be maintained independently:

| Removed module | Removed dep(s) | Direct replacement |
| :--- | :--- | :--- |
| `grove.img` | `image`, `font` | `lin-community/image` + `lin-community/draw2d` (includes `@NoGC` SDF `*AA` & 5×7 bitmap text) |
| `grove.xlsx` | `xlsx` | `lin-community/xlsx` |
| `grove.xml` | `xml` | `lin-community/xml` |
| `grove.gm` | `gm` | `lin-community/gm` (SM2/SM3/SM4) |

## Installation

Requires Lin `>=0.21.0`; validated with official Lin `0.21.0`. Grove is a pure-Lin package: every transitive dependency is pure Lin and every direct dependency resolves from the public registry (exact 16/16 direct dependencies).

```toml
[dependencies]
"lin-community/grove" = ">=0.5.0"
```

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
| `grove.archive` | Safe ZIP/TAR/TAR.GZ/GZIP detect/list/pack/extract with path validation and byte/entry budgets; built-in pure-Lin ZIP codec and real `fs.Lstat` symlink rejection |
| `grove.log` | Zero-external-dependency structured logger: `Logger`/`Level`/`Field`/`LogOptions`, Pretty terminal output (compact timestamp, fixed 5-char semantic badges, soft `key=value`, `NO_COLOR` aligned) and strict NDJSON, immutable `With`, 8-coroutine safe |
| `grove.web` | FastAPI/Flask-style web framework on `router` + `std.http.Server`: `App`/`Group`/`Context`, `HEAD`/`OPTIONS`, zero-port `App.Dispatch`, `Start`/`Serve`/`RunningServer`, middleware (`AccessLog`, `RequestId`, `SecurityHeaders`, strict `CORS`, `BodyLimit`, `Recovery`, `Gzip`, `BearerAuth`, `BasicAuth`, bounded `RateLimit`), `HealthHandler`, secure static files, 10 MiB body cap, hidden internal errors |
| `grove.fs` | Pure Sans-IO DP `GlobMatch` (zero ReDoS) + `HAS_FS` `WriteAtomic`/`WriteTextAtomic` (C13), symlink-safe `WalkDir`/`CopyDir`, and idempotent `TempDir` |
| `grove.id` | OS CSPRNG monotonic `UuidV7`, `UuidV4`, `Ulid`, unbiased rejection-sampled `NanoId`/`NanoIdWithAlphabet`, `SecureToken`, `@NoGC` `IsValidUuid`/`IsValidUlid` |
| `grove.csv` | Pure Sans-IO strict RFC 4180 CSV/TSV `Parse`/`ParseWith`/`ParseRecords`/`Encode`/`EncodeWith`/`EncodeRowInto` |
| `grove.task` | Fixed worker pool `MapConcurrent`, lock-free backoff `Retry`, monotonic `TtlCache[V]` (LRU + expiry), token-bucket `RateLimiter`, three-state `CircuitBreaker`, and counting `Semaphore` |
| `grove.webview` | 100% pure-Lin WebView shell core (renamed from `grove.desktop`): fail-closed `Capability`, 256-bit `LaunchToken`, loopback Host/Origin checks, `SseGuarded` event bus, zero-Base64 binary IPC, embedded assets (`Range 206`/`ETag 304`), `ApprovalHook`, `CancelCommand`, atomic `Metrics()`, `WebViewDriver` + `WindowController`, `WebViewApp`, `MockWebViewDriver` |
| `grove.validate` | Pure Sans-IO `IsEmail`/`IsHttpUrl`/`IsIpv4`/`IsIpv6`/`IsAsciiAlphaNum`, Windows-safe `SanitizeFilename`, `Slugify`, case converters, `MaskEmail`/`MaskPhone`/`MaskSecret` |
| `grove.regex` | Bounded linear-time Thompson NFA regex (`RegexLimits`, `Preset`, `CompiledRegex`, `MatchPreset`) |
| `grove.ws` | Fail-closed RFC 6455 WebSocket (`WsLimits` with separate `readTimeoutMs`/`writeTimeoutMs`, `DialOptions` forwarding `headers` with `tlsPolicy`, `PreEncodeServerText`/`Binary`, `SendBinarySlice`, `SendPreEncoded*`, `SendPong`, `Set*TimeoutMs`, `Shutdown`, `Raw`) over `std.tls` |
| `grove.tls` | TLS policy, mTLS (`std.crypto.PrivateKey.ParsePem`), `CertBundle`, `CertProvider`/`TlsTransport` traits, P8 lock-free `HotReloadCertStore`, `SessionTicketCache`, `VerifyPeerPinning`, loopback-only `GenerateLocalDevCert` |
| `grove.decimal` | Arbitrary-precision `Decimal`/`BigInt` aliases, `ParseDecimal`, `ParseBigInt`, `RoundHalfEven`, `FormatMoney` |
| `grove.kv` | Embedded CRC32C-verified append-only key/value store facade (`Store`: `Open`, `OpenWith`, `Put`/`PutString`, `Get`/`GetString`, `Delete`, `Has`, `Keys`, `Len`, `Compact`, `Sync`, `Close`; `HAS_FS`) backed by `lin-community/kv` |
| `grove.cron` | Thin pure-Lin cron expression parser, deterministic next-run evaluator, and explicit-whitelist `Scheduler` (`Parse`, `ParseWithOffset`, `NextAfter`, `NextN`, `MatchesAt`, `NewScheduler`) backed by `lin-community/cron` |
| `grove.schema` | Thin pure-Lin JSON Schema Draft 2020-12 compiler, strict validator, and RFC 6901 pointer resolver (`Compile`, `Validate`, `ValidateJson`, `ValidateText`, `ResolvePointer`) backed by `lin-community/json-schema` |

Some APIs are target-gated by `BuildTarget`: `grove.http` and `grove.web` require `HAS_NET` (and `grove.web` also `HAS_THREADS`); `grove.config` file loading, `grove.img` `Open`/`Save`/`LoadFont`, and `grove.limits.ReadFileBounded` require `HAS_FS`; `grove.config.WithEnv*` process-env helpers require `HAS_PROCESS`; `grove.log` global helpers (`SetDefault`, top-level `Trace`/`Debug`/`Info`/`Warn`/`Error`) require `HAS_PROCESS && HAS_THREADS` (`Logger.NewWithWriter` remains usable on every target); `grove.testing.LoopbackServer` requires `HAS_NET && HAS_THREADS`. `grove.testing.TempWorkspace` and `grove.archive` file helpers use `std.fs` directly at runtime.

## What's New in 0.3.0

- **Structured logging (`grove.log`)**: zero-external-dependency `Logger` with `Level` (`Trace`/`Debug`/`Info`/`Warn`/`Error`, `Parse`/`Name`/`Rank`), variadic `...Field` helpers (`Str`/`Int`/`Float`/`Bool`/`Err`), `LogOptions` (`Default`/`Json`, `color`, `utc`/`offsetSec`, `maxRecordBytes` default 64 KiB), immutable `With`/`WithFields`/`WithLevel`, `LogFields`, and gated global shortcuts. Pretty output renders a dark-gray compact `HH:MM:SS.mmm` timestamp, a fixed 5-byte semantic badge (`TRACE` gray / `DEBUG` cyan / `INFO` green / `WARN` yellow / `ERROR` bold red), escaped single-line message, and soft-colored `key=value` fields; `NO_COLOR=1` or `color=false` degrades to plain text with identical column alignment. JSON mode emits strict single-line NDJSON: key dedup (last value wins, reserved `time`/`level`/`msg` moved under `field.*`), `NaN`/`±Inf` → `null`, control-byte escaping, UTF-8-safe `maxRecordBytes` truncation, and whole-record writes under a lock so concurrent coroutines never interleave.
- **Web framework (`grove.web`)**: built on pure-Lin `router` and the official `std.http.Server` handle. `App`/`Group` route registration (`GET`/`POST`/`PUT`/`PATCH`/`DELETE`), middleware chains, `Context` (`Method`/`Path`/`Param`/`Query`/`Header`/`BodyJson`/`SetHeader`/`Text`/`Html`/`Json`/`JsonRaw`/`Bytes`/`Redirect`/`NoContent`), zero-port `App.Dispatch(TestRequest)`, and real `Start()`/`Serve()` with `RunningServer.Close()` (<500 ms, idempotent). Built-in `RequestIdMiddleware`, `AccessLogMiddleware(logger)`, `SecurityHeadersMiddleware`, strict `CorsMiddleware` (wildcard `*` never combined with `Allow-Credentials`), `BodyLimitMiddleware`, and `RecoveryMiddleware`. Defaults: `exposeInternalErrors=false`, 10 MiB body cap → `413`, static directory serving via `fs.Lstat`/`fs.ReadLink` rejecting traversal/encoded traversal/NUL/backslash/drive colons/symlinks and never listing directories.
- **HTTP Keep-Alive pool + Lin 0.20 transport (`grove.http`)**: `PoolOptions` (`enabled`, `maxIdlePerHost`, `maxIdleTotal`, `idleTimeoutMs`), `ClientOptions.pool`, `Client.CloseIdleConnections()`, `Client.IdleConnectionCount()`. Pool keys isolate scheme/host/port/TLS verification/custom CA hash/socket timeouts; only known-framing HTTP/1.1 connections are reused (`Connection: close`, HTTP/1.0 without keep-alive, and close-delimited bodies are never pooled); stale-connection retry is limited to one transparent attempt for `GET`/`HEAD`/`OPTIONS`, and `POST`/`PUT`/`PATCH`/`DELETE` are never replayed. Strict `std.json.JsonValue.Parse` rejects duplicate keys, trailing commas, raw control bytes, and trailing garbage — `import yaml` is gone from `src/http`. Transport uses `net.Resolve` + `TcpStream.ConnectWith`, `io.WriteAll`, zero-copy `tcp.Read`, and bracketed IPv6 (`[::1]`).
- **Image text rendering (`grove.img`)**: zero-dependency 5×7 ASCII bitmap font covering printable `0x20..0x7E` (`MeasureAsciiText`, `Canvas.DrawAsciiText`, `Image.DrawAsciiText`; integer scale clamped `1..16`, SrcOver, clip-safe, non-ASCII → `?`). TrueType/OpenType via `lin-community/font >=0.1.1`: `LoadFont` (bounded by limits, `HAS_FS`), `LoadFontBytes`, `MeasureText`, `Canvas.DrawText`, `Image.DrawText` using smooth per-pixel alpha-coverage anti-aliasing (SrcOver), top-left layout box matching `MeasureText` for exact centering/right alignment, structured errors, and safe clipping. Shape/Canvas hot paths stay at `0 B/op` and `0 allocs/op`.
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
- **Previously in 0.3.2**: strict `ParamIntStrict`/`QueryIntStrict`/`QueryIntOr`/`QueryBoolOr`, weak `ETag`/`304`, single-byte `Range` `206`/`416`, zero-glue `AppendSseEvent`, pre-allocated `ReadFileBounded`, byte-cursor `ParseSseStream`, and call-local glyph raster cache in `grove.img`.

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
import grove.err
import grove.img

pub fun Main() -> I64 ! err.GroveError {
	var c = try img.Canvas.New(256, 160, img.Color.Black())
	c.FillLinearGradient(0, 0, 256, 160, img.Color.Rgb(30, 50, 120), img.Color.Rgb(220, 120, 40), true)
	c.FillRoundedRect(24, 24, 208, 112, 20, img.Color.Rgba(20, 24, 32, 210))
	c.DrawLineAA(32.0, 128.0, 224.0, 32.0, img.Color.Rgb(255, 190, 60))
	c.DrawAsciiText(40, 64, "GROVE 0.2", 2, img.Color.White())
	let out = try c.IntoImage()
	try out.Save("canvas.png")
	Println("saved canvas.png")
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
		let obj: Map[String, json.JsonValue] = [:]
		obj.Set("status", json.JsonValue.Str("ok"))
		ctx.Json(200, json.JsonValue.Obj(obj))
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
import grove.http as gh // avoids `std.http` alias collision on Lin 0.20.2 + tls 0.2.0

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
import grove.http as gh // avoids `std.http` alias collision on Lin 0.20.2 + tls 0.2.0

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

### Image + Datetime + HTML + Template

```lin
import grove.datetime
import grove.html
import grove.img
import grove.tmpl

pub fun Main() -> I64 {
	let im = match img.Image.New(64, 64, img.Color.White()) {
		.Ok(v) => v.FillRect(8, 8, 48, 48, img.Color.Red()).DrawCircle(32, 32, 20, img.Color.Blue()).DrawAsciiText(10, 24, "G", 3, img.Color.White())
		.Err(e) => {
			Println(e.ToString())
			return 1
		}
	}
	match im.Save("out.png") {
		.Ok(_) => .()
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

For AI-assisted coding, see [`llms.txt`](llms.txt) (compact verified API signatures and recipes). Export full generated docs per module:

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|datetime|html|tmpl|testing|crypto|archive|log|web|fs|id|csv|task|webview|validate|regex|ws|tls|decimal|kv|cron|schema
```

## Known Limitations

- **`grove.img` text scope.** `DrawAsciiText` is a single-line 5×7 bitmap font covering printable ASCII `0x20..0x7E` (scale clamped `1..16`; other bytes render as `?`). TrueType/OpenType text via `LoadFont`/`LoadFontBytes`/`MeasureText`/`DrawText` is single-line only (no shaping, kerning, ligatures, bidi, or wrapping) and relies on `lin-community/font >=0.1.1`; missing glyphs advance without panicking. `Canvas.IntoImage` consumes the canvas; use `ToImage` for a non-consuming copy.
- **HTTP/1.1 scope only.** No HTTP/2, HTTP/3, proxy support, chunked request uploads, or persistent/on-disk cookies. Cookies are opt-in in-memory (`ClientOptions.enableCookies`). Redirects are capped by `maxRedirects`; cross-origin redirects drop `Authorization` and `Cookie`. The Keep-Alive pool reuses only known-framing HTTP/1.1 responses, never `close-delimited` or `Connection: close` connections, and never replays non-idempotent methods. JSON decoding is strict `std.json` (duplicate keys, trailing commas, raw control bytes, and trailing garbage rejected); `grove.http` has no YAML dependency.
- **`grove.web` scope.** No ORM, session store, OpenAPI generation, HTTP/2, WebSocket, or ACME; responses are fully buffered in memory and capped by `maxBodyBytes` (default 10 MiB → `413`). `SseResponse` emits batch SSE frames (for long-lived streaming, use `std.http.OpenStream` / `TlsStream` + `io.BufReader`). `Static`, `StaticSpa`, and `SendFile` support weak `ETag`/`If-None-Match` (`304`) and single-byte `Range` (`206`/`416`), while multi-range `multipart/byteranges` falls back to `200 OK` per RFC 9110 §14.2. Because `std.http.Response.headers` in Lin `0.20.2` is a single-valued `Map[String, String]` (and rejects CR/LF), the real `std.http.Server` wire path emits only the last `Set-Cookie` header when `SetCookie` is called multiple times (never comma-joined or CRLF-smuggled); `App.Dispatch` preserves every `Set-Cookie` value in `TestResponse.cookies`. Static serving and `StaticSpa` never list directories and reject traversal, encoded traversal, backslashes, NUL/control bytes, drive colons, and symbolic links (including symlinked roots). CORS rejects `allowCredentials=true` combined with `"*"`. Internal errors and panics are hidden unless `exposeInternalErrors=true`. `RunningServer.Close()` closes the official `std.http.Server` handle and joins the accept loop.
- **`grove.log` scope.** Zero external dependencies; `Pretty` and strict single-line `Json` (NDJSON) only. `Field` is a flat key/value record (raw JSON scalars for `Int`/`Float`/`Bool`), not nested structured values. `maxRecordBytes` (default 64 KiB, must be `> 0`) truncates on a UTF-8 boundary with `...(truncated)`; write failures are ignored because the logging API is non-fallible. Global helpers are gated by `HAS_PROCESS && HAS_THREADS`; use `Logger.NewWithWriter` on restricted targets. `RotatingFileWriter` boxes mutable state in `^RotatingState` with a `Channel[Bool]` write lock and calls `Sync()` → `Close()` → `fs.Rename` on rotation; note **C17 (`#ISSUE-065`)**: on Linux `0.20.2`, `std.fs.File.Sync()` only calls `fflush` (no FFI `fsync`), so power-loss durability is not guaranteed on Linux. No sampling or async sink.
- **HTML parser is tolerant, not a full HTML5 tree builder.** It handles comments, doctype, void/raw-text tags (`script`/`style`), RCDATA `<title>`/`<textarea>` (entities decoded, internal markup kept as text, no child elements), attributes, and common entities (`amp`, `lt`, `gt`, `quot`, `apos`, `nbsp`, plus numeric references); it does not implement implicit tag insertion, foster parenting, or the adoption agency algorithm.
- **`grove.datetime` uses fixed offsets only.** Supported range is `0001-01-01` through `9999-12-31`; there is no IANA timezone database or DST handling. `Offset` is a fixed `-86400..+86400` seconds value.
- **`grove.config.WithEnv` only overrides existing leaf paths.** Lin `0.20.x` `std.os` still has no `Environ()` enumeration; use `WithEnvKeys` or `WithEnvMap` to inject keys absent from the file. `IntStrict`/`FloatStrict`/`BoolStrict` distinguish missing (`.Ok(.None)`) from invalid (`.Err(.InvalidConfig)`), including whitespace. `LoadFiles` uses default limits. JSON config uses strict `std.json`.
- **`grove.tmpl` is intentionally small.** Supports `{{ expr }}`, `{% if/elif/else/endif %}`, `{% for x in arr %}` (with optional `else`), `{# comments #}`, `-` whitespace trim, filters (`upper`, `lower`, `trim`, `length`, `default`, `join`, `replace`, `escape`, `safe`), and `loop.index/index0/first/last/length`. It has no template inheritance/include/macros or map iteration.
- **`grove.img` decode limits.** PNG IHDR dimensions and the decompressed IDAT scanline cap are pre-validated before decoding; JPEG/WebP frame dimensions are parsed from headers and validated before decoding. Encoded input size is always capped by `lim.maxBytes`. (`png 0.1.1` has no `DecodeWithLimit`, so Grove pre-checks IDAT via `gzip.ZlibDecompressWithLimit`.)
- **`grove.archive` built-in ZIP and symlinks.** Grove reads/writes ZIP EOCD, central directory, and local headers itself (no `zip` dependency), inflating deflate with bounded `gzip.DeflateDecompressWithLimit` plus CRC/size checks and enforcing LFH/CD consistency and budgets. Extraction always rejects symlink entries and rejects `allowSymlinks=true` with `.Unsupported`. `PackDir` now uses `fs.Lstat`/`fs.ReadLink` to reject real file symlinks, directory symlinks, and symlinked source roots with `.Unsupported`. `tar >=0.1.8` and `gzip >=0.2.3` are the registry floors.
- **`grove.testing` diagnostics.** `Eq` requires `T: Eq` (Lin primitives lack `ToString` trait impls, see `LIN_ISSUES.md#ISSUE-042`); use `EqFormatted` with a custom formatter for structs, while primitive values are formatted via dynamic downcasts. `LoopbackServer` is gated by `HAS_NET && HAS_THREADS` and serves `MockRequest`/`MockResponse` over `127.0.0.1:0`.
- **`grove.crypto` scope.** Ed25519 only; AEAD requires 32-byte keys and uses fresh random nonces (24-byte for XChaCha20-Poly1305, 12-byte for AES-256-GCM). Decryption failures intentionally return a uniform `.InvalidInput` message; PBKDF2 rejects fewer than 10,000 iterations. `HexDecode` is strict (even length, hex digits only, no whitespace trimming).
- **Lin test discovery.** `lin test --no-cache .` does not recursively discover tests in submodule directories; run checks/tests per `src/<mod>`. `lin bench .` similarly reports zero benchmarks in this package layout — invoke `lin bench src/<mod>`.
- **Target baseline.** This release targets Lin `>=0.20.0` (verified on official `0.20.2`); no Lin `0.21`-dev-only APIs are used.

## Development Gates

```bash
lin --version   # verified on official 0.20.2
lin fetch .
lin fmt --check .
lin check --deny-warnings .
lin check --bare --deny-warnings .
for m in err limits http config cli datetime html tmpl testing crypto archive log web fs id csv task webview validate regex ws tls decimal kv cron schema; do
  lin check --deny-warnings src/$m && lin test --no-cache -v src/$m || exit 1
done
for m in http crypto testing archive cli log web id task webview ws tls kv cron schema; do lin test --no-cache --race -v src/$m || exit 1; done
for m in img html tmpl crypto archive cli log http web; do lin bench src/$m --time 200ms --samples 5 || exit 1; done
for ex in examples/*.lin; do lin check --deny-warnings "$ex" || exit 1; done
```

Current suite expectations (Lin 0.20.2, 2026-12-23): **217 tests** across 14 modules — `err` 4, `limits` 7, `http` 27, `config` 16, `cli` 23, `img` 26, `datetime` 14, `html` 11, `tmpl` 17, `testing` 11, `crypto` 12, `archive` 13, `log` 8, `web` 28. Race gate covers **8 modules** (**148 tests**): `http` 27, `img` 26, `crypto` 12, `testing` 11, `archive` 13, `cli` 23, `log` 8, `web` 28. Seven examples (`01`–`07`) type-check under `--deny-warnings`.

## Performance Baselines

Measured on 2026-12-23 with isolated official **Lin 0.20.2** (`aarch64-macos`), `--samples 5`, `--time 200ms`, per module (`lin bench src/<mod>`). Ranges below combine the C-0/C-1/C-2 verification runs; those runs overlapped with other concurrent workspace jobs, so wall times (especially memory-bandwidth-heavy `img` and TLS handshakes) vary noticeably with host load. Re-run the same command on a quiet target host to refresh baselines; treat alloc metrics as the stable regression signal.

```bash
for m in img html tmpl crypto archive cli log http web; do
  lin bench src/$m --time 200ms --samples 5
done
```

| Benchmark | Module | Median | B/op | allocs/op | Notes |
| :--- | :--- | ---: | ---: | ---: | :--- |
| `BenchLogDisabledLevelFastPath` | `log` | 27.6–31.4 ns | 0 B | 0 | disabled level short-circuit (<50 ns target) |
| `BenchLogPrettyStructured` | `log` | 5.3 us | 223–225 B | 2 | Pretty, color on, 5 fields |
| `BenchLogJsonStructured` | `log` | 4.3–5.1 us | 224 B | 2 | NDJSON, prebuilt fields (borderline <5 us target) |
| `BenchLogJsonStructuredWithFieldBuild` | `log` | 5.7 us | 304 B | 5 | NDJSON including per-call field constructors |
| `BenchHttpKeepAliveReuseGet` | `http` | 216–249 us | 40.4 KB | 244 | loopback HTTP GET, reused connection |
| `BenchHttpNewConnectionGet` | `http` | 270–319 us | 40.6 KB | 240 | fresh connection per request |
| `BenchHttpsKeepAliveReuseGet` | `http` | 0.48–0.66 ms | 46.5 KB | 403 | loopback TLS 1.3 GET, reused connection |
| `BenchHttpsNewConnectionGet` | `http` | 16.7–22.5 ms | 1.1 MB | ~5300 | fresh TLS handshake per request (~30× slower) |
| `BenchCanvas200Shapes512` | `img` | 8.6–10.2 ms | 0 B | 0 | in-place Canvas batch drawing (zero-copy hot path) |
| `BenchFillLinearGradient512` | `img` | 10.7–22.2 ms | 0 B | 0 | host-load sensitive, still zero-alloc |
| `BenchDrawAsciiText512` | `img` | 1.9–3.4 ms | 0 B | 0 | two ASCII lines (scale 2/3) + fill |
| `BenchDrawTextTrueType512` | `img` | 10.5–12.4 ms | 361.2 KB | 2548–2565 | two smooth-AA TrueType lines |
| `BenchResizeBilinear256To128` | `img` | 2.1–2.3 ms | 67.2 KB | 8 | bilinear resize |
| `BenchPngRoundTrip256` | `img` | 107–160 ms | 15.5 MB | 13344 | encode + decode round-trip |
| `BenchHtmlParseDocument` | `html` | 632–719 us | — | 891 | document parse (B/op not recorded in C-1 run) |
| `BenchHtmlSelectDescendant` | `html` | 495 us | — | — | descendant selector |
| `BenchTmplRenderList100` | `tmpl` | 877–879 us | 168.4 KB | 1916 | list render |
| `BenchSha256_64KiB` | `crypto` | 4.4–4.5 ms | 0 B | 0 | see dependency-publication caveat below |
| `BenchXChaCha20EncryptDecrypt_4KiB` | `crypto` | 1.1 ms | 106.5 KB | 168 | encrypt + decrypt |
| `BenchZipRoundTrip` | `archive` | 10.3–11.6 ms | — | 384 | built-in ZIP + published `gzip` (see caveat) |
| `BenchTarGzRoundTrip` | `archive` | 4.4 ms | — | — | tar + gzip round-trip |
| `BenchCliParseAndRenderPanelTable` | `cli` | 8.6–9.1 us | 1.9 KB | 17–18 | parse + Panel/Table render |
| `BenchWebDispatchJsonRoute` | `web` | 14.0 us | 2.3 KB | 20 | zero-port `App.Dispatch` JSON route |
| `BenchWebDispatchParamRoute` | `web` | 14.3 us | 2.7 KB | 23 | `:id` + query param route |
| `BenchWebMiddlewareChain` | `web` | 27.2 us | 3.2 KB | 35 | RequestId + SecurityHeaders + AccessLog (NDJSON) |
| `BenchWebStaticFileServe` | `web` | 54.1 us | 68.9 KB | 37 | 512-byte file, `Lstat` walk + bounded read (9.0 MB/s) |
| `BenchWebDispatchNotFound` | `web` | 11.8 us | 2.2 KB | 19 | synthesized JSON 404 |
| `BenchParseMultipart64KB` | `web` | 809.8 us | 65.8 KB | 25 | 64 KiB multipart parse (77.5 MB/s) |
| `BenchFormatParseSse100` | `web` | 2.1 ms | 99.9 KB | 1020 | 100 SSE events format + `http.ParseSseStream` |
| `BenchRotatingLogWrite` | `log` | 896.0 us | 1.1 KB | 17 | locked write + `Sync()` + 64 KiB C13 rotation |
| `BenchSha256File1MB` | `crypto` | 311.9 ms | 32.1 KB | 3 | 1 MiB streaming SHA-256 (O(1) 32 KiB buffer) |

### `0.3.2` Ergonomics & Perf Before vs After (same-host Lin 0.20.2, `aarch64-macos`, `--samples 5 --time 200ms`)

| Benchmark | Module | Before (Median / B/op / allocs) | After (Median / B/op / allocs) | Delta |
| :--- | :--- | ---: | ---: | :--- |
| `BenchWebStaticFileServe` | `web` | 187.1 us / 70.3 KB / 51 | **84.3 us / 6.0 KB / 43** | **2.2× faster, 11.7× less B/op** (`ReadFileBounded` + zero-split path check) |
| `BenchFormatParseSse100` | `web` | 1.8 ms / 99.9 KB / 1020 | **317.7 us / 25.8 KB / 111** | **5.7× faster, 3.9× less B/op, 9.2× fewer allocs** (`AppendSseEvent` + byte-cursor `ParseSseStream`) |
| `BenchDrawTextTrueType512` | `img` | 13.5 ms / 184.8 KB / 1031 | **7.3 ms / 173.8 KB / 953** | **1.85× faster (-46%), 78 fewer allocs** (call-local `Map[U32, CachedGlyph]`, pixel-exact) |
| `BenchWebRangeAndEtag304` | `web` | — (new in 0.3.2) | **271.2 us / 18.5 KB / 102** | 4 KiB static `304 Not Modified` + `206 Partial Content` round-trip |

### `0.3.3` New Submodule Benchmarks (Lin 0.20.2, `aarch64-macos`, `--samples 5 --time 200ms`)

| Benchmark | Module | Median | B/op | allocs/op | Notes |
| :--- | :--- | ---: | ---: | ---: | :--- |
| `BenchFsGlobMatch1k` | `fs` | 11.3 ms | 804.6 KB | 7500 | 1,000 non-recursive DP glob matches |
| `BenchIdUuidV7Generate` | `id` | 5.3 us | 145 B | 4 | OS CSPRNG monotonic RFC 9562 UUIDv7 |
| `BenchCsvParse1kRows` | `csv` | 8.7 ms | 379.0 KB | 10111 | 1,000 quoted RFC 4180 rows (4.1 MB/s) |
| `BenchTaskTtlCacheHit` | `task` | 847.5 ns | **0 B** | **0** | Monotonic `TtlCache.Get` hit |
| `BenchWebViewInvokeDispatch` | `webview` | 2.4 us | **0 B** | **0** | Constant-time token + Host/Origin + P8 fast path |
| `BenchValidateSanitizeAndCase1k` | `validate` | 4.6 ms | 113.8 KB | 4521 | 1,000 sanitize + snake/camel conversions |

The zero-copy `Canvas`, gradient, and ASCII-text benchmarks report **0 B/op and 0 allocs/op**, confirming in-place drawing reuses the single pixel buffer.

**Dependency-publication caveat:** `BenchSha256_64KiB` (4.4–4.5 ms) and `BenchZipRoundTrip` (10.3–11.6 ms) are slower than the 0.2.1 baselines (1.9 ms and 1.8 ms) because the published `crypto 0.1.7` wraps `hmac` and the built-in ZIP codec now uses published `gzip 0.2.3`; the Stage 0 dependency performance commits were not yet published to the registry at measurement time. `TarGzRoundTrip` is ~4.4 ms vs the 4.3 ms 0.2.1 baseline. These are dependency-publication timing effects, not Grove logic regressions.

## License

Apache-2.0
