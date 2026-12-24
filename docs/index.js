(() => {
  const THEME_KEY = "lin-doc-theme";
  const LANG_KEY = "grove-lang";
  const I18N = {
    en: {
      "nav.skip": "Skip to modules",
      "nav.label": "Primary navigation",
      "nav.menu": "Menu",
      "nav.modules": "Modules",
      "nav.recipes": "Examples",
      "nav.bench": "Benchmarks",
      "nav.api": "API Docs",
      "nav.footer": "Footer",
      "hero.title": "Community extensions for Lin",
      "hero.lead": "Build web services, desktop shells, CLI tools, KV storage, and image pipelines with 28 pure Lin modules. Import only what you need.",
      "hero.ctaApi": "API reference",
      "hero.copy": "Copy install command",
      "fact.ffi": "Zero FFI",
      "modules.title": "Modules",
      "modules.filter": "Filter by category",
      "modules.searchPlaceholder": "Search modules or APIs",
      "modules.empty": "No modules match these filters.",
      "modules.clear": "Clear filters",
      "cat.all": "All",
      "cat.any": "All categories",
      "cat.web": "Web & network",
      "cat.app": "App tools",
      "cat.media": "Media & text",
      "cat.sec": "Security & I/O",
      "cat.core": "Core & testing",
      "recipes.title": "Code examples",
      "recipes.sub": "Try these examples in a Lin project with Grove installed.",
      "bench.title": "Benchmarks",
      "bench.sub": "Measured with Lin 0.21.0 (grove __GROVE_VERSION__) on macOS ARM64 (Apple M6), five samples of 200 ms each.",
      "bench.kpi1": "Faster 512 × 512 linear gradient fill (71.45 µs, SIMD)",
      "bench.kpi2": "Skip a disabled log level with zero allocations",
      "bench.kpi3": "Faster loopback TLS 1.3 requests with keep-alive reuse",
      "bench.details": "All 21 benchmark results",
      "bench.colName": "Benchmark",
      "bench.colMod": "Module",
      "bench.colMedian": "Median",
      "bench.colNotes": "Notes",
      "bench.n1": "1.44× speedup · disabled level short-circuit",
      "bench.n2": "2.35× speedup · pretty terminal output, 5 fields",
      "bench.n3": "2.23× speedup · strict NDJSON, prebuilt fields",
      "bench.n4": "1.71× speedup · locked write + Sync() + rotation",
      "bench.n5": "1.42× speedup · zero-port App.Dispatch JSON route",
      "bench.n6": "1.31× speedup · RequestId + SecurityHeaders + AccessLog",
      "bench.n7": "2.52× speedup · 323.0 MB/s multipart form parse",
      "bench.n8": "Loopback TLS 1.3 GET, reused pooled socket",
      "bench.n9": "Fresh TLS 1.3 handshake per request (~75× slower)",
      "bench.n10": "5.19× speedup · in-place Canvas batch drawing",
      "bench.n11": "33.36× speedup · two 5×7 ASCII bitmap lines",
      "bench.n12": "34.38× speedup · 210.9 MB/s (hardware-accelerated std.crypto)",
      "bench.n13": "1.52× speedup · 512 B static file serve",
      "bench.n14": "2.27× speedup · Range 206 + weak ETag 304 round-trip",
      "bench.n15": "2.57× speedup · 100 SSE frames, byte-cursor scan",
      "bench.n16": "3.62× speedup · smooth-AA TrueType, glyph cache",
      "bench.n17": "256.56× speedup · 13996.8 MB/s linear gradient",
      "bench.n18": "15.82× speedup · 91× fewer allocs (20.6 MB/s)",
      "bench.n19": "29.52× speedup · 101.4 MB/s ZIP extraction",
      "bench.n20": "27.28× speedup · DP glob matcher, zero allocs",
      "bench.n21": "2.07× speedup · fail-closed IPC dispatch",
      "bench.footnote": "Run on any module with src/<mod>. Compare allocations first, as timings vary with system load.",
      "resources.title": "Resources",
      "art.title": "Drawing Grove",
      "art.desc": "Explore the Lin code that paints this page’s day and night scenes with grove.img.",
      "ai.desc": "Give your coding assistant a reference for Grove’s types, signatures, and examples.",
      "ai.open": "Open file",
      "ai.copy": "Copy URL",
      "pulse.title": "Showcases & CLI",
      "pulse.desc": "Explore real Lin applications and scaffolding built with Grove.",
      "footer.packages": "Lin Packages",
      "footer.lin": "Lin Language",
      "btn.copy": "Copy",
      "toast.copied": "Copied to clipboard",
      "toast.copyFail": "Select the text and copy it manually.",
      "lang.toggle": "中文",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme"
    },
    zh: {
      "nav.skip": "跳到模块列表",
      "nav.label": "主导航",
      "nav.menu": "菜单",
      "nav.modules": "模块",
      "nav.recipes": "示例",
      "nav.bench": "性能测试",
      "nav.api": "API 文档",
      "nav.footer": "页脚",
      "hero.title": "Lin 的社区扩展库",
      "hero.lead": "用纯 Lin 构建 Web 服务、桌面壳、CLI、KV 存储与图像流水线。\n28 个模块按需导入，独立于编译器发布。",
      "hero.ctaApi": "查看 API 文档",
      "hero.copy": "复制安装命令",
      "fact.ffi": "零 FFI",
      "modules.title": "模块",
      "modules.filter": "按类别筛选模块",
      "modules.searchPlaceholder": "搜索模块或 API 符号",
      "modules.empty": "没有符合当前条件的模块。",
      "modules.clear": "清空筛选",
      "cat.all": "全部",
      "cat.any": "全部分类",
      "cat.web": "Web 与网络",
      "cat.app": "应用工具",
      "cat.media": "媒体与文本",
      "cat.sec": "安全与存储",
      "cat.core": "基础与测试",
      "recipes.title": "代码示例",
      "recipes.sub": "在已安装 Grove 的 Lin 项目中运行以下示例。",
      "bench.title": "性能测试",
      "bench.sub": "在 macOS ARM64（Apple M6）上使用 Lin 0.21.0（grove __GROVE_VERSION__）测试，每项采样 5 次，每次 200 毫秒。",
      "bench.kpi1": "512 × 512 线性渐变填充提速幅度（71.45 µs，SIMD）",
      "bench.kpi2": "跳过未启用级别的日志，零内存分配",
      "bench.kpi3": "本机回环 TLS 1.3 请求复用连接的提速幅度",
      "bench.details": "查看全部 21 项测试结果",
      "bench.colName": "基准项",
      "bench.colMod": "模块",
      "bench.colMedian": "中位耗时",
      "bench.colNotes": "说明",
      "bench.n1": "提速 1.44× · 未启用级别快路径短路",
      "bench.n2": "提速 2.35× · Pretty 终端输出，5 个字段",
      "bench.n3": "提速 2.23× · 严格单行 NDJSON（预构建字段）",
      "bench.n4": "提速 1.71× · 加锁写入 + Sync() + 轮转",
      "bench.n5": "提速 1.42× · 零端口 App.Dispatch JSON 路由",
      "bench.n6": "提速 1.31× · RequestId + SecurityHeaders + AccessLog",
      "bench.n7": "提速 2.52× · 323.0 MB/s Multipart 表单解析",
      "bench.n8": "本地回环 TLS 1.3 GET，连接池复用",
      "bench.n9": "每次新建 TLS 1.3 握手（慢约 75 倍）",
      "bench.n10": "提速 5.19× · 原地 Canvas 批量绘制",
      "bench.n11": "提速 33.36× · 双行 5×7 ASCII 位图文字",
      "bench.n12": "提速 34.38× · 210.9 MB/s（硬件加速 std.crypto）",
      "bench.n13": "提速 1.52× · 512 B 静态文件服务",
      "bench.n14": "提速 2.27× · Range 206 + 弱 ETag 304 往返",
      "bench.n15": "提速 2.57× · 100 帧 SSE 字节游标扫描",
      "bench.n16": "提速 3.62× · 平滑 AA TrueType + 局部字形缓存",
      "bench.n17": "提速 256.56× · 13996.8 MB/s 线性渐变填充",
      "bench.n18": "提速 15.82× · allocs 降 91×（20.6 MB/s）",
      "bench.n19": "提速 29.52× · 101.4 MB/s ZIP 解压",
      "bench.n20": "提速 27.28× · DP Glob 匹配，零分配",
      "bench.n21": "提速 2.07× · 默认 Fail-Closed IPC 调度",
      "bench.footnote": "可通过 src/<mod> 单独运行任意模块基准。耗时会随系统负载变化，比较不同版本时可优先看分配次数。",
      "resources.title": "相关资源",
      "art.title": "绘制 Grove 林景",
      "art.desc": "下载本页插画的 Lin 源码，看看如何用 grove.img 绘制昼夜两种林景。",
      "ai.desc": "把 Grove 的类型、函数签名和代码示例提供给编程助手。",
      "ai.open": "打开文件",
      "ai.copy": "复制链接",
      "pulse.title": "实战项目与脚手架",
      "pulse.desc": "浏览基于 Grove 构建的真实 Lin 应用与项目脚手架。",
      "footer.packages": "Lin 包索引",
      "footer.lin": "Lin 语言",
      "btn.copy": "复制",
      "toast.copied": "已复制到剪贴板",
      "toast.copyFail": "请选中文字手动复制。",
      "lang.toggle": "EN",
      "theme.toLight": "切换为浅色主题",
      "theme.toDark": "切换为深色主题"
    }
  };

  const MODULES = [
    {
      id: "web", cat: "cat.web",
      icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q8 10 0 20-8-10 0-20Z",
      en: "Build routes, compose middleware, and serve files or event streams.",
      zh: "组合路由和中间件，托管静态文件或推送事件流。",
      kw: "server router middleware cors static spa cookie multipart sse rest api web 服务 路由 中间件 fastapi flask dispatch 框架 跨域 事件流"
    },
    {
      id: "http", cat: "cat.web",
      icon: "M3 7h18l-5-5m5 15H3l5 5",
      en: "Send HTTP requests, reuse TLS connections, and decode JSON responses.",
      zh: "发送 HTTP 请求，复用 TLS 连接并解析 JSON。",
      kw: "https tls keep-alive pool client request response json sse 客户端 连接池 请求 http/1.1 1.3 std.json ipv6 multipart"
    },
    {
      id: "log", cat: "cat.app",
      icon: "M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5",
      en: "Write structured logs to a terminal, rotating files, or multiple outputs.",
      zh: "输出结构化日志，支持多路写入和文件轮转。",
      kw: "logging logger ndjson pretty structured rotate file 日志 结构化 轮转 no_color writer 终端 文件 多路"
    },
    {
      id: "config", cat: "cat.app",
      icon: "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11M11 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-7 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
      en: "Merge TOML, YAML, JSON, and .env settings with environment overrides.",
      zh: "合并 TOML、YAML、JSON 和环境变量配置。",
      kw: "toml yaml json dotenv env configuration .env 配置 环境变量 dotted paths strict 合并 分层解析"
    },
    {
      id: "cli", cat: "cat.app",
      icon: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Zm2 5 3 3-3 3m6 0h5",
      en: "Parse flags and subcommands, then display prompts, tables, and progress bars.",
      zh: "解析命令行参数，显示交互提示、表格和进度条。",
      kw: "terminal args flags subcommand table progress prompt 命令行 终端 表格 no_color ui matches.provided 参数 子命令 进度条"
    },
    {
      id: "img", cat: "cat.media",
      icon: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 3 3 5-6 5 6M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z",
      en: "Draw on a canvas, render text, and convert PNG, JPEG, or WebP images.",
      zh: "绘制图文，转换 PNG、JPEG 和 WebP 图像。",
      kw: "image png jpeg webp canvas draw truetype font text graphics 图形 文字 图像 画布 字体 绘图 rgba8 zero-copy ascii gradient bitmap anti-aliasing 零拷贝 渐变 编解码 抗锯齿"
    },
    {
      id: "crypto", cat: "cat.sec",
      icon: "M12 2 3 6v5c0 5 3 8 9 11 6-3 9-6 9-11V6Zm-4 10 3 3 5-6",
      en: "Hash files, encrypt messages, and sign or verify data with Ed25519.",
      zh: "计算哈希、加密消息，用 Ed25519 签名和验签。",
      kw: "hash sha256 hmac aead aes xchacha20 ed25519 hkdf pbkdf2 hex 加密 签名 哈希 sha-256 sha-512 csprng xchacha20-poly1305 aes-256-gcm 密钥"
    },
    {
      id: "archive", cat: "cat.sec",
      icon: "M3 3h18v5H3zm2 5v12h14V8m-9 4h4",
      en: "Pack and extract ZIP, TAR, and GZIP files with path and size checks.",
      zh: "读写 ZIP、TAR 和 GZIP，校验路径和文件大小。",
      kw: "zip tar targz gzip compress extract symlink 压缩 解压 归档 tar.gz path symlinks fs.lstat 符号链接"
    },
    {
      id: "html", cat: "cat.media",
      icon: "m7 6-6 6 6 6m10-12 6 6-6 6M14 4l-4 16",
      en: "Parse HTML, query the DOM with CSS selectors, and escape entities.",
      zh: "解析 HTML，用 CSS 选择器查询 DOM。",
      kw: "dom css selector scrape parse entity 实体 转义 网页 解析 选择器 html5 textarea title rcdata arena 容错"
    },
    {
      id: "tmpl", cat: "cat.media",
      icon: "M9 3H8q-3 0-3 3v3q0 3-3 3 3 0 3 3v3q0 3 3 3h1m6-18h1q3 0 3 3v3q0 3 3 3-3 0-3 3v3q0 3-3 3h-1",
      en: "Render HTML templates with loops, filters, and automatic escaping.",
      zh: "渲染 HTML 模板，支持循环、过滤器和自动转义。",
      kw: "template render escape filter jinja mustache 模板 渲染 context condition immutable 过滤器 上下文"
    },
    {
      id: "datetime", cat: "cat.media",
      icon: "M7 2v4m10-4v4M3 10h18M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 14h2m4 0h2m-8 3h2",
      en: "Parse and format dates, apply UTC offsets, resolve embedded IANA timezones (tzdb) and DST rules.",
      zh: "解析和格式化日期，支持 UTC 偏移、内嵌 IANA 时区（tzdb）与夏令时解析。",
      kw: "date time utc rfc3339 calendar duration timestamp tzdb iana timezone dst 日期 时间 时区 夏令时 humanize rfc 3339 日历"
    },
    {
      id: "testing", cat: "cat.core",
      icon: "M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8",
      en: "Test with detailed assertions, snapshots, and a local HTTP server.",
      zh: "使用断言、快照和本地 HTTP 服务编写测试。",
      kw: "test assert snapshot mock loopback fixture 测试 断言 快照 byteseq diagnostics 诊断 临时 工作区"
    },
    {
      id: "limits", cat: "cat.core",
      icon: "M3 18a10 10 0 1 1 18 0H3Zm9-4 5-6M7 10l1 1m4-5v1",
      en: "Set size, depth, and time limits for processing external data.",
      zh: "限制外部数据的大小、嵌套深度和处理时间。",
      kw: "safety budget cap bounded reader limits 安全 上限 防护 bytes headers timeout redirects pixels 超时 文件读取 字节 像素 重定向"
    },
    {
      id: "err", cat: "cat.core",
      icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7v6m0 4v.1",
      en: "Handle errors across modules with a shared type and operation context.",
      zh: "统一错误类型，保留失败操作的上下文。",
      kw: "error result kind wrap diagnostics 错误 处理 tostring context 诊断 类型"
    },
    {
      id: "webview", cat: "cat.web",
      icon: "M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 16h8m-4-3v3",
      en: "Pure-Lin WebView shell core: fail-closed capabilities, launch token, guarded SSE, binary IPC, embedded assets, and HITL hooks.",
      zh: "纯 Lin WebView 宿主核心：零信任能力授权、启动令牌、前置鉴权 SSE、二进制 IPC、内嵌资源与 HITL 审批。",
      kw: "webview desktop tauri ipc bridge capability token loopback sse binary hitl 桌面 桥接 能力 令牌"
    },
    {
      id: "fs", cat: "cat.app",
      icon: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z",
      en: "Atomic writes, symlink-safe WalkDir/CopyDir, DP GlobMatch, and temp dirs.",
      zh: "原子写、防符号链接环遍历/拷贝、无 ReDoS Glob 匹配与临时目录。",
      kw: "fs file atomic rename walkdir copydir glob tempdir 文件 原子写 遍历 拷贝 临时目录"
    },
    {
      id: "task", cat: "cat.app",
      icon: "M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6 2.8-2.8",
      en: "Bounded MapConcurrent pool, backoff Retry, monotonic TTL/LRU cache, and Semaphore.",
      zh: "有界并发池、退避重试、单调时钟 TTL/LRU 缓存与信号量。",
      kw: "task concurrent map retry backoff ttl cache lru semaphore 并发 重试 缓存 信号量"
    },
    {
      id: "csv", cat: "cat.media",
      icon: "M3 5h18v14H3V5Zm0 5h18M3 14h18M9 5v14m6-14v14",
      en: "Strict RFC 4180 CSV and TSV parsing, records mapping, and safe encoding.",
      zh: "严格 RFC 4180 CSV/TSV 解析、表头映射与安全编码。",
      kw: "csv tsv rfc4180 parse encode records delimiter 表格 解析 编码"
    },
    {
      id: "validate", cat: "cat.media",
      icon: "M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
      en: "Validate emails/URLs/IPs, sanitize filenames, convert cases, and mask secrets.",
      zh: "邮箱/URL/IP 校验、安全文件名清洗、命名风格转换与敏感信息脱敏。",
      kw: "validate email url ipv4 ipv6 sanitize filename slug camel snake kebab mask 校验 脱敏 文件名"
    },
    {
      id: "id", cat: "cat.sec",
      icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-3 9h6m-3-3v6",
      en: "Monotonic CSPRNG UUIDv7, UUIDv4, ULID, unbiased NanoID, and secure tokens.",
      zh: "基于 OS CSPRNG 的单调 UUIDv7、UUIDv4、ULID、无偏 NanoID 与安全令牌。",
      kw: "id uuid uuidv7 uuidv4 ulid nanoid token csprng monotonic 唯一标识 令牌"
    },
    {
      id: "regex", cat: "cat.media",
      icon: "M4 7h4m4 0h8M4 12h8m4 0h4M4 17h12",
      en: "Linear-time Thompson NFA regular expressions with safe budgets and validation presets.",
      zh: "基于 Thompson NFA 的线性时间正则表达式，内置预算上限与常用校验预设。",
      kw: "regex regexp nfa pattern match preset email url uuid semver ipv4 正则 匹配"
    },
    {
      id: "ws", cat: "cat.web",
      icon: "M7 8l-4 4 4 4m10-8 4 4-4 4M14 4l-4 16",
      en: "Fail-closed RFC 6455 WebSocket client and Hijack upgrade support over std.tls.",
      zh: "默认 Fail-Closed 的 RFC 6455 WebSocket 客户端与基于 Hijack 的服务端升级。",
      kw: "ws wss websocket hijack upgrade origin frame ping pong 长连接"
    },
    {
      id: "tls", cat: "cat.sec",
      icon: "M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Zm-2 10 2 2 4-4",
      en: "TLS policy, mTLS options, SPKI pinning, hot-reload cert store, ticket cache, and loopback dev certs.",
      zh: "TLS 策略、mTLS 选项、SPKI 指纹固定、热重载证书库、会话票据缓存与本地回环开发证书。",
      kw: "tls mtls pinning spki x509 cert hotreload certprovider tlstransport 证书"
    },
    {
      id: "decimal", cat: "cat.core",
      icon: "M12 2v20m-5-5h10M7 7h10M9 12h6",
      en: "Financial arbitrary-precision Decimal/BigInt, banker's rounding, and money formatting.",
      zh: "金融级任意精度 Decimal/BigInt、银行家舍入与货币格式化。",
      kw: "decimal bigint money round halfeven finance 精度 货币 舍入"
    },
    {
      id: "xml", cat: "cat.media",
      icon: "M8 4 3 12l5 8m8-16 5 8-5 8",
      en: "Safe XML 1.0 arena DOM parser and writer with XXE disabled and depth/node budgets.",
      zh: "禁用 XXE 的安全 XML 1.0 解析与序列化，内置深度/字节/节点预算上限。",
      kw: "xml dom xxe safe parse serialize 解析 序列化"
    },
    {
      id: "xlsx", cat: "cat.media",
      icon: "M4 4h16v16H4V4Zm0 5h16M4 14h16M9 4v16",
      en: "Bounded OOXML .xlsx spreadsheet reader and writer reusing gzip and xml.",
      zh: "有界安全的 OOXML .xlsx 表格读写，复用 gzip 与 xml（零新传递依赖）。",
      kw: "xlsx excel spreadsheet ooxml zip bomb read write 表格"
    },
    {
      id: "gm", cat: "cat.sec",
      icon: "M12 3l8 4v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V7l8-4Z",
      en: "Pure-Lin SM2/SM3/SM4 facade (OSCCA non-certified software disclaimer) with Zeroize.",
      zh: "纯 Lin 国密 SM2/SM3/SM4 薄门面（附 OSCCA 合规免责声明）与 Zeroize 擦除。",
      kw: "gm sm2 sm3 sm4 hmac gcm china crypto oscca 国密"
    },
    {
      id: "kv", cat: "cat.sec",
      icon: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6m-16 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
      en: "Embedded CRC32C-verified append-only key/value store backed by lin-community/kv.",
      zh: "基于 lin-community/kv 的嵌入式 CRC32C 追加写键值存储。",
      kw: "kv store database storage embedded crc32c compact persistence 存储 键值 数据库"
    }
  ];

  const RECIPES = [
    {
      id: "web",
      mod: "grove.web",
      labelEn: "Web service",
      labelZh: "Web 服务",
      descEn: "Test a JSON route without binding a port.",
      descZh: "直接测试 JSON 路由，无需监听端口。",
      code: `import grove.web
import std.json

pub fun Main() -> I64 {
\tvar app = web.App.New()
\tapp.Use(web.RequestIdMiddleware())
\tapp.Get("/health", (ctx: ^web.Context) => {
\t\tlet body: Map[String, json.JsonValue] = [:]
\t\tbody.Set("status", json.JsonValue.Str("ok"))
\t\tctx.Json(200, json.JsonValue.Obj(body))
\t\t.Ok(.())
\t})

\tlet resp = app.Dispatch(web.TestRequest{ method: "GET"; path: "/health" })
\tPrintln(resp.status.ToString() + " " + resp.Text())
\t0
}`
    },
    {
      id: "http",
      mod: "grove.http",
      labelEn: "HTTP client",
      labelZh: "HTTP 客户端",
      descEn: "Read JSON from a local test server.",
      descZh: "请求本机测试服务，解析 JSON 响应。",
      code: `import grove.err
import grove.http as gh
import grove.testing

fun Fetch() -> Unit ! err.GroveError {
\tlet server = try testing.LoopbackServer.Start((req: testing.MockRequest) => {
\t\ttesting.MockResponse{ status: 200; contentType: "application/json"; body: "[1, 2, 3]" }
\t})
\tdefer server.Close()
\tlet client = gh.Client.Default()
\tdefer client.CloseIdleConnections()
\tlet resp = try client.Get(server.BaseUrl() + "/numbers")
\tlet ok = try resp.EnsureOk()
\tlet data = try ok.Json()
\tPrintln(data.Stringify())
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch Fetch() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    },
    {
      id: "log",
      mod: "grove.log",
      labelEn: "Logging",
      labelZh: "结构化日志",
      descEn: "Write the same fields as terminal text and JSON.",
      descZh: "分别以终端文本和 JSON 格式输出日志。",
      code: `import grove.err
import grove.log

fun Report() -> Unit ! err.GroveError {
\tlet pretty = try log.Logger.New(log.LogOptions{ format: .Pretty })
\tlet json = try log.Logger.New(log.LogOptions.Json())
\tlet service = log.Str("service", "billing")
\tlet elapsed = log.Int("latency_ms", 312)
\tpretty.Warn("slow query", service, elapsed)
\tjson.Warn("slow query", service, elapsed)
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch Report() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    },
    {
      id: "cli",
      mod: "grove.cli",
      labelEn: "Config + CLI",
      labelZh: "配置与 CLI",
      descEn: "Load optional TOML settings and apply environment overrides.",
      descZh: "读取可选的 TOML 配置，用环境变量覆盖默认值。",
      code: `import grove.cli
import grove.config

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
\t\tlet pairs = [
\t\t\tcli.KeyVal{ key: "host"; value: host },
\t\t\tcli.KeyVal{ key: "port"; value: port.ToString() }
\t\t]
\t\tPrintln(cli.Panel("Server Config", cli.KeyValue(pairs)))
\t\t.Ok(0)
\t})
}`
    },
    {
      id: "img",
      mod: "grove.img",
      labelEn: "Image processing",
      labelZh: "图像处理",
      descEn: "Draw a gradient badge and save it as a PNG.",
      descZh: "绘制渐变徽章并保存为 PNG 图片。",
      code: `import grove.err
import grove.img

fun Draw() -> Unit ! err.GroveError {
\tvar c = try img.Canvas.New(320, 180, img.Color.Rgb(15, 23, 42))
\tc.FillLinearGradient(0, 0, 320, 180, img.Color.Rgb(14, 165, 233), img.Color.Rgb(6, 182, 212), true)
\tc.FillRoundedRect(20, 20, 280, 140, 16, img.Color.Rgba(15, 23, 42, 220))
\tc.DrawLineAA(36.0, 136.0, 284.0, 44.0, img.Color.Rgba(56, 189, 248, 230))
\tc.DrawCircleAA(244.0, 90.0, 28.0, img.Color.Rgba(34, 211, 238, 220))
\tc.DrawAsciiText(40, 72, "GROVE", 3, img.Color.White())
\tlet out = try c.IntoImage()
\ttry out.Save("badge.png")
\tPrintln("saved " + out.Width().ToString() + "x" + out.Height().ToString())
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch Draw() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    },
    {
      id: "webview",
      mod: "grove.webview",
      labelEn: "WebView shell",
      labelZh: "WebView 壳",
      descEn: "Register an IPC command with fail-closed capabilities and dispatch it headlessly.",
      descZh: "使用默认零信任能力模型注册 IPC 命令并无窗口调度调用。",
      code: `import grove.err
import grove.webview

fun RunWebView() -> Unit ! err.GroveError {
\tlet app = try webview.WebViewApp.New(webview.WindowOptions{ title: "Notes" })
\t// Capabilities start empty (fail-closed) until explicitly granted.
\tif !app.HasCapability(.FsRead) {
\t\t_ = app.AllowCapability(.FsRead)
\t}
\t_ = try app.Command("ping", (args: String) => .Ok("{\\"pong\\":" + args + "}"))
\tlet drv = webview.MockWebViewDriver.New()
\tlet tok = app.LaunchToken()
\tlet resp = app.DispatchInvoke(tok, "127.0.0.1:8080", "http://127.0.0.1:8080", webview.InvokeRequest{
\t\tid: "1"
\t\tcommand: "ping"
\t\targsJson: "true"
\t})
\t_ = drv.EvalJs("void " + resp.dataJson)
\tPrintln(resp.ok.ToString() + " " + resp.dataJson)
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch RunWebView() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    },
    {
      id: "kv",
      mod: "grove.kv",
      labelEn: "KV store",
      labelZh: "KV 存储",
      descEn: "Persist a key/value entry with Sync, reopen the store, and read it back.",
      descZh: "写入并 Sync 持久化键值，重新打开存储后读取验证。",
      code: `import grove.err
import grove.kv

fun Persist() -> Unit ! err.GroveError {
\tlet path = "app.kv"
\tvar db = try kv.Store.Open(path)
\ttry db.PutString("theme", "dark")
\ttry db.Sync()
\tdb.Close()

\tvar reopened = try kv.Store.Open(path)
\tdefer reopened.Close()
\tmatch try reopened.GetString("theme") {
\t\t.Some(v) => Println("loaded=" + v)
\t\t.None => Println("missing")
\t}
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch Persist() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    },
    {
      id: "xlsx_decimal",
      mod: "grove.xlsx",
      labelEn: "Excel & Decimal",
      labelZh: "Excel 与金融",
      descEn: "grove.xlsx + grove.decimal: format banker's-rounded currency and round-trip an .xlsx workbook.",
      descZh: "grove.xlsx + grove.decimal：银行家舍入格式化金额并往返读写 .xlsx 工作簿。",
      code: `import grove.decimal
import grove.err
import grove.xlsx
import xlsx as xlsxcore

fun BuildInvoice() -> Unit ! err.GroveError {
\tlet raw = try decimal.ParseDecimal("1234.565")
\tlet rounded = try decimal.RoundHalfEven(raw, 2)
\tlet label = try decimal.FormatMoney(rounded, "$", 2)

\tvar wb = xlsxcore.Workbook.New()
\tlet sIdx = match wb.AddSheet("Invoices") {
\t\t.Ok(i) => i
\t\t.Err(e) => return .Err(err.GroveError.New(.Parse, "xlsx.sheet", e.ToString()))
\t}
\t_ = wb.SetCell(sIdx, 1, 1, .Str("Total"))
\t_ = wb.SetCell(sIdx, 1, 2, .Str(label))

\tlet bytes = try xlsx.Write(wb)
\tlet parsed = try xlsx.Read(bytes)
\tmatch parsed.GetCell(0, 1, 2) {
\t\t.Ok(v) => Println(v.ToString())
\t\t.Err(e) => return .Err(err.GroveError.New(.Parse, "xlsx.read", e.ToString()))
\t}
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch BuildInvoice() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    },
    {
      id: "gm",
      mod: "grove.gm",
      labelEn: "GM crypto",
      labelZh: "国密加解密",
      descEn: "SM3 digest, SM4-GCM AEAD, and SM2 sign/verify (non-certified pure-software implementation).",
      descZh: "SM3 摘要、SM4-GCM 加解密与 SM2 签名验签（非商密认证纯软件实现）。",
      code: `import grove.err
import grove.gm

fun DemoGm() -> Unit ! err.GroveError {
\tlet digest = gm.Sm3Hash(b"grove")
\tlet key: List[U8] = [1u8, 2u8, 3u8, 4u8, 5u8, 6u8, 7u8, 8u8, 9u8, 10u8, 11u8, 12u8, 13u8, 14u8, 15u8, 16u8]
\tlet nonce: List[U8] = [0u8, 1u8, 2u8, 3u8, 4u8, 5u8, 6u8, 7u8, 8u8, 9u8, 10u8, 11u8]
\tlet ct = try gm.Sm4GcmEncrypt(key.AsSlice(), nonce.AsSlice(), b"aad", b"secret")
\tlet pt = try gm.Sm4GcmDecrypt(key.AsSlice(), nonce.AsSlice(), b"aad", ct.AsSlice())

\tvar kp = try gm.Sm2KeyGen()
\tdefer kp.Zeroize()
\tlet sk = kp.privateKey.ToBytes()
\tlet pk = kp.publicKey.ToBytes()
\tlet sig = try gm.Sm2Sign(sk.AsSlice(), b"", digest.AsSlice())
\tlet ok = gm.Sm2Verify(pk.AsSlice(), b"", digest.AsSlice(), sig.AsSlice())
\tPrintln(String.FromBytes(pt.AsSlice()) + " verified=" + ok.ToString())
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch DemoGm() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    },
    {
      id: "tz_regex",
      mod: "grove.datetime",
      labelEn: "Timezone & Regex",
      labelZh: "时区与正则",
      descEn: "grove.datetime + grove.regex: convert embedded IANA zones and match linear-time patterns.",
      descZh: "grove.datetime + grove.regex：内嵌 IANA 时区换算与线性时间正则校验。",
      code: `import grove.datetime
import grove.err
import grove.regex

fun CheckSchedule() -> Unit ! err.GroveError {
\tlet shanghai = try datetime.NowInZone("Asia/Shanghai")
\tlet nyZone = try datetime.LoadZone("America/New_York")
\tlet ny = shanghai.InZone(nyZone)
\tlet validEmail = try regex.MatchPreset(.Email, "ops@grove.dev")
\tlet re = try regex.CompiledRegex.Compile("v[0-9]+\\\\.[0-9]+\\\\.[0-9]+")
\tlet hasVer = try re.IsMatch("release v0.4.2")
\tPrintln(shanghai.FormatRfc3339() + " | " + ny.FormatRfc3339())
\tPrintln("email=" + validEmail.ToString() + " ver=" + hasVer.ToString())
\t.Ok(.())
}

pub fun Main() -> I64 {
\tmatch CheckSchedule() {
\t\t.Ok(_) => 0
\t\t.Err(e) => { Println(e.ToString()); 1 }
\t}
}`
    }
  ];

  const LIN_KEYWORDS = new Set([
    "import", "as", "pub", "fun", "let", "var", "try", "match",
    "if", "else", "for", "in", "break", "continue", "return", "defer",
    "const", "def", "struct", "enum", "trait", "type", "unsafe", "box",
    "spawn", "true", "false"
  ]);

  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const langBtn = document.getElementById("langBtn");
  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");
  const categorySelect = document.getElementById("categorySelect");
  const filters = document.getElementById("moduleFilters");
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

  let lang = navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en";
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "zh" || saved === "en") lang = saved;
  } catch {}

  const categories = ["cat.all", ...new Set(MODULES.map(m => m.cat))];
  let activeCategory = "cat.all";
  let activeRecipe = 0;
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
    const tokenRe = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?(?:u8|u16|u32|u64|i8|i16|i32|i64|f32|f64)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(src)) !== null) {
      // Offer a soft break in long chains of calls without changing the source text.
      if (m.index > last) out += escapeHtml(src.slice(last, m.index)).replace(/\./g, ".<wbr>");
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

  function showToast(key) {
    toastEl.textContent = t(key);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  const copyTimers = new WeakMap();
  async function copyText(button) {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const source = button.querySelector("code") || (button === recipeCopyBtn && recipeCode);
      if (source) window.getSelection()?.selectAllChildren(source);
      showToast("toast.copyFail");
      return;
    }
    showToast("toast.copied");
    clearTimeout(copyTimers.get(button));
    button.classList.add("is-copied");
    copyTimers.set(button, setTimeout(() => button.classList.remove("is-copied"), 1600));
  }

  function renderFilters() {
    categorySelect.replaceChildren(...categories.map(cat =>
      new Option(t(cat === "cat.all" ? "cat.any" : cat), cat, false, cat === activeCategory)
    ));
    filters.innerHTML = categories.map(cat =>
      `<button type="button" data-cat="${cat}" aria-pressed="${cat === activeCategory}">${escapeHtml(t(cat))}</button>`
    ).join("");
  }

  // lin doc generates this index alongside the reference. Keep it off the critical path.
  moduleSearch.addEventListener("focus", () => {
    const script = document.createElement("script");
    script.src = "./api/search-index.js";
    script.onload = () => {
      const index = window.LIN_SEARCH_INDEX || [];
      for (const m of MODULES) {
        m.symbols = index.filter(s => s.m === "grove." + m.id && s.k !== "mod");
      }
      if (moduleSearch.value) renderModules();
    };
    document.head.append(script);
  }, { once: true });

  function renderModules() {
    const terms = moduleSearch.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const cards = [];
    for (const m of MODULES) {
      if (activeCategory !== "cat.all" && m.cat !== activeCategory) continue;
      const name = "grove." + m.id;
      const text = [name, m.en, m.zh, m.kw].join(" ").toLowerCase();
      const unmatched = terms.filter(q => !text.includes(q));
      const needles = unmatched.length ? unmatched : terms.filter(q => !name.includes(q));
      const hits = needles.length ? (m.symbols || []).filter(s => {
        const path = name + "." + s.n.toLowerCase();
        return needles.every(q => path.includes(q));
      }) : [];
      if (unmatched.length && !hits.length) continue;

      // Prefer the type itself over its longer method names, e.g. Canvas before Canvas.New.
      hits.sort((a, b) => a.n.length - b.n.length);
      const links = hits.slice(0, 3).map(s =>
        `<a href="./api/${escapeHtml(s.h)}">${escapeHtml(s.n)}</a>`
      ).join("");
      cards.push(`<div class="mod-card" data-cat="${m.cat.slice(4)}">
        <a class="mod-link" href="./api/${name}.html">
          <div class="mod-title">
            <span class="mod-icon"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${m.icon}"/></svg></span>
            <code>${name}</code>
            <svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg>
          </div>
          <p>${escapeHtml(m[lang])}</p>
        </a>
        ${links ? `<div class="symbols">${links}</div>` : ""}
      </div>`);
    }
    moduleCount.textContent = cards.length === MODULES.length
      ? String(MODULES.length)
      : `${cards.length} / ${MODULES.length}`;
    modulesEmpty.hidden = cards.length > 0;
    modulesGrid.innerHTML = cards.join("");
  }

  function setCategory(cat) {
    activeCategory = cat;
    categorySelect.value = cat;
    for (const button of filters.children) {
      button.setAttribute("aria-pressed", String(button.dataset.cat === cat));
    }
    renderModules();
  }

  categorySelect.addEventListener("change", () => setCategory(categorySelect.value));
  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-cat]");
    if (button) setCategory(button.dataset.cat);
  });
  moduleSearch.addEventListener("input", renderModules);
  clearSearchBtn.addEventListener("click", () => {
    moduleSearch.value = "";
    setCategory("cat.all");
    moduleSearch.focus();
  });

  function renderRecipeTabs() {
    recipeTabs.innerHTML = RECIPES.map(r => {
      const label = lang === "zh" ? r.labelZh : r.labelEn;
      return `<button class="recipe-tab" type="button" role="tab" id="example-${r.id}" aria-controls="recipePanel">${escapeHtml(label)}</button>`;
    }).join("");
    selectRecipe(activeRecipe);
  }

  function selectRecipe(index, focus = false) {
    activeRecipe = index;
    const recipe = RECIPES[index];
    const tabs = Array.from(recipeTabs.children);
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute("aria-selected", String(i === index));
    });
    if (focus) {
      tabs[index].focus();
      tabs[index].scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    document.getElementById("recipePanel").setAttribute("aria-labelledby", tabs[index].id);
    recipeModBadge.textContent = recipe.mod;
    recipeApiLink.href = `./api/${recipe.mod}.html`;
    recipeDesc.textContent = lang === "zh" ? recipe.descZh : recipe.descEn;
    recipeCode.innerHTML = recipe.code.split("\n").map(line =>
      line ? `<span class="code-line">${highlightLin(line)}</span>` : ""
    ).join("\n");
    recipeCode.parentElement.scrollLeft = 0;
    recipeCopyBtn.classList.remove("is-copied");
    recipeCopyBtn.dataset.copy = recipe.code;
  }

  recipeTabs.addEventListener("click", event => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) selectRecipe(Array.from(recipeTabs.children).indexOf(tab), true);
  });
  recipeTabs.addEventListener("keydown", event => {
    const n = RECIPES.length;
    const target = {
      ArrowLeft: (activeRecipe + n - 1) % n,
      ArrowRight: (activeRecipe + 1) % n,
      Home: 0,
      End: n - 1
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectRecipe(target, true);
  });

  function syncThemeLabel() {
    const next = root.dataset.theme === "dark" ? "theme.toLight" : "theme.toDark";
    themeBtn.setAttribute("aria-label", t(next));
    themeBtn.title = t(next);
  }

  function applyLanguage() {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = `Grove __GROVE_VERSION__ · ${t("hero.title")}`;
    document.querySelector('meta[name="description"]').content = t("hero.lead").replace("\n", " ");
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-label]").forEach(el => {
      el.setAttribute("aria-label", t(el.dataset.label));
    });
    moduleSearch.placeholder = t("modules.searchPlaceholder");
    // On narrow screens the three metrics use their column headings as inline labels.
    const headings = document.querySelectorAll(".bench-table th");
    document.querySelectorAll("#benchBody .num").forEach(cell => {
      cell.dataset.unit = headings[cell.cellIndex].textContent;
    });
    syncThemeLabel();
    renderFilters();
    renderModules();
    renderRecipeTabs();
  }

  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch {}
    syncThemeLabel();
  });
  langBtn.addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    applyLanguage();
  });

  function toggleMenu(open) {
    mainNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", event => {
    const open = !mainNav.classList.contains("open");
    toggleMenu(open);
    if (open && event.detail === 0) mainNav.querySelector("a").focus();
  });
  document.addEventListener("focusin", event => {
    if (mainNav.classList.contains("open") && !mainNav.contains(event.target) && event.target !== menuBtn) {
      toggleMenu(false);
    }
  });
  matchMedia("(max-width: 850px)").addEventListener("change", () => toggleMenu(false));
  document.addEventListener("click", event => {
    if (!menuBtn.contains(event.target) && mainNav.classList.contains("open")) toggleMenu(false);
    const button = event.target.closest("[data-copy]");
    if (button) copyText(button);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      toggleMenu(false);
      menuBtn.focus();
    }
    if (event.key !== "/" || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.matches("input, textarea, select") || event.target.isContentEditable) return;
    event.preventDefault();
    toggleMenu(false);
    moduleSearch.focus({ preventScroll: true });
    document.getElementById("modules").scrollIntoView();
  });
  applyLanguage();
})();
