# grove

Pure-Lin batteries-included standard extension kit for Lin: HTTP/HTTPS client, unified configuration, CLI toolkit, image I/O and processing, datetime, HTML DOM/selectors, and templates, built on one error model and one set of conservative safety limits.

面向 Lin 的纯 Lin 一站式高层开发套件：HTTP/HTTPS 客户端、统一配置加载、CLI 工具箱、图像处理、日期时间、HTML DOM/选择器与模板引擎，共享统一的错误模型与保守的安全上限。

> Status: `0.1.0` — all 9 submodules implemented (`err`, `limits`, `http`, `config`, `cli`, `img`, `datetime`, `html`, `tmpl`). Pure Lin: no FFI, no `curl`/`stty` subprocesses, no `std.ffi`/`@Extern`/`@Link` in non-test source.

## Installation

Requires Lin `>=0.19.3`; validated with official Lin `0.19.4`. Grove is a pure-Lin package: every transitive dependency is pure Lin.

```toml
[dependencies]
"lin-community/grove" = ">=0.1.0"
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

Some APIs are target-gated by `BuildTarget`: `grove.http` requires `HAS_NET`; `grove.config` file loading and `grove.img` `Open`/`Save` and `grove.limits.ReadFileBounded` require `HAS_FS`; `grove.config.WithEnv*` process-env helpers require `HAS_PROCESS`.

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

More complete, per-module examples live in [`examples/`](examples/):

- `examples/01_http_json.lin` — HTTP client, options, strict JSON response body
- `examples/02_config_env.lin` — optional TOML config + `APP_*` environment overrides
- `examples/03_cli_tool.lin` — declarative CLI app, subcommand, automatic help
- `examples/04_image_shapes.lin` — image creation, shapes, resize/flip, save PNG
- `examples/05_html_tmpl_datetime.lin` — HTML parsing, template rendering, datetime formatting

For AI-assisted coding, see [`llms.txt`](llms.txt) (compact verified API signatures and recipes). Export full generated docs per module:

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|img|datetime|html|tmpl
```

## Known Limitations

- **Text drawing in `grove.img` is deferred to `0.1.1`.** `LoadFont`, `MeasureText`, and `DrawText` are not available in `0.1.0`. They will be added after the `font` package index registration (`linlang-dev/packages#37`) lands; `0.1.0` has no `lin-community/font` dependency. Shape drawing (`FillRect`, `DrawRect`, `DrawLine`, `DrawCircle`) is available.
- **HTTP/1.1 scope only.** No HTTP/2, HTTP/3, proxy support, chunked request uploads, or persistent/on-disk cookies. Cookies are opt-in in-memory (`ClientOptions.enableCookies`). Redirects are capped by `maxRedirects`; cross-origin redirects drop `Authorization` and `Cookie`.
- **HTML parser is tolerant, not a full HTML5 tree builder.** It handles comments, doctype, void/raw-text tags, attributes, and common entities (`amp`, `lt`, `gt`, `quot`, `apos`, `nbsp`, plus numeric references); it does not implement implicit tag insertion, foster parenting, or the adoption agency algorithm.
- **`grove.datetime` uses fixed offsets only.** Supported range is `0001-01-01` through `9999-12-31`; there is no IANA timezone database or DST handling. `Offset` is a fixed `-86400..+86400` seconds value.
- **`grove.config.WithEnv` only overrides existing leaf paths.** Lin `0.19.x` `std.os` has no `Environ()` enumeration; use `WithEnvKeys` or `WithEnvMap` to inject keys absent from the file. `.env` parsing normalizes strict syntax before calling locked `dotenv 0.1.2` (see `WORKAROUND(lin)` in `src/config/config.lin`). `LoadFiles` uses default limits.
- **`grove.tmpl` is intentionally small.** Supports `{{ expr }}`, `{% if/elif/else/endif %}`, `{% for x in arr %}` (with optional `else`), `{# comments #}`, `-` whitespace trim, filters (`upper`, `lower`, `trim`, `length`, `default`, `join`, `replace`, `escape`, `safe`), and `loop.index/index0/first/last/length`. It has no template inheritance/include/macros or map iteration.
- **`grove.img` decode limits.** PNG IHDR dimensions and the decompressed IDAT scanline cap are pre-validated before decoding; JPEG/WebP frame dimensions are parsed from headers and validated before decoding. Encoded input size is always capped by `lim.maxBytes`. (`png 0.1.0` has no `DecodeWithLimit`, so Grove pre-checks IDAT via `gzip.ZlibDecompressWithLimit`.)
- **Lin 0.19.x test discovery.** `lin test --no-cache .` does not recursively discover tests in submodule directories; run checks/tests per `src/<mod>`.
- **Target baseline.** This release targets Lin `0.19.x` (`lin >=0.19.3`, verified on official `0.19.4`); no Lin `0.20`-dev-only APIs are used.

## Development Gates

```bash
lin --version   # verified on official 0.19.4
lin fetch .
lin fmt --check .
lin check --deny-warnings .
for m in err limits http config cli img datetime html tmpl; do
  lin check --deny-warnings src/$m && lin test --no-cache src/$m || exit 1
done
for ex in examples/*.lin; do lin check --deny-warnings "$ex" || exit 1; done
```

## License

Apache-2.0
