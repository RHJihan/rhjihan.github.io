# rhjihan.github.io

Personal website of Md. Rifat Hasan Jihan: portfolio, blog and project pages.
Live at <https://rhjihan.github.io> (mirror: <https://rhjihan.pages.dev>).

Built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages. No JavaScript
framework, no CSS framework, no CDN dependencies: fonts, icons (Font Awesome) and
styles are all served from this repository.

## Quick start

Requires Ruby 3.3 and Bundler.

```sh
cd docs
bundle install
bundle exec jekyll serve --livereload   # http://localhost:4000
```

Other useful commands (run from `docs/`):

| Command | Purpose |
| --- | --- |
| `JEKYLL_ENV=production bundle exec jekyll build` | Production build into `docs/_site` (enables analytics) |
| `bundle exec htmlproofer _site --disable-external` | Check internal links, images and scripts in the build |
| `bundle exec jekyll build --config _config.cloudflare.yml` | Build the Cloudflare mirror variant |

## How it is deployed

- **GitHub Pages** builds the `docs/` folder of the `main` branch on every push
  (Settings → Pages → *Deploy from a branch*). There is nothing to run by hand.
  Pages uses its own pinned gem versions, so only
  [plugins on its allow-list](https://pages.github.com/versions/) can be used.
- **CI** (`.github/workflows/ci.yml`) builds the site with the same gem set and runs
  html-proofer. It verifies a push; it does not deploy.
- **Cloudflare Pages** builds the same source with `_config.cloudflare.yml`. That build
  is marked `noindex` and its canonical URLs point at the GitHub Pages site, so search
  engines only index one copy. The file is a full copy of `_config.yml`; apply config
  changes to both.

## Repository layout

```
docs/                     Jekyll source (the site root GitHub Pages builds)
├── _config.yml           Site settings, author, social accounts, integrations
├── _data/                Navigation, social services, experience, skills, education
├── _includes/            Partials: head/SEO, header, footer, components, icons
├── _layouts/             default → page / post / project
├── _posts/               Blog posts (Markdown)
├── _projects/            Project pages (Markdown, `projects` collection)
├── _sass/                Stylesheet partials: base/, layout/, components/
├── assets/               style.scss entry point, JavaScript, fonts, vendored Font Awesome
├── contents/             Images: portrait, social thumbnail, favicons
└── pages/                Top-level pages (home, about, blog, tags, projects, contact, 404)
```

## Adding content

**Blog post** — create `docs/_posts/YYYY-MM-DD-slug.md`. The URL becomes `/blog/slug`.

```yaml
---
title: Post title
tags: [Linux, Git]
description: One or two sentences; used on the blog index, in search results and when shared.
---
```

**Project** — create `docs/_projects/(N) Name.md`. The `(N)` prefix sets the order on the
projects page and is part of the URL (`/projects/n-name`), so do not renumber existing
files.

```yaml
---
name: Project name
tools: [Java, Spring Boot]
image: https://example.com/cover.jpg   # card image, shown at 16:9
description: Short summary for the card.
link: https://github.com/…             # shown on the project page
# external_url: https://…              # instead of `link`: the card links straight there
---
```

**About page data** lives in `docs/_data/experience.yml`, `skills.yml` and `education.yml`.
**Navigation** is `docs/_data/navigation.yml`. **Footer accounts** are the `social:` map in
`_config.yml`; supported services are listed in `docs/_data/social.yml`.

Reusable pieces for Markdown content:

```liquid
{% include icon.html name="fa-brands fa-github" %}
{% include components/button.html link="/about/" text="About me" %}
{% include components/gallery.html images=captured_urls label="Screenshots" %}
```

## Conventions

- **Styles.** Colours, spacing and type sizes are CSS custom properties in
  `_sass/base/_tokens.scss`; the dark theme only overrides those tokens. Components use
  BEM class names, one block per file in `_sass/components/`. GitHub Pages compiles Sass
  with an old compiler: keep mixed-unit `clamp()`/`min()` expressions inside custom
  properties (as the tokens file does), not directly in Sass declarations.
- **Theme.** `_includes/theme-init.js` is inlined in `<head>` and sets `data-theme` before
  first paint. Without JavaScript the site follows the system colour scheme.
- **Image skeletons.** `_includes/image-loading.js` (also inlined in `<head>`) marks each
  `<img>` as `is-loaded` or `is-failed`; `_sass/components/_skeleton.scss` shows a shimmer
  placeholder until then. Every image in the page content gets it automatically. For a
  bespoke placeholder, add `data-skeleton="custom"` and reuse the `skeleton-surface` mixin,
  as the hero portrait does.
- **JavaScript** is optional everywhere. `assets/js/site.js` loads on every page; a page
  opts into extra scripts with `scripts: [name]` in its front matter.
- **Icons** come from the self-hosted Font Awesome Free 6.7.2 icon font in
  `assets/vendor/fontawesome/`. Use the include above, or write
  `<i class="fa-solid fa-moon" aria-hidden="true"></i>` directly.
- **SEO.** `_includes/seo.html` generates titles, descriptions, canonical URLs, Open
  Graph/Twitter tags and JSON-LD. Give every page a `description`. Set `noindex: true` to
  keep a page out of search engines and `sitemap: false` to keep it out of the sitemap.
- **Accessibility.** Target is WCAG 2.2 AA: one `<h1>` per page, no skipped heading
  levels, alt text on content images, colour tokens that keep 4.5:1 contrast in both themes.

## Credits

- Originally based on the [portfolYOU](https://github.com/yousinix/portfolYOU) Jekyll theme
  by Youssef Raafat (MIT), since rewritten.
- Icons: [Font Awesome Free](https://fontawesome.com/) 6.7.2 (icons CC BY 4.0, fonts SIL OFL 1.1, CSS MIT).
- Fonts: [Poppins](https://fonts.google.com/specimen/Poppins) and
  [Noto Sans Bengali](https://fonts.google.com/noto/specimen/Noto+Sans+Bengali) (SIL OFL 1.1).
- 404 illustration adapted from a [CodePen by gxash](https://codepen.io/gxash/pen/rrJYwm).

Code is released under the [MIT License](LICENSE). Blog posts, photos and other content
are © Md. Rifat Hasan Jihan.
