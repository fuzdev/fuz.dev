import type { Gen } from '@fuzdev/gro/gen.ts';

import { foundation_groups, stack_layers, STACK_LANGUAGES, STACK_STATUSES } from './stack.ts';

/**
 * Writes the `/stack` page's data as `stack.json`, keyed by the names `stack.ts` exports,
 * so another repo reads it as data instead of importing this repo's code.
 *
 * @nodocs
 */
export const gen: Gen = () =>
	JSON.stringify({ stack_layers, foundation_groups, STACK_STATUSES, STACK_LANGUAGES }, null, '\t') +
	'\n';
