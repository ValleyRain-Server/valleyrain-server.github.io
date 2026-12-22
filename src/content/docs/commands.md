---
title: 命令与权限
description: 内置命令分类与三层权限模型。
section: usage
order: 6
---

# 命令与权限

## 权限层级

- **Player**：普通玩家可执行的命令
- **Operator**：管理员可执行的管理命令
- **Console**：本机控制台 / 面板命令

管理员通过 `ops.json` 持久化；WebUI 控制台默认以控制台权限执行，并按令牌保护访问。

## 常用命令

| 命令 | 说明 |
|---|---|
| `status` | 查看服务端运行状态 |
| `list` | 列出在线玩家 |
| `time` | 查看/设置游戏时间 |
| `version` | 查看服务端版本 |
| `save` | 立即保存世界 |
| `resync` | 重新同步世界状态 |
| `say <消息>` | 发送全服聊天 |
| `mods ...` | 管理 SMAPI mod（search / install / update / remove / market） |
| `plugins ...` | 管理插件（install / update / repo 等） |

完整命令表与各命令参数见仓库 Wiki：`docs/wiki/commands.html`。
