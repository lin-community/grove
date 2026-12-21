# grove

面向 Lin 的纯 Lin 一站式高层开发套件：HTTP/HTTPS 客户端、统一配置加载、CLI 工具箱、图像处理、日期时间、HTML DOM/选择器、模板引擎、富诊断测试断言/夹具、高层密码学原语与安全归档工具，共享统一的错误模型与保守的安全上限。

Pure-Lin batteries-included standard extension kit for Lin: HTTP/HTTPS client, unified configuration, CLI toolkit, image I/O and processing, datetime, HTML DOM/selectors, templates, rich test assertions/fixtures, high-level crypto primitives, and safe archive utilities.

> 状态：`0.1.0` — 12 个子模块全部实现（`err`、`limits`、`http`、`config`、`cli`、`img`、`datetime`、`html`、`tmpl`、`testing`、`crypto`、`archive`）。纯 Lin：非测试源码不含 `std.ffi`、`@Extern`、`@Link`，不调用 `curl`/`stty` 子进程。

## 安装

需要 Lin `>=0.19.3`，已使用官方 Lin `0.19.4` 验证。Grove 为纯 Lin 包，所有传递依赖均为纯 Lin。

```toml
[dependencies]
"lin-community/grove" = ">=0.1.0"
```

## 模块

按需导入子模块即可；根模块 `grove` 保持极轻，不导入任何子模块。

| 模块 | 说明 |
| :--- | :--- |
| `grove` | 包版本元信息（`VERSION`、`Version()`） |
| `grove.err` | 统一 `GroveError` / `GroveErrorKind` 错误模型 |
| `grove.limits` | 保守安全上限、`Limits` 校验与有界文件读取 |
| `grove.http` | 纯 Lin HTTP/1.1 + TLS 1.3 客户端（`Client`、`RequestBuilder`、`Response`、`Headers`） |
| `grove.config` | 统一 TOML / YAML / 严格 JSON / `.env` 配置加载，点分路径、合并与环境覆盖 |
| `grove.cli` | 声明式 CLI 解析（子命令/自动帮助）与终端 UI、无头交互提示 |
| `grove.img` | 统一 RGBA8 `Image`、PNG/JPEG/WebP 编解码、变换与图形绘制（`Color`、`Image`） |
| `grove.datetime` | 前推格里高利 `Date`/`Time`/`Span`、固定 `Offset`、`DateTime` 解析/格式化/运算 |
| `grove.html` | 容错 HTML 解析、arena DOM（`Document`、`Element`）、CSS 选择器匹配与实体处理 |
| `grove.tmpl` | 模板引擎（`Template`、`Context`、`Value`），自动转义、循环、条件与过滤器 |
| `grove.testing` | 富诊断断言（`Eq`、`BytesEq`、`Ok`、`ErrKind` 等）、`TempWorkspace`、黄金快照 `AssertSnapshot` |
| `grove.crypto` | 哈希、HMAC、OS CSPRNG、XChaCha20-Poly1305/AES-256-GCM AEAD、HKDF/PBKDF2 与 Ed25519 签名 |
| `grove.archive` | 安全的 ZIP/TAR/TAR.GZ/GZIP 识别、列举、打包与解压，带路径校验与字节/条目预算 |

部分 API 受 `BuildTarget` 门控：`grove.http` 需要 `HAS_NET`；`grove.config` 文件加载、`grove.img` 的 `Open`/`Save` 与 `grove.limits.ReadFileBounded` 需要 `HAS_FS`；`grove.config.WithEnv*` 环境变量辅助需要 `HAS_PROCESS`。`grove.testing.TempWorkspace` 与 `grove.archive` 文件辅助在运行时直接使用 `std.fs`。

## 快速上手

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

### 配置 + CLI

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

### 图像 + 日期时间 + HTML + 模板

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

### 测试 + 密码学 + 归档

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

更完整的逐模块示例位于 [`examples/`](examples/)：

- `examples/01_http_json.lin` — HTTP 客户端选项与严格 JSON 响应解析
- `examples/02_config_env.lin` — 可选 TOML 配置 + `APP_*` 环境变量覆盖
- `examples/03_cli_tool.lin` — 声明式 CLI 应用、子命令与自动帮助
- `examples/04_image_shapes.lin` — 图像创建、图形绘制、缩放/翻转与 PNG 保存
- `examples/05_html_tmpl_datetime.lin` — HTML 解析、模板渲染与日期时间格式化

面向 AI 编程请见 [`llms.txt`](llms.txt)（经源码核对的精简 API 签名与可跑食谱）。按模块导出完整文档：

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|img|datetime|html|tmpl|testing|crypto|archive
```

## 已知限制

- **`grove.img` 的文字绘制延后至 `0.1.1`。** `0.1.0` 不提供 `LoadFont`、`MeasureText`、`DrawText`，需等待 `font` 包索引注册（`linlang-dev/packages#37`）通过后再补入；`0.1.0` 不包含 `lin-community/font` 依赖。基础图形绘制（`FillRect`、`DrawRect`、`DrawLine`、`DrawCircle`）已可用。
- **HTTP 仅覆盖 HTTP/1.1 范围。** 不支持 HTTP/2、HTTP/3、代理、分块上传或持久化/磁盘 Cookie；Cookie 为按需开启的内存 Jar（`ClientOptions.enableCookies`）。重定向上限由 `maxRedirects` 控制；跨源重定向会剥离 `Authorization` 与 `Cookie`。
- **HTML 解析器是容错实现，并非完整 HTML5 树构建器。** 支持注释、doctype、void/raw-text 标签、属性与常见实体（`amp`、`lt`、`gt`、`quot`、`apos`、`nbsp` 及数字实体）；不实现隐式标签插入、foster parenting 或 adoption agency 算法。
- **`grove.datetime` 仅支持固定偏移。** 支持范围为 `0001-01-01` 至 `9999-12-31`，不含 IANA 时区数据库与夏令时；`Offset` 为固定 `-86400..+86400` 秒值。
- **`grove.config.WithEnv` 只覆盖已存在的叶路径。** Lin `0.19.x` 的 `std.os` 没有 `Environ()` 枚举；文件中不存在的键请用 `WithEnvKeys` 或 `WithEnvMap` 注入。`.env` 解析会先做严格语法归一化再调用锁定版 `dotenv 0.1.2`（见 `src/config/config.lin` 中 `WORKAROUND(lin)`）。`LoadFiles` 使用默认上限。
- **`grove.tmpl` 保持精简。** 支持 `{{ expr }}`、`{% if/elif/else/endif %}`、`{% for x in arr %}`（可带 `else`）、`{# 注释 #}`、`-` 空白裁剪、过滤器（`upper`、`lower`、`trim`、`length`、`default`、`join`、`replace`、`escape`、`safe`）以及 `loop.index/index0/first/last/length`；不支持模板继承/include/宏或映射遍历。
- **`grove.img` 解码限制。** PNG 在解码前预校验 IHDR 尺寸与解压后 IDAT 扫描行上限；JPEG/WebP 在解码前预解析帧头并校验尺寸；编码输入大小始终受 `lim.maxBytes` 限制。（`png 0.1.0` 没有 `DecodeWithLimit`，Grove 通过 `gzip.ZlibDecompressWithLimit` 预检 IDAT。）
- **`grove.archive` 已发布依赖的绕过。** 已发布 `zip 0.1.0` 没有 `ReadEntryWithLimit` 与 `IsSymlink`；Grove 自行解析 ZIP local header，用受限 `gzip.DeflateDecompressWithLimit` 解压并校验 CRC，再从 external attributes 判定符号链接。`tar 0.1.6` 与 `gzip 0.2.1` 为已发布下限（低于任务书目标 `tar >=0.1.7`/`gzip >=0.2.2`）。Lin 0.19.4 的 `std.fs` 没有 `lstat`，因此 `PackDir` 遍历前无法区分符号链接与其目标（断链会被跳过）；解压始终拒绝符号链接条目，且 `allowSymlinks=true` 会明确返回 `.Unsupported`。
- **`grove.testing` 诊断。** `Eq` 要求 `T: Eq`（Lin 0.19.4 基元类型未实现 `ToString` trait，见 `LIN_ISSUES.md#ISSUE-042`）；自定义结构体请使用带格式化回调的 `EqFormatted`，基元类型通过动态 downcast 格式化。
- **`grove.crypto` 范围。** 仅支持 Ed25519 签名；AEAD 要求 32 字节密钥并自动使用全新随机 nonce（XChaCha20-Poly1305 为 24 字节，AES-256-GCM 为 12 字节）。解密失败统一返回模糊 `.InvalidInput`；PBKDF2 拒绝低于 10,000 次迭代。
- **Lin 0.19.x 测试发现。** `lin test --no-cache .` 不会递归发现子目录测试，需按 `src/<mod>` 显式执行 check/test。
- **目标基线。** 本版本面向 Lin `0.19.x`（`lin >=0.19.3`，已在官方 `0.19.4` 验证），不使用 Lin `0.20`-dev 专属 API。

## 开发门禁

```bash
lin --version   # 已在官方 0.19.4 验证
lin fetch .
lin fmt --check .
lin check --deny-warnings .
for m in err limits http config cli img datetime html tmpl testing crypto archive; do
  lin check --deny-warnings src/$m && lin test --no-cache src/$m || exit 1
done
for ex in examples/*.lin; do lin check --deny-warnings "$ex" || exit 1; done
```

## 许可证

Apache-2.0
