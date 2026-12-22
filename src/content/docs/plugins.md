---
title: 插件系统
description: .vsp 插件包、安装管理、权限配置、热重载与插件市场。
section: usage
order: 7
---

# 插件系统

ValleyRain 使用自有 `.vsp` 插件包与插件 API v6。

## 安装插件

- 把 `.vsp` 文件放入实例的 `instances/<id>/plugins/`；
- 或在 WebUI「插件」页的安装框填写本地路径 / http(s) 地址 / 仓库名字后安装，或上传安装；
- 也可以从[插件市场](https://valleyrain-server.github.io/ValleyRain-Plugin-Market/)浏览并安装。

## 管理与诊断

插件卡片提供：重载、禁用/启用、配置、权限、日志、详情、更新、删除。页面顶部有刷新、全部重载、检查更新，以及插件列表 / WebUI 面板 / 插件市场三个标签页。

## 开发能力

- 34 个服务端事件、优先级监听器与生命周期钩子
- 权限节点、依赖图、独立数据目录与本地化资源
- 配置表单（WebUI 自动渲染）
- 规则引擎 `rules/*.json`：条件 + 动作，无需编译扩展服务端行为
- 示例插件与完整 API 文档在仓库的 `docs/plugin-api.md`、`docs/plugin-capabilities.md`、`docs/plugin-development-guide.md`
