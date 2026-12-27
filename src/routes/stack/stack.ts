/**
 * Declarative data for the `/stack` page: the Fuz stack grouped by role, from
 * the apps you make down to the open foundations it rests on. Layout lives in
 * the route; this module is just the data, so the structure stays easy to read
 * and edit in one place. Each piece carries its tagline, implementation
 * languages, and status, which the route renders as a row with tinted badges.
 *
 * The fuzdev org profile on GitHub is generated from this same data: the
 * `.github` repo's `profile/README.gen.md.ts` imports this module as
 * `fuz.dev/stack.ts`, the name `package.json` `exports` gives it, so
 * regenerate the profile after editing here. `stack.gen.json.ts` writes the
 * data as `stack.json`, which other repos read as data, and `gro gen --check`
 * fails when that file has drifted.
 *
 * @module
 */

/** Implementation language of a piece, rendered as a tinted badge. */
export type StackLanguage = 'ts' | 'svelte' | 'css' | 'rust' | 'wasm';

/**
 * Where a piece stands, one tier per piece. Everything is pre-1.0 and changes
 * without deprecation, so `ready` is relative to that: usable in production
 * if you follow the changesets.
 */
export type StackStatus = 'ready' | 'early' | 'experimental' | 'planned';

export interface StackBadge {
	/** Short text shown in the badge. */
	label: string;
	/** fuz_css `palette_*` class tinting the badge; omitted leaves it neutral. */
	color?: string;
	/** One-line gloss for the legend. */
	description: string;
}

/**
 * Language badges. Tints follow the convention used across the fuz sites:
 * cyan for TypeScript, orange for Svelte, purple for CSS, brown for Rust,
 * teal for WASM.
 */
export const STACK_LANGUAGES: Readonly<Record<StackLanguage, StackBadge>> = {
	ts: { label: 'TypeScript', color: 'palette_i', description: 'TypeScript' },
	svelte: { label: 'Svelte', color: 'palette_h', description: 'Svelte and SvelteKit' },
	css: { label: 'CSS', color: 'palette_d', description: 'CSS' },
	rust: { label: 'Rust', color: 'palette_f', description: 'Rust' },
	wasm: { label: 'WASM', color: 'palette_j', description: 'WASM, compiled from Rust' }
};

/**
 * Status badges. Tints avoid the language hues so the two badge kinds read
 * apart: green for ready, yellow for early, pink for experimental, and neutral
 * for planned.
 */
export const STACK_STATUSES: Readonly<Record<StackStatus, StackBadge>> = {
	ready: {
		label: 'ready',
		color: 'palette_b',
		description: 'usable in production; pre-1.0, so follow the changesets'
	},
	early: {
		label: 'early',
		color: 'palette_e',
		description: 'pre-alpha and under active construction; expect gaps'
	},
	experimental: {
		label: 'experimental',
		color: 'palette_g',
		description: 'exploring a direction; may change shape or not survive'
	},
	planned: { label: 'planned', description: 'designed but not yet started' }
};

export interface StackPiece {
	/** Display name, usually the package or repo name. */
	name: string;
	/** One line saying what it is. */
	tagline: string;
	/** Implementation languages, in order of prominence; empty for data and docs. */
	languages: ReadonlyArray<StackLanguage>;
	status: StackStatus;
	/** Source repository. */
	repo: string;
	/** Docs or project site, when one exists; the name links here, else to `repo`. */
	site?: string;
	/** Intro post, when the piece has one, linked after the tagline. */
	post?: string;
}

export interface StackLayer {
	name: string;
	blurb: string;
	pieces: ReadonlyArray<StackPiece>;
}

const github = (repo: string): string => `https://github.com/fuzdev/${repo}`;

/** The Fuz stack by role, top down: what you make, then what it's made of. */
export const stack_layers: ReadonlyArray<StackLayer> = [
	{
		name: 'apps',
		blurb: 'Apps built on the stack for anyone to run, not only developers.',
		pieces: [
			{
				name: 'cord',
				tagline: 'self-hosted voice, video, chat, and forums for connection with your people',
				languages: ['ts', 'svelte', 'rust'],
				status: 'early',
				site: 'https://cord.fuz.dev/',
				repo: github('cord')
			}
		]
	},
	{
		name: 'dev apps',
		blurb:
			'Apps for people who build software: a garage for power users and devs with its native window host, and a forge for self-hosting git repos, releases, and files.',
		pieces: [
			{
				name: 'zzz',
				tagline: 'software garage for power users and devs',
				languages: ['ts', 'svelte', 'rust'],
				status: 'experimental',
				repo: github('zzz')
			},
			{
				name: 'zervo',
				tagline: 'native Zzz window host using Servo',
				languages: ['rust'],
				status: 'experimental',
				repo: github('zervo')
			},
			{
				name: 'fuz_forge',
				tagline: 'personal-scale forge for self-hosting git repos, signed releases, and files',
				languages: ['rust', 'svelte'],
				status: 'early',
				repo: github('fuz_forge')
			}
		]
	},
	{
		name: 'fullstack',
		blurb:
			'A backend in TypeScript or Rust or both, sharing one server pattern for auth, sessions, database, and APIs and one data model of cells, facts, and actions, with SvelteKit in front, deploys local-first or to the cloud, and a template to start from.',
		pieces: [
			{
				name: 'fuz',
				tagline: "the fuz CLI, fuzd daemon, and Rust crates beneath the Fuz stack's servers",
				languages: ['rust'],
				status: 'early',
				repo: github('fuz')
			},
			{
				name: 'fuz_app',
				tagline:
					'fullstack app library: auth, sessions, accounts, database, and middleware for SvelteKit and Hono',
				languages: ['ts'],
				status: 'early',
				site: 'https://app.fuz.dev/',
				repo: github('fuz_app')
			},
			{
				name: 'fuz_template',
				tagline: 'starter template for SvelteKit web apps, Rust native tools, or both',
				languages: ['ts', 'svelte', 'rust'],
				status: 'ready',
				site: 'https://template.fuz.dev/',
				repo: github('fuz_template')
			}
		]
	},
	{
		name: 'frontend',
		blurb:
			'Semantic HTML that looks good by default, Svelte components and theming, syntax styling, and a markdown dialect for docs and untrusted content.',
		pieces: [
			{
				name: 'fuz_css',
				tagline: 'semantic-first CSS framework and design system',
				languages: ['css'],
				status: 'ready',
				site: 'https://css.fuz.dev/',
				repo: github('fuz_css')
			},
			{
				name: 'fuz_ui',
				tagline: 'Svelte component library and frontend helpers',
				languages: ['svelte'],
				status: 'ready',
				site: 'https://ui.fuz.dev/',
				repo: github('fuz_ui')
			},
			{
				name: 'fuz_code',
				tagline: 'syntax styler for TypeScript, Svelte, Markdown, and more',
				languages: ['ts'],
				status: 'ready',
				site: 'https://code.fuz.dev/',
				repo: github('fuz_code')
			},
			{
				name: 'mdz',
				tagline:
					'small and strict markdown dialect built for streaming, web authoring, docs, and untrusted content',
				languages: ['ts'],
				status: 'ready',
				site: 'https://mdz.fuz.dev/',
				repo: github('mdz')
			},
			{
				name: 'fuz_blog',
				tagline: 'blog software from scratch with SvelteKit',
				languages: ['ts', 'svelte'],
				status: 'ready',
				site: 'https://blog.fuz.dev/',
				repo: github('fuz_blog')
			}
		]
	},
	{
		name: 'tooling',
		blurb:
			'Run tasks, parse and format in the terminal or editor, analyze code, and manage many repos, with an agent skill that teaches the conventions.',
		pieces: [
			{
				name: 'gro',
				tagline: 'security-first JS runtime and toolchain on V8',
				languages: ['ts', 'rust'],
				status: 'experimental',
				repo: github('gro')
			},
			{
				name: 'tsv',
				tagline: 'precise language tools for TypeScript, JS, CSS, and Svelte: parser and formatter',
				languages: ['rust'],
				status: 'ready',
				site: 'https://tsv.fuz.dev/',
				repo: github('tsv')
			},
			{
				name: 'tsv-format',
				tagline: 'VS Code extension: format on save, powered by tsv',
				languages: ['wasm', 'ts'],
				status: 'ready',
				repo: github('vscode-extension-tsv-format')
			},
			{
				name: 'svelte-docinfo',
				tagline: 'static analysis for TypeScript and Svelte 5, feeding docs and tools',
				languages: ['ts'],
				status: 'ready',
				site: 'https://svelte-docinfo.fuz.dev/',
				repo: github('svelte-docinfo')
			},
			{
				name: 'fuz_repos',
				tagline: 'multi-repo management: publish cascade, dashboard, and the repos tool',
				languages: ['ts', 'rust'],
				status: 'ready',
				site: 'https://repos.fuz.dev/',
				repo: github('fuz_repos')
			},
			{
				name: 'fuz-stack',
				tagline: 'the agent skill that teaches the conventions of the stack',
				languages: [],
				status: 'ready',
				site: 'https://docs.fuz.dev/skills/fuz-stack',
				repo: github('docs.fuz.dev')
			},
			{
				name: 'corpora',
				tagline: 'pinned snapshot of real-world code for language-tool gates and benchmarks',
				languages: [],
				status: 'ready',
				repo: github('corpora')
			}
		]
	},
	{
		name: 'native and data',
		blurb:
			'System tools in Rust: set up and deploy to Linux machines, and an embeddable Postgres-compatible engine for fast tests and more.',
		pieces: [
			{
				name: 'zap',
				tagline:
					'convergent machine-state management in Rust: set up and ship to Linux machines from sandboxed TypeScript configs',
				languages: ['ts', 'rust'],
				status: 'early',
				site: 'https://zap.fuz.dev/',
				repo: github('zap')
			},
			{
				name: 'pglet',
				tagline:
					"vibecoded embeddable postgres for going places the elephant can't fit, and faster tests",
				languages: ['rust'],
				status: 'early',
				repo: github('pglet')
			}
		]
	},
	{
		name: 'utilities',
		blurb: 'Small building blocks: helpers JS lacks, types, async, schemas, and hashing.',
		pieces: [
			{
				name: 'fuz_util',
				tagline: 'utility belt for JS: helpers, types, async, and logging',
				languages: ['ts'],
				status: 'ready',
				site: 'https://util.fuz.dev/',
				repo: github('fuz_util')
			},
			{
				name: 'fuz_schema',
				tagline:
					'performance-focused schema library for JS, with a Rust side that validates JSON text',
				languages: ['ts', 'rust'],
				status: 'ready',
				site: 'https://schema.fuz.dev/',
				repo: github('fuz_schema'),
				post: 'https://www.fuz.dev/blog/2-claude-and-i-pushed-valibots-design-further-on-size-startup-memory-and-speed-with-fuz-schema'
			},
			{
				name: 'blake3',
				tagline: 'BLAKE3 hashing compiled to WASM',
				languages: ['rust', 'wasm'],
				status: 'ready',
				repo: github('blake3')
			}
		]
	}
];

export interface FoundationGroup {
	name: string;
	/** Technologies in the group, each rendered as a neutral chip. */
	items: ReadonlyArray<string>;
	/** Only for what the chips don't say on their own: roles, caveats. */
	blurb?: string;
}

/**
 * Open technologies Fuz builds on and protocols it speaks or plans to, grouped
 * compactly; none of these is Fuz's. A group's blurb says which are planned.
 */
export const foundation_groups: ReadonlyArray<FoundationGroup> = [
	{
		name: 'protocols',
		items: [
			'HTTP',
			'WebSocket',
			'WebRTC',
			'JSON-RPC',
			'MCP',
			'Git',
			'Postgres',
			'email',
			'RSS',
			'Atom',
			'JSON Feed',
			'Atproto',
			'ActivityPub'
		],
		blurb:
			'Fuz participates in open networks instead of making its own. HTTP, WebSocket, WebRTC, JSON-RPC, Git, and Postgres work today, and the blogs publish Atom. Email, reading feeds, Atproto, ActivityPub, and MCP are planned.'
	},
	{
		name: 'languages and runtimes',
		items: ['TypeScript', 'Node', 'V8', 'Rust', 'Cargo', 'WASM'],
		blurb: 'TypeScript on Node for the web side, Rust for native tools and WASM in the browser.'
	},
	{
		name: 'frontend',
		items: ['Svelte', 'SvelteKit', 'HTML', 'CSS', 'JS', 'Web APIs']
	},
	{
		name: 'data',
		items: ['filesystem', 'PostgreSQL', 'PGlite']
	},
	{
		name: 'OS',
		items: ['Linux'],
		blurb: 'Developed and deployed on Linux; macOS and Windows support varies by tool.'
	}
];
