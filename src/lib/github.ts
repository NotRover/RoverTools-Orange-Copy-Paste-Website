/**
 * The GitHub repo, and its star count for the badge in the top bar.
 *
 * The count is put in the page when the site is built, and the browser then asks
 * the site's own /api/stars for the current one (functions/api/stars.ts). The
 * browser never asks GitHub: GitHub answers 60 calls an hour per address, and a
 * visitor who has used those up would see no number.
 */
import { RELEASES_REPO } from './releases';

export const REPO_URL = `https://github.com/${RELEASES_REPO}`;

/** Compact star count: 1234 -> "1.2k". Small counts stay exact. */
export function formatStars(n: number): string {
	if (n < 1000) return String(n);
	const k = n / 1000;
	return `${k >= 10 ? Math.round(k) : k.toFixed(1)}k`;
}

/** Where the count can be read, in order. shields.io keeps its own copy and has no
 * limit per address, for when GitHub has had enough calls from ours. */
const SOURCES: [url: string, read: (body: any) => unknown][] = [
	[`https://api.github.com/repos/${RELEASES_REPO}`, (body) => body.stargazers_count],
	[`https://img.shields.io/github/stars/${RELEASES_REPO}.json`, (body) => body.value],
];

/** For the build and the function. Null if no source answers. */
export async function fetchStars(): Promise<number | null> {
	for (const [url, read] of SOURCES) {
		try {
			const response = await fetch(url, {
				headers: { accept: 'application/json', 'user-agent': 'orange-copy-paste-website' },
				signal: AbortSignal.timeout(5000),
			});
			const text = response.ok ? String(read(await response.json())) : '';
			if (/^\d+$/.test(text)) return Number(text);
		} catch {
			// try the next one
		}
	}
	return null;
}
