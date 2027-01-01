/**
 * The newest stable build, as the Cloudflare Pages Functions see it. Asked for at
 * most once every five minutes per Cloudflare location, so a release shows on the
 * site within five minutes.
 */
import { remembered, type FunctionContext } from './edge-cache';
import { fetchLatest, type Build } from './releases';

export type { FunctionContext };

export const cachedLatest = (context: FunctionContext): Promise<Build | null> =>
	remembered(context, 'latest-release', 300, fetchLatest);
