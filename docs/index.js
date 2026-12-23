(() => {
  const THEME_KEY = "lin-doc-theme";
  const LANG_KEY = "grove-lang";

  const I18N = {
    en: {
      "nav.modules": "Modules",
      "nav.recipes": "Recipes",
      "nav.bench": "Benchmarks",
      "nav.api": "API Docs",
      "hero.eyebrow": "Pure-Lin Standard Extension Kit · v__GROVE_VERSION__",
      "hero.title": "Batteries included for Lin.",
      "hero.lead": "14 cohesive pure-Lin modules for web services, HTTP/TLS Keep-Alive clients, structured logging, unified config, CLI UI, zero-copy image canvas, crypto, archives, HTML, templates, datetime, and testing — built on one error model and safe default limits.",
      "hero.ctaApi": "Browse API Docs",
      "hero.ctaLlms": "Copy llms.txt URL",
      "hero.ctaGithub": "GitHub Source",
      "fact.modules": "Pure Lin Modules",
      "fact.ffi": "No C / Subprocess Deps",
      "fact.lin": "Verified on 0.20.2",
      "fact.license": "Permissive License",
      "modules.title": "14 Cohesive Modules",
      "modules.sub": "Import only the submodules you need. Every card links straight to the generated Lin API reference.",
      "modules.searchPlaceholder": "Filter modules or symbols (e.g. web, TLS, canvas, 日志)...",
      "modules.empty": "No modules match your filter.",
      "modules.clear": "Reset filter",
      "recipes.title": "Real-World Recipes",
      "recipes.sub": "Five compact, compiler-verified Lin 0.20.2 snippets matching grove __GROVE_VERSION__ exports verbatim.",
      "recipes.viewApi": "Module API \u2192",
      "bench.title": "Performance Baselines",
      "bench.sub": "Measured directly on official Lin 0.20.2 (aarch64-macos, --samples 5 --time 200ms) across Grove's 9 @Bench suites.",
      "bench.kpi1": "In-place RGBA8 Canvas batch drawing (0 allocs/op)",
      "bench.kpi2": "Disabled log level short-circuit (0 B / 0 allocs)",
      "bench.kpi3": "0.48–0.66 ms reused TLS 1.3 vs 16.7–22.5 ms fresh",
      "bench.colName": "Benchmark",
      "bench.colMod": "Module",
      "bench.colMedian": "Median",
      "bench.colNotes": "Notes",
      "bench.n1": "Disabled level short-circuit (<50 ns target)",
      "bench.n2": "Pretty terminal output, color on, 5 fields",
      "bench.n3": "Strict NDJSON with prebuilt fields",
      "bench.n4": "Locked write + Sync() + 64 KiB rotation",
      "bench.n5": "Zero-port App.Dispatch JSON route",
      "bench.n6": "RequestId + SecurityHeaders + AccessLog",
      "bench.n7": "64 KiB multipart form parse (77.5 MB/s)",
      "bench.n8": "Loopback TLS 1.3 GET, reused pooled socket",
      "bench.n9": "Fresh TLS 1.3 handshake per request (~30\u00d7 slower)",
      "bench.n10": "In-place Canvas batch drawing (zero-copy hot path)",
      "bench.n11": "Two 5\u00d77 ASCII bitmap lines + fill",
      "bench.n12": "1 MiB streaming SHA-256 (O(1) 32 KiB buffer)",
      "bench.n13": "512 B static file, pre-allocated ReadFileBounded (11.7\u00d7 less B/op)",
      "bench.n14": "Single-byte Range 206 + weak ETag 304 round-trip",
      "bench.n15": "100 SSE frames, byte-cursor scan (5.7\u00d7 faster, 9.2\u00d7 fewer allocs)",
      "bench.n16": "Smooth-AA TrueType with call-local glyph cache (-46% time)",
      "bench.footnote": "Reproduce locally per module: <code>lin bench src/&lt;mod&gt; --samples 5 --time 200ms</code>. Alloc counts are the primary regression signal; wall times vary with host load.",
      "ai.badge": "AI-Native Context",
      "ai.desc": "Every exported type, function signature, target gate, safety limit, and idiomatic recipe in one machine-friendly document published straight from the repository root — so coding agents write verified Lin on the first try.",
      "ai.open": "Open llms.txt",
      "ai.copy": "Copy URL",
      "pulse.badge": "Flagship Dogfood Showcase",
      "pulse.desc": "A pure-Lin site health prober, visual status card renderer, and Ed25519-signed archive bundler built to dogfood Grove end-to-end — proving cross-module ergonomics from CLI parsing and HTTP probing to Canvas PNG cards and TAR.GZ release bundles.",
      "pulse.explore": "Explore All 14 APIs",
      "pulse.repo": "View Repository",
      "footer.meta": "Grove __GROVE_VERSION__ · Pure Lin · Apache-2.0",
      "footer.packages": "Lin Packages",
      "footer.lin": "Lin Language",
      "btn.copy": "Copy",
      "btn.copied": "Copied",
      "toast.copied": "Copied to clipboard",
      "toast.copyFail": "Clipboard unavailable — copy manually",
      "lang.toggle": "中文",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme",
      "cat.web": "Web & Net",
      "cat.app": "App & DX",
      "cat.media": "Media & Text",
      "cat.sec": "Security & IO",
      "cat.core": "Core & Test"
    },
    zh: {
      "nav.modules": "模块",
      "nav.recipes": "食谱",
      "nav.bench": "性能",
      "nav.api": "API 文档",
      "hero.eyebrow": "纯 Lin 一站式标准扩展套件 · v__GROVE_VERSION__",
      "hero.title": "面向 Lin 的纯 Lin 开箱即用套件。",
      "hero.lead": "14 个高内聚纯 Lin 模块，涵盖 Web 框架、HTTP/TLS Keep-Alive 客户端、结构化日志、统一配置、CLI 终端 UI、零拷贝图像画布、密码学、安全归档、HTML、模板、日期时间与测试断言，共享统一错误模型与保守安全上限。",
      "hero.ctaApi": "浏览 API 文档",
      "hero.ctaLlms": "复制 llms.txt 地址",
      "hero.ctaGithub": "GitHub 源码",
      "fact.modules": "纯 Lin 模块",
      "fact.ffi": "零 FFI / 零子进程",
      "fact.lin": "Lin 0.20.2 实测通过",
      "fact.license": "宽松开源协议",
      "modules.title": "14 个高内聚模块",
      "modules.sub": "按需导入子模块，每张卡片直链由官方 lin doc 生成的完整 API 参考页。",
      "modules.searchPlaceholder": "按模块名、中英文关键词或符号过滤（如 web、日志、canvas）...",
      "modules.empty": "没有匹配的模块。",
      "modules.clear": "清空筛选",
      "recipes.title": "真实代码食谱",
      "recipes.sub": "5 段约 15 行的真实 Lin 0.20.2 代码，全部通过 lin check --deny-warnings 校验，严格对齐 grove __GROVE_VERSION__。",
      "recipes.viewApi": "查看模块 API \u2192",
      "bench.title": "Performance Baselines 实测基线",
      "bench.sub": "基于官方 Lin 0.20.2（aarch64-macos，--samples 5 --time 200ms）在 Grove 9 套 @Bench 套件上的实测数据。",
      "bench.kpi1": "原地 RGBA8 Canvas 批量绘制（0 分配）",
      "bench.kpi2": "未启用日志级别快路径短路（0 B / 0 分配）",
      "bench.kpi3": "TLS 1.3 连接复用 0.48–0.66 ms vs 新建 16.7–22.5 ms",
      "bench.colName": "基准项",
      "bench.colMod": "模块",
      "bench.colMedian": "中位耗时",
      "bench.colNotes": "说明",
      "bench.n1": "未启用级别快路径短路（<50 ns 目标）",
      "bench.n2": "Pretty 彩色终端输出，5 个字段",
      "bench.n3": "严格单行 NDJSON（预构建字段）",
      "bench.n4": "加锁写入 + Sync() + 64 KiB 轮转",
      "bench.n5": "零端口 App.Dispatch JSON 路由",
      "bench.n6": "RequestId + SecurityHeaders + AccessLog",
      "bench.n7": "64 KiB Multipart 表单解析（77.5 MB/s）",
      "bench.n8": "本地回环 TLS 1.3 GET，连接池复用",
      "bench.n9": "每次新建 TLS 1.3 握手（慢约 30 倍）",
      "bench.n10": "原地 Canvas 批量绘制（零拷贝热路径）",
      "bench.n11": "双行 5\u00d77 ASCII 位图文字 + 填充",
      "bench.n12": "1 MiB 流式 SHA-256（O(1) 32 KiB 缓冲）",
      "bench.n13": "512 B 静态文件，预分配 ReadFileBounded（分配降 11.7 倍）",
      "bench.n14": "单段 Range 206 + 弱 ETag 304 往返",
      "bench.n15": "100 帧 SSE 字节游标扫描（提速 5.7 倍，allocs 降 9.2 倍）",
      "bench.n16": "平滑 AA TrueType + 局部字形缓存（耗时降 46%）",
      "bench.footnote": "本地按模块复现：<code>lin bench src/&lt;mod&gt; --samples 5 --time 200ms</code>。分配数作为主回归信号，耗时受宿主机负载影响。",
      "ai.badge": "AI 原生上下文",
      "ai.desc": "直接同步仓库根目录 llms.txt，收录全部导出类型、函数签名、编译目标门控、安全上限与真实食谱，让编程 Agent 一次写出零幻觉、可编译的 Lin 代码。",
      "ai.open": "打开 llms.txt",
      "ai.copy": "复制链接",
      "pulse.badge": "旗舰 Dogfood 标杆应用",
      "pulse.desc": "纯 Lin 编写的站点健康巡检、可视化状态卡渲染与 Ed25519 签名归档发布工具，完整串联 CLI、配置、HTTP 探测、Canvas PNG 渲染与 TAR.GZ 打包，验证跨模块实战人体工学。",
      "pulse.explore": "浏览全部 14 模块 API",
      "pulse.repo": "查看仓库源码",
      "footer.meta": "Grove __GROVE_VERSION__ · 纯 Lin · Apache-2.0",
      "footer.packages": "Lin 包索引",
      "footer.lin": "Lin 语言",
      "btn.copy": "复制",
      "btn.copied": "已复制",
      "toast.copied": "已复制到剪贴板",
      "toast.copyFail": "剪贴板不可用，请手动复制",
      "lang.toggle": "EN",
      "theme.toLight": "切换为亮色主题",
      "theme.toDark": "切换为暗色主题",
      "cat.web": "网络与 Web",
      "cat.app": "应用与 DX",
      "cat.media": "图像与文本",
      "cat.sec": "安全与归档",
      "cat.core": "核心与测试"
    }
  };

  const MODULES = [
    {
      id: "web",
      cat: "cat.web",
      en: "FastAPI/Flask-style web framework with middleware, strict CORS, multipart/SSE, secure static SPA serving, and zero-port App.Dispatch.",
      zh: "安全 Web 框架：路由分组、中间件链、严格 CORS、Multipart/SSE、防符号链接逃逸静态/SPA 服务与零端口 Dispatch。",
      symbols: ["App", "Group", "Context", "App.Dispatch", "StaticSpa", "AccessLogMiddleware"],
      kw: "server router middleware cors static spa cookie multipart sse rest api web 服务 路由 中间件"
    },
    {
      id: "http",
      cat: "cat.web",
      en: "Pure-Lin HTTP/1.1 + TLS 1.3 client with Keep-Alive connection pool, strict std.json decoding, IPv6, multipart, and SSE parsing.",
      zh: "纯 Lin HTTP/1.1 + TLS 1.3 客户端，内置 Keep-Alive 连接池、严格 std.json 解码、IPv6、Multipart 与 SSE 解析。",
      symbols: ["Client", "PoolOptions", "GetJson", "RequestBuilder", "ParseSseStream"],
      kw: "https tls keep-alive pool client request response json sse 客户端 连接池 请求"
    },
    {
      id: "log",
      cat: "cat.app",
      en: "Zero-dependency structured logger supporting Pretty terminal badges (NO_COLOR aligned), strict NDJSON, RotatingFileWriter, and MultiWriter.",
      zh: "零外依结构化日志器：Pretty 语义色标（兼容 NO_COLOR）、严格单行 NDJSON、轮转文件写入器与多路分发。",
      symbols: ["Logger", "LogOptions", "Level", "RotatingFileWriter", "MultiWriter"],
      kw: "logging logger ndjson pretty structured rotate file 日志 结构化 轮转"
    },
    {
      id: "config",
      cat: "cat.app",
      en: "Unified TOML, YAML, strict JSON, and .env loader with dotted paths, layered merge, env overrides, and *Strict optional accessors.",
      zh: "统一配置加载器：支持 TOML/YAML/严格 JSON/.env、点号路径、分层合并、环境变量覆盖与 *Strict 严格读取。",
      symbols: ["Config.Load", "WithEnv", "IntStrict", "Merge", "ValidateRequired"],
      kw: "toml yaml json dotenv env configuration 配置 环境变量"
    },
    {
      id: "cli",
      cat: "cat.app",
      en: "Declarative CLI parser with subcommands, RunArgs runner, Matches.Provided, NO_COLOR panels/tables, progress bars, and testable prompts.",
      zh: "声明式 CLI 解析与终端 UI：子命令、零样板 RunArgs、NO_COLOR 圆角面板/表格、进度条与可测交互提示。",
      symbols: ["App", "Command", "FlagSpec", "RunArgs", "Panel", "RenderTable"],
      kw: "terminal args flags subcommand table progress prompt 命令行 终端 表格"
    },
    {
      id: "img",
      cat: "cat.media",
      en: "RGBA8 Image + in-place zero-copy Canvas, PNG/JPEG/WebP codecs, AA shapes/gradients, 5\u00d77 ASCII bitmap text, and smooth-AA TrueType text.",
      zh: "RGBA8 图像与原地零拷贝 Canvas：PNG/JPEG/WebP 编解码、抗锯齿图形与渐变、5\u00d77 ASCII 与平滑 TrueType 文字渲染。",
      symbols: ["Canvas", "Image", "FillRoundedRect", "DrawAsciiText", "DrawText"],
      kw: "image png jpeg webp canvas draw truetype font text graphics 图像 画布 字体 绘图"
    },
    {
      id: "crypto",
      cat: "cat.sec",
      en: "High-level security primitives: SHA-256/512, streaming Sha256File, HMAC, CSPRNG, XChaCha20-Poly1305, AES-256-GCM, HKDF/PBKDF2, Ed25519.",
      zh: "高层密码学原语：SHA-256/512、流式文件哈希、HMAC、CSPRNG、XChaCha20/AES-GCM AEAD、HKDF/PBKDF2 与 Ed25519 签名。",
      symbols: ["Encrypt", "EncryptAesGcm", "Sha256File", "GenerateSigningKey", "SignHex"],
      kw: "hash sha256 hmac aead aes xchacha20 ed25519 hkdf pbkdf2 hex 加密 签名 哈希"
    },
    {
      id: "archive",
      cat: "cat.sec",
      en: "Safe ZIP, TAR, TAR.GZ, and GZIP utilities with a built-in pure-Lin ZIP codec, strict path/budget limits, and fs.Lstat symlink rejection.",
      zh: "安全归档工具（ZIP/TAR/TAR.GZ/GZIP）：内置纯 Lin ZIP 编解码、严格路径与体积上限，并基于 fs.Lstat 拦截符号链接逃逸。",
      symbols: ["PackBytes", "UnpackBytes", "PackDir", "ExtractFile", "ParseFormat"],
      kw: "zip tar targz gzip compress extract symlink 压缩 解压 归档"
    },
    {
      id: "html",
      cat: "cat.media",
      en: "Tolerant HTML parser, arena-backed DOM, CSS selector queries, entity escape/unescape, and HTML5 RCDATA handling for title/textarea.",
      zh: "容错 HTML 解析器与 Arena DOM：支持 CSS 选择器查询、实体转义/反转义与 title/textarea RCDATA 解析。",
      symbols: ["Parse", "Document", "Element", "Select", "SelectOne", "Escape"],
      kw: "dom css selector scrape parse entity 网页 解析 选择器"
    },
    {
      id: "tmpl",
      cat: "cat.media",
      en: "Auto-escaping template engine with loops, conditionals, filters, immutable Context.With* builders, and Value.From* helpers.",
      zh: "自动 HTML 转义模板引擎：支持循环、条件、过滤器、不可变 Context.With* 链式构造与 Value.From* 转换。",
      symbols: ["Template.Compile", "Context", "Value.FromStrMap", "Render", "RenderText"],
      kw: "template render escape filter jinja mustache 模板 渲染"
    },
    {
      id: "datetime",
      cat: "cat.media",
      en: "Proleptic Gregorian Date/Time/Span, fixed UTC offsets, RFC 3339 and custom pattern parse/format, calendar arithmetic, and Humanize.",
      zh: "公历日期时间套件：Date/Time/Span、固定时区偏移、RFC 3339 与自定义格式解析/输出、日历运算与人性化时间差。",
      symbols: ["DateTime", "Date", "Offset", "Span", "ParseRfc3339", "Format"],
      kw: "date time utc rfc3339 calendar duration timestamp 日期 时间 时区"
    },
    {
      id: "testing",
      cat: "cat.core",
      en: "Diagnostic assertions (Eq, BytesEq, ErrKind), isolated TempWorkspace, golden AssertSnapshot, and LoopbackServer HTTP test fixture.",
      zh: "富诊断测试工具：Eq/BytesEq/ErrKind 断言、隔离 TempWorkspace、金标准快照比对与 LoopbackServer 回环测试服务。",
      symbols: ["Eq", "ErrKind", "TempWorkspace", "AssertSnapshot", "LoopbackServer"],
      kw: "test assert snapshot mock loopback fixture 测试 断言 快照"
    },
    {
      id: "limits",
      cat: "cat.core",
      en: "Conservative default safety budgets (bytes, headers, depth, pixels, timeouts, redirects) and bounded chunked ReadFileBounded.",
      zh: "统一保守安全上限（字节数、头大小、嵌套深度、像素、超时、重定向）与分块有界文件读取 ReadFileBounded。",
      symbols: ["Limits.Default", "Limits.Validate", "ReadFileBounded"],
      kw: "safety budget cap bounded reader limits 安全 上限 防护"
    },
    {
      id: "err",
      cat: "cat.core",
      en: "Unified GroveError and GroveErrorKind model shared across all 14 modules with structured op context and consistent ToString formatting.",
      zh: "贯穿全部 14 模块的统一 GroveError / GroveErrorKind 错误模型，提供结构化操作上下文与一致的错误格式化。",
      symbols: ["GroveError", "GroveErrorKind", "GroveError.New", "GroveError.Wrap"],
      kw: "error result kind wrap diagnostics 错误 处理"
    }
  ];

  const RECIPES = [
    {
      id: "web",
      mod: "grove.web",
      api: "./api/grove.web.html",
      labelEn: "Web Service",
      labelZh: "Web 服务",
      descEn: "Routes, middleware chain, strict JSON responses, and zero-port App.Dispatch.",
      descZh: "路由注册、中间件链、严格 JSON 响应与零端口 App.Dispatch 测试。",
      code: `import grove.err
import grove.log
import grove.web
import std.json

pub fun Main() -> I64 ! err.GroveError {
\tlet logger = try log.Logger.New(log.LogOptions.Json())
\tvar app = try web.App.NewWith(web.ServerOptions{ addr: "127.0.0.1:0" })
\tapp.Use(web.RequestIdMiddleware())
\tapp.Use(web.SecurityHeadersMiddleware())
\tapp.Use(web.AccessLogMiddleware(logger))
\tapp.Get("/health", (ctx: ^web.Context) => {
\t\tlet body: Map[String, json.JsonValue] = [:]
\t\tbody.Set("status", json.JsonValue.Str("ok"))
\t\tctx.Json(200, json.JsonValue.Obj(body))
\t\t.Ok(.())
\t})
\tlet resp = app.Dispatch(web.TestRequest{ method: "GET"; path: "/health" })
\tPrintln(resp.status.ToString() + " " + resp.Text())
\t.Ok(0)
}`
    },
    {
      id: "http",
      mod: "grove.http",
      api: "./api/grove.http.html",
      labelEn: "HTTP Client",
      labelZh: "HTTP 客户端",
      descEn: "TLS 1.3 + Keep-Alive pool with strict std.json decoding and idle-pool inspection.",
      descZh: "TLS 1.3 + Keep-Alive 连接池、严格 std.json 解码与空闲连接观测。",
      code: `import grove.err
import grove.http as gh

pub fun Main() -> I64 ! err.GroveError {
\tlet opts = gh.ClientOptions{
\t\tpool: gh.PoolOptions{ maxIdlePerHost: 4; maxIdleTotal: 32 }
\t}
\tlet client = try gh.Client.New(opts)
\tlet resp = try client.Get("https://example.com/api/status")
\tlet ok = try resp.EnsureOk()
\tlet data = try ok.Json()
\tPrintln("status=" + ok.status.ToString() + " idle=" + client.IdleConnectionCount().ToString())
\tPrintln(data.Stringify())
\tclient.CloseIdleConnections()
\t.Ok(0)
}`
    },
    {
      id: "log",
      mod: "grove.log",
      api: "./api/grove.log.html",
      labelEn: "Structured Logging",
      labelZh: "结构化日志",
      descEn: "Pretty terminal badges with immutable derived fields alongside strict single-line NDJSON.",
      descZh: "Pretty 彩色终端日志、不可变派生上下文字段与严格单行 NDJSON 输出。",
      code: `import grove.err
import grove.log

pub fun Main() -> I64 ! err.GroveError {
\tlet pretty = try log.Logger.New(log.LogOptions{ level: .Debug; format: .Pretty; color: true })
\tlet req = pretty.With(log.Str("service", "billing"), log.Str("req_id", "r-42"))
\treq.Info("request started", log.Str("method", "GET"), log.Str("path", "/invoices"))
\treq.Warn("slow query", log.Int("latency_ms", 312), log.Bool("cached", false))
\tlet ndjson = try log.Logger.New(log.LogOptions.Json())
\tndjson.Error("sync failed", log.Str("job", "invoice-sync"), log.Int("attempt", 3))
\t.Ok(0)
}`
    },
    {
      id: "cli",
      mod: "grove.cli + grove.config",
      api: "./api/grove.config.html",
      labelEn: "Config + CLI",
      labelZh: "配置 + CLI",
      descEn: "Declarative flags, optional TOML + APP_* env overrides, IntStrict, and NO_COLOR Panel UI.",
      descZh: "声明式命令行参数、可选 TOML + APP_* 环境变量覆盖、IntStrict 与圆角终端面板。",
      code: `import grove.cli
import grove.config
import grove.err

pub fun Main() -> I64 {
\tlet app = cli.App.New("srv", "__GROVE_VERSION__", "Service runner")
\t\t.Flag(cli.FlagSpec{ name: "config"; short: "c"; kind: .Str; defaultVal: "app.toml"; help: "Config path" })
\tapp.RunArgs(["--config", "app.toml"], (m) => {
\t\tlet cfg = (try config.Config.LoadOptional(m.StrOr("config", "app.toml"))).WithEnv("APP_")
\t\tlet host = cfg.StrOr("server.host", "127.0.0.1")
\t\tlet port = match try cfg.IntStrict("server.port") {
\t\t\t.Some(v) => v
\t\t\t.None => 8080
\t\t}
\t\tlet pairs = [cli.KeyVal{ key: "host"; value: host }, cli.KeyVal{ key: "port"; value: port.ToString() }]
\t\tPrintln(cli.Panel("Server Config", cli.KeyValue(pairs)))
\t\t.Ok(0)
\t})
}`
    },
    {
      id: "img",
      mod: "grove.img",
      api: "./api/grove.img.html",
      labelEn: "Image Processing",
      labelZh: "图像处理",
      descEn: "Zero-copy in-place Canvas with linear gradient, rounded rect, AA primitives, and 5\u00d77 ASCII text.",
      descZh: "零拷贝原地 Canvas：线性渐变、圆角矩形、抗锯齿线条/圆、5\u00d77 ASCII 文字与 PNG 导出。",
      code: `import grove.err
import grove.img

pub fun Main() -> I64 ! err.GroveError {
\tvar c = try img.Canvas.New(320, 180, img.Color.Rgb(15, 23, 42))
\tc.FillLinearGradient(0, 0, 320, 180, img.Color.Rgb(14, 165, 233), img.Color.Rgb(6, 182, 212), true)
\tc.FillRoundedRect(20, 20, 280, 140, 16, img.Color.Rgba(15, 23, 42, 220))
\tc.DrawLineAA(36.0, 136.0, 284.0, 44.0, img.Color.Rgba(56, 189, 248, 230))
\tc.DrawCircleAA(244.0, 90.0, 28.0, img.Color.Rgba(34, 211, 238, 220))
\tc.DrawAsciiText(40, 72, "GROVE", 3, img.Color.White())
\tlet out = try c.IntoImage()
\ttry out.Save("badge.png")
\tPrintln("saved " + out.Width().ToString() + "x" + out.Height().ToString())
\t.Ok(0)
}`
    }
  ];

  const LIN_KEYWORDS = new Set([
    "import", "as", "pub", "fun", "let", "var", "try", "match",
    "if", "else", "return", "defer", "struct", "enum", "true", "false"
  ]);

  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const langBtn = document.getElementById("langBtn");
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const modulesGrid = document.getElementById("modulesGrid");
  const modulesEmpty = document.getElementById("modulesEmpty");
  const moduleSearch = document.getElementById("moduleSearch");
  const moduleCount = document.getElementById("moduleCount");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const recipeTabs = document.getElementById("recipeTabs");
  const recipeModBadge = document.getElementById("recipeModBadge");
  const recipeDesc = document.getElementById("recipeDesc");
  const recipeApiLink = document.getElementById("recipeApiLink");
  const recipeCode = document.getElementById("recipeCode");
  const recipeCopyBtn = document.getElementById("recipeCopyBtn");
  const toastEl = document.getElementById("toast");

  let lang = "en";
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "zh" || saved === "en") lang = saved;
  } catch {}

  let activeRecipeId = RECIPES[0].id;
  let toastTimer = null;

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightLin(src) {
    const tokenRe = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?(?:u8|i64|f64)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("//")) {
        out += `<span class="tok-cm">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith('"')) {
        out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
      } else if (/^\d/.test(tok)) {
        out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
      } else if (LIN_KEYWORDS.has(tok)) {
        out += `<span class="tok-kw">${tok}</span>`;
      } else if (/^[A-Z]/.test(tok)) {
        out += `<span class="tok-ty">${tok}</span>`;
      } else {
        out += escapeHtml(tok);
      }
      last = tokenRe.lastIndex;
    }
    if (last < src.length) out += escapeHtml(src.slice(last));
    return out;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1900);
  }

  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t("toast.copied"));
      if (btn) {
        const orig = btn.textContent;
        btn.classList.add("is-copied");
        btn.textContent = t("btn.copied");
        setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.textContent = orig;
        }, 1600);
      }
    } catch {
      showToast(t("toast.copyFail"));
    }
  }

  function syncThemeIcon() {
    const dark = root.dataset.theme === "dark";
    const path = dark
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2"/>'
      : '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>';
    themeBtn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">${path}</svg>`;
    themeBtn.setAttribute("aria-label", dark ? t("theme.toLight") : t("theme.toDark"));
  }

  function renderModules() {
    const q = (moduleSearch.value || "").trim().toLowerCase();
    const matched = MODULES.filter((m) => {
      if (!q) return true;
      const hay = [
        "grove." + m.id,
        m.id,
        m.en,
        m.zh,
        m.kw,
        m.symbols.join(" ")
      ].join(" ").toLowerCase();
      return q.split(/\s+/).every((part) => hay.includes(part));
    });

    moduleCount.textContent = `${matched.length} / ${MODULES.length}`;
    modulesEmpty.hidden = matched.length > 0;

    modulesGrid.innerHTML = matched
      .map((m) => {
        const desc = lang === "zh" ? m.zh : m.en;
        const chips = m.symbols
          .map((s) => `<span class="chip">${escapeHtml(s)}</span>`)
          .join("");
        return `<a class="mod-card" href="./api/grove.${m.id}.html">
  <div class="mod-card-top">
    <span class="mod-name">grove.${m.id}</span>
    <span class="mod-cat">${escapeHtml(t(m.cat))}</span>
  </div>
  <p class="mod-desc">${escapeHtml(desc)}</p>
  <div class="chip-list">${chips}</div>
</a>`;
      })
      .join("");
  }

  function renderRecipeTabs() {
    recipeTabs.innerHTML = RECIPES.map((r) => {
      const selected = r.id === activeRecipeId ? "true" : "false";
      const label = lang === "zh" ? r.labelZh : r.labelEn;
      return `<button class="recipe-tab" type="button" role="tab" aria-selected="${selected}" data-recipe="${r.id}">${escapeHtml(label)}</button>`;
    }).join("");
  }

  function renderActiveRecipe() {
    const r = RECIPES.find((item) => item.id === activeRecipeId) || RECIPES[0];
    recipeModBadge.textContent = r.mod;
    recipeDesc.textContent = lang === "zh" ? r.descZh : r.descEn;
    recipeApiLink.href = r.api;
    recipeCode.innerHTML = highlightLin(r.code);
    recipeCopyBtn.dataset.copy = r.code;
  }

  function applyI18n() {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    langBtn.textContent = t("lang.toggle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (key === "bench.footnote") {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    syncThemeIcon();
    renderModules();
    renderRecipeTabs();
    renderActiveRecipe();
  }

  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch {}
    syncThemeIcon();
  });

  langBtn.addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    applyI18n();
  });

  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  mobileNav.addEventListener("click", (ev) => {
    if (ev.target.closest("a")) {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  moduleSearch.addEventListener("input", renderModules);
  clearSearchBtn.addEventListener("click", () => {
    moduleSearch.value = "";
    renderModules();
    moduleSearch.focus();
  });

  recipeTabs.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-recipe]");
    if (!btn) return;
    activeRecipeId = btn.getAttribute("data-recipe");
    renderRecipeTabs();
    renderActiveRecipe();
  });

  document.addEventListener("click", (ev) => {
    const copyBtn = ev.target.closest("[data-copy]");
    if (!copyBtn) return;
    const text = copyBtn.getAttribute("data-copy");
    if (text) copyText(text, copyBtn);
  });

  applyI18n();
})();
