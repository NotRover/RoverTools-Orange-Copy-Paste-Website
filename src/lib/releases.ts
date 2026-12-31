/**
 * Where the installers actually are.
 *
 * Every download button links to the site's own `/download/<file>` address,
 * which a Cloudflare Pages Function (`functions/download/[file].ts`) redirects
 * to that file in the newest stable release. So a release shows up on the site
 * within minutes, with no site rebuild and nothing to refresh in the browser.
 * The version label comes from `/api/latest` (`functions/api/latest.ts`), and
 * both look the release up through `src/lib/latest-release-cache.ts`, at most
 * once every few minutes per Cloudflare location rather than once per visitor.
 *
 * The lookup reads the stable update feed, `latest.json` on the newest stable
 * release - the same file every installed copy of the app checks. It is a
 * release download, not a GitHub API call, so it needs no token and is not
 * held to the API's 60 calls an hour. Stable only: `releases/latest` skips
 * prereleases, so a beta is offered only to people who turned on beta
 * versions in the app.
 *
 * The feed names the Windows installer and the .deb outright. For a Mac it
 * names the update bundle (`.app.tar.gz`); the release workflow uploads the
 * .dmg beside it under the same name ("Collect and rename bundles" in
 * release.yml), and the .dmg is checked before it is offered, so a release
 * that lacks one sends Mac visitors to the release page instead of a 404.
 */

export const RELEASES_REPO = 'NotRover/RoverTools-Orange-Copy-Paste-App';
export const RELEASES_PAGE = `https://github.com/${RELEASES_REPO}/releases`;

const STABLE_FEED = `${RELEASES_PAGE}/latest/download/latest.json`;

export interface Build {
	version: string;
	/** the GitHub release page for this version, for anyone who wants the rest */
	page: string;
	windows?: string;
	deb?: string;
	/** the .dmg for Apple silicon */
	macArm?: string;
	/** the .dmg for Intel Macs */
	macIntel?: string;
}

export type BuildFile = Exclude<keyof Build, 'version'>;

/** The site's own address for each file, which never changes between releases. */
export const DOWNLOAD_PATHS: Record<BuildFile, string> = {
	windows: '/download/windows',
	deb: '/download/linux',
	macArm: '/download/mac-arm',
	macIntel: '/download/mac-intel',
	page: '/download/release-notes',
};

interface Feed {
	version?: string;
	platforms?: Record<string, { url?: string }>;
}

/**
 * Read the newest stable build from the update feed. Never throws: no answer
 * is `null`, and every caller has the releases page to fall back on.
 */
export async function fetchLatest(): Promise<Build | null> {
	try {
		const response = await fetch(STABLE_FEED);
		if (!response.ok) return null;
		const feed = (await response.json()) as Feed;
		if (!feed.version) return null;

		const url = (platform: string) => feed.platforms?.[platform]?.url;
		const [macArm, macIntel] = await Promise.all([
			dmgBeside(url('darwin-aarch64')),
			dmgBeside(url('darwin-x86_64')),
		]);

		return {
			version: feed.version,
			page: `${RELEASES_PAGE}/tag/v${feed.version}`,
			windows: url('windows-x86_64'),
			deb: url('linux-x86_64-deb'),
			macArm,
			macIntel,
		};
	} catch {
		return null;
	}
}

/** the .dmg uploaded beside a Mac update bundle, if it is really there */
async function dmgBeside(bundle: string | undefined): Promise<string | undefined> {
	if (!bundle?.endsWith('.app.tar.gz')) return undefined;
	const dmg = bundle.replace(/\.app\.tar\.gz$/, '.dmg');
	try {
		const response = await fetch(dmg, { method: 'HEAD', redirect: 'manual' });
		return response.status < 400 ? dmg : undefined;
	} catch {
		return undefined;
	}
}
