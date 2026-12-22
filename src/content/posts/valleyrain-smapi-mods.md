---
title: SMAPI mod 支持与 Mod 市场说明
published: 2026-12-16
updated: 2026-12-20
description: ValleyRain 在服务端进程内加载 SMAPI mod 的方式，以及内置 Forge / Nexus 市场、免 Key 浏览、NXM / 尾号 / 签名直链安装流程。
tags: [SMAPI, Mod, 市场]
category: 使用文档
draft: false
---

# SMAPI mod 支持与 Mod 市场说明

ValleyRain 兼容《星露谷物语》社区的 **SMAPI mod**：在无头服务端进程内加载 SMAPI 兼容层，让现有 mod 与服务端世界一起运行，原版客户端可以直接加入。

## 安装与加载

- 把 SMAPI mod 文件夹放到实例的 `instances/<id>/mods/`（需包含 `manifest.json`），或在 WebUI 的「SMAPI mod」页通过市场安装。
- 加载与更新在实例启动时生效；安装、更新、禁用或删除后页面会提示「立即重启」。
- 禁用会把 mod 目录移入 `mods/.trash`（附标记，可还原）；删除为永久删除（有二次确认）。

## 内置 Mod 市场

WebUI 的「SMAPI mod → mod 市场」内置 Forge 与 Nexus 两个目录：

- **免 Key 浏览**：Forge 与 Nexus 目录由组织仓库 `ValleyRain-Mod-Market` 的 Actions 每 6 小时自动同步，搜索、筛选、排序与分页都不需要 API Key。
- **链接安装**：直接输入 Nexus 尾号（如 `19508`，对应 `nexusmods.com/stardewvalley/mods/19508`）或 Nexus 页面链接即可安装；也支持 `Nexus:12345`、`CurseForge:123`、`NXM` 链接与签名直链。
- **Nexus 免费账号**：安装 Nexus mod 需要免费的 Nexus API Key 读取文件列表，实际下载由内置浏览器模拟点击 Manual / Slow download，无需 Premium。
- **目录线路**：支持 GitHub / Gitee / 官方 API 线路切换；同步失败时自动回退镜像线路。

## 安装流程

1. 解析元数据 → 2. 取最新文件 → 3. 解析下载地址（直链受限时回退内置 WebView2 浏览器模拟点击）→ 4. 并行分块下载 zip → 5. 安全解压（拒绝 `..` 越界）→ 6. 读取 `manifest.json` 并补装常见依赖 → 7. 旧版本移入 `mods/.trash` → 8. 写入 `.market.json` 记录来源与版本。

> [!TIP]
> SMAPI 兼容层对应 SMAPI 4.5.2 与《星露谷物语》1.6.15；完整兼容说明见仓库 `docs/smapi-mod-support.md`。
