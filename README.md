# grove

Pure-Lin batteries-included high-level toolkit for Lin: HTTP/HTTPS client, unified configuration loading, CLI toolkit, and image processing.

面向 Lin 的纯 Lin 一站式高层开发套件：开箱即用的 HTTP/HTTPS 客户端、统一配置加载、CLI 工具箱与图像处理。

> Status: **G-0 skeleton** (`0.1.0` in development). Currently implemented modules: `grove.err`, `grove.limits`. Higher-level modules (`http`, `config`, `cli`, `img`) are planned and will live in their own `src/<module>/` directories.

## Installation

```toml
[dependencies]
"lin-community/grove" = ">=0.1.0"
```

Requires Lin `>=0.19.3`. Grove is a pure-Lin package: non-test source code contains no `std.ffi`, `@Extern`, or `@Link`, and all transitive dependencies are pure Lin.

## Modules

Import only the submodules you need (the root `grove` module is intentionally tiny and imports no submodules):

| Module | Status | Description |
| :--- | :--- | :--- |
| `grove` | Implemented | Package version metadata (`VERSION`, `Version()`) |
| `grove.err` | Implemented | Unified `GroveError` / `GroveErrorKind` error model |
| `grove.limits` | Implemented | Conservative safety limits, `Limits` validation, bounded file reader |
| `grove.http` | Planned | HTTP/1.1 + TLS 1.3 client |
| `grove.config` | Planned | Unified TOML/YAML/JSON/`.env` configuration loader |
| `grove.cli` | Planned | Declarative CLI arguments and terminal UI helpers |
| `grove.img` | Planned | Unified RGBA8 image processing |

## Usage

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

## Development Gates

```bash
lin fmt -w . && lin fmt --check
lin check --deny-warnings .
lin check --deny-warnings src/err
lin check --deny-warnings src/limits
lin test --no-cache src/err
lin test --no-cache src/limits
```

> Note: `lin test --no-cache .` does not recursively discover tests in submodule directories on Lin 0.19.3, so each `src/<module>` directory must be checked and tested explicitly.

## License

Apache-2.0
