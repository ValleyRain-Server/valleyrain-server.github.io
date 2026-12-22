/**
 * 更新日志数据：直接复用 `src/content/posts/valleyrain-changelog.md`。
 *
 * - 版本号：优先从标题里抓 `vX.Y[.Z]`，抓不到时回退到 slug
 * - 日期：frontmatter 的 `published`
 * - 要点：正文里的二/三级小标题原文
 */
import { getCollection } from "astro:content";
import { url } from "../utils/url-utils";

export interface ChangelogEntry {
	slug: string;
	title: string;
	version: string;
	dateText: string;
	published: Date;
	updatedText: string;
	description: string;
	tags: string[];
	highlights: string[];
	href: string;
}

function pickVersion(title: string, slug: string): string {
	const matched =
		/v?(\d+\.\d+(?:\.\d+)?)/i.exec(title) ??
		/v(\d+\.\d+(?:\.\d+)?)/i.exec(slug);
	return matched ? `v${matched[1]}` : "";
}

function pickHighlights(body: string): string[] {
	const headings = [...body.matchAll(/^#{2,3}\s+(.+?)\s*$/gm)].map((m) =>
		m[1].trim(),
	);
	return [...new Set(headings)];
}

function formatDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

async function loadChangelog(): Promise<ChangelogEntry[]> {
	const posts = await getCollection("posts", ({ data, slug }) => {
		if (!/^valleyrain-(?:.*-)?changelog$/.test(slug)) return false;
		return data.draft !== true;
	});

	return posts
		.map((post) => ({
			slug: post.slug,
			title: post.data.title,
			version: pickVersion(post.data.title, post.slug),
			dateText: formatDate(post.data.published),
			published: post.data.published,
			updatedText: post.data.updated ? formatDate(post.data.updated) : "",
			description: post.data.description ?? "",
			tags: post.data.tags ?? [],
			highlights: pickHighlights(post.body ?? ""),
			href: url(`/posts/${post.slug}/`),
		}))
		.sort((a, b) => b.published.getTime() - a.published.getTime());
}

export const changelogEntries: ChangelogEntry[] = await loadChangelog();

export const latestChangelogDate: string = changelogEntries[0]?.dateText ?? "";
