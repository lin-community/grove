# grove

面向 Lin 的纯 Lin 一站式高层开发套件：开箱即用的 HTTP/HTTPS 客户端、统一配置加载、CLI 工具箱与图像处理。

> 状态：**G-0 骨架**（`0.1.0` 开发中）。当前已实现模块：`grove.err`、`grove.limits`。高层模块（`http`、`config`、`cli`、`img`）已规划，将各自位于独立的 `src/<module>/` 目录。

## 安装

```toml
[dependencies]
"lin-community/grove" = ">=0.1.0"
```

需要 Lin `>=0.19.2`。Grove 为纯 Lin 包：非测试源码不含 `std.ffi`、`@Extern` 或 `@Link`，且所有传递依赖均为纯 Lin。

## 模块

按需导入子模块即可（根模块 `grove` 保持极轻，不导入任何子模块）：

| 模块 | 状态 | 说明 |
| :--- | :--- | :--- |
| `grove` | 已实现 | 包版本元信息（`VERSION`、`Version()`） |
| `grove.err` | 已实现 | 统一 `GroveError` / `GroveErrorKind` 错误模型 |
| `grove.limits` | 已实现 | 保守安全上限、`Limits` 校验与有界文件读取 |
| `grove.http` | 规划中 | HTTP/1.1 + TLS 1.3 客户端 |
| `grove.config` | 规划中 | 统一 TOML/YAML/JSON/`.env` 配置加载 |
| `grove.cli` | 规划中 | 声明式 CLI 参数解析与终端 UI 辅助 |
| `grove.img` | 规划中 | 统一 RGBA8 图像处理 |

## 用法

```lin
import grove.err
import grove.limits

pub fun Main() -> I64 {
	let lim = limits.Limits.Default()
	match lim.Validate() {
		.Ok(_) => Println("limits ok, maxBytes=" + lim.maxBytes.ToString())
		.Err(e) => Println(e.ToString())
	}
	let err = err.GroveError.New(.NotFound, "config.load", "missing file")
	Println(err.ToString())
	0
}
```

## 开发门禁

```bash
lin fmt -w . && lin fmt --check
lin check --deny-warnings .
lin check --deny-warnings src/err
lin check --deny-warnings src/limits
lin test --no-cache src/err
lin test --no-cache src/limits
```

> 注意：Lin 0.19.2 的 `lin test --no-cache .` 不会递归发现子目录测试，因此每个 `src/<module>` 目录都必须显式执行 check 与 test。

## 许可证

Apache-2.0
