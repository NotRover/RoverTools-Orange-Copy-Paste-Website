/**
 * GET /download/<file> - a redirect to that file in the newest stable release.
 *
 * The addresses are DOWNLOAD_PATHS in releases.ts. A file the release lacks
 * (one platform's build failed) goes to that release's page, and no answer
 * from GitHub goes to the list of all releases, so a button never 404s.
 */
import { cachedLatest, type FunctionContext } from '../../src/lib/latest-release-cache';
import { DOWNLOAD_PATHS, RELEASES_PAGE, type BuildFile } from '../../src/lib/releases';

export async function onRequestGet(context: FunctionContext): Promise<Response> {
	const path = new URL(context.request.url).pathname.replace(/\/$/, '');
	const file = (Object.keys(DOWNLOAD_PATHS) as BuildFile[]).find((f) => DOWNLOAD_PATHS[f] === path);
	if (!file) return new Response('Not found', { status: 404 });

	const build = await cachedLatest(context);
	const target = build?.[file] ?? build?.page ?? RELEASES_PAGE;
	return new Response(null, {
		status: 302,
		headers: { location: target, 'cache-control': 'public, max-age=300' },
	});
}
