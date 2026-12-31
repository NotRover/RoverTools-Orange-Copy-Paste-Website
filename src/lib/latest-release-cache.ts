/**
 * The newest stable build, as the Cloudflare Pages Functions see it.
 *
 * One lookup serves every visitor of a Cloudflare location for five minutes,
 * so a release shows on the site within five minutes and GitHub is asked a
 * handful of times an hour however many people visit. A failed lookup is kept
 * for one minute, so a GitHub outage is not asked again on every click.
 *
 * Runs only inside a Pages Function: `caches.default` is Cloudflare's. Where it
 * is missing (a local preview without it) every call asks GitHub.
 */
import { fetchLatest, type Build } from './releases';

const KEEP_SECONDS = 300;
const RETRY_SECONDS = 60;

/** what a Pages Function hands its handler, as far as these functions use it */
export interface FunctionContext {
	request: Request;
	params: Record<string, string | string[]>;
	waitUntil(promise: Promise<unknown>): void;
}

export async function cachedLatest(context: FunctionContext): Promise<Build | null> {
	const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
	const key = new Request(new URL('/_cache/latest-release', context.request.url));

	const hit = await cache?.match(key);
	if (hit) return (await hit.json()) as Build | null;

	const build = await fetchLatest();
	if (cache) {
		const keep = build ? KEEP_SECONDS : RETRY_SECONDS;
		const stored = new Response(JSON.stringify(build), {
			headers: { 'content-type': 'application/json', 'cache-control': `max-age=${keep}` },
		});
		context.waitUntil(cache.put(key, stored));
	}
	return build;
}
