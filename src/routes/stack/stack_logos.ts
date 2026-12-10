/**
 * Icons for the `/stack` page's pieces: fuz_ui's logos, and a glyph for
 * pieces without one. Kept out of `stack.ts` so the org profile's
 * gen, which imports that data, doesn't pull in the svg data.
 *
 * @module
 */

import type { SvgData } from '@fuzdev/fuz_ui/svg.ts';
import {
	logo_docs_fuz_dev,
	logo_fuz,
	logo_fuz_app,
	logo_fuz_blog,
	logo_fuz_code,
	logo_fuz_css,
	logo_fuz_repos,
	logo_fuz_schema,
	logo_fuz_template,
	logo_fuz_ui,
	logo_fuz_util,
	logo_gro,
	logo_mdz,
	logo_svelte_docinfo,
	logo_tsv,
	logo_zzz,
	logo_zervo,
	logo_cord,
	logo_zap,
	logo_fuz_forge,
	logo_corpora,
	logo_pglet
} from '@fuzdev/fuz_ui/logos.ts';

/** A piece's icon: svg data, or a glyph string. Keyed by `StackPiece.name`. */
export const stack_icons: Readonly<Record<string, SvgData | string>> = {
	cord: logo_cord,
	zzz: logo_zzz,
	zervo: logo_zervo,
	fuz_forge: logo_fuz_forge,
	fuz: logo_fuz,
	fuz_app: logo_fuz_app,
	fuz_template: logo_fuz_template,
	fuz_css: logo_fuz_css,
	fuz_ui: logo_fuz_ui,
	fuz_code: logo_fuz_code,
	mdz: logo_mdz,
	fuz_blog: logo_fuz_blog,
	gro: logo_gro,
	tsv: logo_tsv,
	'tsv-format': logo_tsv,
	'svelte-docinfo': logo_svelte_docinfo,
	fuz_repos: logo_fuz_repos,
	'fuz-stack': logo_docs_fuz_dev,
	corpora: logo_corpora,
	zap: logo_zap,
	pglet: logo_pglet,
	fuz_util: logo_fuz_util,
	fuz_schema: logo_fuz_schema,
	blake3: '#️⃣'
};
