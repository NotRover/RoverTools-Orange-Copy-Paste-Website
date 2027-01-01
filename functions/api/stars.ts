/**
 * GET /api/stars - the star count of the app's GitHub repo, as `{ "stars": 12 }`.
 * At most an hour old. 503 when it could not be read; the page then keeps the
 * number it was built with.
 */
import { remembered, type FunctionContext } from '../../src/lib/edge-cache';
import { fetchStars } from '../../src/lib/github';

export async function onRequestGet(context: FunctionContext): Promise<Response> {
	const stars = await remembered(context, 'stars', 3600, fetchStars);
	return new Response(JSON.stringify({ stars }), {
		status: stars === null ? 503 : 200,
		headers: {
			'content-type': 'application/json',
			'cache-control': stars === null ? 'no-store' : 'public, max-age=3600',
		},
	});
}
