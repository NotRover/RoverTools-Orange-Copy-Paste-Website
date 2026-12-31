/**
 * GET /api/latest - the newest stable build as JSON, for the download
 * section's version label. 503 when GitHub could not be asked; the page then
 * shows no version, and its buttons still work.
 */
import { cachedLatest, type FunctionContext } from '../../src/lib/latest-release-cache';

export async function onRequestGet(context: FunctionContext): Promise<Response> {
	const build = await cachedLatest(context);
	return new Response(JSON.stringify(build), {
		status: build ? 200 : 503,
		headers: {
			'content-type': 'application/json',
			'cache-control': build ? 'public, max-age=300' : 'no-store',
		},
	});
}
