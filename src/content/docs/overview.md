---
title: 项目概览
description: ValleyRain（谷雨端）是什么、核心能力与当前定位。
section: start
order: 1
---

# 项目概览

ValleyRain（谷雨端）是把《星露谷物语》（Stardew Valley）改造成**原生无头服务端**的实验性项目：不启动游戏画面与渲染，直接加载游戏程序集，通过纯控制台方式运行多人世界，让农场在房主下线后继续在线、玩家随时连入。

## 核心能力

| 能力 | 说明 |
|---|---|
| 无头运行 | 剥离 GUI 与渲染，不启动游戏窗口；低内存占用，无人在线时自动暂停游戏时间 |
| 多人联机 | 基于 Lidgren.Network 的星露谷多人消息层：发现、连接审批、握手、传送、聊天与跨图同步 |
| 世界托管 | 权威世界构建、农舍与小屋、farmhand 槽位、昼夜切换与隔夜结算 |
| 存档管理 | 直接读写游戏标准 XML 存档到 `saves/`，支持世界选择、原子保存与 zip 备份回滚 |
| 多实例面板 | `instances/<id>/` 隔离配置、mod、插件、存档、日志与端口；`ValleyRain.exe --panel` 统一管理 |
| WebUI / TUI | 浏览器管理概览、控制台、日志、插件、mod 市场、服务器管理与设置；终端提供全屏主控 TUI |
| 插件系统 | `.vsp` 插件包、权限、依赖图、热重载、配置表单与规则引擎 |
| SMAPI mod | 服务端进程内加载 SMAPI mod，内置 Forge / Nexus 市场，免 Key 浏览 |
| 开源免费 | 以 Apache License 2.0 开源，永久免费 |

## 当前定位

- 当前版本 **v0.9.13-alpha** 属于早期开发版本，功能尚在完善，可能存在较多 Bug，敬请谅解与包涵；完整游戏逻辑（农业、季节推进、NPC、任务、节日等）仍在完善。
- 仅支持 Windows（Server Core 与普通 Windows），提供 x64 / ARM64 自包含发行包。
- 高度依赖游戏内部实现，游戏版本升级后可能失效，请关注 Release 与更新日志。

## 相关链接

- 主仓库：<https://github.com/ValleyRain-Server/ValleyRain-Server-Core>
- 插件市场：<https://valleyrain-server.github.io/ValleyRain-Plugin-Market/>
- Mod 市场：<https://github.com/ValleyRain-Server/ValleyRain-Mod-Market>
