---
title: 多实例与面板
description: 实例隔离、面板操作、统一 WebUI 入口与 TUI。
section: usage
order: 4
---

# 多实例与面板

## 面板能做什么

运行 `ValleyRain.exe --panel` 后，在面板里可以：

- 创建、复制、编辑、启动、停止、重启、删除实例
- 查看每个实例的运行状态、在线人数、运行时长与日志
- 通过 `/i/<id>/` 打开对应实例的完整 WebUI
- 在 `panel.json` 配置监听地址、端口与访问 Token

## 实例隔离

每个实例位于 `instances/<id>/`，拥有独立的：

- `config.json`（游戏端口默认 `24642/udp`，WebUI / RemoteApi 端口默认 `24647`）
- `mods/`、`plugins/`、`saves/`、`logs/`、`backups/`
- 访问控制、规则与插件数据

`Content/`、`webui/`、`frp/` 由所有实例共用。

## 离线管理

实例停止时，`/i/<id>/` 由面板直接提供离线 API：配置、mod、插件、日志、存档、备份、访问控制与存储清理仍可使用，并可在页面中直接启动实例。

## 终端主控 TUI

`ValleyRain.exe --panel --tui` 在终端以全屏仪表盘管理所有实例：启停、重启、新建、复制、删除与日志查看。面板拉起的实例子进程自动附带 `--no-tui`，不会抢占终端。
