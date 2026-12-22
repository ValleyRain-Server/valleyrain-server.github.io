---
title: ValleyRain 插件开发入门（.vsp / 插件 API v6）
published: 2026-12-14
updated: 2026-12-20
description: 谷雨端插件包 .vsp 的结构、生命周期、事件、命令、权限、配置表单、热重载与规则引擎概览。
tags: [插件, 开发, API]
category: 开发文档
draft: false
---

# ValleyRain 插件开发入门（.vsp / 插件 API v6）

ValleyRain 的插件系统围绕自有 `.vsp` 插件包构建：加载隔离、可热重载，并通过清单声明权限、依赖、配置与事件监听。

## 插件包结构

一个 `.vsp` 包通常包含：

- `plugin.json`：插件清单元数据（名称、版本、作者、入口程序集、权限、依赖、配置 schema、命令与标签等），字段定义见仓库 `docs/plugin.schema.json`。
- 插件程序集与资源文件。
- 可选的本地化资源、WebUI 面板与规则文件。

可以把 `.vsp` 直接放入实例的 `instances/<id>/plugins/`，或在 WebUI「插件」页上传安装。

## 生命周期与事件

插件加载后会经历发现、初始化、启用、禁用与卸载等生命周期阶段；插件 API v6 提供 34 个服务端事件，支持优先级监听器、取消与生命周期钩子，覆盖玩家加入/离开、聊天、昼夜变化、存档保存、服务器启动/停止等时机。

- 完整接口与示例见仓库文档：`docs/plugin-api.md`、`docs/plugin-capabilities.md`、`docs/plugin-development-guide.md`
- 插件回调、事件、命令与定时任务都在模拟线程执行，可直接读写游戏状态；网络下载交由 `plugins install/update` 处理。

## 命令、权限与配置

- **命令**：插件可注册自定义命令（如 `/bundle-greet`），可限定玩家、管理员或控制台使用。
- **权限**：插件在清单中声明所需权限节点，由服务端权限系统统一裁决；WebUI 可查看与调整。
- **配置表单**：插件可声明配置 schema，WebUI 的「配置」入口会自动生成表单并写回插件数据目录。
- **独立数据目录**：每个插件拥有自己的数据目录，用于保存配置与运行数据。

## 热重载与诊断

- 在 WebUI「插件」页可以对单个插件点击「重载」，或「全部重载」批量重载。
- 每个插件卡片提供配置、权限、日志、详情、更新与删除操作；加载失败会在「失败」计数与日志中给出原因。
- 仓库自带多个示例插件（`ExamplePlugin`、`BundleSample`、`ProtectionPlugin`、`ServiceProviderPlugin`、`WelcomePlugin` 等）可直接安装体验。

## 规则引擎

`rules/*.json` 支持「条件 + 动作」形式的声明式扩展，无需编译即可追加服务端行为调整，适合轻量定制。

## 插件市场

官方插件市场支持发现、筛选、安装插件与查看安装指引：

<https://valleyrain-server.github.io/ValleyRain-Plugin-Market/>

插件市场同样开源，欢迎通过投稿流程提交你的插件。
