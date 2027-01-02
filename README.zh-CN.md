# grove

[English](README.md) | 简体中文

面向 Lin 的纯 Lin 一站式高层开发套件：结构化日志、带 Keep-Alive 连接池的 HTTP/HTTPS 客户端、安全 Web 框架、统一配置加载、CLI 工具箱、图像处理与文字渲染、日期时间、HTML DOM/选择器、模板引擎、富诊断测试断言/夹具、高层密码学原语与安全归档工具，共享统一的错误模型与保守的安全上限。

Pure-Lin batteries-included standard extension kit for Lin: structured logging, HTTP/HTTPS client with Keep-Alive pooling, a safe web framework, unified configuration, CLI toolkit, image I/O and text rendering, datetime, HTML DOM/selectors, templates, rich test assertions/fixtures, high-level crypto primitives, and safe archive utilities.

> 状态：`0.10.0` — **38 模块 / 65 可选直接纯 Lin 依赖 / 全部 38 模块 `0 unsafe` / 4/4 目标含 `wasm32-wasi`**（`17` 默认层 + `21` v0.8.0 按需扩展 + `27` v0.10.0 按需扩展：`err`、`limits`、`http`、`config`、`cli`、`datetime`、`html`、`tmpl`、`testing`、`crypto`、`archive`、`log`、`web`、`fs`、`id`、`csv`、`task`、`webview`、`validate`、`regex`、`ws`、`tls`、`decimal`、`kv`、`cron`、`schema`，以及按需特性模块 `net`、`gm`、`quic`、`auth`、`ops`、`render` 与 v0.10.0 新增 `gui`、`stdio`、`codec`、`db`、`security`、`flow`）。与全栈 Web 框架 **[`arbor`](https://lin-community.github.io/arbor/)**（[GitHub](https://github.com/lin-community/arbor)）以及纯 Lin 7z 级自愈压缩归档器与零 FFI 桌面 GUI **[`acorn`](https://lin-community.github.io/acorn/)**（橡果，[GitHub](https://github.com/lin-community/acorn)）共筑 Lin 森林宇宙。100% 纯 Lin：非测试源码不含 `std.ffi`、`@Extern`、`@Link`，不调用外部子进程。`0.10.0` 新增 6 个 S 级纯 Lin 按需领域模块（`gui`、`stdio`、`codec`、`db`、`security`、`flow`），整合 27 个 S 级纯 Lin 包（零 FFI、零 unsafe、相对 `0.9.0` 零破坏性变更），并将 `webview`/`task`/`tls` 的 `HAS_THREADS`/`HAS_NET` 门控拆分为文件级实现，使全部 **38/38** 模块通过 `wasm32-wasi --features full` 检查，同时将全部 81 项锁定依赖刷新至 `Lin 0.22.0` GA 最新版本（全库 `0 unsafe`、所有非测试 `.lin <= 600` 行）。

## 迁移对照表（`0.4.x` → `0.5.0`）

为保持核心精简（`28/19 → 26/16`），以下 4 个垂直模块已移出 `grove`，其独立纯 Lin 仓库继续维护不受影响：

| 移除模块 | 移除依赖 | 下游替代方案 |
| :--- | :--- | :--- |
| `grove.img` | `image`、`font` | `lin-community/image` + `lin-community/draw2d`（含 `@NoGC` SDF `*AA` 抗锯齿与 5×7 点阵字） |
| `grove.xlsx` | `xlsx` | `lin-community/xlsx` |
| `grove.xml` | `xml` | `lin-community/xml` |
| `grove.gm` | `gm` | `lin-community/gm`（SM2/SM3/SM4） |

## 安装与原生 `[features]` 按需裁剪

需要 Lin `>=0.22.0`。Grove 为 100% 纯 Lin 包，所有传递依赖均为纯 Lin（`"pure": true`、零 FFI），全部 65 个直接依赖均标记为 `optional = true`。

- **轻量默认模式**（省略 `features` 启用 `[features].default` 全部 15 个经典特性，保持构建轻快与向后兼容）：

```toml
[dependencies]
"lin-community/grove" = ">=0.10.0"
```

- **全量纯 Lin 套件或按需裁剪模式**（Lin 原生语义：显式声明 `features = [...]` 即替换 `"default"`，**无需也不应写** `default-features = false`）：

```toml
[dependencies]
# 零外部依赖核心（err、limits、fs、id、html、tmpl、csv、validate、testing、task、tls、log、datetime 公历/RFC3339）：
grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = [] }

# 一键全量（default + 全部 14 个按需纯 Lin 领域特性）：
# grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = ["full"] }

# 或仅启用所需领域特性（多边自动取并集）：
# grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = ["http", "tls-native", "auth", "ops", "db", "codec"] }
# grove = { pkg = "lin-community/grove", version = ">=0.10.0", features = ["gui", "stdio", "flow", "security"] }
```

**默认特性（15）**：`http`（`bytes`/`gzip`/`url`）、`web`（`router`/`url`/`gzip`/`ws`/`datetime`）、`smart_http`（`web`/`dep_smart_http` 可选 `SmartHttpServerAdapter`）、`webview`（`web`/`crypto`）、`ws`、`cli`（`progress`/`table`）、`config`（`toml`/`yaml`）、`archive`（`gzip`/`tar`）、`datetime`（`tzdb` IANA 时区）、`decimal`、`kv`、`cron`、`regex`、`schema`、`crypto`（`bytes`）。

**按需 `v0.8.0` 纯 Lin 特性（8 + `full`）**：
- `net`（`lin-community/smart-socket`）：`grove.net` 高性能 TCP/TLS 反应器、`SessionHub`、`SharedBytes` 零拷贝广播与 `WriteVectored`/`SendFile`
- `tls-native`（`lin-community/tls`）：`grove.tls` 原生纯 Lin RFC 8446 TLS 1.3、mTLS、ECDSA P-256 与 `X25519MLKEM768` 抗量子混合 KEM
- `gm`（`lin-community/gm`、`lin-community/tlcp`）：`grove.gm` 国密 SM2/SM3/SM4 算法与 GM/T 0024-2014 双证书 TLCP 1.1
- `quic`（`lin-community/quic`）：`grove.quic` 纯 Lin RFC 9000 QUIC v1、RFC 9114 HTTP/3、QPACK 与批量 UDP 辅助
- `auth`（`lin-community/jwt`、`lin-community/argon2`、`lin-community/blake3`）：`grove.auth` Argon2id 密码哈希、JWT/JWS 签发与验签、BLAKE3 审计链摘要
- `ops`（`lin-community/resilience`、`lin-community/cache`、`lin-community/prometheus`、`lin-community/otel`）：`grove.ops` 熔断器/重试/舱壁/限流、LRU/TinyLFU 缓存、Prometheus 指标与 OpenTelemetry 链路追踪
- `compress-extra`（`archive`、`lin-community/zstd-pure`、`lin-community/brotli`、`lin-community/lz4`、`lin-community/zip`）：扩展 `grove.archive` 支持 Zstd、Brotli、LZ4 块/帧与流式 ZIP64
- `render`（`lin-community/markdown`、`lin-community/highlight`、`lin-community/svg`、`lin-community/chart`、`lin-community/loom-ui`）：`grove.render` 零 CDN Markdown、语法高亮、SVG 净化与光栅化、SVG/PNG 图表与 Loom UI SSR 组件
- **按需 `v0.10.0` 纯 Lin S 级特性（6）**：
  - `gui`（`gui`、`gui-kit`、`font`、`text`、`vector-gpu`、`draw2d`、`image`、`ime`、`pinyin`、`i18n`、`input`、`anim`）：`grove.gui` 零 unsafe GPUI 组件套件、2D 画布、矢量三角剖分、BiDi 排版、图像编解码、IME/拼音/国际化/输入/缓动动画
  - `stdio`（`lin-community/stdio`）：`grove.stdio` 格式化输出（`Format`、`FormatInto`、`Fmt`）与有界流式扫描器 `Scanner`
  - `codec`（`json-tape`、`cbor`、`msgpack`、`protobuf`）：`grove.codec` 零 DOM JSON Tape/Patch、RFC 8949 确定性 CBOR、MessagePack 与 Protobuf 线缆/Schema 解析
  - `db`（`sql-builder`、`db`、`orm`）：`grove.db` 防注入参数化 SQL 构建器、连接池抽象（含 Track A `MockDriver`）与多租户 `OrmSession`
  - `security`（`pki`、`hpke`、`pqc`）：`grove.security` 内置 CA 与 SPIFFE X.509-SVID、RFC 9180 HPKE 与 NIST FIPS 203/204 `X25519MLKEM768` + `ML-DSA-65`
  - `flow`（`dag-flow`、`rule-stream`、`diff`、`text-rope`）：`grove.flow` 检查点 DAG 工作流、流式 CEP 告警规则、Myers/Patience 差异比对与 Piece-Tree `TextRope`
- `full`：一键启用 `default` 与全部 14 个按需纯 Lin 特性。

> **7 处刻意保留的自包含平行实现**：为保持依赖图极简并统一接入 `grove.err` / `grove.limits` 安全上限，以下 7 处轻量实现内联保留而非引入额外 L3 依赖：`archive/zip.lin`（对比 `lin-community/zip`）、`config/dotenv_parse.lin`（对比 `dotenv`）、`cli/ansi_internal.lin`（对比 `ansi`）、`task/resilience.lin`（对比 `resilience`）、`crypto/auth.lin`（对比 `jwt`）、`csv`（对比 `lin-community/csv`）与 `id`（对比 `uuid`/`ulid`/`snowflake`）。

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
| `grove.archive` | 安全的 ZIP/TAR/TAR.GZ/GZIP 识别、列举、打包与解压，带路径校验与字节/条目预算；内置纯 Lin ZIP 编解码与真实 `fs.Lstat` 符号链接拒收；新增零拷贝 `*Slice` 入口，按需 `compress-extra` 扩展 Zstd（`0.2.6`，`9.38%` 压缩率 / `444 MiB/s` 解压）、Brotli（`0.1.5`，`252 MiB/s`）、LZ4（`0.1.5`，`1,031 MiB/s`）、流式 ZIP64（`0.1.4`）与统一 `*DecompressBounded` 炸弹防护 |
| `grove.log` | 零外部依赖结构化日志：`Logger`/`Level`/`Field`/`LogOptions`，Pretty 终端输出（紧凑时间戳、固定 5 字符语义徽章、柔和 `key=value`、`NO_COLOR` 对齐）与严格 NDJSON，不可变 `With`，8 协程安全 |
| `grove.web` | 基于 `router` + `std.http.Server` 的 FastAPI/Flask 风格 Web 框架（并支持经 `smart_http` 特性按需启用基于 `smart-http ^0.2.0` 的零拷贝直连 `SmartHttpServerAdapter`：`1.0 us / 2 allocs` + 安全静态文件 `SendFileRange`）：`App`/`Group`/`Context`、`HEAD`/`OPTIONS`、零端口 `App.Dispatch`、`Start`/`Serve`/`RunningServer`、`App.SmartHttpAdapter()`、中间件（`AccessLog`、`RequestId`、`SecurityHeaders`、严格 `CORS`、`BodyLimit`、`Recovery`、`Gzip`、`BearerAuth`、`BasicAuth`、有界 `RateLimit`）、`HealthHandler`、安全静态文件、10 MiB 请求体上限与内部错误隐藏 |
| `grove.fs` | 纯 Sans-IO DP `GlobMatch`（无 ReDoS）+ `HAS_FS` `WriteAtomic`/`WriteTextAtomic`（C13）、防符号链接环 `WalkDir`/`CopyDir` 与幂等 `TempDir` |
| `grove.id` | OS CSPRNG 单调 `UuidV7`、`UuidV4`、`Ulid`、拒绝采样无偏 `NanoId`/`NanoIdWithAlphabet`、`SecureToken` 与 `@NoGC` `IsValidUuid`/`IsValidUlid` |
| `grove.csv` | 纯 Sans-IO 严格 RFC 4180 CSV/TSV `Parse`/`ParseWith`/`ParseRecords`/`Encode`/`EncodeWith`/`EncodeRowInto` |
| `grove.task` | 固定 worker 池 `MapConcurrent`、无锁退避 `Retry`、单调时钟 `TtlCache[V]`（LRU + 过期）、令牌桶 `RateLimiter`、三态熔断器 `CircuitBreaker` 与计数 `Semaphore` |
| `grove.webview` | 100% 纯 Lin WebView 宿主核心（由 `grove.desktop` 正名）：零信任 `Capability`、256-bit `LaunchToken`、环回 Host/Origin 校验、前置鉴权 SSE 事件流、零 Base64 二进制 IPC、内嵌资源（`Range 206`/`ETag 304`）、`ApprovalHook`、`CancelCommand`、原子 `Metrics()`、`WebViewDriver` + `WindowController`、`WebViewApp`、`MockWebViewDriver` |
| `grove.validate` | 纯 Sans-IO `IsEmail`/`IsHttpUrl`/`IsIpv4`/`IsIpv6`/`IsAsciiAlphaNum`、Windows 安全 `SanitizeFilename`、`Slugify`、命名转换与 `MaskEmail`/`MaskPhone`/`MaskSecret` |
| `grove.regex` | 有界线性时间 Thompson NFA 正则（`RegexLimits`、`Preset`、`CompiledRegex`、`MatchPreset`） |
| `grove.ws` | Fail-Closed RFC 6455 WebSocket（`WsLimits` 分离 `readTimeoutMs`/`writeTimeoutMs`、`DialOptions` 统一透传 `headers`、`PreEncodeServerText`/`Binary`、`SendBinarySlice`、`SendPreEncoded*`、`SendPong`、`Set*TimeoutMs`、`Shutdown`、`Raw`），底层直走 `std.tls` |
| `grove.tls` | TLS 策略、mTLS（`std.crypto.PrivateKey.ParsePem`）、`CertBundle`、`CertProvider`/`TlsTransport` trait、P8 锁外 `HotReloadCertStore`、`SessionTicketCache`、`VerifyPeerPinning`、仅环回 `GenerateLocalDevCert`；按需 `tls-native` 增加纯 Lin TLS 1.3 + mTLS + ECDSA P-256 + `X25519MLKEM768` 抗量子混合 KEM |
| `grove.decimal` | 任意精度 `Decimal`/`BigInt` 类型别名、`ParseDecimal`、`ParseBigInt`、`RoundHalfEven`、`FormatMoney` |
| `grove.kv` | 基于 `lin-community/kv` 的嵌入式 CRC32C 追加写键值存储门面（`Store`：`Open`、`OpenWith`、`Put`/`PutString`、`Get`/`GetString`、`Delete`、`Has`、`Keys`、`Len`、`Compact`、`Sync`、`Close`；`HAS_FS`） |
| `grove.cron` | 纯 Lin Cron 表达式解析、确定性下一次触发计算与显式处理器白名单 `Scheduler`（`Parse`、`ParseWithOffset`、`NextAfter`、`NextN`、`MatchesAt`、`NewScheduler`），基于 `lin-community/cron` |
| `grove.schema` | 纯 Lin JSON Schema Draft 2020-12 编译器、严格校验器与 RFC 6901 指针解析（`Compile`、`Validate`、`ValidateJson`、`ValidateText`、`ResolvePointer`），基于 `lin-community/json-schema` |
| `grove.net` | 按需（`net`）：纯 Lin TCP/TLS 反应器（`QuickServer`、`QuickClient`、`SessionHub`、`SharedBytes`、帧协议）、零分配冻结 `ByteTree`（`5.52×`）与零拷贝 `WriteVectoredPair`/`WriteVectoredHeadShared`/`WriteVectoredPairTcp`/`WriteAllVectoredTls`/`SendFile`/`SendFileTcp`/`SpliceTcp`/`SpliceHijacked`，基于 `lin-community/smart-socket`（`0.2.6`） |
| `grove.gm` | 按需（`gm`）：纯 Lin 国密 SM2/SM3/SM4 算法（SM4-CBC 提速 `9.06×`）与 GM/T 0024-2014 双证书 TLCP 1.1 传输辅助，基于 `lin-community/gm`（`0.3.3`）+ `lin-community/tlcp`（`0.1.5`） |
| `grove.quic` | 按需（`quic`）：纯 Lin RFC 9000/9001 QUIC v1、RFC 9114 HTTP/3、QPACK、Retry 令牌与原生批量 UDP（`BindUdp`/`SendUdpBatch`/`RecvUdpBatch`），基于 `lin-community/quic` |
| `grove.auth` | 按需（`auth`）：纯 Lin RFC 9106 Argon2id 密码哈希、RFC 7519/7515 JWT/JWS（`HS256`/`EdDSA`/`ES256`、缓存 `Ed25519Signer`、`ParseJwkSet`、`VerifyJwsWithJwks`、`ExtractBearer`）及 `1,655 MiB/s` NEON BLAKE3 审计链摘要，基于 `argon2` + `jwt`（`0.4.3`）+ `blake3`（`0.1.3`） |
| `grove.ops` | 按需（`ops`）：纯 Lin 熔断器、指数退避重试、舱壁、按键限流、LRU/TinyLFU `Cache` 与分片并发 `ShardedCache`（`6.67M ops/s`，`6.81×`）、Prometheus 指标、OpenTelemetry W3C 链路追踪与 `std.runtime.SetMemoryLimit` / `LIN_MEMLIMIT` 内存软上限助手，基于 `resilience` + `cache`（`0.2.3`）+ `prometheus` + `otel` |
| `grove.render` | 按需（`render`）：纯 Lin 零 CDN CommonMark/GFM Markdown、语法高亮（HTML + 24-bit ANSI）、SVG 净化与 PNG 光栅化、SVG/PNG 图表与 Loom UI SSR 组件 |
| `grove.gui` | 按需（`gui`）：纯 Lin 零 unsafe 无头 GPUI/gui-kit、2D 软件画布 `CanvasRgba`、`vector-gpu` 矢量剖分、字体/BiDi 排版、图像解码、IME、拼音、i18n、输入与缓动动画（12 包） |
| `grove.stdio` | 按需（`stdio`）：纯 Lin 格式化输出（`Format`、`FormatInto`、`Fmt`、`Fixed`、`Hex`）与有界 `ScanBoundedLines` 流式扫描器 |
| `grove.codec` | 按需（`codec`）：纯 Lin 零 DOM `json-tape` 校验与 RFC 6902 Patch、RFC 8949 确定性 CBOR、MessagePack 与 Protobuf 线缆/`.proto` Schema 解析 |
| `grove.db` | 按需（`db`）：纯 Lin 防注入 SQL 构建器（`SelectFrom`、`InsertInto`、`DeleteFrom`、`QuoteIdent`）、`MockDriver`/连接池 `Database` 与多租户 `OrmSession` |
| `grove.security` | 按需（`security`）：纯 Lin 内置 CA 与 SPIFFE X.509-SVID（`pki`）、RFC 9180 HPKE（`hpke`）及 FIPS 203/204 `X25519MLKEM768` + `ML-DSA-65`（`pqc`） |
| `grove.flow` | 按需（`flow`）：纯 Lin 检查点 DAG 工作流（`dag-flow`）、流式 CEP 告警规则（`rule-stream`）、Myers/Patience 文本差异（`diff`）与 Piece-Tree `TextRope`（`text-rope`） |

部分 API 受 `BuildTarget` 门控：`grove.http` 与 `grove.web` 需要 `HAS_NET`（`grove.web` 还需要 `HAS_THREADS`）；`grove.config` 文件加载、`grove.kv` 与 `grove.limits.ReadFileBounded` 需要 `HAS_FS`；`grove.config.WithEnv*` 环境变量辅助需要 `HAS_PROCESS`；`grove.log` 全局快捷入口（`SetDefault` 与顶层 `Trace`/`Debug`/`Info`/`Warn`/`Error`）需要 `HAS_PROCESS && HAS_THREADS`（`Logger.NewWithWriter` 在所有目标可用）；`grove.testing.LoopbackServer` 需要 `HAS_NET && HAS_THREADS`。`grove.testing.TempWorkspace` 与 `grove.archive` 文件辅助在运行时直接使用 `std.fs`。

## 0.3.0 新增亮点

- **结构化日志（`grove.log`）**：零外部依赖 `Logger`，包含 `Level`（`Trace`/`Debug`/`Info`/`Warn`/`Error`，支持 `Parse`/`Name`/`Rank`）、可变参 `...Field` 构造器（`Str`/`Int`/`Float`/`Bool`/`Err`）、`LogOptions`（`Default`/`Json`、`color`、`utc`/`offsetSec`、`maxRecordBytes` 默认 64 KiB）、不可变 `With`/`WithFields`/`WithLevel`、`LogFields` 与门控全局入口。Pretty 输出包含暗灰紧凑 `HH:MM:SS.mmm` 时间戳、固定 5 字节语义徽章（`TRACE` 灰 / `DEBUG` 青 / `INFO` 绿 / `WARN` 黄 / `ERROR` 红加粗）、转义单行正文与柔和色 `key=value`；`NO_COLOR=1` 或 `color=false` 降级纯文本且列对齐一致。JSON 模式输出严格单行 NDJSON：键去重（后值覆盖、顶层保留键 `time`/`level`/`msg` 迁至 `field.*`）、`NaN`/`±Inf` → `null`、控制字符转义、UTF-8 安全 `maxRecordBytes` 截断，并在锁内整行写出，8 协程并发零交错。
- **Web 框架（`grove.web`）**：基于纯 Lin `router` 与官方 `std.http.Server` 句柄。`App`/`Group` 路由注册（`GET`/`POST`/`PUT`/`PATCH`/`DELETE`）、中间件链、`Context`（`Method`/`Path`/`Param`/`Query`/`Header`/`BodyJson`/`SetHeader`/`Text`/`Html`/`Json`/`JsonRaw`/`Bytes`/`Redirect`/`NoContent`）、零端口 `App.Dispatch(TestRequest)` 以及真实 `Start()`/`Serve()` 与 `RunningServer.Close()`（<500 ms、幂等）。内置 `RequestIdMiddleware`、`AccessLogMiddleware(logger)`、`SecurityHeadersMiddleware`、严格 `CorsMiddleware`（通配 `*` 绝不叠加 `Allow-Credentials`）、`BodyLimitMiddleware` 与 `RecoveryMiddleware`。默认 `exposeInternalErrors=false`、10 MiB 请求体上限（超限 `413`）；静态目录经 `fs.Lstat`/`fs.ReadLink` 拒绝穿越/编码穿越/NUL/反斜杠/盘符冒号/符号链接且不列举目录。
- **HTTP Keep-Alive 连接池 + Lin 0.20 传输（`grove.http`）**：`PoolOptions`（`enabled`、`maxIdlePerHost`、`maxIdleTotal`、`idleTimeoutMs`）、`ClientOptions.pool`、`Client.CloseIdleConnections()`、`Client.IdleConnectionCount()`。池键严格隔离 scheme/host/port/TLS 校验策略/自定义 CA 哈希/超时；仅复用帧边界已知的 HTTP/1.1 连接（`Connection: close`、无 keep-alive 的 HTTP/1.0 与 close-delimited 绝不归还）；陈旧连接仅对 `GET`/`HEAD`/`OPTIONS` 透明重试 1 次，`POST`/`PUT`/`PATCH`/`DELETE` 绝不重放。严格 `std.json.JsonValue.Parse` 拒收重复键、尾逗号、原始控制字节与尾部垃圾，`src/http` 彻底移除 `import yaml`。传输层使用 `net.Resolve` + `TcpStream.ConnectWith`、`io.WriteAll`、零拷贝 `tcp.Read` 与方括号 IPv6（`[::1]`）。
- **0.5.0 已移出模块**：`grove.img`、`grove.xlsx`、`grove.xml` 与 `grove.gm` 已迁回各自独立包（`lin-community/image` + `lin-community/draw2d`、`xlsx`、`xml`、`gm`），使 Grove 保持精简的 26 模块 / 16 直接依赖。详见顶部迁移表。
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
- **0.3.2 既有亮点**：严格 `ParamIntStrict`/`QueryIntStrict`/`QueryIntOr`/`QueryBoolOr`、弱 `ETag`/`304`、单段 `Range` `206`/`416`、零胶水 `AppendSseEvent`、预分配 `ReadFileBounded` 与字节游标 `ParseSseStream`。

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
		let obj: Map[String, json.Value] = [:]
		obj.Set("status", json.Value.Str("ok"))
		ctx.Json(200, json.Value.Obj(obj))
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
import grove.http as gh // 避免与 `tls` 传递依赖的 `std.http` 别名冲突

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
import grove.http as gh // 避免与 `tls` 传递依赖的 `std.http` 别名冲突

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

### Cron + Schema + 日期时间 + HTML + 模板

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
- `examples/08_v08_features.lin` — `grove.auth`、`grove.ops` 与 `grove.render` 按需特性综合示例（`--features full`）

面向 AI 编程请见 [`llms.txt`](llms.txt)（经源码核对的精简 API 签名与可跑食谱）。按模块导出完整文档：

```bash
lin doc src/<mod> --format md   # mod = err|limits|http|config|cli|datetime|html|tmpl|testing|crypto|archive|log|web|fs|id|csv|task|webview|validate|regex|ws|tls|decimal|kv|cron|schema
```

## 已知限制

- **HTTP 仅覆盖 HTTP/1.1 范围。** 不支持 HTTP/2、HTTP/3、分块上传或持久化/磁盘 Cookie（通过 `ClientOptions.proxyUrl`/`useEnvProxy` 支持 `HTTP_PROXY`/`HTTPS_PROXY`/`NO_PROXY` 与 HTTPS `CONNECT` 隧道）；Cookie 为按需开启的内存 Jar（`ClientOptions.enableCookies`）。重定向上限由 `maxRedirects` 控制；跨源重定向会剥离 `Authorization` 与 `Cookie`。Keep-Alive 连接池仅复用帧边界已知的 HTTP/1.1 响应，绝不归还 close-delimited 或 `Connection: close` 连接，且绝不对非幂等方法盲目重放。JSON 解码为严格 `std.json`（拒收重复键、尾逗号、原始控制字节与尾部垃圾）；`grove.http` 不依赖 YAML。
- **`grove.web` 范围。** 不含 ORM、Session 存储、OpenAPI 生成、HTTP/2 或 ACME（WebSocket 升级由 `grove.ws` + `ctx.Hijack()` 提供）；响应完整缓存在内存并受 `maxBodyBytes`（默认 10 MiB → `413`）限制。`SseResponse` 为批量 SSE 帧写出（长连接逐帧流式请用 `std.http.OpenStream` / `TlsStream` + `io.BufReader`）。`Static`、`StaticSpa` 与 `SendFile` 支持弱 `ETag`/`If-None-Match`（`304`）与单段 `Range`（`206`/`416`），多段 `multipart/byteranges` 按 RFC 9110 §14.2 回退完整 `200 OK`。由于 `std.http.Response.headers` 为单值 `Map[String, String]`（且严禁 CR/LF），真实 `std.http.Server` 响应路径在多次调用 `SetCookie` 时仅保留最后一条（严禁逗号拼接或 CRLF 走私）；`App.Dispatch` 通过 `TestResponse.cookies` 完整保留全部 `Set-Cookie`。静态服务与 `StaticSpa` 绝不列举目录，并拒绝路径穿越、编码穿越、反斜杠、NUL/控制字节、盘符冒号与符号链接（含符号链接根目录）。CORS 拒绝 `allowCredentials=true` 与 `"*"` 同时启用。内部错误与 panic 默认隐藏，仅在 `exposeInternalErrors=true` 时返回详情。`RunningServer.Close()` 关闭官方 `std.http.Server` 句柄并等待 accept 循环退出。
- **`grove.log` 范围。** 零外部依赖；仅 `Pretty` 与严格单行 `Json`（NDJSON）。`Field` 为扁平键值（`Int`/`Float`/`Bool` 以原生 JSON 标量输出），不支持嵌套结构值。`maxRecordBytes`（默认 64 KiB，必须 `> 0`）按 UTF-8 边界截断并附 `...(truncated)`；日志 API 非可失败，写失败被忽略。全局快捷入口受 `HAS_PROCESS && HAS_THREADS` 门控，受限目标请用 `Logger.NewWithWriter`。`RotatingFileWriter` 将可变状态装箱于 `^RotatingState` 并持 `Channel[Bool]` 写锁，按 `Sync()` → `Close()` → `fs.Rename` 轮转；在 `std.fs.File.Sync()` 仅调用 `fflush` 而无系统 `fsync` 的平台上不保证掉电强持久化。不含采样或异步 sink。
- **HTML 解析器是容错实现，并非完整 HTML5 树构建器。** 支持注释、doctype、void/raw-text 标签（`script`/`style`）、RCDATA `<title>`/`<textarea>`（实体解码、内部标记按文本处理、不生成子元素）、属性与常见实体（`amp`、`lt`、`gt`、`quot`、`apos`、`nbsp` 及数字实体）；不实现隐式标签插入、foster parenting 或 adoption agency 算法。
- **`grove.datetime` 范围。** 支持公历范围为 `0001-01-01` 至 `9999-12-31`。零依赖核心（`--features ""`）提供固定偏移 `Offset`（`-86400..+86400` 秒）与 RFC 3339/HTTP 日期解析；开启 `datetime` 特性即可使用内嵌 IANA `tzdb` 时区与夏令时解析。
- **`grove.config.WithEnv` 只覆盖已存在的叶路径。** Lin `0.20.x` 的 `std.os` 仍无 `Environ()` 枚举；文件中不存在的键请用 `WithEnvKeys` 或 `WithEnvMap` 注入。`IntStrict`/`FloatStrict`/`BoolStrict` 区分缺失（`.Ok(.None)`）与非法（`.Err(.InvalidConfig)`，含空白）。`LoadFiles` 使用默认上限。JSON 配置使用严格 `std.json`。
- **`grove.tmpl` 保持精简。** 支持 `{{ expr }}`、`{% if/elif/else/endif %}`、`{% for x in arr %}`（可带 `else`）、`{# 注释 #}`、`-` 空白裁剪、过滤器（`upper`、`lower`、`trim`、`length`、`default`、`join`、`replace`、`escape`、`safe`）以及 `loop.index/index0/first/last/length`；不支持模板继承/include/宏或映射遍历。
- **`grove.archive` 内置 ZIP 与符号链接。** Grove 自行读写 ZIP EOCD、central directory 与 local header（并可通过 `compress-extra` 按需启用流式 ZIP64），使用受限 `gzip.DecompressBounded` 解压并校验 CRC/尺寸，同时校验 LFH/CD 一致性与预算。解压始终拒绝符号链接条目，`allowSymlinks=true` 返回 `.Unsupported`。`PackDir` 通过 `fs.Lstat`/`fs.ReadLink` 对真实文件符号链接、目录符号链接与符号链接源根目录返回 `.Unsupported`。registry 下限为 `tar >=0.2.2`、`gzip >=0.3.2`。
- **`grove.testing` 诊断。** `Eq` 要求 `T: Eq`（Lin 基元类型未实现 `ToString` trait）；自定义结构体请使用带格式化回调的 `EqFormatted`，基元类型通过动态 downcast 格式化。`LoopbackServer` 受 `HAS_NET && HAS_THREADS` 门控，在 `127.0.0.1:0` 上服务 `MockRequest`/`MockResponse`。
- **`grove.crypto` 范围。** 仅支持 Ed25519 签名；AEAD 要求 32 字节密钥并自动使用全新随机 nonce（XChaCha20-Poly1305 为 24 字节，AES-256-GCM 为 12 字节）。解密失败统一返回模糊 `.InvalidInput`；PBKDF2 拒绝低于 10,000 次迭代。`HexDecode` 严格校验（偶数长度、仅十六进制字符、不裁剪空白）。
- **Lin 测试发现。** `lin test --no-cache .` 不会递归发现子目录测试，需按 `src/<mod>` 显式执行 check/test。`lin bench .` 在本包布局同样报告 0 个基准，需调用 `lin bench src/<mod>`。
- **目标基线。** 本版本面向 Lin `>=0.22.0`。

## 开发门禁

```bash
lin --version   # 需要 >= 0.22.0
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

全部 **32 个模块** 均通过 `lin fmt --check`、`lin check --deny-warnings`（原生 + `x86_64-linux` + `--bare` + 零依赖 `--features ""`）、`lin test --no-cache` 及并发/IO 模块 `--race` 核验。示例（`01`–`08`）在 `--deny-warnings` 下全部通过类型检查。

## 性能基线

### `grove@0.10.0` 新增 6 大领域模块实测（官方 `Lin 0.22.0 --opt speed --samples 3 --time 100ms`，Apple Silicon `aarch64-macos`，全库 `0 unsafe`，4/4 目标含 `wasm32-wasi`）

| 基准 | 模块 | 中位数 | 均值 | 吞吐 | B/op | allocs/op |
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

### `grove@0.9.0` 核心实测亮点（官方 `Lin 0.22.0 --opt speed --samples 3 --time 100ms`，Apple Silicon `aarch64-macos`，全库 `0 unsafe`）

| 基准 | `0.8.5`（`pre_opt`） | `0.9.0` 中位数 | 变化 | 吞吐 | B/op | allocs/op | 说明 |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| `src.log.BenchRotatingLogWrite` | 235.1 us（`17a`） | **601.6 ns** | **-99.7%** | **104.6 MB/s** | **32 B** | **1** | 8 KiB `BufWriter` + `std.sync.RwLock`（0 `Channel[Bool](1)`） |
| `src.ws.BenchWsValidateUpgradeRequest` | 4.2 us（`19a`） | **1.2 us** | **-71.4%** | - | **110 B** | **2** | 单趟零分配 ASCII 大小写比对 + RFC 6455 版本/密钥校验 |
| `src.http.BenchHttpsKeepAliveReuseGet` | 63.6 us | **39.5 us** | **-37.9%** | - | **1.9 KB** | **30** | 零分配 `ParseChunkSizeSlice` + `WriteAllVectored` |
| `src.http.BenchHttpKeepAliveReuseGet` | 47.7 us | **31.0 us** | **-35.0%** | - | 17.6 KB | 30 | 零分配分块帧解析 + `WriteAllVectored` |
| `src.task.BenchTaskTtlCacheHit` | 193.0 ns | **132.6 ns** | **-31.3%** | - | **0 B** | **0** | 堆装箱 `core.sync.SpinLock`（0 `Channel[Bool](1)`） |
| `src.log.BenchLogJsonStructured` | 1.8 us | **1.3 us** | **-28.2%** | - | 259 B | 3 | 原生协作式 `Mutex[Bool]`（0 `Channel[Bool](1)`） |
| `src.schema.BenchSchemaValidateJson` | 8.6 us | **6.7 us** | **-21.7%** | **20.6 MB/s** | 1.9 KB | 15 | 升级 `json-schema` + `0.22.0` GA |
| `src.web.BenchGroveSmartHttpAdapterServeHttp` | 1.05 us（`370 B / 2a`） | **871.1 ns** | **-17.2%** | - | **326 B** | **1** | 零分配 `ExecuteWebAppPipelineOnContext` + `@Cold` 错误路径 |
| `src.crypto.BenchSha256_64KiB` | 20.4 us | **18.4 us** | **-10.0%** | **3.32 GB/s** | **0 B** | **0** | 硬件加速 SHA-256（`0 unsafe`） |
| `src.csv.BenchCsvParseEach1kRows` | 129.5 us | **124.7 us** | **-3.7%** | **289.2 MB/s** | **0 B** | **0** | 安全 SIMD `U8x16.LoadSlice`（`0 unsafe`） |

### 历史全量基线（`grove@0.6.2`，`Lin 0.21.3`）

2026-12-25 使用隔离官方 **Lin 0.21.3**（`aarch64-macos`、Apple M6、静默独跑）在 `grove@0.6.2` 上通过 `lin bench ./src/... --time 200ms --samples 5` 实测（全部 **57** 项 `@Bench`、覆盖 **23** 个模块，未筛选；对比 `Lin 0.21.0` 基线）：

| 基准 | `0.21.0` 中位数 | `0.21.3` 中位数 | +/- | 吞吐 | `0.21.3` B/op | allocs/op | 提速 |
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

## 许可证

Apache-2.0
