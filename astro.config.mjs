// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';

// Canonical origin, used for canonical links and the sitemap. Set SITE_URL in the
// Cloudflare project once a custom domain is attached; until then Pages hands the
// build CF_PAGES_URL, which is the per-deploy host and the right answer for a
// preview. The literal is the production pages.dev host, for local builds.
const site =
	process.env.SITE_URL ?? process.env.CF_PAGES_URL ?? 'https://orange-copy-paste-app.pages.dev';

// The social/embed card. Starlight already emits canonical, og:title/description/
// url/site_name and twitter:card on every docs page; it does not emit an image or
// theme-color, so those are added once here for the whole docs section.
const ogImage = new URL('/og-banner.png', site).href;
const ogImageAlt = 'Orange Copy Paste - the clipboard that remembers';

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [
		icon(),
		// Starlight adds its own sitemap only when none is registered. This one is
		// registered explicitly so the noindex pages (/reset, and /404 if it were
		// ever listed) stay out of it; the sitemap plugin does not read robots meta.
		sitemap({
			filter: (page) => !page.endsWith('/reset/') && !page.endsWith('/404/'),
		}),
		starlight({
			title: 'Orange Copy Paste',
			description:
				'Cross-device smart clipboard with history, notes and end-to-end encrypted sync.',
			logo: { src: './src/assets/app-icon.png', alt: 'Orange Copy Paste' },
			favicon: '/favicon-32.png',
			social: [
				{
					icon: 'github',
					label: 'Releases',
					href: 'https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App',
				},
			],
			customCss: ['./src/styles/starlight-theme.css', './src/styles/mermaid.css'],
			// Override the desktop "On this page" rail: it follows the section you are
			// reading and expands subsections only for that section (see the component).
			components: {
				TableOfContents: './src/components/starlight/TableOfContents.astro',
			},
			// Fira Code (the app's mono) for the Mermaid plates, plus the global
			// renderer that draws every .mermaid-figure (inline design diagrams and
			// generated reference mirrors alike).
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				},
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&display=swap',
					},
				},
				{
					tag: 'script',
					attrs: { type: 'module', src: '/mermaid-plates.js' },
				},
				// Social/embed card image + theme colour for the docs pages. Starlight
				// supplies the rest of the OG/Twitter set; these are what it omits.
				{ tag: 'meta', attrs: { property: 'og:image', content: ogImage } },
				{ tag: 'meta', attrs: { property: 'og:image:type', content: 'image/png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: ogImageAlt } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: ogImage } },
				{ tag: 'meta', attrs: { name: 'twitter:image:alt', content: ogImageAlt } },
				{ tag: 'meta', attrs: { name: 'theme-color', content: '#ff3e1c' } },
			],
			// src/pages/404.astro serves the whole site, docs included, so Starlight's
			// own /404 would only collide with it.
			disable404Route: true,
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'What is Orange Copy Paste?', link: '/docs/' },
						{ label: 'Install and first run', slug: 'docs/getting-started' },
						{ label: 'Concepts', slug: 'docs/concepts' },
					],
				},
				{
					label: 'Using the app',
					items: [
						{ label: 'Clipboard history', slug: 'docs/clipboard-history' },
						{ label: 'Quick paste and capture', slug: 'docs/quick-paste' },
						{ label: 'Notes', slug: 'docs/notes' },
						{ label: 'Settings', slug: 'docs/settings' },
						{ label: 'Shortcuts reference', slug: 'docs/shortcuts' },
					],
				},
				{
					label: 'Sync and sharing',
					items: [
						{ label: 'Cloud sync', slug: 'docs/cloud-sync' },
						{ label: 'Spaces and sharing', slug: 'docs/spaces' },
						{ label: 'Security model', slug: 'docs/security' },
					],
				},
				{
					label: 'More',
					items: [
						{ label: 'Mac notes', slug: 'docs/macos' },
						{ label: 'Linux notes', slug: 'docs/linux' },
						{ label: 'Updates and releases', slug: 'docs/updates' },
						{ label: 'Troubleshooting', slug: 'docs/troubleshooting' },
						{ label: 'FAQ', slug: 'docs/faq' },
					],
				},
				{
					label: 'Developers',
					items: [
						{ label: 'Overview', slug: 'docs/developers' },
						{
							label: 'Concepts',
							items: [
								{ label: 'Architecture', slug: 'docs/developers/architecture' },
								{ label: 'Security model', slug: 'docs/developers/security' },
							],
						},
						{
							label: 'Guides',
							items: [
								{ label: 'Self-hosting', slug: 'docs/developers/self-hosting' },
								{ label: 'Contributing', slug: 'docs/developers/contributing' },
							],
						},
						{
							label: 'Reference',
							items: [
								{
									label: 'Backend architecture (wire contract)',
									slug: 'docs/developers/reference/wire-contract',
								},
								{ label: 'Client architecture', slug: 'docs/developers/reference/client-internals' },
								{ label: 'Architecture map', slug: 'docs/developers/reference/architecture-map' },
								{ label: 'Permissions', slug: 'docs/developers/reference/permissions' },
								{ label: 'Releasing', slug: 'docs/developers/reference/releasing' },
								{ label: 'Bug fix history', slug: 'docs/developers/reference/bugfix-history' },
								{ label: 'Space key handover', slug: 'docs/developers/design/space-access' },
								{ label: 'Join approval', slug: 'docs/developers/design/space-join-approval' },
								{ label: 'Sync and signed sharing', slug: 'docs/developers/design/sync-and-signed-sharing' },
							],
						},
					],
				},
			],
		}),
		mdx(),
	],
});
