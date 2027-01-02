(() => {
  "use strict";

  const THEME_KEY = "lin-doc-theme";
  const LANG_KEY = "grove-doc-lang-v2";

  const I18N = {
    en: {
      "meta.title": "Grove __GROVE_VERSION__ · Pure-Lin Standard Extension Kit for Lin Programming Language",
      "meta.desc": "Grove __GROVE_VERSION__ for the Lin Programming Language (Lin Lang): 100% pure-Lin ([pure], 0 FFI, 0 unsafe) standard extension kit with 38 modular packages, 65 optional direct pure-Lin deps, zero-dependency core (--features \"\"), Lin 0.22.0 GA lockfile, SmartHttpServerAdapter 871.1 ns (1 alloc), RotatingFileWriter 601.6 ns (104.6 MB/s), TLS 1.3 + PQC, GM TLCP, QUIC/HTTP/3, GUI, STDIO, Codec, DB, Security, and Flow.",
      "nav.skip": "Skip to content",
      "nav.builder": "Features",
      "nav.showcase": "Crown Jewels",
      "nav.modules": "Modules",
      "nav.benchmarks": "Benchmarks",
      "nav.api": "API Docs",
      "hero.release": "v__GROVE_VERSION__ · 100% [pure] · 0 FFI · 0 unsafe",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "Pure-Lin batteries-included standard extension kit.",
      "hero.lead": "38 modular pure-Lin packages (65 optional direct deps) with zero-dependency core builds (--features \"\"), opt-in [features], native SIGINT/SIGTERM graceful shutdown, pub import root facade, GUI, STDIO, Codec, DB, Security (PKI/HPKE/PQC), and Flow.",
      "hero.ctaBuilder": "Configure [features]",
      "hero.ctaApi": "API Docs",
      "kpi.modules": "Pure-Lin Modules",
      "kpi.pure": "100% [pure] Verified",
      "kpi.rps": "smart-http 0.2.4 (6.07× Go)",
      "kpi.core": "--features \"\" Core",
      "hero.tab.quickstart": "Quickstart",
      "hero.tab.smartTls": "Smart HTTP + TLS",
      "hero.tab.gmAuth": "GM TLCP + Auth",
      "hero.tab.zeroDep": "Zero-Dep Core",
      "builder.eyebrow": "Modular [features] Configurator",
      "builder.title": "Compose Your Exact Pure-Lin Footprint",
      "builder.sub": "Start from zero external dependencies or pick a preset, then toggle individual [features] to generate your exact lin.toml block and verification commands.",
      "builder.selectFull": "+ Enable All (full)",
      "builder.reset": "Reset Default",
      "builder.step1": "1. Choose a Preset Profile",
      "builder.step2": "2. Toggle Modular Feature Chips",
      "builder.cmdTitle": "Verify with lin check & lin test",
      "builder.starterTitle": "Starter Code (src/main.lin)",
      "builder.summaryTitle": "Active Capabilities & Guarantees",
      "preset.tag.minimal": "0 External Deps",
      "preset.tag.webbackend": "HTTP / DB / Security",
      "preset.tag.desktopgui": "0.10.0 Pure-Lin",
      "preset.tag.hybridwebview": "Tauri-style Shell",
      "preset.tag.full": "All Pure-Lin",
      "preset.minimal": "features = []: 12 zero-dependency pure-Lin core modules (err, limits, log, fs, id, csv, task, html, tmpl, validate, testing, tls policy)",
      "preset.webbackend": "smart_http + tls-native + auth + config + ops + opt-in db & security (pki, hpke, pqc)",
      "preset.desktopgui": "Opt-in gui (gui + gui-kit + font/text/vector/draw2d/image/ime/i18n/input/anim, [pure]) + config + crypto; L4 OS bridges optional",
      "preset.hybridwebview": "webview + web + crypto + config + cli + stdio for fail-closed IPC desktop shells",
      "preset.full": "All 38 pure-Lin modules & 65 optional direct deps (incl. gui, stdio, codec, db, security, flow) — still 100% [pure] & 0 FFI",
      "grp.web": "Core Web & Network",
      "grp.sec": "Security & Compliance",
      "grp.data": "Data, Ops & Render",
      "grp.next": "0.10.0 Domain Opt-In Features",
      "summary.count": "{m} modules · {f} features · {d} feat-deps",
      "summary.note.minimal": "Zero-dependency core mode: 0 external registry dependencies, 100% [pure], ideal for tiny CLIs, embedded tools, and --bare checks.",
      "summary.note.full": "Full pure-Lin kit enabled: all 38 modules & 65 optional direct deps (incl. gui, stdio, codec, db, security, flow) — still 0 FFI.",
      "summary.note.normal": "Inactive feature modules compile to 0 bytes. Every enabled package is verified [pure] with zero native C dependencies.",
      "showcase.eyebrow": "Core Competitiveness",
      "showcase.title": "Pure-Lin Crown Jewels & Clean Boundaries",
      "showcase.sub": "Zero C toolchains, zero unsafe FFI glue, and zero hidden transitive bloat. Every high-throughput transport, cryptographic standard, and observability engine ships in pure Lin.",
      "showcase.badge": "100% [pure] · --bare clean",
      "jewel.1.desc": "High-throughput pure-Lin TCP/TLS event reactor (2.14M RPS binary echo) featuring zero-alloc ByteTree (5.52×), WriteVectored, SendFile, and kernel SpliceTcp.",
      "jewel.2.desc": "RFC 9112 hardened HTTP/1.1 keep-alive & pipelined server (2.458M RPS, 6.07× Go) with direct zero-copy SmartHttpServerAdapter (871.1 ns, 326 B, 1 alloc) & SendFileRange.",
      "jewel.3.desc": "Pure-Lin RFC 8448 / OpenSSL 3.5 verified TLS 1.3 (4.0 GiB/s enc, 3.39 GiB/s dec 8.6×) with mTLS, ECDSA P-256, hybrid PQC X25519MLKEM768, and SPKI pinning.",
      "jewel.4.desc": "Full Chinese commercial cryptography suite (SM2, SM3, 9.06× faster SM4-CBC/GCM) and GM/T 0024 dual-certificate TLCP 1.1 implemented in 100% pure Lin.",
      "jewel.5.desc": "SIMD linear-time regex 0.1.8 (7,970 MiB/s), ShardedCache 0.2.5 (6.67M ops/s), MemoryBackpressureGuard + @Align(64) OpsAlignedCounter, and 601.6 ns buffered rotating logs.",
      "jewel.6.desc": "Zstd 0.2.9 (9.38% beating C libzstd, 444 MiB/s dec), LZ4 0.1.7 (1,031 MiB/s), Brotli 0.1.7 (252 MiB/s), SHA-256 3.32 GB/s (0 B/0a), plus NEON BLAKE3 0.1.8 & JWT 0.4.5.",
      "interop.title": "RFC & Reference-Implementation Interop Verified",
      "interop.pill": "v__GROVE_VERSION__ Lin 0.22.0 GA · 0 FFI · 0 unsafe",
      "arch.title": "Layered Acyclic Architecture",
      "arch.sub": "Import from the exact layer your project needs — inactive features compile to 0 bytes.",
      "arch.pill": "0 circular imports",
      "arch.l0.title": "Zero-Dep Core (12)",
      "arch.l1.title": "Everyday Web & CLI (+14)",
      "arch.l2.title": "v0.8 Opt-In Crown Jewels (+6)",
      "bound.grove.tag": "Standard Extension Kit",
      "bound.grove.desc": "Modular, unopinionated pure-Lin building blocks. Pick individual modules via [features] for CLIs, daemons, proxies, desktop WebView shells, crypto pipelines, or custom HTTP/QUIC servers.",
      "bound.grove.p1": "38 composable modules (65 optional direct deps) with zero-dep --features \"\" core & 0 unsafe",
      "bound.grove.p2": "Zero framework lock-in — import grove.gm, grove.ops, or grove.net standalone",
      "bound.grove.p3": "100% [pure] verified across every direct & transitive dependency",
      "bound.arbor.tag": "Full-Stack Web Framework",
      "bound.arbor.desc": "Opinionated, AI-native full-stack web framework — Grove's forest-universe companion built on Lin 0.22 & smart-http 0.2.0. Choose Arbor for Single-Port 4-in-1 (HTTP/WS/SSE/MCP), compile-time codegen, and built-in enterprise conventions.",
      "bound.arbor.p1": "Single-Port 4-in-1 (HTTP + WebSocket + SSE + MCP) & @Controller + std.gen codegen",
      "bound.arbor.p2": "std.hot Ed25519 signed live-reload, @Embed SPA, /_install wizard & zero-CDN /_docs OpenAPI 3.1",
      "bound.arbor.p3": "ARBOR001–ARBOR010 compile-time & static guardrails for production web apps",
      "bound.arbor.site": "Arbor Developer Site",
      "bound.arbor.link": "GitHub",
      "bound.acorn.tag": "Self-Healing Archiver",
      "bound.acorn.desc": "Pure-Lin 7z-class self-healing archiver and encrypted vault with zero-FFI desktop GUI (acorn gui) — built alongside Grove & Arbor in the Lin Forest Universe.",
      "bound.acorn.p1": "Solid compression, Argon2id + AEAD encrypted vaults, and Reed-Solomon self-healing recovery",
      "bound.acorn.p2": "Zero-FFI desktop archive explorer (acorn gui) & single-binary pure-Lin CLI",
      "bound.acorn.p3": "100% [pure] verified with path-traversal and archive-bomb defenses",
      "bound.acorn.site": "Acorn Developer Site",
      "bound.acorn.link": "GitHub",
      "modules.eyebrow": "Complete Modular Index",
      "modules.title": "Modules",
      "modules.searchPlaceholder": "Search 38 modules or APIs",
      "modules.empty": "No modules match your current filters.",
      "modules.clear": "Clear filters",
      "cat.all": "All",
      "cat.any": "All categories",
      "cat.core": "Core",
      "cat.web": "Web/Net",
      "cat.sec": "Security",
      "cat.data": "Data",
      "cat.gui": "GUI",
      "cat.flow": "CLI/Flow",
      "bench.eyebrow": "Verified Performance",
      "bench.title": "Native Throughput & Zero-Alloc Hot Paths",
      "bench.sub": "Measured in pure Lin 0.22.0 GA (--opt speed) on Apple Silicon (macOS ARM64) with zero C FFI overhead. Run lin bench locally on any module.",
      "bench.kpi.log": "-99.7% (235.1 µs -> 601.6 ns) · 104.6 MB/s · 32 B / 1 alloc (BufWriter + RwLock)",
      "bench.kpi.http": "SmartHttpServerAdapter.ServeHttp (-17.2%, 326 B / 1 alloc) · 2.458M RPS pipelined",
      "bench.kpi.ws": "-71.4% (4.2 µs -> 1.2 µs, 110 B / 2 allocs) single-pass ASCII-fold validation",
      "bench.kpi.sha": "18.4 µs (-10.0%) · 0 B / 0 allocs · hardware-accelerated std.crypto (0 unsafe)",
      "bench.kpi.net": "c=64 p=16 4B binary echo (3.11×) · ByteTree 0 B alloc (5.52×)",
      "bench.kpi.tls": "32 Gbps AES-GCM EncryptRecordInto · 3.39 GiB/s decrypt (8.6×)",
      "bench.kpi.regex": "1,853× speedup on [0-9]+\\.[0-9]+\\.[0-9]+ — 68× faster than Go regexp",
      "bench.kpi.csv": "124.7 µs (-3.7%) for 1k rows · 0 B / 0 allocs · safe SIMD U8x16 (0 unsafe)",
      "bench.details": "Expand 44 verified Lin 0.22.0 GA benchmark results (lin bench --opt speed)",
      "bench.colName": "Benchmark",
      "bench.colMod": "Module",
      "bench.colMedian": "Median / Speed",
      "bench.colNotes": "Notes",
      "bench.footnote": "Run on any module with src/<mod>. Compare allocations first, as timings vary with system load.",
      "resources.eyebrow": "Docs & Ecosystem",
      "resources.title": "Built for Humans & Coding Agents",
      "res.api.title": "Offline API Reference",
      "res.api.desc": "Source-generated HTML documentation covering every public type, trait, and function across all 38 modules.",
      "res.api.open": "Browse API Docs",
      "res.ai.desc": "Give your AI coding assistant an exact reference for Grove v__GROVE_VERSION__ feature flags, module signatures, and idioms.",
      "res.ai.open": "Open file",
      "res.ai.copy": "Copy URL",
      "res.eco.title": "Lin Ecosystem & Showcases",
      "res.eco.desc": "Real-world applications, scaffolding tools, and archived Lin artwork built around Grove.",
      "footer.copy": "100% [pure] · 0 unsafe · Apache-2.0 · Lin >= 0.22.0",
      "footer.vs": "vs Go & Rust",
      "footer.vsDesktop": "vs Electron/Tauri/GPUI",
      "footer.guide": "HTTP/TLS/CLI Guide",
      "footer.guideGui": "Desktop GUI Guide",
      "footer.guideWebSec": "Web/DB/Security Guide",
      "footer.guideFlow": "STDIO/CLI/Flow Guide",
      "footer.packages": "Lin Packages",
      "footer.lin": "Lin Language",
      "common.copy": "Copy",
      "common.copied": "Copied!",
      "common.api": "API",
      "toast.copied": "Copied to clipboard",
      "toast.copyFail": "Select and copy manually"
    },
    zh: {
      "meta.title": "Grove __GROVE_VERSION__ · 面向 Lin 编程语言的纯 Lin 全能标准扩展套件",
      "meta.desc": "面向 Lin 编程语言（Lin Lang）的 100% 纯 Lin（[pure]，零 FFI，0 unsafe）标准扩展套件：38 个模块化子包、65 项可选直连纯 Lin 依赖、零外部依赖核心（--features \"\"）、Lin 0.22.0 GA 锁定依赖、SmartHttpServerAdapter 871.1 ns（1 alloc）、RotatingFileWriter 601.6 ns（104.6 MB/s）、TLS 1.3 + PQC、国密 TLCP、QUIC/HTTP/3 与 GUI/STDIO/Codec/DB/Security/Flow。",
      "nav.skip": "跳转到正文",
      "nav.builder": "特性配置器",
      "nav.showcase": "核心竞争力",
      "nav.modules": "全部模块",
      "nav.benchmarks": "性能基准",
      "nav.api": "API 文档",
      "hero.release": "v__GROVE_VERSION__ · 100% [pure] · 零 FFI · 0 unsafe",
      "hero.badge": "Lin >= 0.22.0 · Apache-2.0",
      "hero.title": "纯 Lin 打造的全能标准扩展套件。",
      "hero.lead": "38 个纯 Lin 模块（65 项可选直连依赖）开箱即用：支持 --features \"\" 零外部依赖核心构建、细粒度 [features] 按需裁剪、原生 SIGINT/SIGTERM 优雅停机、pub import 根门面，以及 GUI、STDIO、Codec、DB、Security（PKI/HPKE/PQC）与 Flow。",
      "hero.ctaBuilder": "定制 [features]",
      "hero.ctaApi": "API 文档",
      "kpi.modules": "纯 Lin 模块",
      "kpi.pure": "100% [pure] 零 FFI",
      "kpi.rps": "smart-http 0.2.4 (6.07× Go)",
      "kpi.core": "--features \"\" 核心",
      "hero.tab.quickstart": "快速上手",
      "hero.tab.smartTls": "Smart HTTP + TLS",
      "hero.tab.gmAuth": "国密 TLCP + 鉴权",
      "hero.tab.zeroDep": "零依赖核心",
      "builder.eyebrow": "模块化 [features] 配置器",
      "builder.title": "按需裁剪你的纯 Lin 编译体积",
      "builder.sub": "从零外部依赖核心起步或一键选择预设，自由勾选 [features] 实时生成 lin.toml 依赖片段与校验命令。",
      "builder.selectFull": "+ 启用全部 (full)",
      "builder.reset": "恢复默认",
      "builder.step1": "1. 选择预设场景",
      "builder.step2": "2. 按需勾选模块特性",
      "builder.cmdTitle": "lin check 与 lin test 校验命令",
      "builder.starterTitle": "示例启动代码 (src/main.lin)",
      "builder.summaryTitle": "已启用能力与纯净保障",
      "preset.tag.minimal": "零外部依赖",
      "preset.tag.webbackend": "HTTP / DB / 安全",
      "preset.tag.desktopgui": "0.10.0 纯 Lin",
      "preset.tag.hybridwebview": "Tauri 风格壳",
      "preset.tag.full": "纯 Lin 全家桶",
      "preset.minimal": "features = []：12 个零外部依赖纯 Lin 核心模块（err、limits、log、fs、id、csv、task、html、tmpl、validate、testing、tls 策略）",
      "preset.webbackend": "smart_http + tls-native + auth + config + ops + 按需 db 与 security（pki、hpke、pqc）",
      "preset.desktopgui": "按需启用 gui（gui + gui-kit + 字体/文本/矢量/图像/输入法/i18n/动画，[pure]）+ config + crypto；L4 OS 桥接独立引入",
      "preset.hybridwebview": "webview + web + crypto + config + cli + stdio，默认 Fail-Closed IPC 桌面壳",
      "preset.full": "全部 38 个纯 Lin 模块与 65 项可选直连依赖（含 gui、stdio、codec、db、security、flow），依旧 100% [pure] 与 0 FFI",
      "grp.web": "核心 Web 与高性能网络",
      "grp.sec": "密码安全与国密合规",
      "grp.data": "数据存储、运维与渲染",
      "grp.next": "0.10.0 按需领域扩展特性",
      "summary.count": "{m} 个模块 · {f} 项特性 · {d} 项开关依赖",
      "summary.note.minimal": "零外部依赖核心模式：0 个外部包依赖、100% [pure]，适合极简 CLI、嵌入式工具与 --bare 零警告检查。",
      "summary.note.full": "纯 Lin 全家桶已启用：全部 38 个模块与 65 项可选直连依赖（含 gui、stdio、codec、db、security、flow）——依旧 0 FFI。",
      "summary.note.normal": "未启用的特性模块编译为 0 字节；所有传递依赖均通过 [pure] 纯 Lin 认证，无需 C 工具链。",
      "showcase.eyebrow": "核心竞争力",
      "showcase.title": "纯 Lin 皇冠明珠与清晰生态边界",
      "showcase.sub": "无需 C 编译器、零不安全 FFI 粘合层、无隐藏传递膨胀。从底层事件反应堆到国密/抗量子 TLS 与可观测体系全部以纯 Lin 实现。",
      "showcase.badge": "100% [pure] · --bare 零警告",
      "jewel.1.desc": "高吞吐纯 Lin TCP/TLS 事件反应堆（2.14M RPS 二进制回显），内置零分配 ByteTree（5.52×）、WriteVectored、SendFile 与内核 SpliceTcp。",
      "jewel.2.desc": "经 RFC 9112 加固的 HTTP/1.1 长连接与管线化引擎（2.458M RPS，超越 Go 6.07×），直连零拷贝 SmartHttpServerAdapter（871.1 ns、326 B、1 alloc）与 SendFileRange。",
      "jewel.3.desc": "经 RFC 8448 与 OpenSSL 3.5 验证的纯 Lin TLS 1.3（AES-GCM 加密 4.0 GiB/s、解密 3.39 GiB/s 提速 8.6×），支持 mTLS 与抗量子 X25519MLKEM768。",
      "jewel.4.desc": "100% 纯 Lin 实现的商用密码套件（SM2 / SM3 / SM4-CBC 提速 9.06×）与 GM/T 0024 双证书 TLCP 1.1 传输握手能力。",
      "jewel.5.desc": "SIMD 线性正则 regex 0.1.8（7,970 MiB/s）、分片缓存 ShardedCache 0.2.5（6.67M ops/s）、MemoryBackpressureGuard + @Align(64) 计数器与 601.6 ns 缓冲轮转日志。",
      "jewel.6.desc": "Zstd 0.2.9（9.38% 压缩率超越 C libzstd，444 MiB/s 解压）、LZ4 0.1.7（1,031 MiB/s）、Brotli 0.1.7（252 MiB/s）、SHA-256 3.32 GB/s（0 B/0a），叠加 NEON BLAKE3 0.1.8 与 JWT 0.4.5。",
      "interop.title": "RFC 协议向量与官方参考实现互操作验证",
      "interop.pill": "v__GROVE_VERSION__ Lin 0.22.0 GA · 零 FFI · 0 unsafe",
      "arch.title": "清晰无环的分层架构",
      "arch.sub": "按项目需求精准引入对应层级——未勾选特性零字节编译。",
      "arch.pill": "0 循环依赖",
      "arch.l0.title": "零依赖核心 (12)",
      "arch.l1.title": "日常 Web 与 CLI (+14)",
      "arch.l2.title": "v0.8 按需皇冠特性 (+6)",
      "bound.grove.tag": "标准扩展套件",
      "bound.grove.desc": "模块化、无强约束的纯 Lin 积木库。通过 [features] 自由组合模块，适合构建 CLI、守护进程、代理、桌面 WebView 壳、国密管线或自定义 HTTP/QUIC 服务。",
      "bound.grove.p1": "38 个可组合模块（65 项可选直连依赖），支持 --features \"\" 零依赖核心与全库 0 unsafe",
      "bound.grove.p2": "零框架绑定——可单独导入 grove.gm、grove.ops 或 grove.net",
      "bound.grove.p3": "所有直接与传递依赖 100% [pure] 零 FFI 验证",
      "bound.arbor.tag": "全栈 Web 框架",
      "bound.arbor.desc": "Grove 的森林宇宙搭档：基于 Lin 0.22 与 smart-http 0.2.0 构建的 AI-Native 全栈 Web 框架。需要单端口四合一（HTTP/WS/SSE/MCP）、编译期零反射代码生成与企业级规范时，选用 Arbor。",
      "bound.arbor.p1": "单端口四合一（HTTP + WebSocket + SSE + MCP）与 @Controller + std.gen 编译期路由生成",
      "bound.arbor.p2": "std.hot Ed25519 签名热更新、@Embed 单文件 SPA、/_install 安装向导与零 CDN OpenAPI 3.1 调试页",
      "bound.arbor.p3": "内置 ARBOR001–ARBOR010 编译期与静态安全护栏，守护生产 Web 应用",
      "bound.arbor.site": "访问 Arbor 开发者官网",
      "bound.arbor.link": "GitHub",
      "bound.acorn.tag": "自愈归档与加密库",
      "bound.acorn.desc": "纯 Lin 打造的 7z 级自愈压缩归档器与加密保险库，内置零 FFI 桌面图形界面（acorn gui），与 Grove、Arbor 共筑 Lin 森林宇宙。",
      "bound.acorn.p1": "固实压缩、Argon2id + AEAD 加密保险库与 Reed-Solomon 纠删自愈恢复",
      "bound.acorn.p2": "零 FFI 桌面归档浏览器（acorn gui）与单文件纯 Lin CLI",
      "bound.acorn.p3": "100% [pure] 验证，内置路径穿越与解压炸弹防护",
      "bound.acorn.site": "访问 Acorn 开发者官网",
      "bound.acorn.link": "GitHub",
      "modules.eyebrow": "完整模块化索引",
      "modules.title": "全部模块",
      "modules.searchPlaceholder": "搜索 38 个模块或 API 符号",
      "modules.empty": "没有匹配当前筛选条件的模块。",
      "modules.clear": "清空筛选",
      "cat.all": "全部",
      "cat.any": "全部分类",
      "cat.core": "Core 核心",
      "cat.web": "Web/Net",
      "cat.sec": "Security 安全",
      "cat.data": "Data 数据",
      "cat.gui": "GUI 界面",
      "cat.flow": "CLI/Flow",
      "bench.eyebrow": "实测性能基准",
      "bench.title": "原生高吞吐与零分配热路径",
      "bench.sub": "在 Apple Silicon（macOS ARM64）上基于官方 Lin 0.22.0 GA（--opt speed）纯 Lin 零 FFI 实测；可在任意模块本地运行 lin bench 复现。",
      "bench.kpi.log": "-99.7%（235.1 µs -> 601.6 ns）· 104.6 MB/s · 32 B / 1 alloc（BufWriter + RwLock）",
      "bench.kpi.http": "SmartHttpServerAdapter.ServeHttp（-17.2%，326 B / 1 alloc）· 2.458M RPS 管线化",
      "bench.kpi.ws": "-71.4%（4.2 µs -> 1.2 µs，110 B / 2 allocs）单趟零分配校验",
      "bench.kpi.sha": "18.4 µs（-10.0%）· 0 B / 0 allocs · 硬件加速 std.crypto（0 unsafe）",
      "bench.kpi.net": "c=64 p=16 4B 二进制回显 (3.11×) · ByteTree 0 B 分配 (5.52×)",
      "bench.kpi.tls": "32 Gbps AES-GCM EncryptRecordInto · 解密 3.39 GiB/s (8.6×)",
      "bench.kpi.regex": "[0-9]+\\.[0-9]+\\.[0-9]+ 提速 1,853× —— 超越 Go regexp 68×",
      "bench.kpi.csv": "1,000 行流式回调 124.7 µs（-3.7%）· 0 B / 0 allocs · 安全 SIMD U8x16",
      "bench.details": "展开 44 项 Lin 0.22.0 GA 实测基准结果",
      "bench.colName": "基准项",
      "bench.colMod": "模块",
      "bench.colMedian": "耗时 / 吞吐",
      "bench.colNotes": "说明",
      "bench.footnote": "可通过 src/<mod> 单独运行任意模块基准。耗时会随系统负载变化，对比版本时可优先关注内存分配次数。",
      "resources.eyebrow": "文档与生态",
      "resources.title": "兼顾开发者与 AI 编程助手",
      "res.api.title": "离线 API 参考手册",
      "res.api.desc": "由 lin doc 直接从源码生成的静态 HTML 文档，完整覆盖 38 个模块的公开类型、Trait 与函数签名。",
      "res.api.open": "浏览 API 文档",
      "res.ai.desc": "将 Grove v__GROVE_VERSION__ 的特性开关、模块签名与最佳实践直接提供给你的 AI 编程助手。",
      "res.ai.open": "打开文件",
      "res.ai.copy": "复制链接",
      "res.eco.title": "Lin 生态实战项目",
      "res.eco.desc": "探索基于 Grove 构建的框架、真实应用、脚手架工具与归档 Lin 矢量插画源码。",
      "footer.copy": "100% [pure] · 0 unsafe · Apache-2.0 · Lin >= 0.22.0",
      "footer.vs": "对比 Go 与 Rust",
      "footer.vsDesktop": "对比 Electron/Tauri/GPUI",
      "footer.guide": "HTTP/TLS/CLI 实战",
      "footer.guideGui": "桌面 GUI 指南",
      "footer.guideWebSec": "Web/DB/安全指南",
      "footer.guideFlow": "STDIO/CLI/Flow 指南",
      "footer.packages": "Lin 包索引",
      "footer.lin": "Lin 语言",
      "common.copy": "复制",
      "common.copied": "已复制!",
      "common.api": "文档",
      "toast.copied": "已复制到剪贴板",
      "toast.copyFail": "请手动选中复制"
    }
  };

  const HERO_SNIPPETS = {
    quickstart: {
      tagEn: "grove root facade + SIGINT/SIGTERM ServeGraceful()",
      tagZh: "grove 根门面 + 原生 SIGINT/SIGTERM 优雅停机",
      hintEn: "grove.web API",
      hintZh: "查看 grove.web 文档",
      href: "api/grove.web.html",
      code: `import grove
import grove.web
import std.json

pub fun Main() -> I64 {
\tvar app = web.App.New()
\tapp.Use(web.RequestIdMiddleware())
\tapp.Get("/health", (ctx: ^web.Context) => {
\t\tlet body: Map[String, json.Value] = [:]
\t\tbody.Set("kit", json.Value.Str("grove " + grove.Version()))
\t\tbody.Set("status", json.Value.Str("ok"))
\t\tctx.Json(200, json.Value.Obj(body))
\t\t.Ok(.())
\t})
\t// Native SIGINT / SIGTERM graceful drain built in
\t_ = app.ServeGraceful()
\t0
}`
    },
    smart_tls: {
      tagEn: "features = [\"smart_http\", \"tls-native\"] · TLS 1.3 + PQC",
      tagZh: "features = [\"smart_http\", \"tls-native\"] · TLS 1.3 + 抗量子 PQC",
      hintEn: "grove.tls API",
      hintZh: "查看 grove.tls 文档",
      href: "api/grove.tls.html",
      code: `import grove
import grove.tls
import grove.web

fun ServeSecure() -> Unit ! grove.GroveError {
\t// Pure-Lin TLS 1.3 + hybrid PQC X25519MLKEM768 key exchange
\tlet clientCfg = tls.NativeClientConfig("api.grove.dev", true)
\tlet pqcKey = try tls.X25519MlKem768KeyGen()
\t_ = clientCfg
\t_ = pqcKey

\tvar app = web.App.New()
\tapp.Get("/ping", (ctx: ^web.Context) => {
\t\tctx.Text(200, "pong")
\t\t.Ok(.())
\t})
\t// High-throughput smart-http 0.2.4 engine (871.1 ns adapter, 2.458M RPS pipelined)
\tvar srv = try app.SmartHttpAdapter().ListenAndStart("0.0.0.0", 8080u16)
\tdefer srv.Shutdown()
\t.Ok(.())
}`
    },
    gm_auth: {
      tagEn: "features = [\"gm\", \"auth\"] · SM2/SM3/SM4 TLCP + Argon2id/JWT",
      tagZh: "features = [\"gm\", \"auth\"] · 国密 TLCP + Argon2id/JWT",
      hintEn: "grove.gm API",
      hintZh: "查看 grove.gm 文档",
      href: "api/grove.gm.html",
      code: `import grove
import grove.auth
import grove.gm

fun SecureCompliance() -> Unit ! grove.GroveError {
\t// 100% pure-Lin SM3 digest + GM/T 0024 dual-cert TLCP config
\tlet sm3 = gm.Sm3HexString("grove-v0.8-audit-record")
\tlet tlcp = gm.DefaultTlcpClientConfig("gov.example.cn")
\t_ = tlcp

\t// RFC 9106 Argon2id password hash + tamper-evident BLAKE3 chain
\tlet hash = try auth.HashPassword("s3cr3t-passphrase")
\tlet ok = try auth.VerifyPassword("s3cr3t-passphrase", hash)
\tlet chain = auth.AuditChainDigest("genesis", sm3)
\tPrintln("ok=" + ok.ToString() + " audit=" + chain)
\t.Ok(.())
}`
    },
    zero_dep: {
      tagEn: "--features \"\" · 0 external deps · pub import root facade",
      tagZh: "--features \"\" · 零外部依赖 · pub import 根门面",
      hintEn: "grove.task API",
      hintZh: "查看 grove.task 文档",
      href: "api/grove.task.html",
      code: `import grove
import grove.fs
import grove.log

fun RunCore() -> Unit ! grove.GroveError {
\t// Zero external registry dependencies (--features "")
\tlet logger = try grove.Logger.New(grove.LogOptions.Json())
\tlet cache = try grove.TtlCache[String].New(256, 30000)
\tcache.Set("mode", "zero-dep-pure")

\ttry fs.WriteTextAtomic("status.txt", "ready\\n")
\tlet mode = match cache.Get("mode") { .Some(v) => v; .None => "none" }
\tlogger.Info("core ready", log.Str("mode", mode))
\t.Ok(.())
}`
    }
  };

  // Feature model aligned 1:1 with grove 0.10.0 [features] (clean single-word domain gates)
  const FEATURE_GROUPS = [
    {
      id: "grp.web",
      items: [
        { id: "http", subEn: "HTTP/1.1 client", subZh: "HTTP 客户端", implies: [] },
        { id: "web", subEn: "Router & SSE", subZh: "路由与 SSE", implies: ["ws", "datetime"] },
        { id: "smart_http", subEn: "2.458M RPS engine", subZh: "2.458M RPS 引擎", implies: ["web"] },
        { id: "ws", subEn: "RFC 6455 WS", subZh: "WebSocket", implies: [] },
        { id: "webview", subEn: "Desktop shell", subZh: "桌面 WebView", implies: ["web", "crypto"] },
        { id: "net", subEn: "smart-socket 2.14M", subZh: "smart-socket 2.14M", implies: [], isNew: true },
        { id: "quic", subEn: "QUIC / HTTP/3", subZh: "QUIC / HTTP/3", implies: [], isNew: true }
      ]
    },
    {
      id: "grp.sec",
      items: [
        { id: "crypto", subEn: "AEAD & Ed25519", subZh: "加密与签名", implies: [] },
        { id: "tls-native", subEn: "TLS 1.3 + PQC", subZh: "TLS 1.3 + PQC", implies: [], isNew: true },
        { id: "gm", subEn: "SM2/3/4 + TLCP", subZh: "国密与 TLCP", implies: [], isNew: true },
        { id: "auth", subEn: "JWT/Argon2/BLAKE3", subZh: "JWT/Argon2/BLAKE3", implies: [], isNew: true }
      ]
    },
    {
      id: "grp.data",
      items: [
        { id: "config", subEn: "TOML/YAML/.env", subZh: "多源配置", implies: [] },
        { id: "cli", subEn: "Flags & tables", subZh: "命令行 UI", implies: [] },
        { id: "archive", subEn: "ZIP/TAR/GZIP", subZh: "归档读写", implies: [] },
        { id: "compress-extra", subEn: "Zstd/Brotli/LZ4", subZh: "Zstd/Brotli/LZ4", implies: ["archive"], isNew: true },
        { id: "datetime", subEn: "IANA tzdb & DST", subZh: "时区与夏令时", implies: [] },
        { id: "decimal", subEn: "Finance math", subZh: "高精度金融", implies: [] },
        { id: "kv", subEn: "CRC32C store", subZh: "嵌入式 KV", implies: [] },
        { id: "cron", subEn: "5/6-field jobs", subZh: "定时调度", implies: [] },
        { id: "regex", subEn: "Linear NFA", subZh: "线性正则", implies: [] },
        { id: "schema", subEn: "JSON Schema", subZh: "JSON 校验", implies: [] },
        { id: "ops", subEn: "Prom/OTel/Cache", subZh: "可观测与容错", implies: [], isNew: true },
        { id: "render", subEn: "MD/SVG/Chart/UI", subZh: "MD/SVG/图表/UI", implies: [], isNew: true }
      ]
    },
    {
      id: "grp.next",
      items: [
        { id: "gui", subEn: "gui + gui-kit [pure]", subZh: "gui + gui-kit 纯 Lin", implies: [], isV010: true },
        { id: "stdio", subEn: "stdio + console", subZh: "结构化终端 I/O", implies: [], isV010: true },
        { id: "codec", subEn: "extra codecs", subZh: "扩展编解码", implies: [], isV010: true },
        { id: "db", subEn: "SQL & storage", subZh: "数据库与存储", implies: [], isV010: true },
        { id: "security", subEn: "pki + hpke + pqc", subZh: "PKI/HPKE/抗量子", implies: [], isV010: true },
        { id: "flow", subEn: "dag/cep/diff/rope", subZh: "工作流/CEP/差分/绳索", implies: [], isV010: true }
      ]
    }
  ];

  const ALL_FEATURES = FEATURE_GROUPS.flatMap(g => g.items);
  const FEATURE_MAP = Object.fromEntries(ALL_FEATURES.map(f => [f.id, f]));

  const WEB_BACKEND_FEATURES = [
    "smart_http", "tls-native", "auth", "config", "ops", "db", "security"
  ];
  const DESKTOP_GUI_FEATURES = [
    "gui", "config", "crypto"
  ];
  const HYBRID_WEBVIEW_FEATURES = [
    "webview", "web", "crypto", "config", "cli", "stdio"
  ];
  const FULL_FEATURES = ALL_FEATURES.map(f => f.id);

  const PRESETS = {
    minimal: [],
    "web-backend": WEB_BACKEND_FEATURES,
    "desktop-gui": DESKTOP_GUI_FEATURES,
    "hybrid-webview": HYBRID_WEBVIEW_FEATURES,
    full: FULL_FEATURES
  };

  // Complete 32 pure-Lin modules (26 existing + 6 new v0.8 modules)
  const MODULES = [
    { id: "web", cat: "cat.web", gate: "web", en: "HTTP router, middleware, SSE, static hosting, smart-http engine, and native SIGINT/SIGTERM graceful shutdown.", zh: "HTTP 路由、中间件、SSE、静态资源托管、smart-http 引擎与原生 SIGINT/SIGTERM 优雅停机。", kw: "server router middleware cors sse smart_http shutdown graceful web 路由 中间件" },
    { id: "net", cat: "cat.web", gate: "net", isNew: true, en: "High-throughput TCP/TLS reactor backed by smart-socket 0.2.6 (2.14M RPS) with zero-alloc ByteTree (5.52×), WriteVectored, SendFile, and SpliceTcp.", zh: "基于 smart-socket 0.2.6（2.14M RPS）的高性能 TCP/TLS 反应堆，内置零分配 ByteTree（5.52×）与零拷贝 WriteVectored/SendFile/SpliceTcp。", kw: "net smart-socket tcp reactor bytetree zero-copy sendfile splicetcp writevectored 网络 反应堆" },
    { id: "quic", cat: "cat.web", gate: "quic", isNew: true, en: "Pure-Lin RFC 9001 QUIC v1 transport (quic 0.1.2), HTTP/3 framing, multiplexed streams, and batch UDP packet I/O.", zh: "纯 Lin RFC 9001 QUIC v1 传输（quic 0.1.2）、HTTP/3 帧编码、多路复用流与批量 UDP 收发。", kw: "quic http3 h3 udp stream 0-rtt transport rfc9001 传输" },
    { id: "http", cat: "cat.web", gate: "http", en: "HTTP/1.1 & HTTPS client with pooled keep-alive reuse, streaming bodies, and typed JSON decoding.", zh: "HTTP/1.1 与 HTTPS 客户端，支持长连接池复用、流式请求体与 JSON 解析。", kw: "http https client keep-alive pool json request response 客户端" },
    { id: "ws", cat: "cat.web", gate: "ws", en: "Fail-closed RFC 6455 WebSocket client and Hijack server upgrade with broadcast pre-encoding.", zh: "默认 Fail-Closed 的 RFC 6455 WebSocket 客户端、服务端升级与广播帧预编码。", kw: "ws wss websocket frame broadcast hijack 长连接" },
    { id: "webview", cat: "cat.gui", gate: "webview", en: "Pure-Lin desktop WebView shell core: fail-closed capabilities, launch token, guarded SSE, and binary IPC.", zh: "纯 Lin 桌面 WebView 宿主核心：零信任能力授权、启动令牌、鉴权 SSE 与二进制 IPC。", kw: "webview desktop tauri ipc bridge capability token 桌面 桥接" },

    { id: "tls", cat: "cat.sec", gate: "core / tls-native", en: "TLS policy, SPKI pinning, cert hot-reload, plus pure-Lin TLS 1.3 (tls 0.5.2, 4.0 GiB/s AES-GCM), mTLS, ECDSA P-256 & PQC X25519MLKEM768.", zh: "TLS 策略、SPKI 固定与证书热重载；开启 tls-native 可获纯 Lin TLS 1.3（tls 0.5.2，4.0 GiB/s AES-GCM）、mTLS 与抗量子 X25519MLKEM768。", kw: "tls mtls pqc mlkem768 x25519 ecdsa aes-gcm pinning spki x509 证书 抗量子" },
    { id: "gm", cat: "cat.sec", gate: "gm", isNew: true, en: "Pure-Lin Chinese commercial cryptography (gm 0.3.3: SM2/SM3, 9.06× SM4-CBC/GCM) and GM/T 0024 dual-certificate TLCP 1.1 transport.", zh: "100% 纯 Lin 国密套件（gm 0.3.3：SM2 / SM3 / SM4-CBC 提速 9.06×）与 GM/T 0024 双证书 TLCP 1.1 传输握手。", kw: "gm sm2 sm3 sm4 tlcp compliance 国密 合规 双证书" },
    { id: "auth", cat: "cat.sec", gate: "auth", isNew: true, en: "RFC 9106 Argon2id (argon2 0.1.5), HS256/EdDSA/ES256 JWT + cached Ed25519Signer (jwt 0.4.3), and 1,655 MiB/s NEON BLAKE3 (blake3 0.1.4).", zh: "RFC 9106 Argon2id（argon2 0.1.5）、HS256/EdDSA/ES256 JWT 与缓存 Ed25519Signer（jwt 0.4.3）及 1,655 MiB/s NEON BLAKE3（blake3 0.1.4）。", kw: "auth jwt es256 eddsa ed25519signer jwks argon2 argon2id blake3 neon password token digest 鉴权 密码" },
    { id: "crypto", cat: "cat.sec", gate: "crypto", en: "Streaming SHA-256/512, HMAC, AES-256-GCM, XChaCha20-Poly1305 AEAD, Ed25519, HKDF, and PBKDF2.", zh: "流式 SHA-256/512、HMAC、AES-256-GCM、XChaCha20-Poly1305、Ed25519 签名与密钥派生。", kw: "crypto sha256 hmac aead aes xchacha20 ed25519 hkdf 加密 签名" },
    { id: "id", cat: "cat.sec", gate: "core (0 deps)", en: "Monotonic OS-CSPRNG UUIDv7, UUIDv4, ULID, unbiased NanoID, and cryptographically secure tokens.", zh: "基于系统 CSPRNG 的单调 UUIDv7、UUIDv4、ULID、无偏 NanoID 与安全令牌。", kw: "id uuid uuidv7 ulid nanoid token csprng 唯一标识" },

    { id: "kv", cat: "cat.data", gate: "kv", en: "Embedded CRC32C-verified append-only key/value storage engine with compaction and crash recovery.", zh: "嵌入式 CRC32C 校验追加写键值存储引擎，支持压缩整理与崩溃恢复。", kw: "kv database storage embedded crc32c persist 键值 存储" },
    { id: "archive", cat: "cat.data", gate: "archive / compress-extra", en: "Path-safe ZIP/TAR/GZIP + zero-copy *Slice + Zstd 0.2.6 (9.38% ratio, 444 MiB/s dec), LZ4 0.1.5 (1,031 MiB/s), Brotli 0.1.5 (252 MiB/s), DecompressBounded.", zh: "路径安全 ZIP/TAR/GZIP 与零拷贝 *Slice + Zstd 0.2.6（9.38% 压缩率，444 MiB/s 解压）、LZ4 0.1.5（1,031 MiB/s）、Brotli 0.1.5（252 MiB/s）与 DecompressBounded。", kw: "archive zip tar gzip zstd brotli lz4 slice decompressbounded bomb compress extract 压缩 解压 归档" },
    { id: "config", cat: "cat.data", gate: "config", en: "Layered TOML, YAML, JSON, and .env configuration loader with dotted-path queries and env overrides.", zh: "TOML、YAML、JSON 与 .env 分层配置解析，支持点分路径强类型查询与环境变量覆盖。", kw: "config toml yaml json dotenv env 配置 环境变量" },
    { id: "schema", cat: "cat.data", gate: "schema", en: "Compiled JSON Schema Draft 2020-12 strict validator and RFC 6901 JSON Pointer resolver.", zh: "预编译 JSON Schema Draft 2020-12 严格校验器与 RFC 6901 JSON Pointer 解析。", kw: "schema json draft 2020-12 pointer validate 校验" },
    { id: "decimal", cat: "cat.data", gate: "decimal", en: "Financial arbitrary-precision Decimal/BigInt arithmetic, banker's rounding, and currency formatting.", zh: "金融级任意精度 Decimal/BigInt 运算、银行家舍入与货币格式化。", kw: "decimal bigint finance money rounding 金融 高精度" },
    { id: "datetime", cat: "cat.data", gate: "datetime", en: "RFC 3339 dates, durations, UTC offsets, and embedded IANA tzdb timezone & DST overlap resolution.", zh: "RFC 3339 日期解析、时差计算与内嵌 IANA tzdb 时区及夏令时重叠解析。", kw: "datetime date time tzdb iana timezone dst rfc3339 日期 时区" },
    { id: "csv", cat: "cat.data", gate: "core (0 deps)", en: "Strict RFC 4180 CSV/TSV streaming parser, header record mapping, and injection-safe encoder.", zh: "严格 RFC 4180 CSV/TSV 流式解析、表头映射与安全编码。", kw: "csv tsv rfc4180 parse encode 表格" },

    { id: "ops", cat: "cat.flow", gate: "ops", isNew: true, en: "Circuit breaker/retry, LRU/TinyLFU Cache & ShardedCache (6.67M ops/s, 6.81×), Prometheus metrics, OpenTelemetry tracing, and LIN_MEMLIMIT governance.", zh: "生产级熔断与重试、LRU/TinyLFU 与分片并发 ShardedCache（6.67M ops/s，6.81×）、Prometheus 指标、OpenTelemetry 追踪与 LIN_MEMLIMIT 治理。", kw: "ops resilience circuitbreaker retry cache shardedcache prometheus otel tracing observability memlimit memorylimit 可观测 监控 熔断 内存上限" },
    { id: "log", cat: "cat.core", gate: "core (0 deps)", en: "Zero-alloc disabled-level fast path structured logger for pretty terminal, strict NDJSON, and rotating files.", zh: "未启用级别零分配快路径的结构化日志，支持终端 Pretty、严格 NDJSON 与文件轮转。", kw: "log logger ndjson pretty rotate structured 日志" },
    { id: "cli", cat: "cat.flow", gate: "cli", en: "Flags, subcommands, interactive prompts, bordered panels, tables, and progress bars with NO_COLOR support.", zh: "命令行参数与子命令解析，支持边框面板、表格、进度条与 NO_COLOR 规范。", kw: "cli terminal args flags table progress prompt 命令行" },
    { id: "fs", cat: "cat.core", gate: "core (0 deps)", en: "Atomic rename writes, symlink-loop-safe WalkDir/CopyDir, linear DP GlobMatch, and scoped temp dirs.", zh: "原子重命名写入、防符号链接环遍历/拷贝、无 ReDoS Glob 匹配与临时目录。", kw: "fs file atomic walkdir copydir glob tempdir 文件" },
    { id: "task", cat: "cat.flow", gate: "core (0 deps)", en: "Bounded MapConcurrent pool, backoff retry, monotonic TTL/LRU cache, rate limiter, circuit breaker, and semaphore.", zh: "有界并发池、退避重试、单调时钟 TTL/LRU 缓存、令牌桶限流、熔断器与信号量。", kw: "task concurrent retry cache ratelimiter semaphore 并发 限流" },
    { id: "cron", cat: "cat.flow", gate: "cron", en: "Precompiled 5/6-field cron parser, next-run planner, and explicit-whitelist task scheduler.", zh: "预编译 5/6 段 Cron 解析、触发时间预测与显式白名单定时任务调度。", kw: "cron schedule timer job 定时 调度" },

    { id: "render", cat: "cat.gui", gate: "render", isNew: true, en: "Zero-CDN pure-Lin rendering suite: Markdown, syntax highlighting, SVG primitives, charts, and Loom UI components.", zh: "零 CDN 纯 Lin 渲染套件：Markdown、代码语法高亮、SVG 图形、数据图表与 Loom UI 组件。", kw: "render markdown highlight svg chart loom ui zero-cdn 渲染 图表" },
    { id: "html", cat: "cat.gui", gate: "core (0 deps)", en: "Fault-tolerant HTML5 tokenizer, arena DOM tree, CSS selector querying, and entity escaping.", zh: "容错 HTML5 词法与 Arena DOM 解析，支持 CSS 选择器查询与实体转义。", kw: "html dom css selector parse escape 网页 解析" },
    { id: "tmpl", cat: "cat.gui", gate: "core (0 deps)", en: "Compiled HTML templates with loops, conditionals, filters, and context-aware auto-escaping.", zh: "预编译 HTML 模板引擎，支持循环、条件、过滤器与自动转义。", kw: "tmpl template render escape filter 模板" },
    { id: "regex", cat: "cat.data", gate: "regex", en: "SIMD-accelerated linear-time Thompson NFA regex 0.1.6 (7,970 MiB/s, 1,853× speedup, 68× faster than Go regexp) with safety budgets.", zh: "SIMD 加速线性时间 Thompson NFA 正则 regex 0.1.6（7,970 MiB/s，提速 1,853×，超越 Go regexp 68×），内置安全预算。", kw: "regex regexp nfa simd pattern email url uuid 正则" },
    { id: "validate", cat: "cat.core", gate: "core (0 deps)", en: "Email/URL/IP validation, safe filename sanitization, naming-case conversion, and secret masking.", zh: "邮箱/URL/IP 校验、安全文件名清洗、命名风格转换与敏感字段脱敏。", kw: "validate email url ip sanitize slug mask 校验 脱敏" },

    { id: "err", cat: "cat.core", gate: "core (0 deps)", en: "Unified GroveError type with structured error kinds, operation context, and diagnostic formatting.", zh: "统一 GroveError 错误模型，携带结构化错误类型、操作上下文与诊断输出。", kw: "err error kind context wrap 错误" },
    { id: "limits", cat: "cat.core", gate: "core (0 deps)", en: "Centralized byte, header, nesting-depth, timeout, and redirect safety budgets for untrusted input.", zh: "针对外部不可信输入的字节、请求头、嵌套深度、超时与重定向安全预算上限。", kw: "limits safety budget cap bounded reader 安全 上限" },
    { id: "testing", cat: "cat.core", gate: "core (0 deps)", en: "Rich assertions, snapshot helpers, temp workspaces, and zero-config loopback mock HTTP server.", zh: "丰富断言、快照对比、临时工作区与零配置本机回环 HTTP 测试服务。", kw: "testing assert snapshot mock loopback fixture 测试" },

    { id: "gui", cat: "cat.gui", gate: "gui", isNew: true, en: "Pure-Lin GPUI/gui-kit desktop UI core, CanvasRgba, vector-gpu, font, BiDi text, image, IME, pinyin, i18n, input, and animation (12 optional deps).", zh: "纯 Lin GPUI/gui-kit 桌面核心、CanvasRgba、vector-gpu、字体、BiDi 排版、图像、IME、拼音、i18n、输入与动画（12 项可选依赖）。", kw: "gui gui-kit font text vector draw2d image ime pinyin i18n input anim desktop 桌面 字体 动画" },
    { id: "stdio", cat: "cat.flow", gate: "stdio", isNew: true, en: "Rust-like Format/FormatInto/Fmt/Fixed/Hex formatting and OOM-bounded ScanBoundedLines streaming terminal I/O.", zh: "Rust 风格 Format/FormatInto/Fmt/Fixed/Hex 格式化与防 OOM 的 ScanBoundedLines 流式终端 I/O。", kw: "stdio format fmt scan line terminal 终端 格式化" },
    { id: "codec", cat: "cat.data", gate: "codec", isNew: true, en: "Bounded pure-Lin json-tape (RFC 6902 patch), deterministic RFC 8949 CBOR, MessagePack, and Protobuf wire + .proto schema codecs.", zh: "带安全上限的纯 Lin json-tape（RFC 6902 补丁）、确定性 RFC 8949 CBOR、MessagePack 与 Protobuf 编解码。", kw: "codec json-tape cbor msgpack protobuf schema wire 编解码" },
    { id: "db", cat: "cat.data", gate: "db", isNew: true, en: "Injection-safe sql-builder, db MockDriver/savepoint helpers, and tenant-scoped ORM session primitives.", zh: "防注入 sql-builder、db MockDriver/保存点工具与多租户隔离 ORM 会话原语。", kw: "db sql sql-builder orm pool tx savepoint tenant 数据库" },
    { id: "security", cat: "cat.sec", gate: "security", isNew: true, en: "Internal X.509/SPIFFE PKI CA, RFC 9180 HPKE streaming envelopes, and FIPS 203/204 PQC (X25519MLKEM768 + ML-DSA-65).", zh: "内部 X.509/SPIFFE PKI CA、RFC 9180 HPKE 流式信封与 FIPS 203/204 抗量子 PQC（X25519MLKEM768 + ML-DSA-65）。", kw: "security pki spiffe x509 hpke pqc mlkem mldsa 抗量子 证书" },
    { id: "flow", cat: "cat.flow", gate: "flow", isNew: true, en: "Pure-Lin dag-flow workflows, rule-stream edge CEP, linear-space Myers diff, and AVL Piece-Tree text-rope.", zh: "纯 Lin dag-flow 工作流、rule-stream 边缘 CEP、线性空间 Myers diff 与 AVL Piece-Tree text-rope。", kw: "flow dag dag-flow cep rule-stream diff text-rope 工作流 差分" }
  ];

  const BENCH_ROWS = [
    { name: "BenchRotatingLogWrite", mod: "log", median: "601.6 ns", bytes: "32 B", allocs: "1", good: true, en: "104.6 MB/s (-99.7% vs 0.8.5 235.1 µs) — BufWriter 8 KiB + std.sync.RwLock (0 Channel[Bool](1))", zh: "104.6 MB/s（较 0.8.5 235.1 µs 降低 99.7%）—— 8 KiB BufWriter + std.sync.RwLock（0 伪锁）" },
    { name: "BenchGroveSmartHttpAdapterServeHttp", mod: "web", median: "871.1 ns", bytes: "326 B", allocs: "1", good: true, en: "Direct smart-http 0.2.4 adapter dispatch (-17.2% vs 0.8.5; zero-alloc ExecuteWebAppPipelineOnContext)", zh: "直连 smart-http 0.2.4 适配器分发（较 0.8.5 提速 17.2%，仅 1 次分配）" },
    { name: "BenchWsValidateUpgradeRequest", mod: "ws", median: "1.2 µs", bytes: "110 B", allocs: "2", good: true, en: "-71.4% vs 0.8.5 (4.2 µs, 19a) — single-pass zero-alloc ASCII-fold RFC 6455 guard", zh: "较 0.8.5（4.2 µs、19 次分配）提速 71.4% —— 单趟零分配 RFC 6455 升级头校验" },
    { name: "BenchHttpsKeepAliveReuseGet", mod: "http", median: "39.5 µs", bytes: "1.9 KB", allocs: "30", good: true, en: "-37.9% vs 0.8.5 (63.6 µs) — zero-alloc ParseChunkSizeSlice + WriteAllVectored", zh: "较 0.8.5（63.6 µs）提速 37.9% —— 零分配 chunked 解码 + WriteAllVectored" },
    { name: "BenchHttpKeepAliveReuseGet", mod: "http", median: "31.0 µs", bytes: "17.6 KB", allocs: "30", good: true, en: "-35.0% vs 0.8.5 (47.7 µs) — loopback Keep-Alive reuse with vectored writes", zh: "较 0.8.5（47.7 µs）提速 35.0% —— 回环 Keep-Alive 复用与向量化写" },
    { name: "BenchTaskTtlCacheHit", mod: "task", median: "132.6 ns", bytes: "0 B", allocs: "0", good: true, zero: true, en: "-31.3% vs 0.8.5 (193.0 ns) — boxed core.sync.SpinLock, zero allocations", zh: "较 0.8.5（193.0 ns）提速 31.3% —— boxed core.sync.SpinLock，零分配" },
    { name: "BenchLogJsonStructured", mod: "log", median: "1.3 µs", bytes: "259 B", allocs: "3", good: true, en: "-28.2% vs 0.8.5 (1.8 µs) — strict NDJSON with native cooperative Mutex (0 unsafe)", zh: "较 0.8.5（1.8 µs）提速 28.2% —— 严格单行 NDJSON，原生协作 Mutex（0 unsafe）" },
    { name: "BenchSchemaValidateJson", mod: "schema", median: "6.7 µs", bytes: "1.9 KB", allocs: "15", good: true, en: "20.6 MB/s (-21.7% vs 0.8.5 8.6 µs) — Draft 2020-12 on Lin 0.22.0 GA", zh: "20.6 MB/s（较 0.8.5 8.6 µs 提速 21.7%）—— Lin 0.22.0 GA JSON Schema 校验" },
    { name: "BenchSha256_64KiB", mod: "crypto", median: "18.4 µs", bytes: "0 B", allocs: "0", good: true, zero: true, en: "3.32 GB/s (-10.0% vs 0.8.5) — hardware-accelerated std.crypto SHA-256 (0 unsafe)", zh: "3.32 GB/s（较 0.8.5 提速 10.0%）—— 硬件加速 std.crypto SHA-256（0 unsafe）" },
    { name: "BenchCsvParseEach1kRows", mod: "csv", median: "124.7 µs", bytes: "0 B", allocs: "0", good: true, zero: true, en: "289.2 MB/s (-3.7% vs 0.8.5) — streaming RFC 4180 safe SIMD U8x16 (0 unsafe, 0 allocs)", zh: "289.2 MB/s（较 0.8.5 提速 3.7%）—— 安全 SIMD U8x16 流式 RFC 4180 解析（零分配）" },
    { name: "SmartHttp_C64_P16 (0.2.4)", mod: "web", median: "2.458M RPS", bytes: "6.0 MiB", allocs: "6.07× Go", good: true, en: "HTTP/1.1 pipelined server on Apple Silicon (--opt speed; Go net/http 404k RPS)", zh: "Apple Silicon 实测 HTTP/1.1 管线化服务（--opt speed；Go net/http 404k RPS）" },
    { name: "SmartSocket_Echo4B_C64_P16 (0.2.9)", mod: "net", median: "2.14M RPS", bytes: "0 B", allocs: "5.52× BT", good: true, zero: true, en: "4B binary echo reactor (3.11×) + frozen ByteTree 0 B alloc lookup (5.52×)", zh: "4B 二进制回显反应堆（3.11×）+ 冻结 ByteTree 零分配查表（5.52×）" },
    { name: "TlsAesGcmEncryptRecordInto (0.5.4)", mod: "tls", median: "4.0 GiB/s", bytes: "0 B", allocs: "8.6× dec", good: true, zero: true, en: "32 Gbps pure-Lin TLS 1.3 AES-GCM encrypt · 3.39 GiB/s DecryptRecordInto (8.6×)", zh: "32 Gbps 纯 Lin TLS 1.3 AES-GCM 加密 · DecryptRecordInto 3.39 GiB/s（8.6×）" },
    { name: "RegexFindAllVersion (0.1.8)", mod: "regex", median: "7,970 MiB/s", bytes: "0 B", allocs: "1,853×", good: true, zero: true, en: "[0-9]+\\.[0-9]+\\.[0-9]+ SIMD scan — 1,853× speedup, 68× faster than Go regexp", zh: "[0-9]+\\.[0-9]+\\.[0-9]+ SIMD 扫描提速 1,853×，超越 Go regexp 68×" },
    { name: "Blake3Neon4Way_U32x4 (0.1.8)", mod: "auth", median: "1,655 MiB/s", bytes: "0 B", allocs: "8.90×", good: true, zero: true, en: "4-way ARM64 NEON U32x4 BLAKE3 (8.90×) + cached Ed25519Signer (jwt 0.4.5)", zh: "ARM64 4 路 NEON U32x4 BLAKE3（8.90×）+ 缓存 Ed25519Signer（jwt 0.4.5）" },
    { name: "ZstdCompressAndDecode (0.2.9)", mod: "archive", median: "444 MiB/s", bytes: "9.38%", allocs: "10.17×", good: true, en: "9.38% ratio (beats C libzstd lvl=3 9.69%) · 444 MiB/s decode (10.17×); LZ4 1,031 MiB/s; Brotli 252 MiB/s", zh: "9.38% 压缩率超越 C libzstd lvl=3（9.69%）· 解压 444 MiB/s（10.17×）；LZ4 1,031 MiB/s；Brotli 252 MiB/s" },
    { name: "BenchSha256File1MB", mod: "crypto", median: "3.0 ms", bytes: "32.1 KB", allocs: "3", good: true, en: "335.9 MB/s streaming SHA-256 (hardware-accelerated std.crypto)", zh: "335.9 MB/s 流式 SHA-256（硬件加速 std.crypto）" },
    { name: "BenchXChaCha20EncryptDecrypt_4KiB", mod: "crypto", median: "118.0 µs", bytes: "12.3 KB", allocs: "8", good: true, en: "33.1 MB/s AEAD encrypt + decrypt round-trip", zh: "33.1 MB/s AEAD 加解密往返" },
    { name: "BenchZipUnpack", mod: "archive", median: "142.7 µs", bytes: "47.6 KB", allocs: "56", good: true, en: "109.5 MB/s pure-Lin ZIP extraction", zh: "109.5 MB/s 纯 Lin ZIP 解压" },
    { name: "BenchFsGlobMatch1k", mod: "fs", median: "273.7 µs", bytes: "0 B", allocs: "0", good: true, zero: true, en: "1,000 DP glob matches, zero allocations", zh: "1,000 次 DP Glob 匹配，零分配" },
    { name: "BenchHtmlParseDocument", mod: "html", median: "191.1 µs", bytes: "147.2 KB", allocs: "757", good: true, en: "20.9 MB/s arena HTML parser (0 unsafe, safe SIMD U8x16.LoadSlice)", zh: "20.9 MB/s Arena HTML 解析（0 unsafe，安全 SIMD U8x16.LoadSlice）" },
    { name: "BenchWsPreEncodeDecodeText1KiB", mod: "ws", median: "4.6 µs", bytes: "2.3 KB", allocs: "4", good: true, en: "211.0 MB/s WebSocket 1 KiB frame round-trip", zh: "211.0 MB/s WebSocket 1 KiB 帧编解码往返" },
    { name: "BenchTlsVerifyPeerPinning", mod: "tls", median: "2.6 µs", bytes: "96 B", allocs: "2", good: true, en: "101.5 MB/s SPKI SHA-256 peer pin verification", zh: "101.5 MB/s SPKI SHA-256 证书固定校验" },
    { name: "BenchKvPut256B", mod: "kv", median: "2.5 µs", bytes: "368 B", allocs: "2", good: true, en: "97.8 MB/s embedded KV 256 B write", zh: "97.8 MB/s 嵌入式 KV 256 B 写入" },
    { name: "BenchKvGet256B", mod: "kv", median: "2.8 µs", bytes: "304 B", allocs: "2", good: true, en: "88.4 MB/s embedded KV 256 B lookup", zh: "88.4 MB/s 嵌入式 KV 256 B 查询" },
    { name: "BenchWebViewInvokeDispatch", mod: "webview", median: "2.1 µs", bytes: "0 B", allocs: "0", good: true, zero: true, en: "Fail-closed IPC dispatch, zero allocations", zh: "默认 Fail-Closed IPC 调度，零分配" },
    { name: "BenchLogDisabledLevelFastPath", mod: "log", median: "22.4 ns", bytes: "0 B", allocs: "0", good: true, zero: true, en: "Disabled log level short-circuit (0 unsafe, 0 allocs)", zh: "未启用日志级别快路径短路（0 unsafe、零分配）" },
    { name: "BenchIdUuidV7Generate", mod: "id", median: "3.3 µs", bytes: "145 B", allocs: "4", good: true, en: "Monotonic CSPRNG UUIDv7 generation", zh: "单调 CSPRNG UUIDv7 生成" },
    { name: "BenchCronScheduleNextN", mod: "cron", median: "2.8 µs", bytes: "128 B", allocs: "2", good: true, en: "Precompiled 5-field cron NextN(10)", zh: "预编译 5 段 Cron 计算未来 10 次触发" },
    { name: "BenchDatetimeResolveLocalDst", mod: "datetime", median: "2.7 µs", bytes: "0 B", allocs: "0", good: true, zero: true, en: "Embedded IANA tzdb DST overlap resolution, zero allocs", zh: "内嵌 IANA tzdb 夏令时重叠解析，零分配" },
    { name: "BenchDecimalCalcAndFormat", mod: "decimal", median: "12.8 µs", bytes: "658 B", allocs: "22", good: false, en: "Parse, multiply, banker's round & money format", zh: "高精度解析、乘加、银行家舍入与货币格式化" },
    { name: "BenchWebDispatchJsonRoute", mod: "web", median: "2.4 µs", bytes: "1.2 KB", allocs: "11", good: true, en: "Zero-port App.Dispatch JSON route on Lin 0.22.0 GA", zh: "Lin 0.22.0 GA 零端口 App.Dispatch JSON 路由" },
    { name: "BenchStdioFormatAndScan", mod: "stdio", median: "5.8 µs", bytes: "5.1 KB", allocs: "37", good: true, en: "v0.10.0 · 5.1 MB/s Format + ScanBoundedLines", zh: "v0.10.0 · 5.1 MB/s Format + ScanBoundedLines" },
    { name: "BenchCodecJsonTapeValidate", mod: "codec", median: "546.2 ns", bytes: "0 B", allocs: "0", good: true, zero: true, en: "v0.10.0 · 115.2 MB/s zero-alloc json-tape validate", zh: "v0.10.0 · 115.2 MB/s 零分配 json-tape 校验" },
    { name: "BenchCodecCborAndMsgpackRoundTrip", mod: "codec", median: "4.9 µs", bytes: "1.3 KB", allocs: "24", good: true, en: "v0.10.0 · RFC 8949 CBOR + MessagePack round-trip", zh: "v0.10.0 · RFC 8949 CBOR + MessagePack 往返" },
    { name: "BenchCodecProtobufWireRoundTrip", mod: "codec", median: "817.3 ns", bytes: "145 B", allocs: "5", good: true, en: "v0.10.0 · Protobuf wire encode/decode", zh: "v0.10.0 · Protobuf 线协议编解码" },
    { name: "BenchDbSelectBuildParameterized", mod: "db", median: "2.6 µs", bytes: "1.0 KB", allocs: "11", good: true, en: "v0.10.0 · Parameterized SQL SELECT builder", zh: "v0.10.0 · 参数化 SQL SELECT 构建" },
    { name: "BenchDbQuoteIdentAndOrmCheck", mod: "db", median: "495.6 ns", bytes: "111 B", allocs: "3", good: true, en: "v0.10.0 · Safe QuoteIdent + tenant ORM check", zh: "v0.10.0 · 安全 QuoteIdent 与租户 ORM 校验" },
    { name: "BenchSecurityHpkeSealOpen", mod: "security", median: "976.6 µs", bytes: "0 B", allocs: "0", good: true, zero: true, en: "v0.10.0 · RFC 9180 HPKE Seal/Open (0 allocs)", zh: "v0.10.0 · RFC 9180 HPKE 加解密（零分配）" },
    { name: "BenchSecurityHybridKemEncapsDecaps", mod: "security", median: "1.0 ms", bytes: "16.5 KB", allocs: "43", good: true, en: "v0.10.0 · Hybrid PQC X25519MLKEM768 KEM", zh: "v0.10.0 · 混合抗量子 X25519MLKEM768 KEM" },
    { name: "BenchFlowDiffLines", mod: "flow", median: "5.0 µs", bytes: "2.9 KB", allocs: "22", good: true, en: "v0.10.0 · 18.1 MB/s linear-space Myers diff", zh: "v0.10.0 · 18.1 MB/s 线性空间 Myers diff" },
    { name: "BenchFlowTextRopeEditUndo", mod: "flow", median: "2.4 µs", bytes: "1.2 KB", allocs: "14", good: true, en: "v0.10.0 · AVL Piece-Tree text-rope edit & undo", zh: "v0.10.0 · AVL Piece-Tree 绳索编辑与撤销" },
    { name: "BenchGuiVectorFillTessellate", mod: "gui", median: "5.4 µs", bytes: "1.9 KB", allocs: "35", good: true, en: "v0.10.0 · Pure-Lin vector-gpu fill tessellation", zh: "v0.10.0 · 纯 Lin vector-gpu 路径三角化" },
    { name: "BenchGuiPinyinAndLocaleNegotiate", mod: "gui", median: "90.8 µs", bytes: "75.3 KB", allocs: "32", good: true, en: "v0.10.0 · Pinyin lookup + i18n locale negotiation", zh: "v0.10.0 · 拼音查询与 i18n 区域协商" }
  ];

  const LIN_KEYWORDS = new Set([
    "import", "as", "pub", "fun", "let", "var", "try", "match",
    "if", "else", "for", "in", "break", "continue", "return", "defer",
    "const", "def", "struct", "enum", "trait", "type", "unsafe", "box",
    "spawn", "true", "false"
  ]);

  // DOM refs
  const root = document.documentElement;
  const BASE = root.dataset.base || "./";
  const themeBtn = document.getElementById("themeBtn");
  const langBtn = document.getElementById("langBtn");
  const langLabel = document.getElementById("langLabel");
  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");
  const heroTabs = document.getElementById("heroTabs");
  const heroCode = document.getElementById("heroCode").querySelector("code");
  const heroCopyBtn = document.getElementById("heroCopyBtn");
  const heroFootTag = document.getElementById("heroFootTag");
  const heroFootLink = document.getElementById("heroFootLink");
  const heroFootHint = document.getElementById("heroFootHint");
  const presetButtons = document.getElementById("presetButtons");
  const featureChipGroups = document.getElementById("featureChipGroups");
  const selectFullBtn = document.getElementById("selectFullBtn");
  const resetBuilderBtn = document.getElementById("resetBuilderBtn");
  const tomlOutput = document.getElementById("tomlOutput").querySelector("code");
  const checkCmdOutput = document.getElementById("checkCmdOutput").querySelector("code");
  const starterOutput = document.getElementById("starterOutput").querySelector("code");
  const copyTomlBtn = document.getElementById("copyTomlBtn");
  const copyCmdBtn = document.getElementById("copyCmdBtn");
  const copyStarterBtn = document.getElementById("copyStarterBtn");
  const summaryCount = document.getElementById("summaryCount");
  const summaryPills = document.getElementById("summaryPills");
  const summaryNote = document.getElementById("summaryNote");
  const categorySelect = document.getElementById("categorySelect");
  const moduleFilters = document.getElementById("moduleFilters");
  const modulesGrid = document.getElementById("modulesGrid");
  const modulesEmpty = document.getElementById("modulesEmpty");
  const moduleSearch = document.getElementById("moduleSearch");
  const moduleCount = document.getElementById("moduleCount");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const benchBody = document.getElementById("benchBody");
  const toastEl = document.getElementById("toast");

  function detectDefaultLang() {
    if (typeof navigator !== "undefined") {
      const langs = [
        ...(Array.isArray(navigator.languages) ? navigator.languages : []),
        navigator.language
      ];
      if (langs.some(l => typeof l === "string" && /^zh\b|^zh[-_]/i.test(l))) {
        return "zh";
      }
    }
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (typeof tz === "string" && /^Asia\/(Shanghai|Chongqing|Harbin|Urumqi|Hong_Kong|Taipei|Macau)$/i.test(tz)) {
        return "zh";
      }
    } catch {}
    return "en";
  }

  // State
  const urlParams = new URLSearchParams(location.search);
  const qLang = urlParams.get("lang");
  const pageDefaultLang = root.dataset.defaultLang;
  let lang = (pageDefaultLang === "zh" || pageDefaultLang === "en") ? pageDefaultLang : detectDefaultLang();
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "zh" || saved === "en") {
      if (pageDefaultLang !== "zh") lang = saved;
    }
  } catch {}
  if (qLang === "zh" || qLang === "en") lang = qLang;

  let activeHeroTab = "quickstart";
  let selectedFeatures = new Set(WEB_BACKEND_FEATURES);
  let activeCategory = "cat.all";
  let toastTimer = null;
  let lastTomlRaw = "";
  let lastCmdRaw = "";
  let lastStarterRaw = "";
  const categories = ["cat.all", "cat.core", "cat.web", "cat.sec", "cat.data", "cat.gui", "cat.flow"];

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightLin(src) {
    const tokenRe = /(\/\/[^\n]*|@[A-Za-z_][A-Za-z0-9_:]*|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?(?:u8|u16|u32|u64|i8|i16|i32|i64|f32|f64)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(src)) !== null) {
      if (m.index > last) out += escapeHtml(src.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith("//")) {
        out += `<span class="tok-cm">${escapeHtml(tok)}</span>`;
      } else if (tok.startsWith("@")) {
        out += `<span class="tok-attr">${escapeHtml(tok)}</span>`;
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

  function highlightToml(src) {
    return src.split("\n").map(line => {
      if (line.trim().startsWith("#")) return `<span class="tok-cm">${escapeHtml(line)}</span>`;
      if (/^\s*\[[^\]]+\]\s*$/.test(line)) return `<span class="tok-sec">${escapeHtml(line)}</span>`;
      const eq = line.indexOf("=");
      if (eq > 0) {
        const key = line.slice(0, eq);
        const rest = line.slice(eq);
        const styledRest = escapeHtml(rest)
          .replace(/&quot;([^&]*)&quot;/g, '<span class="tok-str">&quot;$1&quot;</span>')
          .replace(/\b(true|false)\b/g, '<span class="tok-num">$1</span>');
        return `<span class="tok-key">${escapeHtml(key)}</span>${styledRest}`;
      }
      return escapeHtml(line);
    }).join("\n");
  }

  function highlightShell(src) {
    return src.split("\n").map(line => {
      if (line.trim().startsWith("#")) return `<span class="tok-cm">${escapeHtml(line)}</span>`;
      let html = escapeHtml(line);
      html = html.replace(/^\$\s/, '<span class="tok-prompt">$ </span>');
      html = html.replace(/\b(lin)\s+(check|test|add|fmt)\b/g, '<span class="tok-cmd">$1 $2</span>');
      html = html.replace(/(--[a-z-]+(?:\s+(?:&quot;[^&]*&quot;|full))?)/g, '<span class="tok-flag">$1</span>');
      html = html.replace(/\s\\$/, ' <span class="tok-cm">\\</span>');
      return html;
    }).join("\n");
  }

  function showToast(key) {
    toastEl.textContent = t(key);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  const copyTimers = new WeakMap();
  async function copyToClipboard(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      showToast("toast.copyFail");
      return;
    }
    showToast("toast.copied");
    if (btn) {
      clearTimeout(copyTimers.get(btn));
      btn.classList.add("copied");
      copyTimers.set(btn, setTimeout(() => btn.classList.remove("copied"), 1500));
    }
  }

  // Hero Tabs
  function renderHeroCode() {
    const item = HERO_SNIPPETS[activeHeroTab] || HERO_SNIPPETS.quickstart;
    heroCode.innerHTML = highlightLin(item.code);
    heroFootTag.textContent = lang === "zh" ? item.tagZh : item.tagEn;
    heroFootHint.textContent = lang === "zh" ? item.hintZh : item.hintEn;
    heroFootLink.href = BASE + item.href;
    heroTabs.querySelectorAll(".win-tab").forEach(btn => {
      const isAct = btn.dataset.heroTab === activeHeroTab;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
  }

  // Feature Builder Logic
  function resolveEffectiveFeatures(explicitSet) {
    const effective = new Set(explicitSet);
    const implied = new Set();
    let changed = true;
    while (changed) {
      changed = false;
      for (const id of [...effective]) {
        const meta = FEATURE_MAP[id];
        if (!meta) continue;
        for (const dep of meta.implies) {
          if (!effective.has(dep)) {
            effective.add(dep);
            implied.add(dep);
            changed = true;
          }
        }
      }
    }
    return { effective, implied };
  }

  function setsEqual(a, b) {
    if (a.size !== b.size) return false;
    for (const v of a) if (!b.has(v)) return false;
    return true;
  }

  function detectPreset(effective) {
    for (const [name, list] of Object.entries(PRESETS)) {
      const resolved = resolveEffectiveFeatures(new Set(list)).effective;
      if (setsEqual(effective, resolved)) return name;
    }
    return null;
  }

  function renderBuilder() {
    const { effective, implied } = resolveEffectiveFeatures(selectedFeatures);
    const activePreset = detectPreset(effective);

    // Update preset cards
    presetButtons.querySelectorAll(".preset-card").forEach(btn => {
      const isAct = btn.dataset.preset === activePreset;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-checked", String(isAct));
    });

    // Render feature chips by group
    featureChipGroups.innerHTML = FEATURE_GROUPS.map(group => {
      const activeInGroup = group.items.filter(it => effective.has(it.id)).length;
      const chips = group.items.map(it => {
        const isExplicit = selectedFeatures.has(it.id);
        const isImplied = !isExplicit && implied.has(it.id);
        const cls = isExplicit ? "feat-chip active" : isImplied ? "feat-chip implied" : "feat-chip";
        const sub = lang === "zh" ? it.subZh : it.subEn;
        const badge = it.isV010 ? '<span class="chip-new">0.10</span>' : it.isNew ? '<span class="chip-new">0.8</span>' : "";
        return `<button type="button" class="${cls}" data-feat="${it.id}" aria-pressed="${isExplicit || isImplied}">` +
          `<span>${it.id}</span><span class="chip-sub">${escapeHtml(sub)}</span>${badge}</button>`;
      }).join("");
      return `<div class="chip-group">` +
        `<div class="chip-group-head"><span class="chip-group-title">${escapeHtml(t(group.id))}</span>` +
        `<span class="chip-group-count">${activeInGroup}/${group.items.length}</span></div>` +
        `<div class="chip-row">${chips}</div></div>`;
    }).join("");

    // Generate 100% valid single-line Lin 0.22 lin.toml & clean CLI commands
    const sorted = ALL_FEATURES.map(f => f.id).filter(id => effective.has(id));
    const explicitSorted = ALL_FEATURES.map(f => f.id).filter(id => selectedFeatures.has(id));
    let toml = "";
    let cmd = "";

    if (activePreset === "minimal") {
      toml = `[dependencies]\ngrove = { pkg = "lin-community/grove", version = ">=__GROVE_VERSION__", features = [] }\n# 0 external dependencies · 12 pure-Lin core modules`;
      cmd = `$ lin check --deny-warnings --features ""\n$ lin test --no-cache --features ""`;
      lastStarterRaw = `import grove.log\nimport grove.fs\n\npub fun Main() -> I64 {\n\t_ = fs.WriteTextAtomic("ok.txt", "ready\\n")\n\t0\n}`;
    } else if (activePreset === "full") {
      toml = `[dependencies]\ngrove = { pkg = "lin-community/grove", version = ">=__GROVE_VERSION__", features = ["full"] }\n# All 38 pure-Lin modules · 65 optional direct deps · 0 FFI · 0 unsafe`;
      cmd = `$ lin check --deny-warnings --features full\n$ lin test --no-cache --features full`;
      lastStarterRaw = `import grove\nimport grove.web\n\npub fun Main() -> I64 {\n\tvar app = web.App.New()\n\t_ = app.ServeGraceful()\n\t0\n}`;
    } else {
      const featArr = explicitSorted.map(f => `"${f}"`).join(", ");
      const cliList = explicitSorted.join(",");
      toml = `[dependencies]\ngrove = { pkg = "lin-community/grove", version = ">=__GROVE_VERSION__", features = [${featArr}] }`;
      if (implied.size > 0) {
        const impliedList = ALL_FEATURES.map(f => f.id).filter(id => implied.has(id)).join(", ");
        toml += `\n# auto-enables transitive features: ${impliedList}`;
      }
      if (activePreset === "desktop-gui") {
        toml += `\n# L4 OS bridges (explicit, optional [ffi] in app binary):\n# window = { pkg = "lin-community/window", version = "0.1.8" }\n# wgpu = { pkg = "lin-community/wgpu", version = "0.2.6" }`;
        lastStarterRaw = `// Pure-Lin UI via Grove 0.10.0 gui (gui + gui-kit + font/text/vector/anim)\n// Headless CI test via Window.OpenMock(cfg)\nimport window\n\npub fun OpenHeadless() -> window.Window ! window.WindowError {\n\twindow.Window.OpenMock(window.WindowConfig{ title: "Grove"; width: 1280; height: 720 })\n}`;
      } else if (activePreset === "hybrid-webview") {
        lastStarterRaw = `import grove.webview\nimport grove.web\n\n// Fail-closed desktop WebView shell core (2.1 us IPC dispatch)\npub fun Main() -> I64 {\n\tvar app = web.App.New()\n\t_ = app.ServeGraceful()\n\t0\n}`;
      } else if (activePreset === "web-backend") {
        lastStarterRaw = `import grove.web\nimport grove.auth\n\n// Pair smart_http + tls-native + db + security (pki/hpke/pqc)\npub fun Main() -> I64 {\n\tvar app = web.App.New()\n\tapp.Get("/health", (ctx: ^web.Context) => { ctx.Text(200, "ok"); .Ok(.()) })\n\t_ = app.ServeGraceful()\n\t0\n}`;
      } else {
        lastStarterRaw = `import grove\n\npub fun Main() -> I64 {\n\tPrintln("grove " + grove.Version())\n\t0\n}`;
      }
      if (cliList.length <= 26) {
        cmd = `$ lin check --deny-warnings --features "${cliList}"\n$ lin test --no-cache --features "${cliList}"`;
      } else {
        cmd = `$ lin check --deny-warnings \\\n  --features "${cliList}"\n$ lin test --no-cache \\\n  --features "${cliList}"`;
      }
    }

    lastTomlRaw = toml;
    lastCmdRaw = cmd.replace(/^\$\s/gm, "");
    tomlOutput.innerHTML = highlightToml(toml);
    checkCmdOutput.innerHTML = highlightShell(cmd);
    starterOutput.innerHTML = highlightLin(lastStarterRaw);

    // Active capabilities summary
    const coreModules = 12;
    const extraModules = new Set();
    for (const f of sorted) {
      if (f === "smart_http") extraModules.add("web");
      else if (f === "tls-native") { /* enhances core tls */ }
      else if (f === "compress-extra") extraModules.add("archive");
      else extraModules.add(f);
    }
    const totalMods = coreModules + extraModules.size;
    summaryCount.textContent = t("summary.count")
      .replace("{m}", String(totalMods))
      .replace("{f}", String(sorted.length))
      .replace("{d}", String(sorted.length));

    const pills = [
      `<span class="cap-pill pure">100% [pure] · 0 FFI</span>`,
      `<span class="cap-pill">Core (12)</span>`
    ];
    if (sorted.includes("net")) pills.push(`<span class="cap-pill">smart-socket 2.14M</span>`);
    if (sorted.includes("smart_http")) pills.push(`<span class="cap-pill">smart-http 2.458M</span>`);
    if (sorted.includes("tls-native")) pills.push(`<span class="cap-pill">TLS 1.3 + PQC</span>`);
    if (sorted.includes("gm")) pills.push(`<span class="cap-pill">SM2/3/4 + TLCP</span>`);
    if (sorted.includes("quic")) pills.push(`<span class="cap-pill">QUIC / HTTP/3</span>`);
    if (sorted.includes("auth")) pills.push(`<span class="cap-pill">JWT + Argon2id + BLAKE3</span>`);
    if (sorted.includes("ops")) pills.push(`<span class="cap-pill">Prom + OTel + Cache</span>`);
    if (sorted.includes("compress-extra")) pills.push(`<span class="cap-pill">Zstd + Brotli + LZ4</span>`);
    if (sorted.includes("render")) pills.push(`<span class="cap-pill">MD + SVG + Chart + Loom</span>`);
    if (sorted.includes("gui")) pills.push(`<span class="cap-pill">gui + gui-kit (0.10)</span>`);
    if (sorted.includes("stdio")) pills.push(`<span class="cap-pill">stdio (0.10)</span>`);
    if (sorted.includes("codec")) pills.push(`<span class="cap-pill">codec (0.10)</span>`);
    if (sorted.includes("db")) pills.push(`<span class="cap-pill">db (0.10)</span>`);
    if (sorted.includes("security")) pills.push(`<span class="cap-pill">pki/hpke/pqc (0.10)</span>`);
    if (sorted.includes("flow")) pills.push(`<span class="cap-pill">dag/cep/diff/rope (0.10)</span>`);
    if (sorted.length === 0) pills.push(`<span class="cap-pill">0 External Deps</span>`);

    summaryPills.innerHTML = pills.join("");
    summaryNote.textContent = activePreset === "minimal"
      ? t("summary.note.minimal")
      : activePreset === "full"
        ? t("summary.note.full")
        : t("summary.note.normal");
  }

  // Module Catalog
  function renderFilters() {
    categorySelect.replaceChildren(...categories.map(cat =>
      new Option(t(cat === "cat.all" ? "cat.any" : cat), cat, false, cat === activeCategory)
    ));
    moduleFilters.innerHTML = categories.map(cat =>
      `<button type="button" data-cat="${cat}" aria-pressed="${cat === activeCategory}">${escapeHtml(t(cat))}</button>`
    ).join("");
  }

  moduleSearch.addEventListener("focus", () => {
    const script = document.createElement("script");
    script.src = BASE + "api/search-index.js";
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
      const text = [name, m.gate, m.en, m.zh, m.kw].join(" ").toLowerCase();
      const unmatched = terms.filter(q => !text.includes(q));
      const needles = unmatched.length ? unmatched : terms.filter(q => !name.includes(q));
      const hits = needles.length && m.symbols
        ? m.symbols.filter(s => needles.every(q => (s.n + " " + (s.d || "")).toLowerCase().includes(q))).slice(0, 3)
        : [];
      if (unmatched.length && !hits.length) continue;

      const gateClass = m.isNew ? "mod-gate new08" : "mod-gate";
      const gateText = m.isNew ? `v0.10 · ${m.gate}` : m.gate;
      const symHtml = hits.length
        ? `<div class="symbols">${hits.map(s =>
            `<a href="${BASE}api/${encodeURIComponent(m.id === s.m ? s.m : "grove." + m.id)}.html#${encodeURIComponent(s.id || s.n)}">${escapeHtml(s.n)}</a>`
          ).join("")}</div>`
        : "";

      cards.push(
        `<article class="mod-card" data-cat="${m.cat}">` +
          `<a class="mod-link" href="${BASE}api/grove.${m.id}.html">` +
            `<div class="mod-top">` +
              `<span class="mod-name"><span class="mod-dot" aria-hidden="true"></span><code>${name}</code></span>` +
              `<span class="mod-badges"><span class="${gateClass}">${escapeHtml(gateText)}</span></span>` +
            `</div>` +
            `<p>${escapeHtml(lang === "zh" ? m.zh : m.en)}</p>` +
          `</a>${symHtml}` +
        `</article>`
      );
    }
    modulesGrid.innerHTML = cards.join("");
    moduleCount.textContent = String(cards.length);
    modulesEmpty.hidden = cards.length > 0;
  }

  function renderBenchmarks() {
    benchBody.innerHTML = BENCH_ROWS.map(r =>
      `<tr>` +
        `<td><code>${escapeHtml(r.name)}</code></td>` +
        `<td><a class="mod-pill" href="${BASE}api/grove.${r.mod}.html">${r.mod}</a></td>` +
        `<td class="num${r.good ? " good" : ""}">${escapeHtml(r.median)}</td>` +
        `<td class="num${r.zero ? " good" : ""}">${escapeHtml(r.bytes)}</td>` +
        `<td class="num${r.zero ? " good" : ""}">${escapeHtml(r.allocs)}</td>` +
        `<td>${escapeHtml(lang === "zh" ? r.zh : r.en)}</td>` +
      `</tr>`
    ).join("");
  }

  function applyI18n() {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("meta.title");
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.content = t("meta.desc");
    langLabel.textContent = lang === "zh" ? "EN" : "中文";
    moduleSearch.placeholder = t("modules.searchPlaceholder");

    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });

    renderHeroCode();
    renderBuilder();
    renderFilters();
    renderModules();
    renderBenchmarks();
  }

  // Events
  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  });

  langBtn.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    applyI18n();
  });

  menuBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.addEventListener("click", e => {
    if (e.target.closest("a")) {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  heroTabs.addEventListener("click", e => {
    const btn = e.target.closest(".win-tab");
    if (!btn) return;
    activeHeroTab = btn.dataset.heroTab;
    renderHeroCode();
  });

  heroCopyBtn.addEventListener("click", () => {
    const item = HERO_SNIPPETS[activeHeroTab] || HERO_SNIPPETS.quickstart;
    copyToClipboard(item.code, heroCopyBtn);
  });

  presetButtons.addEventListener("click", e => {
    const btn = e.target.closest(".preset-card");
    if (!btn) return;
    const preset = PRESETS[btn.dataset.preset];
    if (!preset) return;
    selectedFeatures = new Set(preset);
    renderBuilder();
  });

  featureChipGroups.addEventListener("click", e => {
    const chip = e.target.closest(".feat-chip");
    if (!chip) return;
    const id = chip.dataset.feat;
    if (selectedFeatures.has(id)) {
      selectedFeatures.delete(id);
    } else {
      selectedFeatures.add(id);
    }
    renderBuilder();
  });

  selectFullBtn.addEventListener("click", () => {
    selectedFeatures = new Set(FULL_FEATURES);
    renderBuilder();
  });

  resetBuilderBtn.addEventListener("click", () => {
    selectedFeatures = new Set(WEB_BACKEND_FEATURES);
    renderBuilder();
  });

  copyTomlBtn.addEventListener("click", () => copyToClipboard(lastTomlRaw, copyTomlBtn));
  copyCmdBtn.addEventListener("click", () => copyToClipboard(lastCmdRaw, copyCmdBtn));
  copyStarterBtn.addEventListener("click", () => copyToClipboard(lastStarterRaw, copyStarterBtn));

  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", () => copyToClipboard(btn.dataset.copy, btn));
  });

  moduleFilters.addEventListener("click", e => {
    const btn = e.target.closest("button[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderFilters();
    renderModules();
  });

  categorySelect.addEventListener("change", () => {
    activeCategory = categorySelect.value;
    renderFilters();
    renderModules();
  });

  moduleSearch.addEventListener("input", renderModules);
  clearSearchBtn.addEventListener("click", () => {
    activeCategory = "cat.all";
    moduleSearch.value = "";
    renderFilters();
    renderModules();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        moduleSearch.focus();
      }
    }
  });

  applyI18n();
})();
