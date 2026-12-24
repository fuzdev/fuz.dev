# fuz.dev

> homepage for Fuz, free software for human agency

fuz.dev is the homepage for Fuz — a zippy stack for human agency. It's a
static SvelteKit site built on the fuz stack and deployed to www.fuz.dev. A
docs hub is planned to join the homepage.

Conventions and standing rules: the [fuz-stack skill](https://docs.fuz.dev/skills/fuz-stack).

```bash
gro check # typecheck, test, gen --check, format check (run before committing)
```

It runs neither ESLint nor a build, which CI adds, and the one test is a
placeholder, so nothing tests the pages.

Where to look:

- **Adding or renaming a page**: update the cards in
  `src/routes/PageLinks.svelte`, which every page shows
- **Changing what the stack page lists or says of a project**: edit
  `src/routes/stack/stack.ts`, and read its module comment for what to
  regenerate, here and in the `.github` repo
- **Adding, renaming, removing, or reordering a project there, or changing its
  repo**: make the same change in docs.fuz.dev's `src/routes/stack_projects.ts`,
  or its `stack_snapshot` or evidence task fails. A new name also takes an icon
  in fuz_ui's `src/lib/stack_logos.ts`, and a color there when fuz_ui's
  `src/lib/projects.ts` doesn't list it. Without them the row has no icon or
  color, and no check here fails
- **Adding a blog post**: `gro task src/routes/post.task.ts "Title"` scaffolds
  it, and `src/routes/update_post.task.ts` updates a post's `date_modified`.
  The maintainer writes the posts: an agent scaffolds one and leaves the prose
- **The blog's title, author, or feed metadata**: `src/routes/blogs.ts`

`gro gen` writes `src/routes/stack/stack.json` from `stack.ts`, and
`static/blog/feed.xml`, `src/routes/blog/feed.ts`, and the redirect route
`src/routes/blog/[post=blog_post_id]/+page.ts` from the posts and `blogs.ts`:
change those and run it, and don't edit what it writes.

## Scope

fuz.dev is a **static site**:

- A few hand-written pages plus a fuz_blog blog — no docs system yet; there's
  no `src/lib/`, and the blog's post tasks live in `src/routes/`
- One module is importable by name: `package.json` `exports` maps
  `fuz.dev/stack.ts` to `src/routes/stack/stack.ts`, which the `.github` repo
  imports through a `file:` dependency on this checkout to generate the org
  profile, so moving or renaming `stack.ts` means updating `exports` too.
  gro loads it outside SvelteKit, granted nothing, so it imports no
  `$app`/`$lib` alias and no gro host module; a package it imports resolves
  from this checkout's own `node_modules`
- docs.fuz.dev reads two files here by path, so moving or renaming either breaks
  it. Its `stack_snapshot` task parses `src/routes/stack/stack.json` with a
  schema, so renaming or removing a field the schema reads needs it changed too.
  Its evidence task matches the text of `src/routes/stack/stack.ts`, so keep each
  project's `name: '…'` directly before its `tagline`, its repo written as
  `repo: github('…')`, and its site as `site: 'https://…'`
- No authentication, database, or dynamic server-side content

## Architecture

- `+layout.ts` exports `prerender = true`, `ssr = true`, and `csr = false` for
  full static generation with no SvelteKit client bundle, so nothing on a page
  can rely on hydration; `app.html`'s inline theme script still runs
- `app.html` runs theme detection before render, preventing a flash of the
  wrong theme on page load
- SvelteKit config lives in `vite.config.ts` as the `sveltekit({...})` plugin
  options (there is no `svelte.config.js`)

## Static deployment

- `static/CNAME` sets the custom domain (www.fuz.dev)
- `static/.nojekyll` for GitHub Pages
