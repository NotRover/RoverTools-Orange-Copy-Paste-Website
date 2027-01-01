# CLAUDE.md - Orange Copy Paste Website

Public site for the Orange Copy Paste desktop app: a marketing landing page plus the
end-user documentation. Astro + Starlight, package manager **bun**. This is its own repo
(`RoverTools-Orange-Copy-Paste-Website`), cloned inside the app repo's folder, which ignores it (not a submodule); the
workspace root `CLAUDE.md` applies here too (copy rules, git rules, doc ownership).

**Every page and every line of copy here follows the workspace writing guide, and there are no exceptions:**
[`docs/writing-docs.md`](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/blob/main/docs/writing-docs.md)
in the app repo (`../docs/writing-docs.md` when cloned inside it). Decide the
kind of page before writing it, and run the guide's "Checklist before merging a doc change" before calling a
change done. This repo does not keep its own copy of the guide.

**Owns:** end-user how-to and the marketing story.
**Not here:** the wire contract (backend `docs/architecture.md`), client internals (app
`docs/architecture.md`), permissions (`docs/permissions.md`). Link to those homes, never
restate them.

## Working notes

Context is lossy: compaction and long sessions wash out earlier detail. On any multi-step or
multi-file task (a docs pass, a new page set, a landing redesign), keep a todo list for
tracking and a working-notes file for the reasoning instead of trusting the context window
to hold it.

- **File:** `.scratch/<YYYY-MM-DD>-<topic-slug>.md`, at the workspace root when this repo is
  cloned inside the app repo, else at this repo's root. Gitignored; never commit it. One
  file per task, reused across sessions.
- **Contents, terse:** goal and issue/PR link, plan checklist, decisions with a one-line
  reason, current state and next step, key files as `path:line`, which repo(s) each change
  lands in, checks run so far and their results, open questions.
- **Discipline:** create it early. Update it after each meaningful step, including
  approaches ruled out and why, and prune stale notes. After a compaction, re-read it before
  acting. Delete it once the work ships.

## Layout

- `src/pages/index.astro` - the landing page, composed from `src/components/landing/*.astro`.
  It is a plain Astro page, not a Starlight page, and commits to the app's dark theme.
- `src/components/landing/` - one component per section, in page order: nav, hero, facts,
  features, sync, groups, security, themes, plans, download, faq, footer. Scoped styles live
  in each.
- `src/styles/landing.css` - the tokens, and the few parts the pages share: `.wrap`,
  `.section`, `.head`, `.tiles` and `.tile`, `.bento` (a wall of large tiles), `.frame`, `.btn`,
  `kbd`.
- `src/components/media/Clip.astro` - a recording of the app: `src/assets/video/<name>.mp4`
  with its first frame as `<name>.webp`. It plays while on
  screen, and never loads or starts while the page scrolls. Used on the landing page and in the
  docs.
- `src/components/docs/Shot.astro` - a picture of the app in a docs page. Each has a dark and
  a light version in `src/assets/app/`, and the page's theme picks one.
- `src/components/GitHubBadge.astro` - the GitHub link with its star count, in the top bar of
  the landing page and of the docs. The count comes from `functions/api/stars.ts`.
- `src/styles/starlight-theme.css` - Starlight color/typography overrides for the docs.
- `src/content/docs/docs/*.md` - the documentation pages, served under `/docs/...`.
  Sidebar order lives in `astro.config.mjs`.
- `src/assets/app-icon.png`, `public/app-icon.png`, `public/favicon-32.png` - copies of the
  app's real icon (`src-tauri/icons/` in the app repo). Re-copy if the app icon changes.

## Design rules

- **The site wears the app's skin.** The tokens in `landing.css` and the surfaces in
  `starlight-theme.css` are the app's own, from its `src/design/tokens.css`. If the app's
  theme changes, change these to match. Never invent a new brand color here.
- **Surfaces, not borders.** A block is a lighter surface with round corners. Blocks that
  belong together are joined tiles: a 4px gap, round on the outside, nearly square where they
  meet. Chosen things are solid orange. A picture or recording in a tile goes in a `.frame`,
  which leaves the same edge of the tile on every side.
- **Show the real app, never a drawing of it.** Every picture and recording is the app's own
  release build, filled with made-up content: Maya Ortiz and her cafe, Slow Morning. Retake
  them when the screens they show change, in both themes, at 2x.
- **Never a capture with real data.** A running copy of the app shows the user's own
  clipboard. Made-up content is plausible, never lorem ipsum or `foo` (see "Page craft" in
  the writing guide).
- Icons are Material Symbols, rounded (`material-symbols:<name>-rounded`).
- Fonts: Sora (display), Inter (body), Fira Code (code). Served from `public/fonts/`
  through `src/styles/fonts.css`, never from another site. Pages preload Sora and Inter.
- The recordings are the motion on the page. Nothing else moves by itself: no fade-in on
  scroll. Under `prefers-reduced-motion` a recording waits for the visitor to play it.
- The mouse wheel glides to a stop on every page (`src/lib/smooth-scroll.ts`, with Lenis).
  Trackpads, touch screens and reduced motion keep the browser's own scrolling.
- All user-facing copy follows the workspace No-AI-Slop rules (ASCII punctuation only,
  no em dashes, no stock AI words).

## Content rules

- Docs state numbers and behavior that live in the app (10 pins, 4 MB
  clipboard entry cap, 5 MB synced file cap, 50 MB quota, hotkeys). **Verify against the
  app/backend code when editing** - the
  app is the source of truth, and stale numbers here mislead users.
- Download links point at the App repo's GitHub Releases:
  `https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/releases`.

## Developer docs mirror

The Developers > Reference pages are **generated**, not written here. `scripts/pull-dev-docs.mjs`
reads the reference docs from their homes in the code repos and writes styled Starlight pages
to `src/content/docs/docs/developers/reference/`, which is **git-ignored**. It runs
automatically as the first step of `dev` and `build` (see `package.json`), so the copies are a
build artifact - never committed, nothing to drift.

- **Source of truth stays in the code repos.** To change what a Reference page says, edit its
  home (backend/client/workspace repo) and rebuild. Never edit or commit a file under
  `reference/` - it is overwritten on every build.
- **Where it reads from:** the local sibling repo if checked out (your machine), else the raw
  file from GitHub `main`. So a Cloudflare build (siblings absent) needs the source repos
  public, or a read token in the build env.
- **Mermaid is global.** `Mermaid.astro` and the generated mirrors both emit
  `.mermaid-figure` markup; `public/mermaid-plates.js` (CDN mermaid, fixed-dark AMOLED theme)
  renders them and `src/styles/mermaid.css` styles the plates. There is no npm `mermaid` dep.
- **File trees use Starlight's `<FileTree>`.** A source doc marks a tree with a ` ```filetree `
  fence (still a plain code block on GitHub); the generator converts it to a `<FileTree>` and
  emits that page as `.mdx` instead of `.md`. MDX would read `{` as JS and curl the mermaid
  quotes, so on an MDX page the diagram source rides in a base64 `data-src` the renderer
  decodes. All of this is automatic in `pull-dev-docs.mjs` - a source doc only needs the fence.
- DEPLOY.md is deliberately **not** mirrored (host access + recovery detail); the public
  self-hosting page is hand-written and sanitized.

## Commands

- Install: `bun install`
- Dev server: `bun run dev` (regenerates the reference mirrors first)
- Build (also the verification step): `bun run build`
- Preview built output: `bun run preview`
- Regenerate mirrors only: `bun run prep:docs`

## Verification

`bun run build` must pass for any change. Any content or copy change must also pass the
writing guide's "Checklist before merging a doc change". For visual changes, eyeball the affected pages
(`/`, `/docs/...`) in a browser or with a headless screenshot before calling it done.

## Git

Whether a change goes straight to `main` or gets a PR follows the workspace root
`CLAUDE.md` (the Git & Repos section); a PR is a draft against `main`. Keep commits scoped
to this repo - never bundle a website change with a parent-repo commit.
