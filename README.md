# grove

Pure-Lin batteries-included standard extension kit for Lin: HTTP/HTTPS client, unified configuration, CLI toolkit, image I/O and processing, datetime, HTML DOM/selectors, templates, rich test assertions/fixtures, high-level crypto primitives, and safe archive utilities, built on one error model and one set of conservative safety limits.

面向 Lin 的纯 Lin 一站式高层开发套件：HTTP/HTTPS 客户端、统一配置加载、CLI 工具箱、图像处理、日期时间、HTML DOM/选择器、模板引擎、富诊断测试断言/夹具、高层密码学原语与安全归档工具，共享统一的错误模型与保守的安全上限。

> Status: `0.2.0` — all 12 submodules implemented (`err`, `limits`, `http`, `config`, `cli`, `img`, `datetime`, `html`, `tmpl`, `testing`, `crypto`, `archive`). Pure Lin: no FFI, no `curl`/`stty` subprocesses, no `std.ffi`/`@Extern`/`@Link` in non-test source.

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
| `grove.limits` | Conservative safety limits, `Limits` validation, bounded file reader |
| `grove.http` | Pure-Lin HTTP/1.1 + TLS 1.3 client (`Client`, `RequestBuilder`, `Response`, `Headers`) |
| `grove.config` | Unified TOML / YAML / strict JSON / `.env` loader with dotted paths, merge, env overrides |
| `grove.cli` | Declarative CLI parser with subcommands/help plus terminal UI and headless prompts |
| `grove.img` | Unified RGBA8 `Image`, PNG/JPEG/WebP codec, transforms, shapes (`Color`, `Image`) |
| `grove.datetime` | Proleptic Gregorian `Date`/`Time`/`Span`, fixed `Offset`, `DateTime` parse/format/arithmetic |
| `grove.html` | Tolerant HTML parser, arena DOM (`Document`, `Element`), CSS selector matching, entities |
| `grove.tmpl` | Template engine (`Template`, `Context`, `Value`) with auto-escape, loops, conditionals, filters |
| `grove.testing` | Rich diagnostic assertions (`Eq`, `BytesEq`, `Ok`, `ErrKind`, …), `TempWorkspace`, golden `AssertSnapshot` |
| `grove.crypto` | Hashes, HMAC, OS CSPRNG, XChaCha20-Poly1305/AES-256-GCM AEAD, HKDF/PBKDF2, Ed25519 signatures |
| `grove.archive` | Safe ZIP/TAR/TAR.GZ/GZIP detect/list/pack/extract with path validation and byte/entry budgets |

Some APIs are target-gated by `BuildTarget`: `grove.http` requires `HAS_NET`; `grove.config` file loading and `grove.img` `Open`/`Save` and `grove.limits.ReadFileBounded` require `HAS_FS`; `grove.config.WithEnv*` process-env helpers require `HAS_PROCESS`. `grove.testing.TempWorkspace` and `grove.archive` file helpers use `std.fs` directly at runtime.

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

- `examples/01_http_json.lin` — HTTP client, options, strict JSON response body
- `examples/02_config_env.lin` — optional TOML config + `APP_*` environment overrides
- `examples/03_cli_tool.lin` — declarative CLI app, subcommand, automatic help
- `examples/04_image_shapes.lin` — image creation, shapes, resize/flip, save PNG
- `examples/05_html_tmpl_datetime.lin` — HTML parsing, template rendering, datetime formatting

For AI-assisted coding, see [`llms.txt`](llms.txt) (compact verified API signatures and recipes). Export full generated docs per module:

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|img|datetime|html|tmpl|testing|crypto|archive
```

## Known Limitations

- **Text drawing in `grove.img` is deferred to `0.1.1`.** `LoadFont`, `MeasureText`, and `DrawText` are not available in `0.1.0`. They will be added after the `font` package index registration (`linlang-dev/packages#37`) lands; `0.1.0` has no `lin-community/font` dependency. Shape drawing (`FillRect`, `DrawRect`, `DrawLine`, `DrawCircle`) is available.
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
for ex in examples/*.lin; do lin check --deny-warnings "$ex" || exit 1; done
```

## License

Apache-2.0
