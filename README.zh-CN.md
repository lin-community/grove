# grove

面向 Lin 的纯 Lin 一站式高层开发套件：结构化日志、带 Keep-Alive 连接池的 HTTP/HTTPS 客户端、安全 Web 框架、统一配置加载、CLI 工具箱、图像处理与文字渲染、日期时间、HTML DOM/选择器、模板引擎、富诊断测试断言/夹具、高层密码学原语与安全归档工具，共享统一的错误模型与保守的安全上限。

Pure-Lin batteries-included standard extension kit for Lin: structured logging, HTTP/HTTPS client with Keep-Alive pooling, a safe web framework, unified configuration, CLI toolkit, image I/O and text rendering, datetime, HTML DOM/selectors, templates, rich test assertions/fixtures, high-level crypto primitives, and safe archive utilities.

> 状态：`0.5.0` — **26 模块 / 精确 16/16 直接依赖封顶**（`err`、`limits`、`http`、`config`、`cli`、`datetime`、`html`、`tmpl`、`testing`、`crypto`、`archive`、`log`、`web`、`fs`、`id`、`csv`、`task`、`webview`、`validate`、`regex`、`ws`、`tls`、`decimal`、`kv`、`cron`、`schema`）。纯 Lin：非测试源码不含 `std.ffi`、`@Extern`、`@Link`，不调用 `curl`/`stty` 子进程。`0.5.0` 将 4 个垂直模块（`img`、`xlsx`、`xml`、`gm`）回归独立纯 Lin 仓库（`-5` 个重依赖），新增 `grove.cron`（`lin-community/cron`）与 `grove.schema`（`lin-community/json-schema`），零依赖新增 `RateLimiter`/`CircuitBreaker`（`grove.task`）与 `FindFreePort`/`WaitPortReady`（`grove.testing`），并合入 `grove.ws` 超时/请求头修复与预编码广播 API。全部非测试源文件均已按语义拆分为 `<= 600` 行。

## 迁移对照表（`0.4.x` → `0.5.0`）

为保持核心精简（`28/19 → 26/16`），以下 4 个垂直模块已移出 `grove`，其独立纯 Lin 仓库继续维护不受影响：

| 移除模块 | 移除依赖 | 下游替代方案 |
| :--- | :--- | :--- |
| `grove.img` | `image`、`font` | `lin-community/image` + `lin-community/draw2d`（含 `@NoGC` SDF `*AA` 抗锯齿与 5×7 点阵字） |
| `grove.xlsx` | `xlsx` | `lin-community/xlsx` |
| `grove.xml` | `xml` | `lin-community/xml` |
| `grove.gm` | `gm` | `lin-community/gm`（SM2/SM3/SM4） |

## 安装

需要 Lin `>=0.21.0`，已使用官方 Lin `0.21.0` 验证。Grove 为纯 Lin 包，所有传递依赖均为纯 Lin，全部直接依赖均从公开 registry 解析（精确 16/16 直接依赖）。

```toml
[dependencies]
"lin-community/grove" = ">=0.5.0"
```

## 模块

按需导入子模块即可；根模块 `grove` 保持极轻，不导入任何子模块。

| 模块 | 说明 |
| :--- | :--- |
| `grove` | 包版本元信息（`VERSION`、`Version()`） |
| `grove.err` | 统一 `GroveError` / `GroveErrorKind` 错误模型 |
| `grove.limits` | 保守安全上限、`Limits` 校验与有界文件读取（批量追加读取块） |
| `grove.http` | 纯 Lin HTTP/1.1 + TLS 1.3 客户端（`Client`、`RequestBuilder`、`Response`、`Headers`）、Keep-Alive 连接池（`PoolOptions`、`ClientOptions.pool`）、严格 `std.json` 解码（无 YAML）、IPv6/零拷贝传输及一行式 `GetText`/`GetJson`/`PostJsonDecode` 辅助 |
| `grove.config` | 统一 TOML / YAML / 严格 JSON / `.env` 配置加载，点分路径、合并、环境覆盖与 `*Strict` 可选取值 |
| `grove.cli` | 声明式 CLI 解析（子命令/自动帮助）、`NO_COLOR` 感知终端 UI（`Panel`、`KeyValue`、`Divider`）、无头交互提示、`App.RunArgs`/`RunArgsWith`/`RunArgsWithOut`/`Run` 运行器与 `Matches.Provided` |
| `grove.datetime` | 前推格里高利 `Date`/`Time`/`Span`、固定 `Offset`、`DateTime` 解析/格式化/运算，以及内嵌 IANA 时区与夏令时解析（`tzdb`：`LoadZone`、`LoadSystemZone`、`ListZones`、`NowInZone`、`InZone`、`InZoneName`、`ResolveLocalInZone`、`FormatRelative`） |
| `grove.html` | 容错 HTML 解析、arena DOM（`Document`、`Element`）、CSS 选择器匹配、实体处理与 `<title>`/`<textarea>` RCDATA |
| `grove.tmpl` | 模板引擎（`Template`、`Context`、`Value`），自动转义、循环、条件、过滤器、不可变 `With*` 构造器与 `Value.From*` 转换 |
| `grove.testing` | 富诊断断言（`Eq`、`BytesEq`、`Ok`、`ErrKind` 等）、`TempWorkspace`、黄金快照 `AssertSnapshot`、`LoopbackServer` HTTP 夹具及 `HAS_NET` 助手（`FindFreePort`、`WaitPortReady`） |
| `grove.crypto` | 哈希、HMAC、OS CSPRNG、XChaCha20-Poly1305/AES-256-GCM AEAD、HKDF/PBKDF2、Ed25519 签名与严格 hex 助手（`HexEncode`/`HexDecode`/`SignHex`/`VerifyHex`） |
| `grove.archive` | 安全的 ZIP/TAR/TAR.GZ/GZIP 识别、列举、打包与解压，带路径校验与字节/条目预算；内置纯 Lin ZIP 编解码与真实 `fs.Lstat` 符号链接拒收 |
| `grove.log` | 零外部依赖结构化日志：`Logger`/`Level`/`Field`/`LogOptions`，Pretty 终端输出（紧凑时间戳、固定 5 字符语义徽章、柔和 `key=value`、`NO_COLOR` 对齐）与严格 NDJSON，不可变 `With`，8 协程安全 |
| `grove.web` | 基于 `router` + `std.http.Server` 的 FastAPI/Flask 风格 Web 框架：`App`/`Group`/`Context`、`HEAD`/`OPTIONS`、零端口 `App.Dispatch`、`Start`/`Serve`/`RunningServer`、中间件（`AccessLog`、`RequestId`、`SecurityHeaders`、严格 `CORS`、`BodyLimit`、`Recovery`、`Gzip`、`BearerAuth`、`BasicAuth`、有界 `RateLimit`）、`HealthHandler`、安全静态文件、10 MiB 请求体上限与内部错误隐藏 |
| `grove.fs` | 纯 Sans-IO DP `GlobMatch`（无 ReDoS）+ `HAS_FS` `WriteAtomic`/`WriteTextAtomic`（C13）、防符号链接环 `WalkDir`/`CopyDir` 与幂等 `TempDir` |
| `grove.id` | OS CSPRNG 单调 `UuidV7`、`UuidV4`、`Ulid`、拒绝采样无偏 `NanoId`/`NanoIdWithAlphabet`、`SecureToken` 与 `@NoGC` `IsValidUuid`/`IsValidUlid` |
| `grove.csv` | 纯 Sans-IO 严格 RFC 4180 CSV/TSV `Parse`/`ParseWith`/`ParseRecords`/`Encode`/`EncodeWith`/`EncodeRowInto` |
| `grove.task` | 固定 worker 池 `MapConcurrent`、无锁退避 `Retry`、单调时钟 `TtlCache[V]`（LRU + 过期）、令牌桶 `RateLimiter`、三态熔断器 `CircuitBreaker` 与计数 `Semaphore` |
| `grove.webview` | 100% 纯 Lin WebView 宿主核心（由 `grove.desktop` 正名）：零信任 `Capability`、256-bit `LaunchToken`、环回 Host/Origin 校验、前置鉴权 SSE 事件流、零 Base64 二进制 IPC、内嵌资源（`Range 206`/`ETag 304`）、`ApprovalHook`、`CancelCommand`、原子 `Metrics()`、`WebViewDriver` + `WindowController`、`WebViewApp`、`MockWebViewDriver` |
| `grove.validate` | 纯 Sans-IO `IsEmail`/`IsHttpUrl`/`IsIpv4`/`IsIpv6`/`IsAsciiAlphaNum`、Windows 安全 `SanitizeFilename`、`Slugify`、命名转换与 `MaskEmail`/`MaskPhone`/`MaskSecret` |
| `grove.regex` | 有界线性时间 Thompson NFA 正则（`RegexLimits`、`Preset`、`CompiledRegex`、`MatchPreset`） |
| `grove.ws` | Fail-Closed RFC 6455 WebSocket（`WsLimits` 分离 `readTimeoutMs`/`writeTimeoutMs`、`DialOptions` 统一透传 `headers`、`PreEncodeServerText`/`Binary`、`SendBinarySlice`、`SendPreEncoded*`、`SendPong`、`Set*TimeoutMs`、`Shutdown`、`Raw`），底层直走 `std.tls` |
| `grove.tls` | TLS 策略、mTLS（`std.crypto.PrivateKey.ParsePem`）、`CertBundle`、`CertProvider`/`TlsTransport` trait、P8 锁外 `HotReloadCertStore`、`SessionTicketCache`、`VerifyPeerPinning`、仅环回 `GenerateLocalDevCert` |
| `grove.decimal` | 任意精度 `Decimal`/`BigInt` 类型别名、`ParseDecimal`、`ParseBigInt`、`RoundHalfEven`、`FormatMoney` |
| `grove.kv` | 基于 `lin-community/kv` 的嵌入式 CRC32C 追加写键值存储门面（`Store`：`Open`、`OpenWith`、`Put`/`PutString`、`Get`/`GetString`、`Delete`、`Has`、`Keys`、`Len`、`Compact`、`Sync`、`Close`；`HAS_FS`） |
| `grove.cron` | 纯 Lin Cron 表达式解析、确定性下一次触发计算与显式处理器白名单 `Scheduler`（`Parse`、`ParseWithOffset`、`NextAfter`、`NextN`、`MatchesAt`、`NewScheduler`），基于 `lin-community/cron` |
| `grove.schema` | 纯 Lin JSON Schema Draft 2020-12 编译器、严格校验器与 RFC 6901 指针解析（`Compile`、`Validate`、`ValidateJson`、`ValidateText`、`ResolvePointer`），基于 `lin-community/json-schema` |

部分 API 受 `BuildTarget` 门控：`grove.http` 与 `grove.web` 需要 `HAS_NET`（`grove.web` 还需要 `HAS_THREADS`）；`grove.config` 文件加载、`grove.img` 的 `Open`/`Save`/`LoadFont` 与 `grove.limits.ReadFileBounded` 需要 `HAS_FS`；`grove.config.WithEnv*` 环境变量辅助需要 `HAS_PROCESS`；`grove.log` 全局快捷入口（`SetDefault` 与顶层 `Trace`/`Debug`/`Info`/`Warn`/`Error`）需要 `HAS_PROCESS && HAS_THREADS`（`Logger.NewWithWriter` 在所有目标可用）；`grove.testing.LoopbackServer` 需要 `HAS_NET && HAS_THREADS`。`grove.testing.TempWorkspace` 与 `grove.archive` 文件辅助在运行时直接使用 `std.fs`。

## 0.3.0 新增亮点

- **结构化日志（`grove.log`）**：零外部依赖 `Logger`，包含 `Level`（`Trace`/`Debug`/`Info`/`Warn`/`Error`，支持 `Parse`/`Name`/`Rank`）、可变参 `...Field` 构造器（`Str`/`Int`/`Float`/`Bool`/`Err`）、`LogOptions`（`Default`/`Json`、`color`、`utc`/`offsetSec`、`maxRecordBytes` 默认 64 KiB）、不可变 `With`/`WithFields`/`WithLevel`、`LogFields` 与门控全局入口。Pretty 输出包含暗灰紧凑 `HH:MM:SS.mmm` 时间戳、固定 5 字节语义徽章（`TRACE` 灰 / `DEBUG` 青 / `INFO` 绿 / `WARN` 黄 / `ERROR` 红加粗）、转义单行正文与柔和色 `key=value`；`NO_COLOR=1` 或 `color=false` 降级纯文本且列对齐一致。JSON 模式输出严格单行 NDJSON：键去重（后值覆盖、顶层保留键 `time`/`level`/`msg` 迁至 `field.*`）、`NaN`/`±Inf` → `null`、控制字符转义、UTF-8 安全 `maxRecordBytes` 截断，并在锁内整行写出，8 协程并发零交错。
- **Web 框架（`grove.web`）**：基于纯 Lin `router` 与官方 `std.http.Server` 句柄。`App`/`Group` 路由注册（`GET`/`POST`/`PUT`/`PATCH`/`DELETE`）、中间件链、`Context`（`Method`/`Path`/`Param`/`Query`/`Header`/`BodyJson`/`SetHeader`/`Text`/`Html`/`Json`/`JsonRaw`/`Bytes`/`Redirect`/`NoContent`）、零端口 `App.Dispatch(TestRequest)` 以及真实 `Start()`/`Serve()` 与 `RunningServer.Close()`（<500 ms、幂等）。内置 `RequestIdMiddleware`、`AccessLogMiddleware(logger)`、`SecurityHeadersMiddleware`、严格 `CorsMiddleware`（通配 `*` 绝不叠加 `Allow-Credentials`）、`BodyLimitMiddleware` 与 `RecoveryMiddleware`。默认 `exposeInternalErrors=false`、10 MiB 请求体上限（超限 `413`）；静态目录经 `fs.Lstat`/`fs.ReadLink` 拒绝穿越/编码穿越/NUL/反斜杠/盘符冒号/符号链接且不列举目录。
- **HTTP Keep-Alive 连接池 + Lin 0.20 传输（`grove.http`）**：`PoolOptions`（`enabled`、`maxIdlePerHost`、`maxIdleTotal`、`idleTimeoutMs`）、`ClientOptions.pool`、`Client.CloseIdleConnections()`、`Client.IdleConnectionCount()`。池键严格隔离 scheme/host/port/TLS 校验策略/自定义 CA 哈希/超时；仅复用帧边界已知的 HTTP/1.1 连接（`Connection: close`、无 keep-alive 的 HTTP/1.0 与 close-delimited 绝不归还）；陈旧连接仅对 `GET`/`HEAD`/`OPTIONS` 透明重试 1 次，`POST`/`PUT`/`PATCH`/`DELETE` 绝不重放。严格 `std.json.JsonValue.Parse` 拒收重复键、尾逗号、原始控制字节与尾部垃圾，`src/http` 彻底移除 `import yaml`。传输层使用 `net.Resolve` + `TcpStream.ConnectWith`、`io.WriteAll`、零拷贝 `tcp.Read` 与方括号 IPv6（`[::1]`）。
- **图像文字渲染（`grove.img`）**：内置零依赖 5×7 ASCII 位图字形，覆盖可打印 `0x20..0x7E`（`MeasureAsciiText`、`Canvas.DrawAsciiText`、`Image.DrawAsciiText`；整数倍缩放钳制 `1..16`、SrcOver、越界裁剪、非 ASCII → `?`）。通过 `lin-community/font >=0.1.1` 支持 TrueType/OpenType：`LoadFont`（受 limits 限制，`HAS_FS`）、`LoadFontBytes`、`MeasureText`、`Canvas.DrawText`、`Image.DrawText`，采用平滑逐像素 Alpha 覆盖抗锯齿（SrcOver），左上角布局盒与 `MeasureText` 精确一致以支持居中/右对齐，结构化错误与安全裁剪。图形/Canvas 热路径保持 `0 B/op`、`0 allocs/op`。
- **Dogfood 精修**：`cli.App.RunArgsWithOut`（将 writer 直接交给 handler）与 `Matches.Provided`；`config.IntStrict`/`FloatStrict`/`BoolStrict`（缺失 → `.Ok(.None)`，非法/空白 → `.Err(.InvalidConfig)`）；`html` `<title>`/`<textarea>` RCDATA（实体解码、内部标记按文本处理）；`crypto.HexEncode`/`HexDecode`/`SignHex`/`VerifyHex`/`SigningKey.PublicKeyHex`；`archive.ArchiveFormat.Name`/`ParseFormat`/`ParseArchiveFormat`；`testing.LoopbackServer`（`Start`/`BaseUrl`/`Port`/`RequestCount`/`Close`）；`tmpl.Value.FromStrMap`/`FromMap`/`FromList`。
- **基座加固**：`grove.archive` 内置纯 Lin ZIP EOCD/Central Directory/Local Header 读写（复用 `gzip` + `std.hash.Crc32` + `core.bits`），彻底移除 `lin-community/zip` 依赖；`PackDir` 通过 `fs.Lstat`/`fs.ReadLink` 对真实文件/目录符号链接与符号链接根目录返回 `.Unsupported`。`grove.config` JSON 切换严格 `std.json`。`grove.http` 严格 JSON 取代旧 YAML 桥接。
- **性能基准锁**：9 个测试专用 `@Bench` 套件（`img`、`html`、`tmpl`、`crypto`、`archive`、`cli`、`log`、`http`、`web`）——见[性能基线](#性能基线)。

## 0.3.3 更新亮点（20 模块永久封盘，+0 外部依赖）

- **6 个零依赖新子模块**：`grove.fs`（DP `GlobMatch`、`WriteAtomic`/`WriteTextAtomic`、`WalkDir`、`CopyDir`、`TempDir`）、`grove.id`（单调 CSPRNG `UuidV7`、`UuidV4`、`Ulid`、无偏 `NanoId`、`SecureToken`、`@NoGC` 校验器）、`grove.csv`（严格 RFC 4180 `Parse`/`ParseWith`/`ParseRecords`/`Encode`/`EncodeWith`/`EncodeRowInto`）、`grove.task`（`MapConcurrent`、无锁 `Retry`、单调 `TtlCache[V]`、`Semaphore`）、`grove.desktop`（100% 纯 Lin 零信任能力壳、256-bit `LaunchToken`、环回 Host/Origin 防重绑定/CSRF、`WebViewDriver`、`MockWebViewDriver`）与 `grove.validate`（格式校验、Windows 安全 `SanitizeFilename`、`Slugify`、命名转换、敏感脱敏）。
- **5 个既有模块增强（+0 依赖）**：
  - `grove.web`：`Head`/`Options`、`GzipMiddleware`、`BearerAuthMiddleware`、`BasicAuthMiddleware`、`RateLimitOptions`/`RateLimitMiddleware`（默认 `trustProxyHeaders: false`）、`HealthHandler`。
  - `grove.http`：`Client.Head`、O(1) 32 KiB 流式 `Client.DownloadToFile`、`ClientOptions.proxyUrl`/`useEnvProxy`（`HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY`、HTTPS `CONNECT` TLS 隧道、`Proxy-Authorization` 隔离、池键哈希代理凭证）。
  - `grove.crypto`：`HashPassword`/`VerifyPassword`（PBKDF2-HMAC-SHA256 `>=10k`）、`Base64*` 薄包装、严格算法锁定 `JwtSignHs256`/`JwtVerifyHs256`/`JwtSignEdDsa`/`JwtVerifyEdDsa`。
  - `grove.datetime`：RFC 9110 `DateTime.FormatHttpDate`/`ParseHttpDate`、`FormatDurationHuman`。
  - `grove.cli`：`TreeNode`/`RenderTree`（兼容 `NO_COLOR`）、`CompletionShell`/`GenerateCompletion`。
- **0.3.2 既有亮点**：严格 `ParamIntStrict`/`QueryIntStrict`/`QueryIntOr`/`QueryBoolOr`、弱 `ETag`/`304`、单段 `Range` `206`/`416`、零胶水 `AppendSseEvent`、预分配 `ReadFileBounded`、字节游标 `ParseSseStream` 与局部字形栅格缓存。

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

## 快速上手

### Web 服务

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
	// 零端口测试直调：
	let resp = app.Dispatch(web.TestRequest{ method: "GET"; path: "/health" })
	Println(resp.Text())
	// 或绑定 127.0.0.1:0 实际监听：
	let srv = try app.Start()
	Println(srv.BaseUrl())
	srv.Close()
	.Ok(0)
}
```

### HTTP

```lin
import grove.err
import grove.http as gh // 规避 Lin 0.20.2 + tls 0.2.0 下的 `std.http` 别名冲突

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

Keep-Alive 连接池默认开启；也可显式配置或观测：

```lin
import grove.err
import grove.http as gh // 规避 Lin 0.20.2 + tls 0.2.0 下的 `std.http` 别名冲突

pub fun Main() -> I64 ! err.GroveError {
	let opts = gh.ClientOptions{ pool: gh.PoolOptions{ maxIdlePerHost: 4; maxIdleTotal: 32 } }
	let client = try gh.Client.New(opts)
	let resp = try client.Get("https://example.com/")
	Println("status=" + resp.status.ToString() + " idle=" + client.IdleConnectionCount().ToString())
	client.CloseIdleConnections()
	.Ok(0)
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

### 图像 + 日期时间 + HTML + 模板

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
	// 在测试中可用 grove.http.Get(base + "/ping") 发起请求，随后：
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

更完整的逐模块示例位于 [`examples/`](examples/)：

- `examples/01_http_json.lin` — `gh.GetJson` / `GetText` / `PostJsonDecode` 一行式调用
- `examples/02_config_env.lin` — 可选 TOML 配置 + `APP_*` 环境变量覆盖
- `examples/03_cli_tool.lin` — `App.RunArgs` 运行器配合 `Panel` / `KeyValue` 摘要
- `examples/05_html_tmpl_datetime.lin` — HTML 解析、不可变 `Context.WithStr` 链与日期时间格式化
- `examples/06_log.lin` — 结构化 `grove.log` Pretty/NDJSON 输出与派生字段
- `examples/07_web.lin` — `grove.web` 路由、中间件、零端口 `Dispatch` 与优雅 `Close`

面向 AI 编程请见 [`llms.txt`](llms.txt)（经源码核对的精简 API 签名与可跑食谱）。按模块导出完整文档：

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|datetime|html|tmpl|testing|crypto|archive|log|web|fs|id|csv|task|webview|validate|regex|ws|tls|decimal|kv|cron|schema
```

## 已知限制

- **`grove.img` 文字范围。** `DrawAsciiText` 为单行 5×7 位图字形，仅覆盖可打印 ASCII `0x20..0x7E`（缩放钳制 `1..16`；其他字节按 `?` 渲染）。TrueType/OpenType 文字通过 `LoadFont`/`LoadFontBytes`/`MeasureText`/`DrawText` 提供，仅支持单行（不含字形整形、字距调整、连字、双向文本或自动换行），依赖 `lin-community/font >=0.1.1`；缺失字形安全推进不 panic。`Canvas.IntoImage` 会消费画布，需保留画布时请用 `ToImage` 拷贝。
- **HTTP 仅覆盖 HTTP/1.1 范围。** 不支持 HTTP/2、HTTP/3、代理、分块上传或持久化/磁盘 Cookie；Cookie 为按需开启的内存 Jar（`ClientOptions.enableCookies`）。重定向上限由 `maxRedirects` 控制；跨源重定向会剥离 `Authorization` 与 `Cookie`。Keep-Alive 连接池仅复用帧边界已知的 HTTP/1.1 响应，绝不归还 close-delimited 或 `Connection: close` 连接，且绝不对非幂等方法盲目重放。JSON 解码为严格 `std.json`（拒收重复键、尾逗号、原始控制字节与尾部垃圾）；`grove.http` 不依赖 YAML。
- **`grove.web` 范围。** 不含 ORM、Session 存储、OpenAPI 生成、HTTP/2、WebSocket 或 ACME；响应完整缓存在内存并受 `maxBodyBytes`（默认 10 MiB → `413`）限制。`SseResponse` 为批量 SSE 帧写出（长连接逐帧流式请用 `std.http.OpenStream` / `TlsStream` + `io.BufReader`）。`Static`、`StaticSpa` 与 `SendFile` 支持弱 `ETag`/`If-None-Match`（`304`）与单段 `Range`（`206`/`416`），多段 `multipart/byteranges` 按 RFC 9110 §14.2 回退完整 `200 OK`。由于 Lin `0.20.2` 的 `std.http.Response.headers` 为单值 `Map[String, String]`（且严禁 CR/LF），真实 `std.http.Server` 响应路径在多次调用 `SetCookie` 时仅保留最后一条（严禁逗号拼接或 CRLF 走私）；`App.Dispatch` 通过 `TestResponse.cookies` 完整保留全部 `Set-Cookie`。静态服务与 `StaticSpa` 绝不列举目录，并拒绝路径穿越、编码穿越、反斜杠、NUL/控制字节、盘符冒号与符号链接（含符号链接根目录）。CORS 拒绝 `allowCredentials=true` 与 `"*"` 同时启用。内部错误与 panic 默认隐藏，仅在 `exposeInternalErrors=true` 时返回详情。`RunningServer.Close()` 关闭官方 `std.http.Server` 句柄并等待 accept 循环退出。
- **`grove.log` 范围。** 零外部依赖；仅 `Pretty` 与严格单行 `Json`（NDJSON）。`Field` 为扁平键值（`Int`/`Float`/`Bool` 以原生 JSON 标量输出），不支持嵌套结构值。`maxRecordBytes`（默认 64 KiB，必须 `> 0`）按 UTF-8 边界截断并附 `...(truncated)`；日志 API 非可失败，写失败被忽略。全局快捷入口受 `HAS_PROCESS && HAS_THREADS` 门控，受限目标请用 `Logger.NewWithWriter`。`RotatingFileWriter` 将可变状态装箱于 `^RotatingState` 并持 `Channel[Bool]` 写锁，按 `Sync()` → `Close()` → `fs.Rename` 轮转；注意 **C17（`#ISSUE-065`）**：Linux `0.20.2` 下 `std.fs.File.Sync()` 仅调用 `fflush`（零 FFI `fsync`），不保证掉电强持久化。不含采样或异步 sink。
- **HTML 解析器是容错实现，并非完整 HTML5 树构建器。** 支持注释、doctype、void/raw-text 标签（`script`/`style`）、RCDATA `<title>`/`<textarea>`（实体解码、内部标记按文本处理、不生成子元素）、属性与常见实体（`amp`、`lt`、`gt`、`quot`、`apos`、`nbsp` 及数字实体）；不实现隐式标签插入、foster parenting 或 adoption agency 算法。
- **`grove.datetime` 仅支持固定偏移。** 支持范围为 `0001-01-01` 至 `9999-12-31`，不含 IANA 时区数据库与夏令时；`Offset` 为固定 `-86400..+86400` 秒值。
- **`grove.config.WithEnv` 只覆盖已存在的叶路径。** Lin `0.20.x` 的 `std.os` 仍无 `Environ()` 枚举；文件中不存在的键请用 `WithEnvKeys` 或 `WithEnvMap` 注入。`IntStrict`/`FloatStrict`/`BoolStrict` 区分缺失（`.Ok(.None)`）与非法（`.Err(.InvalidConfig)`，含空白）。`LoadFiles` 使用默认上限。JSON 配置使用严格 `std.json`。
- **`grove.tmpl` 保持精简。** 支持 `{{ expr }}`、`{% if/elif/else/endif %}`、`{% for x in arr %}`（可带 `else`）、`{# 注释 #}`、`-` 空白裁剪、过滤器（`upper`、`lower`、`trim`、`length`、`default`、`join`、`replace`、`escape`、`safe`）以及 `loop.index/index0/first/last/length`；不支持模板继承/include/宏或映射遍历。
- **`grove.img` 解码限制。** PNG 在解码前预校验 IHDR 尺寸与解压后 IDAT 扫描行上限；JPEG/WebP 在解码前预解析帧头并校验尺寸；编码输入大小始终受 `lim.maxBytes` 限制。（`png 0.1.1` 没有 `DecodeWithLimit`，Grove 通过 `gzip.ZlibDecompressWithLimit` 预检 IDAT。）
- **`grove.archive` 内置 ZIP 与符号链接。** Grove 自行读写 ZIP EOCD、central directory 与 local header（无 `zip` 依赖），使用受限 `gzip.DeflateDecompressWithLimit` 解压并校验 CRC/尺寸，同时校验 LFH/CD 一致性与预算。解压始终拒绝符号链接条目，`allowSymlinks=true` 返回 `.Unsupported`。`PackDir` 现通过 `fs.Lstat`/`fs.ReadLink` 对真实文件符号链接、目录符号链接与符号链接源根目录返回 `.Unsupported`。registry 下限为 `tar >=0.1.8`、`gzip >=0.2.3`。
- **`grove.testing` 诊断。** `Eq` 要求 `T: Eq`（Lin 基元类型未实现 `ToString` trait，见 `LIN_ISSUES.md#ISSUE-042`）；自定义结构体请使用带格式化回调的 `EqFormatted`，基元类型通过动态 downcast 格式化。`LoopbackServer` 受 `HAS_NET && HAS_THREADS` 门控，在 `127.0.0.1:0` 上服务 `MockRequest`/`MockResponse`。
- **`grove.crypto` 范围。** 仅支持 Ed25519 签名；AEAD 要求 32 字节密钥并自动使用全新随机 nonce（XChaCha20-Poly1305 为 24 字节，AES-256-GCM 为 12 字节）。解密失败统一返回模糊 `.InvalidInput`；PBKDF2 拒绝低于 10,000 次迭代。`HexDecode` 严格校验（偶数长度、仅十六进制字符、不裁剪空白）。
- **Lin 测试发现。** `lin test --no-cache .` 不会递归发现子目录测试，需按 `src/<mod>` 显式执行 check/test。`lin bench .` 在本包布局同样报告 0 个基准，需调用 `lin bench src/<mod>`。
- **目标基线。** 本版本面向 Lin `>=0.20.0`（已在官方 `0.20.2` 验证），不使用 Lin `0.21`-dev 专属 API。

## 开发门禁

```bash
lin --version   # 已在官方 0.20.2 验证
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

当前测试期望（Lin 0.20.2，2026-12-23）：14 模块共 **217 tests** — `err` 4、`limits` 7、`http` 27、`config` 16、`cli` 23、`img` 26、`datetime` 14、`html` 11、`tmpl` 17、`testing` 11、`crypto` 12、`archive` 13、`log` 8、`web` 28。竞态门禁覆盖 **8 模块（148 tests）**：`http` 27、`img` 26、`crypto` 12、`testing` 11、`archive` 13、`cli` 23、`log` 8、`web` 28。7 个示例（`01`–`07`）在 `--deny-warnings` 下通过类型检查。

## 性能基线

2026-12-23 使用隔离官方 **Lin 0.20.2**（`aarch64-macos`）、`--samples 5`、`--time 200ms`、按模块执行（`lin bench src/<mod>`）实测。下表区间合并 C-0/C-1/C-2 验证运行结果；这些运行与工作区其他并发任务重叠，因此墙钟时间（尤其内存带宽密集的 `img` 与 TLS 握手）随主机负载明显波动。请在目标主机安静环境下运行同一命令刷新基线；回归判断以分配指标为主。

```bash
for m in img html tmpl crypto archive cli log http web; do
  lin bench src/$m --time 200ms --samples 5
done
```

| 基准 | 模块 | 中位数 | B/op | allocs/op | 说明 |
| :--- | :--- | ---: | ---: | ---: | :--- |
| `BenchLogDisabledLevelFastPath` | `log` | 27.6–31.4 ns | 0 B | 0 | 禁用级别短路（目标 <50 ns） |
| `BenchLogPrettyStructured` | `log` | 5.3 us | 223–225 B | 2 | Pretty、彩色开启、5 字段 |
| `BenchLogJsonStructured` | `log` | 4.3–5.1 us | 224 B | 2 | NDJSON 预构造字段（<5 us 目标边缘） |
| `BenchLogJsonStructuredWithFieldBuild` | `log` | 5.7 us | 304 B | 5 | NDJSON 含每次字段构造 |
| `BenchHttpKeepAliveReuseGet` | `http` | 216–249 us | 40.4 KB | 244 | 环回 HTTP GET，复用连接 |
| `BenchHttpNewConnectionGet` | `http` | 270–319 us | 40.6 KB | 240 | 每次新建连接 |
| `BenchHttpsKeepAliveReuseGet` | `http` | 0.48–0.66 ms | 46.5 KB | 403 | 环回 TLS 1.3 GET，复用连接 |
| `BenchHttpsNewConnectionGet` | `http` | 16.7–22.5 ms | 1.1 MB | ~5300 | 每次新建 TLS 握手（慢约 30×） |
| `BenchCanvas200Shapes512` | `img` | 8.6–10.2 ms | 0 B | 0 | 原地 Canvas 批量绘制（零拷贝热路径） |
| `BenchFillLinearGradient512` | `img` | 10.7–22.2 ms | 0 B | 0 | 受主机负载影响，仍零分配 |
| `BenchDrawAsciiText512` | `img` | 1.9–3.4 ms | 0 B | 0 | 两行 ASCII（scale 2/3）+ 填充 |
| `BenchDrawTextTrueType512` | `img` | 10.5–12.4 ms | 361.2 KB | 2548–2565 | 两行平滑抗锯齿 TrueType |
| `BenchResizeBilinear256To128` | `img` | 2.1–2.3 ms | 67.2 KB | 8 | 双线性缩放 |
| `BenchPngRoundTrip256` | `img` | 107–160 ms | 15.5 MB | 13344 | 编解码往返 |
| `BenchHtmlParseDocument` | `html` | 632–719 us | — | 891 | 文档解析（C-1 运行未记录 B/op） |
| `BenchHtmlSelectDescendant` | `html` | 495 us | — | — | 后代选择器 |
| `BenchTmplRenderList100` | `tmpl` | 877–879 us | 168.4 KB | 1916 | 列表渲染 |
| `BenchSha256_64KiB` | `crypto` | 4.4–4.5 ms | 0 B | 0 | 见下方依赖发布说明 |
| `BenchXChaCha20EncryptDecrypt_4KiB` | `crypto` | 1.1 ms | 106.5 KB | 168 | 加密 + 解密 |
| `BenchZipRoundTrip` | `archive` | 10.3–11.6 ms | — | 384 | 内置 ZIP + 已发布 `gzip`（见说明） |
| `BenchTarGzRoundTrip` | `archive` | 4.4 ms | — | — | tar + gzip 往返 |
| `BenchCliParseAndRenderPanelTable` | `cli` | 8.6–9.1 us | 1.9 KB | 17–18 | 解析 + Panel/Table 渲染 |
| `BenchWebDispatchJsonRoute` | `web` | 14.0 us | 2.3 KB | 20 | 零端口 `App.Dispatch` JSON 路由 |
| `BenchWebDispatchParamRoute` | `web` | 14.3 us | 2.7 KB | 23 | `:id` + 查询参数路由 |
| `BenchWebMiddlewareChain` | `web` | 27.2 us | 3.2 KB | 35 | RequestId + SecurityHeaders + AccessLog（NDJSON） |
| `BenchWebStaticFileServe` | `web` | 54.1 us | 68.9 KB | 37 | 512 字节文件，`Lstat` 遍历 + 受限读取（9.0 MB/s） |
| `BenchWebDispatchNotFound` | `web` | 11.8 us | 2.2 KB | 19 | 合成 JSON 404 |
| `BenchParseMultipart64KB` | `web` | 809.8 us | 65.8 KB | 25 | 64 KiB multipart 解析（77.5 MB/s） |
| `BenchFormatParseSse100` | `web` | 2.1 ms | 99.9 KB | 1020 | 100 条 SSE 格式化 + `http.ParseSseStream` 往返 |
| `BenchRotatingLogWrite` | `log` | 896.0 us | 1.1 KB | 17 | 加锁写入 + `Sync()` + 64 KiB C13 轮转 |
| `BenchSha256File1MB` | `crypto` | 311.9 ms | 32.1 KB | 3 | 1 MiB 流式 SHA-256（O(1) 32 KiB 缓冲） |

### `0.3.2` 人体工学与性能 Before vs After 实测对比（同机 Lin 0.20.2，`aarch64-macos`，`--samples 5 --time 200ms`）

| 基准 | 模块 | Before（中位数 / B/op / allocs） | After（中位数 / B/op / allocs） | 变化说明 |
| :--- | :--- | ---: | ---: | :--- |
| `BenchWebStaticFileServe` | `web` | 187.1 us / 70.3 KB / 51 | **84.3 us / 6.0 KB / 43** | **提速 2.2×，B/op 降 11.7×**（`ReadFileBounded` 预分配直读 + 零拆分路径校验） |
| `BenchFormatParseSse100` | `web` | 1.8 ms / 99.9 KB / 1020 | **317.7 us / 25.8 KB / 111** | **提速 5.7×，B/op 降 3.9×，allocs 降 9.2×**（`AppendSseEvent` + 单遍字节游标 `ParseSseStream`） |
| `BenchDrawTextTrueType512` | `img` | 13.5 ms / 184.8 KB / 1031 | **7.3 ms / 173.8 KB / 953** | **提速 1.85×（-46%），减少 78 次分配**（调用局部 `Map[U32, CachedGlyph]`，逐像素一致） |
| `BenchWebRangeAndEtag304` | `web` | —（0.3.2 新增） | **271.2 us / 18.5 KB / 102** | 4 KiB 静态文件 `304 Not Modified` + `206 Partial Content` 往返 |

### `0.3.3` 新增子模块基准实测（Lin 0.20.2，`aarch64-macos`，`--samples 5 --time 200ms`）

| 基准 | 模块 | 中位数 | B/op | allocs/op | 说明 |
| :--- | :--- | ---: | ---: | ---: | :--- |
| `BenchFsGlobMatch1k` | `fs` | 11.3 ms | 804.6 KB | 7500 | 1,000 次非递归 DP Glob 匹配 |
| `BenchIdUuidV7Generate` | `id` | 5.3 us | 145 B | 4 | OS CSPRNG 单调 RFC 9562 UUIDv7 |
| `BenchCsvParse1kRows` | `csv` | 8.7 ms | 379.0 KB | 10111 | 1,000 行带引号 RFC 4180 解析（4.1 MB/s） |
| `BenchTaskTtlCacheHit` | `task` | 847.5 ns | **0 B** | **0** | 单调时钟 `TtlCache.Get` 命中 |
| `BenchWebViewInvokeDispatch` | `webview` | 2.4 us | **0 B** | **0** | 常量时间令牌 + Host/Origin + P8 零分配快路径 |
| `BenchValidateSanitizeAndCase1k` | `validate` | 4.6 ms | 113.8 KB | 4521 | 1,000 次文件名清洗 + 命名转换 |

零拷贝 `Canvas`、渐变与 ASCII 文字基准均报告 **0 B/op 与 0 allocs/op**，印证原地绘制复用同一像素缓冲。

**依赖发布说明：** `BenchSha256_64KiB`（4.4–4.5 ms）与 `BenchZipRoundTrip`（10.3–11.6 ms）高于 0.2.1 基线（1.9 ms 与 1.8 ms），原因是已发布 `crypto 0.1.7` 内部封装 `hmac`，且内置 ZIP 现使用已发布 `gzip 0.2.3`；测量时 Stage 0 依赖性能提交尚未发布到 registry。`TarGzRoundTrip` 约 4.4 ms，对比 0.2.1 基线 4.3 ms。这些属于依赖发布时序差异，并非 Grove 逻辑退化。

## 许可证

Apache-2.0
