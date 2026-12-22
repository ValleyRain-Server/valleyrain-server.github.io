---
title: ValleyRain 安装与快速开始
published: 2026-12-18
updated: 2026-12-20
description: 从下载发行包、解压、启动多实例面板到创建实例、安装插件与 SMAPI mod 的完整上手步骤。
tags: [安装, 快速开始, 教程]
category: 使用文档
draft: false
---

# ValleyRain 安装与快速开始

> [!TIP]
> 发行包是自包含压缩包，解压即用，不需要另装 .NET；需要合法的《星露谷物语》游戏内容。

## 第一步：下载发行包

从 [GitHub Releases](https://github.com/ValleyRain-Server/ValleyRain-Server-Core/releases) 下载与系统架构对应的压缩包：

- `ValleyRain-win-x64.zip` —— 64 位 Windows（普通 Windows 与 Windows Server Core 均可）
- `ValleyRain-win-arm64.zip` —— ARM64 Windows

## 第二步：解压

把压缩包**整体解压**到一个可写目录，例如 `D:\ValleyRain\`。目录内会包含：

- `ValleyRain.exe` —— 服务端本体（无头服务端 / 多实例面板 / TUI）
- `webui/` —— 内置 WebUI 与面板页面
- `Content/` —— 游戏内容资源
- `frp/` —— 樱花 FRP 内网穿透客户端
- `lib/` 与运行时依赖、许可文件

## 第三步：启动多实例面板

打开终端，在解压目录运行：

```shellsession
ValleyRain.exe --panel
```

默认面板地址为 `http://127.0.0.1:24640/`，端口与 Token 可在 `panel.json` 修改。
也可以加 `--tui` 在终端里使用全屏主控界面，或运行 `ValleyRain.exe --watchdog` 直接启动默认实例。

## 第四步：创建并启动实例

在面板中点击「新建实例」，填写名称并确认。每个实例都会创建在 `instances/<id>/` 下，拥有独立的：

- `config.json`（游戏端口、WebUI 端口、设置等）
- `mods/`（SMAPI mod）、`plugins/`（`.vsp` 插件）
- `saves/`（存档）、`logs/`（日志）、`backups/`（备份）

点击「启动」后，无头服务端开始加载世界。在浏览器打开实例 WebUI：`http://127.0.0.1:24640/i/<id>/`（实例未启动时也能打开，离线管理配置、mod、插件、日志与备份）。

## 第五步：安装插件与 Mod

- 把谷雨端插件（`.vsp`）放进 `instances/<id>/plugins/`，或在实例 WebUI 的「插件」页上传安装、从插件市场安装。
- 把 SMAPI mod 文件夹放进 `instances/<id>/mods/`，或在「SMAPI mod」页的 mod 市场搜索安装。
- 安装或更新后需要重启实例生效。

## 第六步：进入世界

启动实例后，用《星露谷物语》多人联机连接服务端默认端口 `24642/udp`（或实例的实际游戏端口）。房主下线后，农场由无头服务端继续运转，玩家随时可以连入。

## 常用入口

| 入口 | 地址 |
|---|---|
| 多实例面板 | `http://127.0.0.1:24640/` |
| 实例 WebUI | `http://127.0.0.1:24640/i/<id>/` |
| 插件市场 | <https://valleyrain-server.github.io/ValleyRain-Plugin-Market/> |
| 官方文档 | `/docs/` |
