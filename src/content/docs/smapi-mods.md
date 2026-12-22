---
title: SMAPI mod 与市场
description: 加载 SMAPI mod、Forge / Nexus 市场与安装方式。
section: usage
order: 8
---

# SMAPI mod 与市场

## 加载 SMAPI mod

把包含 `manifest.json` 的 SMAPI mod 文件夹放入 `instances/<id>/mods/`，或通过 WebUI「SMAPI mod → mod 市场」安装。安装、更新、禁用或删除后需要重启实例生效。

禁用会把 mod 目录移入 `mods/.trash`（带标记，可还原）；删除为永久删除。

## 市场功能

- **Forge / Nexus 双目录**：由 `ValleyRain-Mod-Market` 仓库 Actions 每 6 小时同步，浏览、搜索、筛选与分页免 Key。
- **链接安装**：支持 Nexus 尾号（如 `19508`）、Nexus 页面链接、`Nexus:12345`、`CurseForge:123`、NXM 链接与签名直链。
- **Nexus 安装**：需要免费的 Nexus API Key 读取文件列表；实际下载由内置 WebView2 浏览器模拟点击 Manual / Slow download，无需 Premium。
- **目录线路**：GitHub / Gitee / 官方 API 可切换，失败自动回退镜像线路。

> [!NOTE]
> 兼容层对应 SMAPI 4.5.2 与《星露谷物语》1.6.15，完整兼容范围见仓库 `docs/smapi-mod-support.md`。
