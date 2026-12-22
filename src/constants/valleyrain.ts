/**
 * ValleyRain 官网的站点级真实信息（单一出处）。
 *
 * 取值来源（不要臆造，改动前请同步核对）：
 * - 版本号 / 作者 / 仓库 / QQ 群：ValleyRain-Server-Core 仓库 README 与 AppInfo
 * - 许可口径：仓库根 LICENSE（Apache License 2.0）
 */
export const VALLEYRAIN = {
	/** 项目全名 */
	name: "ValleyRain 谷雨端",
	/** 简称，用于导航标题 */
	shortName: "ValleyRain",
	/** 英文名 */
	englishName: "ValleyRain",
	/** 当前版本号 */
	version: "0.9.13-alpha",
	versionDisplay: "v0.9.13-alpha",
	/** 作者 */
	author: "mmm",
	/** 许可摘要 */
	license: "Apache-2.0",
	/** 一句话简介（官网首页与页脚共用） */
	tagline: "把星露谷搬到服务器上",
	/** 站点描述，用于 meta description */
	description:
		"ValleyRain（谷雨端）是原生无头的《星露谷物语》多人服务端：不跑游戏画面，房主下线农场照常运转；支持多实例面板、WebUI / TUI、插件系统与 SMAPI mod 市场，永久开源免费。",
	/** 展示用主仓库地址（不带结尾 .git） */
	github: "https://github.com/ValleyRain-Server/ValleyRain-Server-Core",
	/** GitHub 组织主页 */
	org: "https://github.com/ValleyRain-Server",
	/** 插件市场 */
	pluginMarket: "https://valleyrain-server.github.io/ValleyRain-Plugin-Market/",
	/** 插件市场仓库 */
	pluginMarketRepo:
		"https://github.com/ValleyRain-Server/ValleyRain-Plugin-Market",
	/** Mod 市场仓库 */
	modMarket: "https://github.com/ValleyRain-Server/ValleyRain-Mod-Market",
	/** 共享资源仓库 */
	resources: "https://github.com/ValleyRain-Server/ValleyRain-Resources",
	/** 官方 QQ 群号 */
	qqGroup: "1137018602",
	/** 加群链接 */
	qqGroupUrl: "https://qm.qq.com/cgi-bin/qm/qr?group_code=1137018602",
} as const;

/** GitHub Releases */
export const VALLEYRAIN_GITHUB_RELEASES = `${VALLEYRAIN.github}/releases`;

/** 仓库内许可正文 */
export const VALLEYRAIN_LICENSE_URL = `${VALLEYRAIN.github}/blob/main/LICENSE`;

/** 仓库内版权说明 */
export const VALLEYRAIN_NOTICE_URL = `${VALLEYRAIN.github}/blob/main/NOTICE`;
