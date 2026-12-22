# grove

Pure-Lin batteries-included standard extension kit for Lin: HTTP/HTTPS client, unified configuration, CLI toolkit, image I/O and processing, datetime, HTML DOM/selectors, templates, rich test assertions/fixtures, high-level crypto primitives, and safe archive utilities, built on one error model and one set of conservative safety limits.

面向 Lin 的纯 Lin 一站式高层开发套件：HTTP/HTTPS 客户端、统一配置加载、CLI 工具箱、图像处理、日期时间、HTML DOM/选择器、模板引擎、富诊断测试断言/夹具、高层密码学原语与安全归档工具，共享统一的错误模型与保守的安全上限。

> Status: `0.2.0` — all 12 submodules implemented (`err`, `limits`, `http`, `config`, `cli`, `img`, `datetime`, `html`, `tmpl`, `testing`, `crypto`, `archive`). Pure Lin: no FFI, no `curl`/`stty` subprocesses, no `std.ffi`/`@Extern`/`@Link` in non-test source. Next release `0.2.1` adds the APIs highlighted below (`lin.toml` stays `0.2.0` until the release bump).

## Installation

Requires Lin `>=0.19.3`; validated with official Lin `0.19.4`. Grove is a pure-Lin package: every transitive dependency is pure Lin.

```toml
[dependencies]
"lin-community/grove" = ">=0.2.0"
```

## Modules

Import only the submodules you need. The root `grove` module is intentionally tiny and imports no submodules.

| Module | Description |
| :--- | :--- |
| `grove` | Package metadata (`VERSION`, `Version()`) |
| `grove.err` | Unified `GroveError` / `GroveErrorKind` error model |
| `grove.limits` | Conservative safety limits, `Limits` validation, bounded file reader (bulk chunk append) |
| `grove.http` | Pure-Lin HTTP/1.1 + TLS 1.3 client (`Client`, `RequestBuilder`, `Response`, `Headers`) plus one-line `GetText`/`GetJson`/`PostJsonDecode` helpers |
| `grove.config` | Unified TOML / YAML / strict JSON / `.env` loader with dotted paths, merge, env overrides |
| `grove.cli` | Declarative CLI parser with subcommands/help, `NO_COLOR`-aware terminal UI (`Panel`, `KeyValue`, `Divider`), headless prompts and `App.RunArgs`/`App.Run` runner |
| `grove.img` | Unified RGBA8 `Image` + in-place zero-copy `Canvas`, PNG/JPEG/WebP codec, transforms, shapes (AA line/circle, rounded rects, gradients) |
| `grove.datetime` | Proleptic Gregorian `Date`/`Time`/`Span`, fixed `Offset`, `DateTime` parse/format/arithmetic |
| `grove.html` | Tolerant HTML parser, arena DOM (`Document`, `Element`), CSS selector matching, entities |
| `grove.tmpl` | Template engine (`Template`, `Context`, `Value`) with auto-escape, loops, conditionals, filters |
| `grove.testing` | Rich diagnostic assertions (`Eq`, `BytesEq`, `Ok`, `ErrKind`, …), `TempWorkspace`, golden `AssertSnapshot` |
| `grove.crypto` | Hashes, HMAC, OS CSPRNG, XChaCha20-Poly1305/AES-256-GCM AEAD, HKDF/PBKDF2, Ed25519 signatures |
| `grove.archive` | Safe ZIP/TAR/TAR.GZ/GZIP detect/list/pack/extract with path validation and byte/entry budgets |

Some APIs are target-gated by `BuildTarget`: `grove.http` requires `HAS_NET`; `grove.config` file loading and `grove.img` `Open`/`Save` and `grove.limits.ReadFileBounded` require `HAS_FS`; `grove.config.WithEnv*` process-env helpers require `HAS_PROCESS`. `grove.testing.TempWorkspace` and `grove.archive` file helpers use `std.fs` directly at runtime.

## What's New in 0.2.1

- **In-place zero-copy canvas (`grove.img`)**: `Canvas.New`/`NewWith` owns a mutable RGBA8 buffer; drawing methods mutate in place with no per-shape full-image copy. `Canvas.ToImage()` returns a copied `Image` and leaves the canvas usable; `Canvas.IntoImage()` transfers ownership with zero copy, marks the canvas consumed, and rejects later use so immutable `Image` values can never alias. New immutable `Image` wrappers: `FillCircle`, `FillRoundedRect`, `FillLinearGradient`, `DrawLineAA`, `DrawCircleAA` (all share the Canvas rasterizer).
- **Modern terminal UI + runner (`grove.cli`)**: `ColorEnabled()` honors https://no-color.org/ (`NO_COLOR` non-empty disables ANSI and `Success`/`Warn`/`Error`/`Info`/`Muted`/`Bold` degrade to plain text). `Panel`/`PanelWith`, `KeyValue`, `Divider` align CJK and ANSI content via `table.DisplayWidth`. `Ask`/`Confirm`/`Select` wrap stdout/stdin prompts; `UiReadLine` caps input at 64 KiB. `App.StyledHelpText`, `App.RunArgsWith`, `App.RunArgs`, and `App.Run` provide a zero-boilerplate runner with standard exit codes (parse error `2`, help/version `0`, handler error `1`).
- **HTTP one-liners (`grove.http`)**: `GetText`, `GetJson`, and `PostJsonDecode` reuse `Client.Default()` + `EnsureOk`; both JSON helpers return `std.json.JsonValue`.
- **Immutable template context (`grove.tmpl`)**: `Context.WithStr/WithInt/WithFloat/WithBool/WithValue/WithList/WithMap` clone the vars map and return a new `Context` (no aliasing); existing `Set*` mutators remain compatible.
- **Faster bounded reads (`grove.limits`)**: `ReadFileBounded` appends each 32 KiB chunk with bulk `AppendSlice` instead of a byte-by-byte loop.
- **Benchmark lock**: six `@Bench` suites (`img`, `html`, `tmpl`, `crypto`, `archive`, `cli`) — see [Performance Baselines](#performance-baselines).

```lin
import grove.err
import grove.img

pub fun Main() -> I64 ! err.GroveError {
	var c = try img.Canvas.New(256, 160, img.Color.Black())
	c.FillLinearGradient(0, 0, 256, 160, img.Color.Rgb(30, 50, 120), img.Color.Rgb(220, 120, 40), true)
	c.FillRoundedRect(24, 24, 208, 112, 20, img.Color.Rgba(20, 24, 32, 210))
	c.DrawLineAA(32.0, 128.0, 224.0, 32.0, img.Color.Rgb(255, 190, 60))
	let out = try c.IntoImage()
	try out.Save("canvas.png")
	Println("saved canvas.png")
	.Ok(0)
}
```

## Quickstart

### HTTP

```lin
import grove.err
import grove.http

pub fun Main() -> I64 {
	match http.Get("https://example.com/") {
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
	Println("hello " + name + ", port=" + I64ToString(cfg.IntOr("server.port", 8080)))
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
		.Ok(v) => v.FillRect(8, 8, 48, 48, img.Color.Red()).DrawCircle(32, 32, 20, img.Color.Blue())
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
	match tmpl.RenderText("{{ title }} @ {{ date }}: {{ msg | upper }}", ctx) {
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
	.Ok(0)
}
```

```lin
import grove.archive
import grove.err

pub fun Main() -> I64 ! err.GroveError {
	let entries = [archive.ArchiveEntry{ path: "docs/hello.txt"; data: [104u8, 105u8] }]
	let zipBytes = try archive.PackBytes(entries, .Zip)
	let listed = try archive.ListEntries(zipBytes, .Auto)
	Println("entry=" + listed[0])
	let out = try archive.UnpackBytes(zipBytes, .Auto, archive.ExtractOptions.Default())
	Println("bytes=" + I64ToString(out[0].data.Len()))
	.Ok(0)
}
```

More complete, per-module examples live in [`examples/`](examples/):

- `examples/01_http_json.lin` — `http.GetJson` / `GetText` / `PostJsonDecode` one-liners
- `examples/02_config_env.lin` — optional TOML config + `APP_*` environment overrides
- `examples/03_cli_tool.lin` — `App.RunArgs` runner with `Panel` / `KeyValue` summary
- `examples/04_image_shapes.lin` — `Canvas` gradient, rounded rect, AA line/circle, `IntoImage`, save PNG
- `examples/05_html_tmpl_datetime.lin` — HTML parsing, immutable `Context.WithStr` chain, datetime formatting

For AI-assisted coding, see [`llms.txt`](llms.txt) (compact verified API signatures and recipes). Export full generated docs per module:

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|img|datetime|html|tmpl|testing|crypto|archive
```

## Known Limitations

- **Text drawing in `grove.img` is still deferred.** `LoadFont`, `MeasureText`, and `DrawText` are not available in `0.2.1`; they wait on the `font` package index registration (`linlang-dev/packages#37`). There is no `lin-community/font` dependency. Shapes and `Canvas` (`FillRect`, `DrawRect`, `DrawLine`, `FillCircle`, `DrawCircle`, `FillRoundedRect`, `FillLinearGradient`, `DrawLineAA`, `DrawCircleAA`) are available. `Canvas.IntoImage` consumes the canvas; use `ToImage` for a non-consuming copy.
- **HTTP/1.1 scope only.** No HTTP/2, HTTP/3, proxy support, chunked request uploads, or persistent/on-disk cookies. Cookies are opt-in in-memory (`ClientOptions.enableCookies`). Redirects are capped by `maxRedirects`; cross-origin redirects drop `Authorization` and `Cookie`.
- **HTML parser is tolerant, not a full HTML5 tree builder.** It handles comments, doctype, void/raw-text tags, attributes, and common entities (`amp`, `lt`, `gt`, `quot`, `apos`, `nbsp`, plus numeric references); it does not implement implicit tag insertion, foster parenting, or the adoption agency algorithm.
- **`grove.datetime` uses fixed offsets only.** Supported range is `0001-01-01` through `9999-12-31`; there is no IANA timezone database or DST handling. `Offset` is a fixed `-86400..+86400` seconds value.
- **`grove.config.WithEnv` only overrides existing leaf paths.** Lin `0.19.x` `std.os` has no `Environ()` enumeration; use `WithEnvKeys` or `WithEnvMap` to inject keys absent from the file. `.env` parsing normalizes strict syntax before calling locked `dotenv 0.1.2` (see `WORKAROUND(lin)` in `src/config/config.lin`). `LoadFiles` uses default limits.
- **`grove.tmpl` is intentionally small.** Supports `{{ expr }}`, `{% if/elif/else/endif %}`, `{% for x in arr %}` (with optional `else`), `{# comments #}`, `-` whitespace trim, filters (`upper`, `lower`, `trim`, `length`, `default`, `join`, `replace`, `escape`, `safe`), and `loop.index/index0/first/last/length`. It has no template inheritance/include/macros or map iteration.
- **`grove.img` decode limits.** PNG IHDR dimensions and the decompressed IDAT scanline cap are pre-validated before decoding; JPEG/WebP frame dimensions are parsed from headers and validated before decoding. Encoded input size is always capped by `lim.maxBytes`. (`png 0.1.0` has no `DecodeWithLimit`, so Grove pre-checks IDAT via `gzip.ZlibDecompressWithLimit`.)
- **`grove.archive` published-dependency workarounds.** Published `zip 0.1.0` has no `ReadEntryWithLimit` or `IsSymlink`; Grove reads ZIP local headers itself, inflates deflate with bounded `gzip.DeflateDecompressWithLimit` + CRC check, and detects symlinks from external attributes. `tar 0.1.6` and `gzip 0.2.1` are the published floors (below the `tar >=0.1.7`/`gzip >=0.2.2` spec targets). `std.fs` in Lin 0.19.4 has no `lstat`, so `PackDir` cannot distinguish symlinks from their targets before traversal (broken links are skipped); extraction always rejects symlink entries and `allowSymlinks=true` is rejected with `.Unsupported`.
- **`grove.testing` diagnostics.** `Eq` requires `T: Eq` (Lin 0.19.4 primitives lack `ToString` trait impls, see `LIN_ISSUES.md#ISSUE-042`); use `EqFormatted` with a custom formatter for structs, while primitive values are formatted via dynamic downcasts.
- **`grove.crypto` scope.** Ed25519 only; AEAD requires 32-byte keys and uses fresh random nonces (24-byte for XChaCha20-Poly1305, 12-byte for AES-256-GCM). Decryption failures intentionally return a uniform `.InvalidInput` message; PBKDF2 rejects fewer than 10,000 iterations.
- **Lin 0.19.x test discovery.** `lin test --no-cache .` does not recursively discover tests in submodule directories; run checks/tests per `src/<mod>`.
- **Target baseline.** This release targets Lin `0.19.x` (`lin >=0.19.3`, verified on official `0.19.4`); no Lin `0.20`-dev-only APIs are used.

## Development Gates

```bash
lin --version   # verified on official 0.19.4
lin fetch .
lin fmt --check .
lin check --deny-warnings .
for m in err limits http config cli img datetime html tmpl testing crypto archive; do
  lin check --deny-warnings src/$m && lin test --no-cache src/$m || exit 1
done
for m in http img crypto testing archive cli; do lin test --no-cache --race src/$m || exit 1; done
for m in img html tmpl crypto archive cli; do lin bench src/$m --time 200ms --samples 5 || exit 1; done
for ex in examples/*.lin; do lin check --deny-warnings "$ex" || exit 1; done
```

## Performance Baselines

Measured on 2026-12-22 with isolated official **Lin 0.19.4** (`aarch64-macos`), `--samples 5`, `--time 200ms`:

```bash
for m in img html tmpl crypto archive cli; do
  lin bench src/$m --time 200ms --samples 5
done
```

| Benchmark | Module | Median (ns/op) | Mean | Throughput | B/op | allocs/op |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| `BenchCanvas200Shapes512` | `img` | 6,300,000 (6.3 ms) | 6.4 ms | 157.7 MB/s | 0 B | 0 |
| `BenchResizeBilinear256To128` | `img` | 2,100,000 (2.1 ms) | 2.1 ms | 118.5 MB/s | 67.2 KB | 8 |
| `BenchPngRoundTrip256` | `img` | 108,800,000 (108.8 ms) | 108.7 ms | 2.3 MB/s | 15.5 MB | 13354 |
| `BenchFillLinearGradient512` | `img` | 10,700,000 (10.7 ms) | 10.7 ms | 93.6 MB/s | 0 B | 0 |
| `BenchHtmlParseDocument` | `html` | 1,100,000 (1.1 ms) | 1.1 ms | 3.7 MB/s | 181.2 KB | 1761 |
| `BenchHtmlSelectDescendant` | `html` | 494,200 (494.2 us) | 493.9 us | — | 43.2 KB | 655 |
| `BenchTmplRenderList100` | `tmpl` | 879,300 (879.3 us) | 918.7 us | — | 168.4 KB | 1915 |
| `BenchSha256_64KiB` | `crypto` | 1,900,000 (1.9 ms) | 1.9 ms | 33.2 MB/s | 3 B | 0 |
| `BenchXChaCha20EncryptDecrypt_4KiB` | `crypto` | 1,300,000 (1.3 ms) | 1.3 ms | 3.1 MB/s | 106.5 KB | 173 |
| `BenchZipRoundTrip` | `archive` | 1,800,000 (1.8 ms) | 1.8 ms | 8.8 MB/s | 507.8 KB | 294 |
| `BenchTarGzRoundTrip` | `archive` | 4,300,000 (4.3 ms) | 4.3 ms | 3.7 MB/s | 1.4 MB | 558 |
| `BenchCliParseAndRenderPanelTable` | `cli` | 10,000 (10.0 us) | 10.1 us | 1.9 MB/s | 1.9 KB | 18 |

The two zero-copy `Canvas` benchmarks report **0 B/op and 0 allocs/op**, confirming in-place drawing reuses the single pixel buffer. Re-run the same command on the target host to refresh baselines; keep the six `*_bench_test.lin` files compiling in normal test discovery.

## License

Apache-2.0
