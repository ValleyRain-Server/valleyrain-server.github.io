---
title: 快速开始
description: 下载、解压、启动面板并创建第一个实例的最短流程。
section: start
order: 2
---

# 快速开始

1. 从 [GitHub Releases](https://github.com/ValleyRain-Server/ValleyRain-Server-Core/releases) 下载 `ValleyRain-win-x64.zip`（或 `ValleyRain-win-arm64.zip`）。
2. 解压后运行 `ValleyRain.exe --panel` 启动多实例面板（默认 `http://127.0.0.1:24640/`），也可以加 `--tui` 进入终端主控界面。
3. 在面板中创建并启动实例；新实例位于 `instances/<id>/`，各自拥有独立的配置、mod、插件、存档、日志与端口。
4. 在浏览器打开实例 WebUI：`http://127.0.0.1:24640/i/<id>/`（实例未启动也能打开，离线管理配置、mod、插件、日志与备份）。
5. 把 `.vsp` 插件放入 `instances/<id>/plugins/`，SMAPI mod 放入 `instances/<id>/mods/`，或在 WebUI 中直接从市场安装。
6. 启动实例后，用《星露谷物语》多人联机连接服务端默认游戏端口 `24642/udp`。

> [!TIP]
> 首次启动需要同意发行包内 `EULA.txt` 的全部确认项。
