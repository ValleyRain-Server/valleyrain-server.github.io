---
title: ValleyRain 版本说明（v0.9.13-alpha）
published: 2026-12-15
updated: 2026-12-20
description: ValleyRain（谷雨端）当前版本 v0.9.13-alpha 的能力说明：原生无头运行、多实例面板与独立 WebUI / TUI、插件系统（.vsp / API v6）、SMAPI mod 兼容与 Forge / Nexus 市场、Apache-2.0 开源免费。
tags: [更新日志, 版本说明]
category: 更新日志
draft: false
---

# ValleyRain 版本说明（v0.9.13-alpha）

ValleyRain（谷雨端）是把《星露谷物语》（Stardew Valley）搬到服务器上的**原生无头多人服务端**：不启动游戏画面与渲染，直接加载游戏程序集，让农场在房主下线后继续在线、玩家随时连入。

> [!NOTE]
> 当前为**早期开发版本**，功能尚在完善，可能存在较多 Bug，敬请谅解与包涵。完整游戏逻辑（农业、季节推进、NPC、任务、节日等）尚未完全实现，且依赖游戏内部实现，游戏版本升级后容易失效。

### 版本信息

| 项 | 值 |
|---|---|
| 名称 | ValleyRain（谷雨端） |
| 版本 | v0.9.13-alpha |
| 作者 | mmm |
| 许可 | Apache License 2.0（游戏程序集不在授权范围） |
| 平台 | Windows Server Core 与普通 Windows（x64 / ARM64） |
| 运行时 | 自包含构建，解压即用 |

### 无头运行

- **不跑画面**：不启动游戏窗口与渲染，纯控制台服务端常驻后台；仅支持 Windows。
- **低占用**：不加载图形渲染，内存占用更低；无人在线时自动暂停游戏时间。
- **世界托管**：权威世界构建、农舍与小屋、farmhand 槽位、昼夜切换与隔夜结算。
- **存档管理**：直接读写游戏标准 XML 存档到 `saves/`，支持世界选择、原子保存、zip 备份与回滚。

### 多实例面板与 WebUI

- `ValleyRain.exe --panel` 启动多实例面板（默认 `http://127.0.0.1:24640/`），可创建、复制、启动、停止、重启、删除实例并查看日志。
- 每个实例隔离在 `instances/<id>/`，拥有独立的游戏端口（默认 `24642/udp`）、WebUI 端口、mod、插件、存档与日志。
- 面板端口下的 `/i/<id>/` 统一托管实例完整 WebUI：运行时反向代理到实例 RemoteApi，停止时由面板离线 API 直接读写配置、mod、插件、日志、存档、备份与访问控制。
- `ValleyRain.exe --panel --tui` 提供终端全屏主控 TUI；`--watchdog` 直接启动默认实例。

### 插件系统

- 自有 `.vsp` 插件包、隔离加载、热重载、依赖图与权限节点。
- 插件 API v6：34 个事件、优先级监听器、生命周期钩子、配置表单、资源与本地化、异步调度、圈地与锁箱。
- 规则引擎 `rules/*.json`：条件 + 动作，无需编译即可扩展服务端行为。
- 官方维护插件市场：支持投稿、评论、下载校验与自动审核。

### SMAPI mod 与 Mod 市场

- 在服务端进程内加载 SMAPI mod，兼容现有 mod 生态；原版客户端可直接加入。
- 内置 Forge / Nexus 双目录市场：免 Key 浏览、搜索与分页；支持 NXM 链接、Nexus 尾号（如 `19508`）与签名直链安装。
- 禁用或更新替换的旧 mod 会进入回收站，可还原或一键清空。

### 开源与社区

- 以 Apache License 2.0 永久开源免费；喜欢游戏请支持正版。
- 官方 QQ 群：`1137018602`。
- 插件市场：<https://valleyrain-server.github.io/ValleyRain-Plugin-Market/>

### 本次修订（v0.9.13-alpha）

- 完善多实例面板与实例 WebUI 统一入口，实例未启动也可离线管理配置、mod、插件、日志、存档与备份。
- SMAPI mod 市场新增 Nexus 尾号 / 页面链接链接安装；Nexus 免费账号安装流程更顺畅。
- 插件列表支持 WebUI 面板、权限、配置、日志与更新等操作。
- 补齐内置 Wiki、樱花 FRP 内网穿透与细粒度的 WebUI 设置项。
