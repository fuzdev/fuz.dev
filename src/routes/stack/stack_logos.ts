/**
 * Icons for the `/stack` page's pieces: fuz_ui's logos where it ships one,
 * logos duplicated from each repo's `static/logo.svg` where it doesn't, and a
 * glyph for pieces without a logo. Kept out of `stack.ts` so the org profile's
 * gen, which imports that data, doesn't pull in the svg data.
 *
 * @module
 */

import type { SvgData } from '@fuzdev/fuz_ui/svg.ts';
import {
	logo_docs_fuz_dev,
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
	logo_tsv
} from '@fuzdev/fuz_ui/logos.ts';

export const logo_cord = {
	label:
		'two teal socket faces leaning apart, a plug reaching toward each, joined by one looped cord',
	fill: '#2e9e6f',
	paths: [
		{
			d: 'M32,9 H68 A15,15 0 0 1 83,24 V76 A15,15 0 0 1 68,91 H32 A15,15 0 0 1 17,76 V24 A15,15 0 0 1 32,9 Z M37,29 H40.5 A2,2 0 0 1 42.5,31 V48 A2,2 0 0 1 40.5,50 H37 A2,2 0 0 1 35,48 V31 A2,2 0 0 1 37,29 Z M59.5,29 H63 A2,2 0 0 1 65,31 V48 A2,2 0 0 1 63,50 H59.5 A2,2 0 0 1 57.5,48 V31 A2,2 0 0 1 59.5,29 Z M43.8,67 A6.2,6.2 0 1 0 56.2,67 A6.2,6.2 0 1 0 43.8,67 Z',
			'fill-rule': 'evenodd',
			transform: 'translate(15 29) rotate(-13) scale(0.38) translate(-50 -50)'
		},
		{
			d: 'M32,9 H68 A15,15 0 0 1 83,24 V76 A15,15 0 0 1 68,91 H32 A15,15 0 0 1 17,76 V24 A15,15 0 0 1 32,9 Z M37,29 H40.5 A2,2 0 0 1 42.5,31 V48 A2,2 0 0 1 40.5,50 H37 A2,2 0 0 1 35,48 V31 A2,2 0 0 1 37,29 Z M59.5,29 H63 A2,2 0 0 1 65,31 V48 A2,2 0 0 1 63,50 H59.5 A2,2 0 0 1 57.5,48 V31 A2,2 0 0 1 59.5,29 Z M43.8,67 A6.2,6.2 0 1 0 56.2,67 A6.2,6.2 0 1 0 43.8,67 Z',
			'fill-rule': 'evenodd',
			transform: 'translate(85 25) rotate(9) scale(0.38) translate(-50 -50)'
		},
		{
			d: 'M-9,-17 H-7 A1.5,1.5 0 0 1 -5.5,-15.5 V1.5 A1.5,1.5 0 0 1 -7,3 H-9 A1.5,1.5 0 0 1 -10.5,1.5 V-15.5 A1.5,1.5 0 0 1 -9,-17 Z',
			transform: 'translate(33.5 52) rotate(-50) scale(0.4)'
		},
		{
			d: 'M7,-17 H9 A1.5,1.5 0 0 1 10.5,-15.5 V1.5 A1.5,1.5 0 0 1 9,3 H7 A1.5,1.5 0 0 1 5.5,1.5 V-15.5 A1.5,1.5 0 0 1 7,-17 Z',
			transform: 'translate(33.5 52) rotate(-50) scale(0.4)'
		},
		{
			d: 'M-10,0 H10 A7,7 0 0 1 17,7 V15 A7,7 0 0 1 10,22 H-10 A7,7 0 0 1 -17,15 V7 A7,7 0 0 1 -10,0 Z',
			transform: 'translate(33.5 52) rotate(-50) scale(0.4)'
		},
		{
			d: 'M-9,20 L9,20 L5,31 L-5,31 Z',
			transform: 'translate(33.5 52) rotate(-50) scale(0.4)'
		},
		{
			d: 'M-9,-17 H-7 A1.5,1.5 0 0 1 -5.5,-15.5 V1.5 A1.5,1.5 0 0 1 -7,3 H-9 A1.5,1.5 0 0 1 -10.5,1.5 V-15.5 A1.5,1.5 0 0 1 -9,-17 Z',
			transform: 'translate(67 48) rotate(30) scale(0.4)'
		},
		{
			d: 'M7,-17 H9 A1.5,1.5 0 0 1 10.5,-15.5 V1.5 A1.5,1.5 0 0 1 9,3 H7 A1.5,1.5 0 0 1 5.5,1.5 V-15.5 A1.5,1.5 0 0 1 7,-17 Z',
			transform: 'translate(67 48) rotate(30) scale(0.4)'
		},
		{
			d: 'M-10,0 H10 A7,7 0 0 1 17,7 V15 A7,7 0 0 1 10,22 H-10 A7,7 0 0 1 -17,15 V7 A7,7 0 0 1 -10,0 Z',
			transform: 'translate(67 48) rotate(30) scale(0.4)'
		},
		{
			d: 'M-9,20 L9,20 L5,31 L-5,31 Z',
			transform: 'translate(67 48) rotate(30) scale(0.4)'
		},
		{
			d: 'M40.2,57.7 C40.7,58 41.8,58.9 43,60 C44.2,61 44.4,61.8 47.6,63.8 C50.8,65.8 57.6,69.1 62,72 C66.4,74.9 72.3,77.6 74,81 C75.7,84.4 74.7,90.1 72,92.5 C69.3,94.9 61.8,96.4 58,95.5 C54.2,94.6 50.1,90.3 49,87 C47.9,83.7 50,79.3 51.5,75.5 C53,71.7 56.3,66.7 57.8,63.9 C59.4,61.1 60,60.1 60.8,58.7 C61.6,57.4 62.3,56.1 62.6,55.6',
			fill: 'none',
			stroke: '#2e9e6f',
			'stroke-width': 4.2,
			'stroke-linecap': 'round',
			'stroke-linejoin': 'round'
		}
	]
} satisfies SvgData;

export const logo_zzz = {
	label: "three sleepy z's",
	paths: [
		{
			d: 'm 75.29285,61.962268 1.752156,1.914421 14.843359,1.811307 L 74.065203,86.193332 99.966781,85.408255 98.719988,83.648246 85.143565,82.136577 98.430963,62.887945',
			fill: '#e55d95'
		},
		{
			d: 'm 47.636533,44.203704 2.295155,2.48945 25.618425,0.406407 L 45.93783,91.082857 89.425317,93.78003 87.862334,91.36274 61.57861,83.03068 86.244719,42.177019',
			fill: '#e55d95'
		},
		{
			d: 'M 0.62464489,0.27405496 3.9721704,4.0993769 50.515703,10.089712 0.04581262,99.957542 68.009395,98.901532 65.391343,95.487941 24.119119,88.067804 66.301842,2.2896897',
			fill: '#e55d95'
		}
	]
} satisfies SvgData;

export const logo_fuz_forge = {
	label: 'a friendly orange pixelated spider facing you',
	paths: [
		{
			d: 'm 25,81.200002 h 6.2 v -12.5 h 6.3 v -18.7 h -6.3 v 6.2 H 12.5 v 6.3 H 0 v -6.3 h 6.2 v -6.2 H 25 v -6.3 h 12.5 v -6.2 h -6.3 v -6.3 H 18.7 v -6.2 H 6.2 v -6.3 H 25 v 6.3 h 12.5 v -6.3 H 31.2 V 6.2 h 6.3 v 6.300002 h 6.2 V 31.200001 H 56.2 V 12.500002 h 6.3 V 6.2 h 6.2 v 12.500001 h -6.2 v 18.800001 h 6.2 v -12.5 h 12.5 v -12.5 h 12.5 v 6.2 h -6.2 v 12.5 H 75 v 12.5 h 6.2 v 6.3 h 12.5 v 6.2 h 6.299997 v 6.3 H 87.5 v -6.3 H 75 v -6.2 h -6.3 v 12.5 H 75 v 12.5 h 6.2 V 99.99999 H 75 V 81.200002 h -6.3 v -12.5 h -6.2 v -12.5 H 43.7 v 18.8 h -6.2 v 12.5 H 31.2 V 99.99999 H 25 Z',
			fill: '#f4672f'
		}
	]
} satisfies SvgData;

export const logo_zap = {
	label: 'a friendly orange spider haloed by lightning bolts',
	fill: '#f4672f',
	paths: [
		{
			d: 'M 26.253917,88.532336 29.904106,71.394855 40.667193,53.342811 40.258534,49.99234 38.417407,49.000991 22.876908,50.369035 9.4865496,53.880193 2.3019024,57.978424 0.42708056,57.27994 7.2642726,51.086985 20.811326,45.373351 37.960128,42.356792 39.354818,40.107008 38.229925,38.149883 26.030989,27.105568 14.46539,21.861786 8.0479986,18.615387 l -0.41428,-1.710463 8.2789464,1.499862 13.012873,5.003724 13.447448,10.696856 1.680801,-0.729547 0.222439,-1.343157 -3.983998,-12.128053 -5.730215,-9.573597 -0.823624,-5.1744052 1.16944,-1.165102 2.604334,6.3355162 6.612025,7.08777 4.874534,11.55989 2.800804,0.515574 4.48815,-1.359246 1.521623,-8.687062 5.685014,-8.620764 2.75965,-6.8316782 1.094578,1.128569 -1.293029,5.4222362 -4.084776,11.06803 -0.484994,8.377408 0.194311,1.192896 1.42954,1.700726 11.563936,-10.644623 9.878262,-8.331535 8.732915,-3.390708 -0.387305,1.402757 -5.294686,3.023816 -10.445054,10.705792 -9.561599,13.627899 -0.438945,1.602755 1.001398,1.666754 17.376932,3.986302 9.537375,6.940531 4.325785,4.636405 0.211208,1.557106 -6.15842,-4.279925 -10.413771,-5.155697 -15.838715,-1.696223 -0.83461,1.144484 0.774499,2.593247 9.737644,16.194355 3.925704,17.214082 0.07146,10.277289 -1.706242,1.13628 -2.009721,-9.21637 -5.894265,-16.88027 -12.292087,-17.295813 -4.177778,-0.585888 -7.294671,2.935716 -11.138052,16.645915 -6.462422,17.752509 -1.634756,7.206641 -2.070766,-1.52923 z',
			transform: 'translate(50 50) scale(0.42) translate(-50 -50)'
		},
		{
			d: 'M51,4 L47.6,13 L50.1,12.4 L46.9,20.8 L49.2,20.3 L48.3,26 L51.7,17.4 L49.7,18 L52.8,10.6 L50.5,11.1 Z',
			transform: 'rotate(-30 50 50)'
		},
		{
			d: 'M51,4 L47.6,13 L50.1,12.4 L46.9,20.8 L49.2,20.3 L48.3,26 L51.7,17.4 L49.7,18 L52.8,10.6 L50.5,11.1 Z',
			transform: 'rotate(34 50 50)'
		},
		{
			d: 'M51,4 L47.6,13 L50.1,12.4 L46.9,20.8 L49.2,20.3 L48.3,26 L51.7,17.4 L49.7,18 L52.8,10.6 L50.5,11.1 Z',
			transform: 'rotate(68 50 50)'
		},
		{
			d: 'M51,4 L47.6,13 L50.1,12.4 L46.9,20.8 L49.2,20.3 L48.3,26 L51.7,17.4 L49.7,18 L52.8,10.6 L50.5,11.1 Z',
			transform: 'rotate(126 50 50)'
		},
		{
			d: 'M51,4 L47.6,13 L50.1,12.4 L46.9,20.8 L49.2,20.3 L48.3,26 L51.7,17.4 L49.7,18 L52.8,10.6 L50.5,11.1 Z',
			transform: 'rotate(160 50 50)'
		},
		{
			d: 'M51,4 L47.6,13 L50.1,12.4 L46.9,20.8 L49.2,20.3 L48.3,26 L51.7,17.4 L49.7,18 L52.8,10.6 L50.5,11.1 Z',
			transform: 'rotate(231 50 50)'
		},
		{
			d: 'M51,4 L47.6,13 L50.1,12.4 L46.9,20.8 L49.2,20.3 L48.3,26 L51.7,17.4 L49.7,18 L52.8,10.6 L50.5,11.1 Z',
			transform: 'rotate(283 50 50)'
		}
	]
} satisfies SvgData;

/** A piece's icon: svg data, or a glyph string. Keyed by `StackPiece.name`. */
export const stack_icons: Readonly<Record<string, SvgData | string>> = {
	cord: logo_cord,
	zzz: logo_zzz,
	zervo: '🪟',
	fuz_forge: logo_fuz_forge,
	fuz: '🗝',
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
	corpora: '📚',
	zap: logo_zap,
	pglet: '🐘',
	fuz_util: logo_fuz_util,
	fuz_schema: logo_fuz_schema,
	blake3: '#️⃣'
};
