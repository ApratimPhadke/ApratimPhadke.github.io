# ApratimPhadke.github.io

Personal engineering portfolio. Astro (static output) with content collections, plain CSS, almost no client JS.
Live at <https://apratimphadke.github.io>.

## Develop

```bash
nvm use            # Node 24 (see .nvmrc; Astro 7 needs Node >= 22.23.4)
npm install
npm run dev        # http://localhost:4321
npm run build      # strips image EXIF first (prebuild), then builds to dist/
npm run preview
```

Checks (run after `npm run build`):

```bash
npm run check:contrast   # WCAG AA for every colour token pair, both themes
npm run check:links      # internal links, anchors and external URLs in dist/
npm run check:leaks      # TODO/CONFIRM markers, plaintext email, founded-company names; lists every number
```

## Add a project

Copy any file in `src/content/projects/` (e.g. `mos6502.mdx`), rename it (the filename becomes the URL slug) and edit the frontmatter:

| field | meaning |
|---|---|
| `title`, `tagline` | page title and one-line summary |
| `tracks` | any of `firmware`, `robotics`, `linux`, `silicon`, `tools` (drives the filter chips) |
| `flagship` + `order` | `true` puts it in the big card grid, sorted by `order`; otherwise it is a row in the `ls -l` list |
| `diagram` | key of a diagram in `src/diagrams/index.ts` (optional) |
| `spec` | `platform`, `interfaces`, `tools`, `status`, `repo` (leave `repo` out until public; the link stays hidden) |
| `verification` | list of provable results, shown as `[ok]` lines |
| `og: true` | also generates a 1200x630 `og.png` for that project |

Anything left out is simply not rendered. Write the body in Markdown; MDX files can use `<BlockDiagram name="..." />`.

### Images

Drop images into `assets/raw/<project-slug>/` (the slug is the filename of the project file). The first image replaces the diagram on the card automatically and all images appear on the project page with a lightbox. The headshot is `assets/raw/profile/headshot.jpg`. No code changes needed.
Add descriptive alt text in `assets/raw/<slug>/alt.json` as `{"file-name.jpg": "what the photo shows"}` (without an entry the file name is used and a note is printed at build time). Images are capped at 2400 px on the long edge and must be under 5 MB.
EXIF/GPS metadata is stripped in place by `npm run strip-exif` (it also runs before every build); run it before committing images.

### Experience

`src/content/experience/*.md`, sorted by `order`.

## Deploy

GitHub Actions (`.github/workflows/deploy.yml`) builds with `withastro/action` and deploys with `actions/deploy-pages`. In the repo settings, Pages source must be **GitHub Actions**. Every push to `main` deploys.

## Files you maintain

- `public/resume.pdf` currently a placeholder, replace it.
- `TODO.md` every placeholder, `CONFIRM:` item and the source of every number on the site.
