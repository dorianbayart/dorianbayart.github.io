# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal site of Dorian Bayart: an interactive terminal (`/`), a printable resume (`/cv/`) and a manual page (`/man/`). Built with Eleventy, hosted on GitHub Pages.

**All content lives in `_data/profile.json`.** Never write a job, a skill, a project or a link directly in a template or in the JavaScript.

## Build Commands

```bash
# Build the static site (outputs to _site/)
npm run build

# Development with live reload (builds, watches, and serves with browser-sync)
npm start

# Development with Eleventy's built-in server
npm run watch
```

Note: The site requires Node.js version specified in `.nvmrc`.

## Architecture

- **`_data/profile.json`**: the only source of content, available as `profile` in every template
- **`content/`**: one template per page, plus the sitemap and a redirect from the former `/about/`
- **`_includes/`**: `default.njk` (HTML head and layout) and `skyline.njk`
- **`_styles/`**: SCSS, one partial per page plus `_base.scss`, compiled by the `eleventy.before` hook in `eleventy.config.js`
- **`public/`**: copied as is to the site root (`js/terminal.js`, icons, Google Search Console file)
- **`_save/`**: archive of the former site, not published

In `public/js/terminal.js`, a command is an entry of `commands` that returns the lines to print. Its button and its place in `help` come from there.

No third-party request: fonts are self-hosted and there is no analytics. Pixelbasel (titles) is in `public/fonts/`, JetBrains Mono comes from its `@fontsource-variable` package. Both are under the SIL Open Font License, whose text is served next to them.

The resume must print on one A4 page, from light and dark mode.

## Deployment

The site deploys to GitHub Pages automatically via GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)):

1. **Trigger**: Pushes to `master` branch or manual workflow dispatch
2. **Build job**:
   - Checks out code
   - Sets up Node.js (uses LTS version from `.nvmrc`)
   - Installs dependencies with `npm ci`
   - Runs `npm run build` to generate the site
   - Uploads `_site/` directory as deployment artifact
3. **Deploy job**: Deploys the artifact to GitHub Pages environment

**GitHub Pages Configuration**: Repository settings must enable GitHub Actions as the deployment source. The `.nojekyll` file disables Jekyll processing since this is an Eleventy site.

## Special Files

- **`.nojekyll`** - Tells GitHub Pages not to process the site with Jekyll
- **`public/googlee5d2cf5a8d20cedf.html`** - Google Search Console verification
