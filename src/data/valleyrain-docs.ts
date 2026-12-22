/**
 * 文档区（`src/content/docs/` 内容集合）在官网里的共用定义与工具。
 *
 * 事实来源：
 * - 文档正文 = `src/content/docs/**`（Astro 内容集合 `docs`）
 * - 页面路由 = `/docs/<slug>/`
 * - 章节划分与顺序 = 下面的 `DOC_SECTIONS`
 */
import { marked } from "marked";
import { url } from "../utils/url-utils";

export interface DocSection {
	id: string;
	title: string;
	desc: string;
}

export const DOC_SECTIONS: DocSection[] = [
	{
		id: "start",
		title: "入门",
		desc: "谷雨端是什么、能做什么，以及最短的上手流程。",
	},
	{
		id: "install",
		title: "安装",
		desc: "系统要求、下载发行包、解压与首次启动。",
	},
	{
		id: "usage",
		title: "使用",
		desc: "多实例面板、WebUI / TUI、命令权限、插件系统与 SMAPI mod。",
	},
	{
		id: "troubleshoot",
		title: "排查",
		desc: "常见问题的排查顺序、日志位置与恢复方式。",
	},
	{
		id: "faq",
		title: "常见问题",
		desc: "按主题汇总的高频问答。",
	},
	{
		id: "contributing",
		title: "贡献",
		desc: "反馈渠道、插件投稿与代码贡献方式。",
	},
];

export function docSlug(id: string): string {
	return id.replace(/\.mdx?$/i, "").replace(/(^|\/)index$/, "");
}

export function docsUrl(slug = "", hash = ""): string {
	return `${url(slug ? `/docs/${slug}/` : "/docs/")}${hash}`;
}

export function docSection(id: string): DocSection | undefined {
	return DOC_SECTIONS.find((section) => section.id === id);
}

export function rewriteDocLinks(html: string): string {
	const siteBase = import.meta.env.BASE_URL;
	return html.replace(/href="(\/(?!\/)[^"]*)"/g, (whole, href: string) => {
		if (href.startsWith(siteBase)) return whole;
		return `href="${url(href)}"`;
	});
}

export function renderDocMarkdown(md: string): string {
	const html = marked.parse(md, { async: false, gfm: true }) as string;
	return rewriteDocLinks(html);
}

export function renderDocInline(md: string): string {
	const html = marked.parseInline(md, { async: false, gfm: true }) as string;
	return rewriteDocLinks(html);
}
