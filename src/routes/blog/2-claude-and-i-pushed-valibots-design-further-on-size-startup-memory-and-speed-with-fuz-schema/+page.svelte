<script lang="ts" module>
	import type { BlogPostMetadata } from '@fuzdev/fuz_blog/blog.ts';

	export const post = {
		title:
			"Claude and I pushed Valibot's design further on size, startup, memory, and speed with fuz_schema",
		date_published: '2026-12-09T17:13:55.043Z',
		date_modified: '2026-12-09T17:13:55.043Z',
		summary: 'announcing fuz_schema',
		tags: ['announcement', 'fuz_schema', 'performance']
	} satisfies BlogPostMetadata;
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import BlogPost from '@fuzdev/fuz_blog/BlogPost.svelte';
</script>

<BlogPost {post}>
	<section>
		<p>
			<a href="https://schema.fuz.dev/">fuz_schema</a> is a JS library for validating and parsing
			data, in the lineage of <a href="https://valibot.dev/">Valibot</a>,
			<a href="https://zod.dev/">Zod</a>,
			<a href="https://sinclairzx81.github.io/typebox/">TypeBox</a>, and others, that's designed for
			optimal performance characteristics - speed and size, as well as startup time and memory
			usage. I started the project because I liked Valibot's tree-shakeable design, where your
			bundle includes only what you use, but my impression was that Valibot was leaving some
			<a href="https://github.com/fuzdev/fuz_schema#whats-different-from-valibot">
				performance on the table
			</a>. I also wanted a best-effort Rust twin. The results have validated the effort for me -
			fuz_schema's <a href="https://schema.fuz.dev/">performance</a> is near or better than popular
			libraries in the measured categories (compiled vs AOT vs the default interpreted, comparing
			like-for-like, with an asterisk on failed validations that don't read issues, and ahead of
			Valibot across the board), and it's licensed 0BSD, effectively public domain, so the learnings
			can be taken without attribution.
		</p>
		<p>
			The title of this post gives credit where it's due. I've been developing the
			<a href={resolve('/stack')}>Fuz stack</a> in public full-time since 2019 as described in the
			<a href={resolve('/blog/1-fuz-is-a-free-software-stack-for-human-agency')}>intro post</a>, and
			fuz_schema is one of the first that's fully AI-generated. The design seed came from Valibot's
			API but its source code was not consulted, and Claude did the coding and measurement loops,
			with guidance from me and using the
			<a href="https://docs.fuz.dev/skills/fuz-stack">fuz-stack skill</a>, which has my patterns and
			preferences. Zod also deserves a lot of credit for being the progenitor inspiration, and
			fuz_schema's choices beyond its prototype were guided by the behavior of Zod and Valibot, with
			diverging calls made by me to balance various concerns.
		</p>
		<p>
			I started fuz_schema in October 2026 and I'm writing this announcement in December. I worked
			on the repo for about half of that time, and concurrently with other projects, so I would
			estimate less than two weeks of actual work. It came together fast. This is my third attempt
			at a schema library - I tried to make one by hand years before Valibot was public, following
			Zod's basic design, and another in 2024 experimenting with ChatGPT o1 and Claude Sonnet 3.5,
			where I manually played the role of the agent harness. Neither attempt used Valibot's
			top-level function pattern (I was fixated on fluent schema APIs for readability, despite using
			top-level functions heavily elsewhere), and both were tedious and unfruitful. In contrast,
			fuz_schema's proof of concept was assembled in a few days with far less effort from me, and
			I'm now announcing it two months later with excellent results.
		</p>
		<p>
			fuz_schema is still early, and assuredly has
			<a href="https://github.com/fuzdev/fuz_schema#status">gaps</a> and bugs, but all of my 30+
			repos have migrated to it from Zod and Valibot. It has a
			<a href="https://standardschema.dev/">Standard Schema</a> adapter, and it also has an
			in-progress best-effort Rust implementation to support Fuz's native server library (which uses
			Axum and is compatible with the JS twin, which uses Hono). The Rust version is still in
			progress and can't support arbitrary JS refinements, but it should enable cross-language
			guarantees to avoid a category of tricky bugs. I plan to experiment more with code generation
			to better leverage a single source of truth, a quest I've been on since starting with
			fullstack JS professionally in 2011.
		</p>
		<p>
			Like other Fuz projects, fuz_schema is 0BSD, so you can do whatever you wish with the code
			without attribution. I think fuz_schema is an example of what I've been calling "blazeware",
			AI-assisted codebases inspired by existing projects with better performance and
			sometimes-different tradeoffs. Adopting blazeware carries new risks - beyond the obvious
			supply chain attack surface and lack of battle-tested hardening, these projects build on the
			hard-won coding and social labor performed by people, and may contribute to the fragmentation
			of their communities. I would feel antisocial and irresponsible to encourage people to switch
			from established libraries, so I am recommending
			<a href="https://github.com/fuzdev/fuz_schema#when-not-to-use-it">against adopting</a>
			fuz_schema unless the rest of the Fuz stack appeals to you, but I do defend the merits of this
			library existing - it can be used as a reference with no strings attached to help other
			libraries achieve better performance, and it makes Fuz's projects faster and smaller. Some
			concrete numbers beyond the <a href="https://schema.fuz.dev/docs/benchmarks">benchmarks</a>:
		</p>
		<ul>
			<li>
				<a href="https://github.com/fuzdev/svelte-docinfo">svelte-docinfo</a>'s analysis output,
				from Valibot: 3839 to 3068 bytes (0.80), 2.9x faster
			</li>
			<li>
				<a href="https://github.com/fuzdev/fuz_util">fuz_util</a>'s <code>package.json</code>, from
				Zod: 24696 to 2281 bytes (0.09), 4.7x faster
			</li>
		</ul>
		<p>
			Issues and discussions are open on the
			<a href="https://github.com/fuzdev/fuz_schema">GitHub repo</a>, and feedback and feature
			requests are welcome.
		</p>
	</section>
</BlogPost>
