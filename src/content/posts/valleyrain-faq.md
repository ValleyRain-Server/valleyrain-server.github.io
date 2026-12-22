---
title: ValleyRain 常见问题解答
published: 2026-07-30
updated: 2026-12-20
description: 整理 ValleyRain（谷雨端）使用中的常见问题与解决方案，涵盖安装与启动、无头运行、多实例与面板、WebUI、插件系统、SMAPI mod 与日志排查。
tags: [FAQ, 常见问题, 故障排除, 帮助]
category: 帮助文档
draft: false
---

# ValleyRain 常见问题解答

> [!NOTE]
> 本页对应**当前版本** `v0.9.13-alpha`。更多问答见文档的 [常见问题 FAQ](/docs/faq/)。

## 安装与启动

### 双击或运行 ValleyRain.exe 没有反应，或提示需要同意 EULA？

首次运行会要求阅读并同意发行包中的 `EULA.txt`。按提示把文件末尾的确认项全部改为 `true`（或按终端交互提示确认）后重新启动即可。

### 提示缺少游戏内容 / 找不到 Content？

无头服务端需要《星露谷物语》的内容资源（`Content` 文件夹）。请使用发行包内附带的 `Content/`，或在 `config.json` 的 `Paths.ContentPath` 指向合法的游戏内容目录；也可以设置环境变量 `VALLEY_CONTENT_PATH`。

### 支持哪些系统？

支持 Windows Server Core 与普通 Windows，提供 `win-x64` 与 `win-arm64` 两种自包含发行包。不支持 Linux / macOS。

### 启动后如何打开管理页面？

运行 `ValleyRain.exe --panel` 后打开 <http://127.0.0.1:24640/>；单实例模式可直接打开实例 WebUI 的对应地址（通过面板 `/i/<id>/` 或实例 RemoteApi 端口，默认 `24647`）。

## 无头运行

### 什么是「无头」？

无头（Headless）指不启动游戏窗口与图形渲染，直接加载游戏程序集、通过纯控制台方式运行服务端世界。服务端只在后台处理世界逻辑与网络同步，因此内存占用更低，也可以在无图形界面的 Windows Server Core 上运行。

### 房主下线后农场还会继续吗？

会。世界托管在无头服务端上，房主下线后作物生长、时间推进与玩家联机均由服务端处理，玩家随时可以重新连入。

### 无人在线时会空转吗？

无人在线时服务端会自动暂停游戏时间，减少不必要的世界推进与资源消耗。

### 为什么某些游戏内容（农业、NPC、节日等）不完整？

ValleyRain 目前是实验性项目，完整游戏逻辑仍在持续完善，且高度依赖游戏内部实现；游戏版本升级后可能需要适配。请关注 GitHub Release 更新。

## 多实例与面板

### 多个实例会互相影响吗？

不会。每个实例都在 `instances/<id>/` 下独立保存配置、mod、插件、存档与日志，并使用独立的游戏端口与 WebUI 端口。

### 旧版的根目录数据会丢吗？

首次启动时旧版根目录下的单实例数据会自动迁入 `instances/default/`，不会丢失。

### 实例停止时还能改配置、装插件吗？

可以。通过面板端口下的 `/i/<id>/` 打开实例 WebUI，即使实例未启动也能使用离线 API 管理配置、mod、插件、日志、存档、备份与访问控制。

### 如何在终端里管理所有实例？

运行 `ValleyRain.exe --panel --tui`，在终端全屏仪表盘中启停、重启、新建、复制实例与查看日志。

## 插件与 Mod

### 插件放在哪里？怎么安装？

把 `.vsp` 插件包放进实例的 `instances/<id>/plugins/`，或在 WebUI 的「插件」页点击上传安装 / 从插件市场安装。安装后可热重载或重启实例生效。

### 插件和 SMAPI mod 有什么区别？

`.vsp` 是 ValleyRain 自己的插件格式（插件 API v6），提供事件、命令、权限、配置表单与规则引擎等能力；SMAPI mod 是《星露谷物语》社区生态 mod，ValleyRain 在服务端进程内兼容加载它们。

### 安装 SMAPI mod 需要付费吗？

不需要。Forge / Nexus 市场目录免 Key 浏览；安装 Nexus mod 需要免费的 Nexus API Key（或使用 NXM / 签名直链安装），不需要 Premium。

### 插件或 mod 更新后需要重启吗？

插件支持热重载；SMAPI mod 的加载与更新需要重启实例后生效。被禁用或被替换的旧 mod 会进入回收站，可随时还原。

## 日志与排查

### 日志在哪里？

实例日志位于 `instances/<id>/logs/`，按天写入 `server-YYYYMMDD.log`；也可以在 WebUI 的「日志」页实时查看、筛选级别或下载日志。

### 服务端启动失败怎么排查？

先看「日志」页或 `logs/` 下最新日志中的错误行；常见原因是未同意 EULA、缺少 `Content`、端口被占用或配置 JSON 语法错误。详细步骤见文档的故障排查章节。

### 面板打不开或无法连接？

确认 `ValleyRain.exe --panel` 仍在运行、端口未被占用，并检查 `panel.json` 中的 `BindAddress`、`Port` 与 `Token` 设置；未设 Token 时面板只允许本机回环访问。

### 如何反馈问题？

在 [GitHub Issues](https://github.com/ValleyRain-Server/ValleyRain-Server-Core/issues) 提交问题（附版本号、Windows 版本、复现步骤与日志），或加入官方 QQ 群 `1137018602` 交流。
