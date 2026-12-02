# eatnourish.ca

Public information site for Nourish.

## How it works

- `content/site.json` holds the copy on the site. This is the only file to touch for wording changes.
- `src/index.template.html` is the page itself: layout, CSS and behaviour, with `{{token}}` placeholders where copy goes.
- `static/` holds the logo and other assets. It is copied to the site root at build time.
- `build.mjs` injects the content into the template and writes `dist/`. It fails loudly if a token has no matching content field.

## Local development

```bash
node build.mjs          # writes dist/
npx serve dist          # preview at http://localhost:3000
```

No dependencies, no framework. Node 18 or newer.

## Editing copy

1. **The editor:** <https://app.pagescms.org>. Sign in with GitHub, choose this repository and open "Website copy". Saving commits to `main`, which triggers a Netlify deploy about a minute later.
2. **Directly:** edit `content/site.json` and commit.

HTML entities (`&rsquo;`, `&amp;`) and `<br>` are allowed in content fields and render as they are.

## Colours

Set once in the `:root` block at the top of `src/index.template.html`: base `#363c47`, text `#e6fff6`, highlight `#ebbc6d`, light sections `#f4eee4`.

## Images

Photos load from Pexels (free licence, no attribution required). To host them yourself, download them into `static/assets/` and update the `src` paths in the template.

## Deployment

Netlify, from `main`. Build command `node build.mjs`, publish directory `dist` (see `netlify.toml`).
