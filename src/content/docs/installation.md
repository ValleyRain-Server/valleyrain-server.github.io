---
title: 安装与运行
description: 系统要求、发行包内容、面板与实例的目录约定。
section: install
order: 3
---

# 安装与运行

## 系统要求

- **操作系统**：Windows Server Core 或普通 Windows（x64 / ARM64）
- **运行时**：发行包为自包含构建，解压即用，无需另装 .NET
- **游戏内容**：需要合法的《星露谷物语》游戏内容（发行包自带 `Content/`，也可通过配置指向自己的内容目录）
- **权限**：普通权限即可；面板默认仅监听本机回环地址

## 发行包内容

| 路径 | 说明 |
|---|---|
| `ValleyRain.exe` | 服务端本体，支持无头服务端、多实例面板与终端 TUI |
| `webui/` | 内置 WebUI 与多实例面板页面 |
| `Content/` | 游戏内容资源（无头世界加载所需） |
| `frp/` | 樱花 FRP 内网穿透客户端 |
| `lib/`、运行时依赖 | 自包含运行时与原生库 |
| `EULA.txt`、`LICENSE`、`NOTICE` | 使用协议、Apache-2.0 许可与版权说明 |

## 目录约定

```text
ValleyRain/
├── ValleyRain.exe
├── panel.json                 # 面板监听地址、端口与 Token
├── instances/
│   └── <id>/                  # 每个实例独立目录
│       ├── config.json        # 游戏端口、WebUI 端口与各项设置
│       ├── mods/              # SMAPI mod
│       ├── plugins/           # .vsp 插件
│       ├── saves/             # 存档
│       ├── logs/              # 按天落盘的日志
│       └── backups/           # 备份
├── webui/                     # 共用 WebUI 资源
├── Content/                   # 共用游戏内容
└── frp/                       # 共用 FRP 客户端
```

旧版根目录下的单实例数据会在首次启动时自动迁入 `instances/default/`。

## 启动参数

| 参数 | 作用 |
|---|---|
| `--panel` | 启动多实例面板（默认 `http://127.0.0.1:24640/`） |
| `--panel --tui` | 启动面板并在终端打开全屏主控 TUI |
| `--watchdog` | 直接启动默认实例（带守护与自动重启） |
| `--no-tui` | 不接管终端 TUI（由面板拉起的子进程自动附加） |

## 升级

下载新版发行包覆盖程序文件即可，`instances/` 下的实例数据、存档与配置不受影响。
