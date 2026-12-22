/**
 * /faq/ 页面数据：在构建时解析仓库里的问答文档。
 *
 * 来源：
 * - `src/content/posts/valleyrain-faq.md`   站内文章：常见问题
 * - `src/content/docs/faq.md`              文档「常见问题」章
 */
import fs from "node:fs";
import path from "node:path";
import { docsUrl, renderDocInline, renderDocMarkdown } from "./valleyrain-docs";
import { url } from "../utils/url-utils";

export interface FaqItem {
	question: string;
	questionHtml: string;
	answerHtml: string;
}

export interface FaqGroup {
	id: string;
	title: string;
	docName: string;
	docHref: string;
	items: FaqItem[];
}

interface FaqSource {
	id: string;
	label: string;
	docName: string;
	docHref: string;
	file: string;
}

const SOURCES: FaqSource[] = [
	{
		id: "post",
		label: "站内文章",
		docName: "《ValleyRain 常见问题解答》",
		docHref: url("/posts/valleyrain-faq/"),
		file: "src/content/posts/valleyrain-faq.md",
	},
	{
		id: "faq",
		label: "文档 · 常见问题",
		docName: "常见问题 FAQ",
		docHref: docsUrl("faq"),
		file: "src/content/docs/faq.md",
	},
];

function normalizeQuestion(raw: string): string {
	return raw
		.trim()
		.replace(/^#{1,6}\s*/, "")
		.replace(/^\**Q\d*\**\s*[:：.、]?\s*/i, "")
		.trim();
}

function cleanAnswer(lines: string[]): string {
	const trimmed = [...lines];
	const isSeparator = (line: string) =>
		/^\s*(?:\*\s*\*\s*\*+|-{3,}|_{3,}|<br\s*\/?>)\s*$/.test(line);
	while (trimmed.length > 0 && (trimmed[0].trim() === "" || isSeparator(trimmed[0]))) {
		trimmed.shift();
	}
	while (
		trimmed.length > 0 &&
		(trimmed[trimmed.length - 1].trim() === "" ||
			isSeparator(trimmed[trimmed.length - 1]))
	) {
		trimmed.pop();
	}
	return trimmed.join("\n").trim();
}

function parseFaq(md: string): { section: string; items: { q: string; a: string }[] }[] {
	const groups: { section: string; items: { q: string; a: string }[] }[] = [];
	let section: string | null = null;
	let current: { q: string; lines: string[] } | null = null;

	const flushItem = () => {
		if (!current || !section) {
			current = null;
			return;
		}
		const answer = cleanAnswer(current.lines);
		if (answer) {
			groups[groups.length - 1].items.push({ q: current.q, a: answer });
		}
		current = null;
	};

	for (const line of md.split(/\r?\n/)) {
		const h2 = /^##\s+(.+?)\s*$/.exec(line);
		if (h2) {
			flushItem();
			section = h2[1];
			groups.push({ section, items: [] });
			continue;
		}
		if (/^#\s+/.test(line)) {
			flushItem();
			continue;
		}
		const h3 = /^###\s+(.+?)\s*$/.exec(line);
		const qBold1 = /^\*\*Q\*\*\s*[:：]\s*(.+?)\s*$/.exec(line);
		const qBold2 = /^\*\*Q\s*[:：]\s*(.+?)\*\*\s*$/.exec(line);
		const questionRaw = h3?.[1] ?? qBold1?.[1] ?? qBold2?.[1];
		if (questionRaw !== undefined && section) {
			flushItem();
			const q = normalizeQuestion(questionRaw);
			if (q) {
				current = { q, lines: [] };
				continue;
			}
		}
		if (current) current.lines.push(line);
	}
	flushItem();
	return groups;
}

function loadFaqGroups(source: FaqSource): FaqGroup[] {
	const abs = path.resolve(process.cwd(), source.file);
	try {
		const md = fs.readFileSync(abs, "utf-8");
		const parsed = parseFaq(md);
		const groups = parsed
			.filter((g) => g.items.length > 0)
			.map((g) => ({
				id: `${source.id}-${g.section}`,
				title: `${source.label} · ${g.section}`,
				docName: source.docName,
				docHref: source.docHref,
				items: g.items.map((item) => ({
					question: item.q,
					questionHtml: renderDocInline(item.q),
					answerHtml: renderDocMarkdown(item.a),
				})),
			}));
		if (groups.length === 0) {
			console.warn(`[valleyrain-faq] ${source.file} 没有解析出任何问答，请检查格式`);
		}
		return groups;
	} catch (error) {
		console.warn(
			`[valleyrain-faq] 读取 ${abs} 失败，已跳过该来源：${(error as Error).message}`,
		);
		return [];
	}
}

export const faqGroups: FaqGroup[] = SOURCES.flatMap(loadFaqGroups);

export const faqStats = {
	groups: faqGroups.length,
	items: faqGroups.reduce((sum, g) => sum + g.items.length, 0),
};
