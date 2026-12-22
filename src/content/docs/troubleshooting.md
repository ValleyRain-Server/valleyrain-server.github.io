---
title: 故障排查
description: 启动失败、端口冲突、日志查看与常见故障处理顺序。
section: troubleshoot
order: 9
---

# 故障排查

## 先看日志

日志位于 `instances/<id>/logs/server-YYYYMMDD.log`，也可以直接在 WebUI「日志」页查看实时日志与筛选级别。启动失败时优先找日志里的错误行。

## 常见问题

### 启动时提示需要同意 EULA

按终端提示或打开发行目录中的 `EULA.txt`，把末尾所有确认项改为 `true` 后重新启动。

### 找不到 Content / 游戏内容缺失

确认发行目录存在 `Content/`；或在 `config.json` 的 `Paths.ContentPath` 指定内容目录，或设置环境变量 `VALLEY_CONTENT_PATH`。

### 端口被占用

- 面板端口默认 `24640`（`panel.json`）
- 实例游戏端口默认 `24642/udp`，WebUI / RemoteApi 端口默认 `24647`（实例 `config.json`）

修改对应配置后重启服务端或实例。

### 面板打不开 / 未授权

确认 `ValleyRain.exe --panel` 在运行；未设置 Token 时面板仅接受本机回环地址访问；设置了 Token 时需在面板页面输入令牌。

### 插件加载失败

在「插件」页查看失败数量与对应插件的「日志」，常见原因是权限未满足、依赖缺失或插件与当前 API 版本不兼容。

### 实例无法连接

确认实例处于运行中、游戏端口未被防火墙拦截，并确认客户端使用正确的端口与地址。
