/**
 * ValleyRain 发行与项目信息（单一出处）。
 *
 * 取值来源：
 * - 版本号 / 作者 / 仓库 / QQ 群：ValleyRain-Server-Core 仓库 README 与项目文档
 * - 发行包名：ValleyRain-win-x64.zip / ValleyRain-win-arm64.zip
 * - 许可：Apache License 2.0
 */
import {
	VALLEYRAIN,
	VALLEYRAIN_GITHUB_RELEASES,
} from "../constants/valleyrain";

export interface ValleyRainInfo {
	name: string;
	version: string;
	versionDisplay: string;
	author: string;
	license: string;
	githubUrl: string;
	githubIssuesUrl: string;
	githubReleasesUrl: string;
	qqGroup: string;
	qqGroupUrl: string;
	zipName: string;
	zipNameArm64: string;
	isLts: boolean;
	ltsSeries: string;
}

export const valleyrain: ValleyRainInfo = {
	name: "ValleyRain（谷雨端）",
	version: VALLEYRAIN.version,
	versionDisplay: VALLEYRAIN.versionDisplay,
	author: VALLEYRAIN.author,
	license: VALLEYRAIN.license,
	githubUrl: VALLEYRAIN.github,
	githubIssuesUrl: `${VALLEYRAIN.github}/issues`,
	githubReleasesUrl: VALLEYRAIN_GITHUB_RELEASES,
	qqGroup: VALLEYRAIN.qqGroup,
	qqGroupUrl: VALLEYRAIN.qqGroupUrl,
	zipName: "ValleyRain-win-x64.zip",
	zipNameArm64: "ValleyRain-win-arm64.zip",
	isLts: false,
	ltsSeries: "0.9",
};

export const releaseLinks = {
	githubReleases: valleyrain.githubReleasesUrl,
	githubLatest: `${valleyrain.githubReleasesUrl}/latest`,
	giteeReleases: valleyrain.githubReleasesUrl,
} as const;

/** 系统要求（README / docs/project-overview.md） */
export const systemRequirements = [
	{ label: "操作系统", value: "Windows Server Core 与普通 Windows（x64 / ARM64）" },
	{ label: "运行时", value: "发行包为自包含构建，解压即用，无需另装 .NET" },
	{ label: "游戏内容", value: "需要合法的《星露谷物语》游戏内容（发行包含 Content 或自行复制）" },
	{ label: "权限", value: "普通权限即可；面板默认仅监听本机 127.0.0.1" },
] as const;

/** 发行压缩包内容 */
export const packageContents = [
	{ name: "ValleyRain.exe", desc: "服务端本体，支持无头运行、多实例面板与 TUI" },
	{ name: "webui/", desc: "内置 WebUI 与面板页面资源" },
	{ name: "Content/", desc: "游戏内容资源（用于无头世界加载）" },
	{ name: "frp/", desc: "樱花 FRP 内网穿透客户端" },
	{ name: "lib/ 与运行时依赖", desc: "自包含运行时与原生库" },
	{ name: "LICENSE / NOTICE", desc: "Apache-2.0 许可与版权说明" },
] as const;
