/**
 * Remembers one answer per Cloudflare location, for the Pages Functions.
 *
 * However many people visit, the lookup behind it runs once per `keep` seconds.
 * A failed lookup (null) is kept for one minute, so that an outage is not asked
 * about again on every visit.
 *
 * `caches.default` is Cloudflare's. Where it is missing (a local preview without
 * it) every call looks up.
 */
const RETRY_SECONDS = 60;

/** what a Pages Function hands its handler, as far as these functions use it */
export interface FunctionContext {
	request: Request;
	params: Record<string, string | string[]>;
	waitUntil(promise: Promise<unknown>): void;
}

export async function remembered<T>(
	context: FunctionContext,
	name: string,
	keep: number,
	lookup: () => Promise<T | null>,
): Promise<T | null> {
	const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
	const key = new Request(new URL(`/_cache/${name}`, context.request.url));

	const hit = await cache?.match(key);
	if (hit) return (await hit.json()) as T | null;

	const answer = await lookup();
	if (cache) {
		const stored = new Response(JSON.stringify(answer), {
			headers: {
				'content-type': 'application/json',
				'cache-control': `max-age=${answer === null ? RETRY_SECONDS : keep}`,
			},
		});
		context.waitUntil(cache.put(key, stored));
	}
	return answer;
}
