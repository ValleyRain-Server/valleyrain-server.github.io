---
title: 多实例面板、WebUI 与 TUI 使用指南
published: 2026-12-17
updated: 2026-12-20
description: ValleyRain 的多实例隔离、独立面板、统一 WebUI 入口、离线管理与终端主控 TUI 的使用说明。
tags: [多实例, 面板, WebUI, TUI]
category: 使用文档
draft: false
---

# 多实例面板、WebUI 与 TUI 使用指南

ValleyRain 默认以**多实例**方式组织服务端：一个发行目录可以同时运行多个彼此隔离的实例，适合不同存档、不同 mod 组合或不同端口规划。

## 多实例隔离

每个实例位于 `instances/<id>/`，独立拥有：

- `config.json`：游戏端口、WebUI/RemoteApi 端口、访问控制与各项设置
- `mods/`、`plugins/`：SMAPI mod 与谷雨端 `.vsp` 插件
- `saves/`、`backups/`：世界存档与备份
- `logs/`：按天落盘的服务端日志

`Content/`、`webui/`、`frp/` 由所有实例共用。旧版根目录下的单实例数据会在首次启动时自动迁入 `instances/default/`。

## 多实例面板

```shellsession
ValleyRain.exe --panel
```

- 默认监听 `http://127.0.0.1:24640/`，可在 `panel.json` 修改端口与 Token。
- 支持创建、复制、启动、停止、重启、删除实例，并实时查看运行状态、在线人数、运行时长与日志。
- 面板默认仅允许本机访问；未设置 Token 时只接受回环地址访问。

## 统一实例 WebUI

面板端口下的 `/i/<id>/` 托管每个实例的完整 WebUI：

- **实例运行时**：反向代理到实例自己的 RemoteApi。
- **实例停止时**：由面板直接提供离线 API，仍可使用配置、mod、插件、日志、存档、备份、访问控制与存储清理，并可在页面内直接启动实例。

WebUI 主要页面：概览、控制台、日志、插件、SMAPI mod、文本编辑器、Wiki、服务器管理、设置、关于。

## 终端主控 TUI

```shellsession
ValleyRain.exe --panel --tui
```

在终端里以全屏仪表盘管理所有实例：启停、重启、删除、新建、复制与日志查看。面板拉起的实例子进程会自动带上 `--no-tui`，不会抢占当前终端。

## 离线管理示例

实例未启动时打开 `/i/<id>/`：

1. 在「设置」页调整配置并保存。
2. 在「插件」页上传或启用/禁用 `.vsp` 插件。
3. 在「SMAPI mod」页查看已安装 mod、禁用进入回收站。
4. 在「服务器管理」页查看世界配置与备份。
5. 点击「启动服务端」，页面随后切回在线实时状态。
